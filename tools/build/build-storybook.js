import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../../", import.meta.url));
const cacheRoot = path.join(projectRoot, ".cache", "oj-storybook");
const sourceRoot = path.join(cacheRoot, "current");
export const storybookDirectory = path.join(sourceRoot, "storybook-static");

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, CI: "1", STORYBOOK_DISABLE_TELEMETRY: "1" },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Storybook build failed: ${command} ${args.join(" ")}`);
}

async function exists(file) {
  try { await fs.access(file); return true; } catch { return false; }
}

async function readInstalledPackage(name) {
  let packagePath;
  try {
    packagePath = fileURLToPath(import.meta.resolve(`${name}/package.json`));
  } catch {
    throw new Error(`${name} is not installed. Run npm install --include=dev before building the website.`);
  }
  const metadata = JSON.parse(await fs.readFile(packagePath, "utf8"));
  if (metadata.name !== name || typeof metadata.version !== "string" || !metadata.version) {
    throw new Error(`Invalid installed ${name} package. Run npm install --include=dev.`);
  }
  return { metadata, directory: path.dirname(packagePath) };
}

export async function readInstalledDesignSystem() {
  const { metadata } = await readInstalledPackage("oj-designsystem");
  const repository = (typeof metadata.repository === "string" ? metadata.repository : metadata.repository?.url)
    ?.replace(/^git\+/, "").replace(/\.git\/?$/, "").replace(/\/$/, "");
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(repository || "")) {
    throw new Error("The installed oj-designsystem package must declare its GitHub repository.");
  }
  return { name: metadata.name, version: metadata.version, repository };
}

export async function readStorybookToolchain() {
  const names = ["storybook", "@storybook/html-vite", "@storybook/addon-a11y", "vite"];
  const packages = await Promise.all(names.map(readInstalledPackage));
  const storybook = packages[0];
  const executable = typeof storybook.metadata.bin === "string" ? storybook.metadata.bin : storybook.metadata.bin?.storybook;
  if (typeof executable !== "string" || !executable) {
    throw new Error("The installed storybook package does not provide its CLI. Run npm install --include=dev.");
  }
  const cli = path.resolve(storybook.directory, executable);
  await fs.access(cli);
  return {
    versions: Object.fromEntries(names.map((name, index) => [name, packages[index].metadata.version])),
    cli,
  };
}

export async function resolveStorybookSource(installed) {
  // The published distribution omits Storybook sources. Resolve the matching
  // release commit from npm instead of maintaining a second version pin.
  const metadataUrl = `https://registry.npmjs.org/oj-designsystem/${encodeURIComponent(installed.version)}`;
  const response = await fetch(metadataUrl, { signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`Cannot resolve oj-designsystem@${installed.version}: HTTP ${response.status}`);
  const metadata = await response.json();
  if (metadata.name !== installed.name || metadata.version !== installed.version || !/^[a-f\d]{40}$/i.test(metadata.gitHead || "")) {
    throw new Error(`npm metadata for oj-designsystem@${installed.version} must contain the matching version and release gitHead.`);
  }
  return {
    ...installed,
    revision: metadata.gitHead,
    artifact: metadata.dist?.tarball,
    integrity: metadata.dist?.integrity,
  };
}

export async function buildDesignSystemStorybook() {
  const installed = await readInstalledDesignSystem();
  const toolchain = await readStorybookToolchain();
  const marker = path.join(sourceRoot, "website-build.json");
  const cacheKey = JSON.stringify({ ...installed, toolchain: toolchain.versions, integration: 3 });
  if (await exists(marker) && await fs.readFile(marker, "utf8") === cacheKey
      && await exists(path.join(storybookDirectory, "index.html"))
      && await exists(path.join(storybookDirectory, "iframe.html"))
      && await exists(path.join(storybookDirectory, "index.json"))
      && await exists(path.join(storybookDirectory, "source.json"))) {
    return storybookDirectory;
  }

  const source = { ...await resolveStorybookSource(installed), toolchain: toolchain.versions };
  console.log(`[storybook] Building oj-designsystem ${source.version} (${source.revision.slice(0, 7)}).`);
  await fs.mkdir(cacheRoot, { recursive: true });
  // Prepare outside Eleventy's input and publish only a successful build.
  const staging = await fs.mkdtemp(path.join(cacheRoot, "build-"));
  try {
    const repositoryPath = new URL(source.repository).pathname;
    const archiveUrl = `https://codeload.github.com${repositoryPath}/tar.gz/${source.revision}`;
    const response = await fetch(archiveUrl, { signal: AbortSignal.timeout(60_000) });
    if (!response.ok) throw new Error(`Cannot download Storybook source: HTTP ${response.status}`);
    const archive = Buffer.from(await response.arrayBuffer());
    source.archiveSha256 = createHash("sha256").update(archive).digest("hex");
    const archivePath = path.join(staging, "source.tar.gz");
    await fs.writeFile(archivePath, archive);
    run("tar", ["-xzf", archivePath, "-C", staging, "--strip-components=1"], projectRoot);
    await fs.rm(archivePath);
    const sourcePackage = JSON.parse(await fs.readFile(path.join(staging, "package.json"), "utf8"));
    if (sourcePackage.name !== "oj-designsystem" || sourcePackage.version !== source.version) {
      throw new Error(`Storybook source ${source.revision.slice(0, 7)} contains ${sourcePackage.name}@${sourcePackage.version}; expected oj-designsystem@${source.version}.`);
    }
    // Use the published assets and this website's devDependencies. The upstream
    // npm script would first rebuild the library with its own build dependencies.
    const installedPackage = await readInstalledPackage("oj-designsystem");
    await fs.rm(path.join(staging, "dist"), { recursive: true, force: true });
    await fs.cp(path.join(installedPackage.directory, "dist"), path.join(staging, "dist"), { recursive: true });
    const output = path.join(staging, "storybook-static");
    run(process.execPath, [toolchain.cli, "build", "--config-dir", path.join(staging, ".storybook"), "--output-dir", output], projectRoot);
    const index = JSON.parse(await fs.readFile(path.join(output, "index.json"), "utf8"));
    if (!Object.keys(index.entries || {}).length) throw new Error("Storybook has no component stories.");
    for (const name of ["index.html", "iframe.html"]) {
      const file = path.join(output, name);
      const html = await fs.readFile(file, "utf8");
      // The documentation app is separate from the editorial search index.
      await fs.writeFile(file, html.replace(/<html\b/i, '<html data-pagefind-ignore="all"')
        .replace(/<head>/i, '<head><meta name="robots" content="noindex, follow">'));
    }
    await fs.writeFile(path.join(output, "source.json"), `${JSON.stringify(source, null, 2)}\n`);
    await fs.writeFile(path.join(staging, "website-build.json"), cacheKey);
    await fs.rm(sourceRoot, { recursive: true, force: true });
    await fs.rename(staging, sourceRoot);
    console.log(`[storybook] Built ${Object.keys(index.entries).length} stories.`);
    return storybookDirectory;
  } catch (error) {
    await fs.rm(staging, { recursive: true, force: true });
    throw error;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildDesignSystemStorybook();
}
