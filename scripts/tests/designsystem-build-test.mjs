import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolveStorybookSource } from '../build/build-storybook.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const installed = {
    name: 'oli-designsystem',
    version: '1.2.3-beta.1+build.2',
    repository: 'https://github.com/oliverjessner/oliDesignsystem',
};
const toolchainVersions = {
    storybook: '10.2.3',
    '@storybook/html-vite': '10.2.3',
    '@storybook/addon-a11y': '10.2.3',
    vite: '7.3.1',
};
const revision = 'abc01234'.repeat(5);
const responseFor = metadata => new Response(JSON.stringify(metadata), {
    headers: { 'content-type': 'application/json' },
});

async function installedFixture(t, metadata = {}, { storybookBin = { storybook: 'bin/index.cjs' } } = {}) {
    // Node resolves module paths through symlinks, including /var on macOS.
    const directory = await fs.mkdtemp(path.join(await fs.realpath(os.tmpdir()), 'designsystem-build-test-'));
    t.after(() => fs.rm(directory, { recursive: true, force: true }));
    const buildDirectory = path.join(directory, 'scripts', 'build');
    const packageDirectory = path.join(directory, 'node_modules', 'oli-designsystem');
    await fs.mkdir(buildDirectory, { recursive: true });
    await fs.mkdir(packageDirectory, { recursive: true });
    await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify({
        type: 'module',
        dependencies: { 'oli-designsystem': '*' },
        devDependencies: Object.fromEntries(Object.keys(toolchainVersions).map(name => [name, '*'])),
    }));
    await fs.writeFile(path.join(packageDirectory, 'package.json'), JSON.stringify({
        ...installed,
        exports: { './package.json': './package.json' },
        ...metadata,
    }));
    for (const [name, version] of Object.entries(toolchainVersions)) {
        const toolDirectory = path.join(directory, 'node_modules', name);
        await fs.mkdir(toolDirectory, { recursive: true });
        await fs.writeFile(path.join(toolDirectory, 'package.json'), JSON.stringify({
            name,
            version,
            exports: { './package.json': './package.json' },
            ...(name === 'storybook' ? { bin: storybookBin } : {}),
        }));
    }
    const cliRelativePath = typeof storybookBin === 'string' ? storybookBin : storybookBin.storybook;
    const storybookCli = path.join(directory, 'node_modules', 'storybook', cliRelativePath);
    await fs.mkdir(path.dirname(storybookCli), { recursive: true });
    await fs.writeFile(storybookCli, 'throw new Error("Fixture CLI must never be executed");\n');
    const modulePath = path.join(buildDirectory, 'build-storybook.js');
    await fs.copyFile(path.join(root, 'scripts', 'build', 'build-storybook.js'), modulePath);
    const build = await import(pathToFileURL(modulePath).href);
    return { directory, packageDirectory, build, storybookCli };
}

async function warmStorybookCache(directory, versions = toolchainVersions) {
    const cache = path.join(directory, '.cache', 'oli-storybook', 'current');
    const output = path.join(cache, 'storybook-static');
    await fs.mkdir(output, { recursive: true });
    await Promise.all([
        fs.writeFile(path.join(cache, 'website-build.json'), JSON.stringify({
            ...installed, toolchain: versions, integration: 3,
        })),
        fs.writeFile(path.join(output, 'index.html'), '<html><head></head><body>Cached Storybook</body></html>'),
        fs.writeFile(path.join(output, 'iframe.html'), '<html><head></head><body>Cached story</body></html>'),
        fs.writeFile(path.join(output, 'index.json'), JSON.stringify({ entries: { example: { type: 'story' } } })),
        fs.writeFile(path.join(output, 'source.json'), JSON.stringify({ ...installed, revision })),
    ]);
    return output;
}

