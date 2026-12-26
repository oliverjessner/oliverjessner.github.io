import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

// Tools outside Eleventy need the same two source directories and tutorial default.
const root = fileURLToPath(new URL('../../', import.meta.url));
const articleDirs = ['collections/_posts', 'collections/_tuts'];

export function readArticleSource(filename) {
  const file = path.resolve(root, filename);
  const relative = path.relative(root, file).split(path.sep).join('/');
  const folder = path.posix.dirname(relative);
  if (!articleDirs.includes(folder) || !relative.endsWith('.md')) {
    throw new Error(`Invalid article source: ${filename}`);
  }
  const source = fs.readFileSync(file, 'utf8');
  const front = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!front) throw new Error(`Missing front matter: ${relative}`);
  const data = yaml.load(front[1], { schema: yaml.JSON_SCHEMA, json: true }) || {};
  if (folder === 'collections/_tuts') data.editorial_type ??= 'tutorial';
  return { inputPath: `./${relative}`, data };
}

export function publishedArticleSources() {
  return articleDirs.flatMap(dir => fs.readdirSync(path.join(root, dir))
    .filter(name => name.endsWith('.md'))
    .map(name => readArticleSource(`${dir}/${name}`)))
    .filter(item => item.data.published !== false);
}
