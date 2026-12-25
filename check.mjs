// Checks the pages before they go live: they match data.mjs and pages.mjs, local files exist, images are described, the Two Pots proof file is intact.
// With --links it also opens every outside link.
import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path/posix';
import { render, renderPage } from './build.mjs';
import { areas, projects } from './data.mjs';
import { pages } from './pages.mjs';
import { has } from './visuals.mjs';

const css = await readFile('styles.css', 'utf8');
const problems = [];

const wanted = { 'index.html': await render() };
for (const name of Object.keys(pages)) wanted[`projects/${name}.html`] = renderPage(name);
const site = {};
for (const [file, expected] of Object.entries(wanted)) {
  const html = (await readFile(file, 'utf8').catch(() => '')).replace(/\r\n/g, '\n');
  if (html !== expected.replace(/\r\n/g, '\n')) problems.push(`${file} is out of date: run node build.mjs`);
  site[file] = { html, ids: [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]) };
}
for (const { repo, areas: keys, image, alt, featured, line, result, demo, demoLabel } of projects) {
  if (!keys.length || keys.some((key) => !(key in areas))) problems.push(`${repo}: unknown area`);
  if (!alt || (!image && !has(repo))) problems.push(`${repo}: needs alt, and an image or a drawing in visuals.mjs`);
  if (featured && !(line && result)) problems.push(`${repo}: a featured project needs line and result`);
  if (demo && !demoLabel) problems.push(`${repo}: demo needs demoLabel`);
}
for (const name of Object.keys(pages)) if (!projects.some(({ repo }) => repo === name)) problems.push(`${name}: has a page but isn't in data.mjs`);
if (new Set(projects.map(({ repo }) => repo)).size !== projects.length) problems.push('a project is listed twice');

const outside = new Set();
const files = new Set([...css.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1]));
for (const [file, { html, ids }] of Object.entries(site)) {
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (link.startsWith('mailto:')) continue;
    // A new page's own address only opens after it's merged, and its file is already compared above.
    if (link === `https://anoushahwasif.github.io/${file}`) continue;
    if (link.startsWith('http')) {
      outside.add(link);
      continue;
    }
    // A link to a folder opens its index.html.
    const [path, id] = link.split('#');
    let target = path ? join(file, '..', path) : file;
    if (target === './' || target === '.') target = 'index.html';
    files.add(target);
    if (id && !site[target]?.ids.includes(id)) problems.push(`${file}: nothing in ${target} has the id ${id}`);
  }
  if (new Set(ids).size !== ids.length) problems.push(`${file}: an id is used twice`);
  for (const [image] of html.matchAll(/<img[^>]*>/g)) if (!/ alt="[^"]+"/.test(image)) problems.push(`${file}: no description: ${image}`);
}
for (const file of files) await access(file).catch(() => problems.push(`${file} is missing`));
for (const link of outside) if (!link.startsWith('https://')) problems.push(`${link} isn't https`);

// Without this file the Two Pots Android app shows an address bar.
const [proof] = JSON.parse(await readFile('.well-known/assetlinks.json', 'utf8'));
if (proof.target.package_name !== 'io.github.anoushahwasif.twopots') problems.push('assetlinks.json names the wrong app');
if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(proof.target.sha256_cert_fingerprints[0])) problems.push('assetlinks.json has a bad fingerprint');
await access('.nojekyll').catch(() => problems.push('.nojekyll is missing, so GitHub would hide .well-known'));

if (process.argv.includes('--links')) {
  // LinkedIn and Kaggle refuse automated visits.
  const open = [...outside].filter((link) => !/linkedin|kaggle/.test(link));
  await Promise.all(
    open.map(async (link) => {
      const status = await fetch(link, { signal: AbortSignal.timeout(20_000) }).then((response) => response.status, (error) => error.message);
      if (status !== 200) problems.push(`${link}: ${status}`);
    }),
  );
  console.log(`opened ${open.length} links`);
}

console.log(problems.length ? problems.join('\n') : 'all good');
process.exitCode = problems.length ? 1 : 0;