async function vendorFixture(t, metadata = {}) {
    const fixture = await installedFixture(t, metadata);
    const files = {
        'dist/styles.css': '.fixture { background-image: url("icons/fixture.svg"); }\n',
        'dist/tokens.css': ':root { --fixture-color: #123456; }\n',
        'dist/fonts.css': '.fixture { font-family: sans-serif; }\n',
        'dist/fontawesome.css': '.fa-fixture::before { content: "x"; }\n',
        'dist/index.js': 'export const fixtureVersion = "1.2.3";\n',
        'dist/index.d.ts': 'export declare const fixtureVersion: string;\n',
        'dist/licenses/comfortaa-OFL.txt': 'Comfortaa license fixture\n',
        'dist/licenses/jetbrains-mono-OFL.txt': 'JetBrains Mono license fixture\n',
        'dist/licenses/fontawesome-free-LICENSE.txt': 'Font Awesome license fixture\n',
        'dist/icons/fixture.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><path d="M0 0h1v1H0z"/></svg>\n',
        LICENSE: 'Designsystem license fixture\n',
        'THIRD-PARTY-NOTICES.md': '# Third-party notices fixture\n',
    };
    for (const [filename, contents] of Object.entries(files)) {
        const target = path.join(fixture.packageDirectory, filename);
        await fs.mkdir(path.dirname(target), { recursive: true });
        await fs.writeFile(target, contents);
    }
    const syncPath = path.join(fixture.directory, 'scripts', 'build', 'sync-designsystem.js');
    await fs.copyFile(path.join(root, 'scripts', 'build', 'sync-designsystem.js'), syncPath);
    const vendor = await import(pathToFileURL(syncPath).href);
    return { ...fixture, vendor, files };
}

test('Storybook resolves the installed release version instead of latest', async t => {
    const metadata = {
        name: installed.name,
        version: installed.version,
        gitHead: revision,
        dist: {
            tarball: 'https://registry.npmjs.org/oli-designsystem/-/oli-designsystem-1.2.3-beta.1.tgz',
            integrity: 'sha512-published-integrity',
        },
    };
    const fetch = t.mock.method(globalThis, 'fetch', async () => responseFor(metadata));

    assert.deepEqual(await resolveStorybookSource(installed), {
        ...installed,
        revision,
        artifact: metadata.dist.tarball,
        integrity: metadata.dist.integrity,
    });
    assert.equal(fetch.mock.callCount(), 1);
    assert.equal(fetch.mock.calls[0].arguments[0],
        'https://registry.npmjs.org/oli-designsystem/1.2.3-beta.1%2Bbuild.2');
});

for (const [description, override] of [
    ['another package name', { name: 'another-package' }],
    ['another release version', { version: '9.9.9' }],
    ['a missing gitHead', { gitHead: undefined }],
    ['a branch name instead of a gitHead', { gitHead: 'main' }],
    ['a shortened gitHead', { gitHead: revision.slice(0, 39) }],
    ['a non-hexadecimal gitHead', { gitHead: 'g'.repeat(40) }],
]) {
    test(`Storybook rejects npm metadata with ${description}`, async t => {
        t.mock.method(globalThis, 'fetch', async () => responseFor({
            name: installed.name,
            version: installed.version,
            gitHead: revision,
            ...override,
        }));
        await assert.rejects(resolveStorybookSource(installed), /matching version and release gitHead/);
    });
}

for (const status of [404, 503]) {
    test(`Storybook reports npm metadata HTTP ${status}`, async t => {
        t.mock.method(globalThis, 'fetch', async () => new Response('Unavailable', { status }));
        await assert.rejects(resolveStorybookSource(installed), new RegExp(`HTTP ${status}`));
    });
}

for (const repository of [
    'git+https://github.com/oliverjessner/oliDesignsystem.git',
    { type: 'git', url: 'https://github.com/oliverjessner/oliDesignsystem.git/' },
]) {
    test(`Installed package metadata supports a ${typeof repository} repository without a root lockfile`, async t => {
        const { directory, build } = await installedFixture(t, { repository });
        await assert.rejects(fs.access(path.join(directory, 'package-lock.json')), { code: 'ENOENT' });
        assert.deepEqual(await build.readInstalledDesignSystem(), installed);
    });
}

for (const storybookBin of ['bin/index.cjs', { storybook: 'bin/index.cjs' }]) {
    test(`Storybook reads installed toolchain versions and resolves a ${typeof storybookBin} CLI declaration`, async t => {
        const { build, storybookCli } = await installedFixture(t, {}, { storybookBin });
        assert.deepEqual(await build.readStorybookToolchain(), {
            versions: toolchainVersions,
            cli: storybookCli,
        });
        assert.equal(path.isAbsolute(storybookCli), true);
    });
}

