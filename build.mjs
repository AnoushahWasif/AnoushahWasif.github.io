// Writes index.html from data.mjs. The page itself needs no JavaScript except for the project filter.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { areas, certs, contact, education, facts, internships, intro, learning, projects, skills, work } from './data.mjs';
import { firewallDemo, visual } from './visuals.mjs';

const site = 'https://anoushahwasif.github.io/';
const text = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const repo = (name) => `https://github.com/AnoushahWasif/${name}`;
const each = (list, render) => list.map(render).join('\n');

// Width and height of a WebP file, so the page doesn't jump while images load.
async function size(file) {
  const bytes = await readFile(`img/${file}`);
  if (bytes.toString('latin1', 12, 16) !== 'VP8 ') throw new Error(`${file}: save it as a lossy WebP without transparency`);
  return `width="${bytes.readUInt16LE(26) & 0x3fff}" height="${bytes.readUInt16LE(28) & 0x3fff}"`;
}

const tech = (project) => `<ul class="tech" aria-label="Built with">${project.tech.map((name) => `<li>${text(name)}</li>`).join('')}</ul>`;
const demo = (project) => (project.demo ? `<a href="${project.demo}">${text(project.demoLabel)}<span class="hidden">: ${text(project.name)}</span></a>` : '');
const links = (project) => `<p class="links">${demo(project)}<a href="${repo(project.repo)}">Code<span class="hidden"> for ${text(project.name)}</span></a></p>`;

const job = ([company, role, when, what]) => `<li><p class="when">${text(when)}</p><div><h4>${text(role)}</h4><p class="where">${text(company)}</p><p>${text(what)}</p></div></li>`;

async function picture(project) {
  if (!project.image) return visual(project.repo, project.alt);
  return `<img src="img/${project.image}" ${await size(project.image)} loading="lazy" alt="${text(project.alt)}" />`;
}

const featured = async (project) => `
        <article class="card feature">
          <div class="picture">${await picture(project)}</div>
          <div class="words">
            <h3>${text(project.name)}</h3>
            <p class="line">${text(project.line)}</p>
            <p>${text(project.text)}</p>
            <p class="result"><strong>${text(project.result.figure)}</strong> <span>${text(project.result.label)}</span></p>
            ${tech(project)}
            ${links(project)}
          </div>
        </article>`;

const card = async (project) => `
        <article class="card" data-areas="${project.areas.join(' ')}">
          <div class="picture">${await picture(project)}</div>
          <div class="words">
            <h3>${text(project.name)}</h3>
            <p>${text(project.text)}</p>
            ${tech(project)}
            ${links(project)}
          </div>
        </article>`;

export async function render() {
  const big = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);
  const profiles = each(contact.links, ([name, url]) => `<a href="${url}">${name}</a>`);

  return `<!doctype html>
<!-- Written by build.mjs from data.mjs. Change those, not this file. -->
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; font-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'" />
    <meta name="color-scheme" content="light dark" />
    <title>${text(intro.name)}, AI full stack engineer</title>
    <meta name="description" content="${text(intro.description)}" />
    <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#0d1020" media="(prefers-color-scheme: dark)" />
    <meta property="og:title" content="${text(intro.name)}, AI full stack engineer" />
    <meta property="og:description" content="${text(intro.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${site}" />
    <meta property="og:image" content="${site}img/share.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="canonical" href="${site}" />
    <link rel="icon" href="img/icon.svg" type="image/svg+xml" />
    <link rel="preload" href="fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="styles.css" />
    <script src="filter.js" defer></script>
  </head>
  <body>
    <a class="skip" href="#projects">Skip to projects</a>
    <header class="wrap">
      <div class="top">
        <a class="name" href="#top" id="top">${text(intro.name)}</a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <div class="hero">
        <div>
          <h1>${text(intro.headline)}</h1>
          <p>${text(intro.line)}</p>
          <p class="actions">
            <a class="main" href="#projects">See my projects</a>
            <a href="${contact.cv}">Download CV</a>
            <a href="${contact.links[0][1]}">GitHub</a>
            <a href="${contact.links[1][1]}">LinkedIn</a>
          </p>
        </div>
        <div class="demo">
          <fieldset>
            <legend class="hidden">Agent Firewall</legend>
            <label><input type="radio" name="firewall" value="off" /> Firewall off</label>
            <label><input type="radio" name="firewall" value="on" checked /> Firewall on</label>
          </fieldset>
          ${firewallDemo()}
          <p>A real test case from <a href="${repo('agent-firewall')}">Agent Firewall</a></p>
        </div>
      </div>
      <dl class="facts">
        ${each(facts, ([label, fact]) => `<div><dt>${text(label)}</dt><dd>${text(fact)}</dd></div>`)}
      </dl>
    </header>

    <main class="wrap">
      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Featured projects</h2>
        <div class="features">${(await Promise.all(big.map(featured))).join('')}
        </div>
      </section>

      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title">Work experience</h2>
        <h3 class="hidden">Jobs</h3>
        <ol class="jobs">
          ${each(work, job)}
        </ol>
        <h3 class="small">Internships</h3>
        <ol class="jobs">
          ${each(internships, job)}
        </ol>
      </section>

      <section id="more" aria-labelledby="more-title">
        <h2 id="more-title">More projects</h2>
        <div class="filters" role="group" aria-label="Show projects about" hidden>
          <button type="button" data-area="all" aria-pressed="true">All</button>
          ${each(Object.entries(areas), ([key, label]) => `<button type="button" data-area="${key}" aria-pressed="false">${label}</button>`)}
        </div>
        <p class="hidden" id="count" role="status"></p>
        <div class="grid">${(await Promise.all(rest.map(card))).join('')}
        </div>
        <h3 class="small">Learning projects</h3>
        <ul class="learning">
          ${each(learning, ([name, what, made, live]) => `<li><a href="${repo(name)}">${text(what)}</a>${live ? ` (<a href="${live}">live</a>)` : ''} <span>${text(made)}</span></li>`)}
        </ul>
      </section>

      <div class="two">
        <section id="about" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          ${each(intro.about, (paragraph) => `<p>${text(paragraph)}</p>`)}
        </section>
        <section id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          <dl>
            ${each(Object.entries(skills), ([group, names]) => `<div><dt>${text(group)}</dt><dd>${text(names.join(', '))}</dd></div>`)}
          </dl>
        </section>
      </div>

      <div class="two">
        <section id="education" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <h3>${text(education[1])}</h3>
          <p class="where">${text(education[0])}, ${text(education[2])}</p>
          <p>${text(education[3])}</p>
        </section>
        <section id="certifications" aria-labelledby="certifications-title">
          <h2 id="certifications-title">Certifications</h2>
          <ul class="certs">
            ${each(certs, ([name, by]) => `<li><strong>${text(name)}</strong> <span>${text(by)}</span></li>`)}
          </ul>
        </section>
      </div>
    </main>

    <footer id="contact">
      <div class="wrap">
        <h2>Get in touch</h2>
        <p class="email"><a href="mailto:${contact.email}">${contact.email}</a></p>
        <p class="profiles">${profiles}
        <a href="${contact.cv}">CV (PDF)</a></p>
      </div>
    </footer>
  </body>
</html>
`;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await writeFile('index.html', await render());
  console.log(`index.html: ${projects.length} projects, ${learning.length} learning projects`);
}
