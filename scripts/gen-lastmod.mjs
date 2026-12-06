// Writes src/data/lastmod.json: the date each page was last edited, taken
// from git history. astro.config.mjs reads it for the sitemap <lastmod>.
//
// Why this exists: the sitemap had no lastmod at all, so Google had no signal
// for which pages were new or changed. On 2026-12-06, 35 of the 42 not-indexed
// English pages had been edited after Google's last crawl of them.
//
// Runs first in "npm run build". The JSON is committed, so a build without
// usable git history (no git, or a shallow clone on a CI builder) keeps the
// committed dates instead of overwriting them with wrong ones.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src', 'data', 'lastmod.json');
const git = (cmd) =>
  execSync(`git -c core.quotepath=off ${cmd}`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

let shallow = true;
try {
  shallow = git('rev-parse --is-shallow-repository').trim() !== 'false';
} catch {
  /* git missing or not a repository */
}
if (shallow) {
  console.log('gen-lastmod: no full git history here, keeping the committed src/data/lastmod.json');
  process.exit(0);
}

// src/pages/en/foo.astro -> /en/foo/ (the site uses trailing slashes).
const toRoute = (file) => {
  const r = file.replace(/^src\/pages/, '').replace(/\.astro$/, '').replace(/\/index$/, '');
  return r + '/';
};

// Newest commit first: the first date seen for a file is its last edit.
const dates = {};
let current = null;
for (const line of git('log --format=%x00%cs --name-only -- src/pages').split(/\r?\n/)) {
  if (line.startsWith('\0')) current = line.slice(1).trim();
  else if (line.endsWith('.astro') && current && !(line in dates)) dates[line] = current;
}

// Pages edited but not committed yet are going out with this build.
const today = new Date().toISOString().slice(0, 10);
for (const line of git('status --porcelain --untracked-files=all -- src/pages').split(/\r?\n/)) {
  const file = line.slice(3).split(' -> ').pop()?.trim().replace(/^"|"$/g, '');
  if (file?.endsWith('.astro')) dates[file] = today;
}

const out = {};
for (const file of Object.keys(dates).sort()) {
  if (existsSync(join(ROOT, file))) out[toRoute(file)] = dates[file];
}

const json = JSON.stringify(out, null, 2) + '\n';
if (!existsSync(OUT) || readFileSync(OUT, 'utf8') !== json) writeFileSync(OUT, json);
console.log(`gen-lastmod: ${Object.keys(out).length} pages, ${new Set(Object.values(out)).size} distinct dates`);