test('Storybook reuses a complete cache for the actual installed version without network access', async t => {
    const { directory, build } = await installedFixture(t);
    const output = await warmStorybookCache(directory);
    const fetch = t.mock.method(globalThis, 'fetch', async () => {
        throw new Error('A complete cache must not request the network or rebuild Storybook.');
    });

    assert.equal(await build.buildDesignSystemStorybook(), output);
    assert.equal(build.storybookDirectory, output);
    assert.equal(fetch.mock.callCount(), 0);
});

test('Storybook invalidates a complete cache when the installed toolchain version changes', async t => {
    const { directory, build } = await installedFixture(t);
    await warmStorybookCache(directory, { ...toolchainVersions, storybook: '9.0.0' });
    const sentinel = new Error('Stopped before downloading sources or running external commands.');
    const fetch = t.mock.method(globalThis, 'fetch', async () => { throw sentinel; });

    await assert.rejects(build.buildDesignSystemStorybook(), error => error === sentinel);
    assert.equal(fetch.mock.callCount(), 1);
    assert.equal(fetch.mock.calls[0].arguments[0],
        'https://registry.npmjs.org/oli-designsystem/1.2.3-beta.1%2Bbuild.2');
});

test('Storybook orchestrates archived stories with installed assets and the local CLI', async t => {
    const { directory, build, storybookCli } = await vendorFixture(t);
    const archiveDirectory = path.join(directory, 'upstream-source');
    const sourceDirectory = path.join(archiveDirectory, 'package');
    await fs.mkdir(path.join(sourceDirectory, '.storybook'), { recursive: true });
    await fs.mkdir(path.join(sourceDirectory, 'dist'), { recursive: true });
    await Promise.all([
        fs.writeFile(path.join(sourceDirectory, 'package.json'), JSON.stringify({
            name: installed.name,
            version: installed.version,
            type: 'module',
            scripts: {
                'prebuild-storybook': 'node -e "throw new Error(\'Upstream prebuild must never run\')"',
                'build-storybook': 'node -e "throw new Error(\'Upstream build script must never run\')"',
            },
        })),
        fs.writeFile(path.join(sourceDirectory, '.storybook', 'main.js'), 'export default { stories: [] };\n'),
        fs.writeFile(path.join(sourceDirectory, 'dist', 'styles.css'), 'upstream assets must be replaced\n'),
    ]);
    const archivePath = path.join(directory, 'source-fixture.tar.gz');
    execFileSync('tar', ['-czf', archivePath, '-C', archiveDirectory, 'package'], { stdio: 'pipe' });
    const archive = await fs.readFile(archivePath);
    await fs.writeFile(storybookCli, `
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../../..');
const args = process.argv.slice(2);
assert.equal(fs.realpathSync(process.cwd()), fs.realpathSync(root));
assert.equal(args.length, 5);
assert.equal(args[0], 'build');
assert.equal(args[1], '--config-dir');
assert.equal(args[3], '--output-dir');
const config = args[2];
const output = args[4];
assert.equal(path.isAbsolute(config), true);
assert.equal(path.isAbsolute(output), true);
assert.equal(path.basename(config), '.storybook');
assert.equal(path.basename(output), 'storybook-static');
const staging = path.dirname(config);
assert.match(path.basename(staging), /^build-/);
assert.equal(path.dirname(output), staging);
fs.accessSync(path.join(config, 'main.js'));
const installedStyles = fs.readFileSync(path.join(root, 'node_modules', 'oli-designsystem', 'dist', 'styles.css'), 'utf8');
assert.equal(fs.readFileSync(path.join(staging, 'dist', 'styles.css'), 'utf8'), installedStyles);
fs.mkdirSync(output, { recursive: true });
for (const name of ['index.html', 'iframe.html']) {
    fs.writeFileSync(path.join(output, name), '<html><head></head><body>Local CLI fixture</body></html>');
}
fs.writeFileSync(path.join(output, 'index.json'), JSON.stringify({ entries: { example: { type: 'story' } } }));
fs.writeFileSync(path.join(root, 'storybook-cli-invocation.json'), JSON.stringify({ args, cwd: process.cwd(), execPath: process.execPath }));
`);
    const metadataUrl = 'https://registry.npmjs.org/oli-designsystem/1.2.3-beta.1%2Bbuild.2';
    const archiveUrl = `https://codeload.github.com/oliverjessner/oliDesignsystem/tar.gz/${revision}`;
    const fetch = t.mock.method(globalThis, 'fetch', async url => {
        if (url === metadataUrl) return responseFor({ name: installed.name, version: installed.version, gitHead: revision });
        if (url === archiveUrl) return new Response(archive, { headers: { 'content-type': 'application/gzip' } });
        throw new Error(`Unexpected network request: ${url}`);
    });

    const output = await build.buildDesignSystemStorybook();
    assert.equal(output, path.join(directory, '.cache', 'oli-storybook', 'current', 'storybook-static'));
    assert.deepEqual(fetch.mock.calls.map(call => call.arguments[0]), [metadataUrl, archiveUrl]);
    const invocation = JSON.parse(await fs.readFile(path.join(directory, 'storybook-cli-invocation.json'), 'utf8'));
    assert.equal(invocation.execPath, process.execPath);
    assert.equal(await fs.realpath(invocation.cwd), await fs.realpath(directory));
    assert.equal(invocation.args[0], 'build');
    for (const name of ['index.html', 'iframe.html']) {
        const html = await fs.readFile(path.join(output, name), 'utf8');
        assert.match(html, /data-pagefind-ignore="all"/);
        assert.match(html, /<meta name="robots" content="noindex, follow">/);
    }
    const source = JSON.parse(await fs.readFile(path.join(output, 'source.json'), 'utf8'));
    assert.equal(source.version, installed.version);
    assert.equal(source.revision, revision);
    assert.equal(source.archiveSha256, createHash('sha256').update(archive).digest('hex'));
    assert.deepEqual(source.toolchain, toolchainVersions);
});

