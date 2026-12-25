// Checks the page before it goes live: local files exist, images are described, the Two Pots proof file is intact.
// With --links it also opens every outside link.
import { access, readFile } from 'node:fs/promises';

const html = await readFile('index.html', 'utf8');
const css = await readFile('styles.css', 'utf8');
const problems = [];

const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
const outside = [...new Set(links.filter((link) => link.startsWith('http')))];

for (const link of links.filter((link) => link.startsWith('#'))) {
  if (!ids.includes(link.slice(1))) problems.push(`nothing on the page has the id ${link}`);
}
const files = links.filter((link) => !/^(http|#)/.test(link));
files.push(...[...css.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1]));
for (const file of new Set(files)) await access(file).catch(() => problems.push(`${file} is missing`));
for (const link of outside) if (!link.startsWith('https://')) problems.push(`${link} isn't https`);
if (new Set(ids).size !== ids.length) problems.push('an id is used twice');
for (const [image] of html.matchAll(/<img[^>]*>/g)) if (!/ alt="[^"]+"/.test(image)) problems.push(`no description: ${image}`);

// Without this file the Two Pots Android app shows an address bar.
const [proof] = JSON.parse(await readFile('.well-known/assetlinks.json', 'utf8'));
if (proof.target.package_name !== 'io.github.anoushahwasif.twopots') problems.push('assetlinks.json names the wrong app');
if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(proof.target.sha256_cert_fingerprints[0])) problems.push('assetlinks.json has a bad fingerprint');
await access('.nojekyll').catch(() => problems.push('.nojekyll is missing, so GitHub would hide .well-known'));

if (process.argv.includes('--links')) {
  // LinkedIn and Kaggle refuse automated visits.
  const open = outside.filter((link) => !/linkedin|kaggle/.test(link));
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
