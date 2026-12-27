// Writes index.html from data.mjs, and projects/*.html from pages.mjs. The pages need no JavaScript except for the project filter and the Dark button.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { areas, certs, contact, education, facts, internships, intro, learning, projects, skills, work } from './data.mjs';
import { pages } from './pages.mjs';
import { demos, flows, visual } from './visuals.mjs';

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
const page = (project) => (project.repo in pages ? `<a href="projects/${project.repo}.html">How it works<span class="hidden">: ${text(project.name)}</span></a>` : '');
const links = (project) => `<p class="links">${page(project)}${demo(project)}<a href="${repo(project.repo)}">Code<span class="hidden"> for ${text(project.name)}</span></a></p>`;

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

// The parts every page shares. `up` is the way back to the top folder.
const top = (up = '') => `      <div class="top">
        <a class="name" href="${up}#top" id="top">${text(intro.name)}</a>
        <nav aria-label="Main">
          <a href="${up}#projects">Projects</a>
          <a href="${up}#work">Work</a>
          <a href="${up}#skills">Skills</a>
          <a href="${up}#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
        <button class="theme" type="button" hidden></button>
      </div>
`;

function layout({ title, description, path = '', up = '', script = '', skip, body }) {
  return `<!doctype html>
<!-- Written by build.mjs from data.mjs and pages.mjs. Change those, not this file. -->
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; font-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'" />
    <title>${text(title)}</title>
    <meta name="description" content="${text(description)}" />
    <meta name="theme-color" content="#ffffff" />
    <meta property="og:title" content="${text(title)}" />
    <meta property="og:description" content="${text(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${site}${path}" />
    <meta property="og:image" content="${site}img/share.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="canonical" href="${site}${path}" />
    <link rel="icon" href="${up}img/icon.svg" type="image/svg+xml" />
    <link rel="preload" href="${up}fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="${up}fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="${up}styles.css" />
    <script src="${up}theme.js"></script>
${script}  </head>
  <body>
    <a class="skip" href="#${skip[0]}">${skip[1]}</a>
${body}    <footer id="contact">
      <div class="wrap">
        <h2>Get in touch</h2>
        <p class="email"><a href="mailto:${contact.email}">${contact.email}</a></p>
        <p class="profiles">${each(contact.links, ([name, url]) => `<a href="${url}">${name}</a>`)}
        <a href="${up}${contact.cv}">CV (PDF)</a></p>
      </div>
    </footer>
  </body>
</html>
`;
}

const demoBox = (name, caption) => `<div class="demo">
          <fieldset>
            <legend class="hidden">${text(projects.find((one) => one.repo === name).name)}</legend>
            <label><input type="radio" name="demo" value="off" /> ${text(pages[name].demo.off)}</label>
            <label><input type="radio" name="demo" value="on" checked /> ${text(pages[name].demo.on)}</label>
          </fieldset>
          ${demos[name]()}
          ${caption}
        </div>`;

export async function render() {
  const big = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  const body = `    <header class="wrap">
${top()}      <div class="hero">
        <div>
          <p class="person"><img src="img/${intro.photo}" ${await size(intro.photo)} alt="Photo of ${text(intro.name)}" /><span><strong>${text(intro.name)}</strong> ${text(intro.role)}</span></p>
          <h1>${text(intro.headline)}</h1>
          <p>${text(intro.line)}</p>
          <p class="actions">
            <a class="main" href="#projects">See my projects</a>
            <a href="${contact.cv}">Download CV</a>
            <a href="${contact.links[0][1]}">GitHub</a>
            <a href="${contact.links[1][1]}">LinkedIn</a>
          </p>
        </div>
        ${demoBox('agent-firewall', '<p>A real test case from <a href="projects/agent-firewall.html">Agent Firewall</a></p>')}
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

`;

  return layout({
    title: `${intro.name}, AI full stack engineer`,
    description: intro.description,
    script: '    <script src="filter.js" defer></script>\n',
    skip: ['projects', 'Skip to projects'],
    body,
  });
}