test('Vendor sync copies the installed wildcard package without requiring a root lockfile', async t => {
    const { directory, vendor, files } = await vendorFixture(t);
    await assert.rejects(fs.access(path.join(directory, 'package-lock.json')), { code: 'ENOENT' });
    const result = await vendor.syncDesignSystemAssets({ quiet: true });
    const destination = path.join(directory, 'assets', 'vendor', 'oli-designsystem');
    const manifest = JSON.parse(await fs.readFile(path.join(destination, 'distribution.json'), 'utf8'));

    assert.equal(result.version, installed.version);
    assert.equal(manifest.version, installed.version);
    assert.equal(Object.hasOwn(manifest, 'artifact'), false);
    assert.equal(Object.hasOwn(manifest, 'integrity'), false);
    for (const [filename, contents] of Object.entries(files)) {
        const outputName = filename.replace(/^dist\//, '');
        assert.equal(await fs.readFile(path.join(destination, outputName), 'utf8'), contents);
        assert.equal(manifest.files[outputName], createHash('sha256').update(contents).digest('hex'));
    }
    assert.equal((await vendor.syncDesignSystemAssets({ quiet: true })).changed, 0);
});

test('Vendor sync uses installed hidden-lock provenance despite an outdated root lockfile', async t => {
    const { directory, vendor } = await vendorFixture(t, {
        _resolved: 'https://example.test/metadata-fallback.tgz',
        _integrity: 'sha512-metadata-fallback',
    });
    const entry = {
        version: installed.version,
        resolved: 'https://registry.npmjs.org/oli-designsystem/-/installed-fixture.tgz',
        integrity: `sha512-${createHash('sha512').update('installed fixture tarball').digest('base64')}`,
    };
    await Promise.all([
        fs.writeFile(path.join(directory, 'node_modules', '.package-lock.json'), JSON.stringify({
            lockfileVersion: 3,
            packages: { 'node_modules/oli-designsystem': entry },
        })),
        fs.writeFile(path.join(directory, 'package-lock.json'), JSON.stringify({
            lockfileVersion: 3,
            packages: {
                'node_modules/oli-designsystem': {
                    version: '0.0.1',
                    resolved: 'https://example.test/outdated.tgz',
                    integrity: 'sha512-outdated',
                },
            },
        })),
    ]);

    await vendor.syncDesignSystemAssets({ quiet: true });
    const manifest = JSON.parse(await fs.readFile(
        path.join(directory, 'assets', 'vendor', 'oli-designsystem', 'distribution.json'), 'utf8'));
    assert.equal(manifest.version, installed.version);
    assert.equal(manifest.artifact, entry.resolved);
    assert.equal(manifest.integrity, entry.integrity);
});