const point = ([name, what]) => `<li><h3>${text(name)}</h3><p>${text(what)}</p></li>`;

export function renderPage(name) {
  const project = projects.find((one) => one.repo === name);
  const { description, tech: made, more, facts: about, problem, how, results, decisions } = pages[name];
  const up = '../';

  const body = `    <header class="wrap">
${top(up)}      <div class="hero">
        <div>
          <p class="back"><a href="${up}#projects">All projects</a></p>
          <h1>${text(project.name)}</h1>
          <p>${project.line ? `${text(project.line)}. ` : ''}${text(project.text)}</p>
          <p class="actions">
            ${project.demo ? `<a class="main" href="${project.demo}">${text(project.demoLabel)}</a>` : ''}<a${project.demo ? '' : ' class="main"'} href="${repo(name)}">See the code</a>
            ${each(more, ([label, file]) => `<a href="${repo(name)}/blob/main/${file}">${text(label)}</a>`)}
          </p>
        </div>
        ${demoBox(name, `<p>${text(pages[name].demo.caption)}</p>`)}
      </div>
      <dl class="facts">
        ${each(about, ([label, fact]) => `<div><dt>${text(label)}</dt><dd>${text(fact)}</dd></div>`)}
      </dl>
    </header>

    <main class="wrap" id="main">
      <section aria-labelledby="problem">
        <h2 id="problem">${text(problem.title)}</h2>
        <div class="prose">${each(problem.text, (paragraph) => `<p>${text(paragraph)}</p>`)}</div>
        <ul class="points three">
          ${each(problem.points, point)}
        </ul>
      </section>

      <section aria-labelledby="how">
        <h2 id="how">${text(how.title)}</h2>
        <div class="prose"><p>${text(how.text)}</p></div>
        <div class="flow">${flows[name](how.alt)}</div>
        <ol class="points three">
          ${each(how.steps, point)}
        </ol>
      </section>

      <section aria-labelledby="results">
        <h2 id="results">${text(results.title)}</h2>
        <ul class="figures">
          ${each(results.figures, ([figure, label]) => `<li><strong>${text(figure)}</strong> <span>${text(label)}</span></li>`)}
        </ul>
        <div class="measured">
          <table>
            <caption>${text(results.caption)}</caption>
            <thead><tr>${results.columns.map((label) => `<th scope="col">${text(label)}</th>`).join('')}</tr></thead>
            <tbody>
              ${each(results.rows, ([label, ...cells]) => `<tr><th scope="row">${text(label)}</th>${cells.map((cell, i) => `<td${results.looks ? ` class="${results.looks[i]}"` : ''}>${text(cell)}</td>`).join('')}</tr>`)}
            </tbody>
          </table>
          <div>
            <h3>${text(results.heading || 'What was measured')}</h3>
            ${each(results.measured, (paragraph) => `<p>${text(paragraph)}</p>`)}
            <p><a href="${repo(name)}#${results.link ? results.link[1] : 'results'}">${text(results.link ? results.link[0] : 'All results and how to run them')}</a></p>
          </div>
        </div>
      </section>

      <section aria-labelledby="decisions">
        <h2 id="decisions">${text(decisions.title)}</h2>
        <ul class="points">
          ${each(decisions.items, point)}
        </ul>
      </section>

      <section aria-labelledby="built">
        <h2 id="built">Built with</h2>
        ${tech({ tech: made })}
      </section>
    </main>

`;
  return layout({ title: `${project.name}, ${intro.name}`, description, path: `projects/${name}.html`, up, skip: ['main', 'Skip to the project'], body });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await writeFile('index.html', await render());
  await mkdir('projects', { recursive: true });
  for (const name of Object.keys(pages)) await writeFile(`projects/${name}.html`, renderPage(name));
  console.log(`index.html: ${projects.length} projects, ${learning.length} learning projects, ${Object.keys(pages).length} project pages`);
}
