// Turns content.json into dist/. No dependencies.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const c = JSON.parse(readFileSync('content.json', 'utf8'));
const esc = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const link = (url) => {
  if (!/^https:\/\//.test(url)) throw new Error(`Link must start with https: ${url}`);
  return esc(url);
};
const each = (items, render) => items.map(render).join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#00463c">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="band top">
  <a class="brand" href="#main">${esc(c.name)}</a>
  <nav aria-label="Sections">
    <a href="#work">Work</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
  </nav>
</header>
<main id="main">
<section class="band hero">
  <div class="cols">
    <div>
      <h1>${esc(c.headline)}</h1>
      <p class="lead">${esc(c.intro)}</p>
      <p class="actions">
        <a class="button" href="mailto:${esc(c.email)}">Email me</a>
        <a href="${link(c.github)}">GitHub</a>
        <a href="${link(c.linkedin)}">LinkedIn</a>
      </p>
    </div>
    <div class="demo" id="demo">
      <h2>Two technicians accept the same job</h2>
      <div class="lanes">
        <div><h3>Technician A</h3><ol id="lane-a"><li>Locks the job row</li><li>Job is open, so saves</li><li class="good">Gets the job</li></ol></div>
        <div><h3>Technician B</h3><ol id="lane-b"><li>Waits for the row</li><li>Reads it: already taken</li><li class="calm">Is told right away</li></ol></div>
      </div>
      <p class="result" id="result" role="status">One job, one technician.</p>
      <div class="controls" hidden>
        <button type="button" id="run">Accept at the same time</button>
        <label><input type="checkbox" id="lock" checked> Row lock on</label>
      </div>
      <p class="small">A simulation of the rule used in <a href="https://github.com/joypaul1/fieldops-dispatch">FieldOps Dispatch</a>.</p>
    </div>
  </div>
</section>
<section class="band" id="work">
  <h2>${esc(c.work.heading)}</h2>
  <p class="note">${esc(c.work.note)}</p>
  <div class="grid">
${each(c.work.items, (i) => `    <article><h3>${esc(i.name)}</h3><p class="stack">${esc(i.stack)}</p><p>${esc(i.text)}</p></article>`)}
  </div>
</section>
<section class="band tint" id="projects">
  <h2>${esc(c.projects.heading)}</h2>
  <div class="rows">
${each(c.projects.items.filter((i) => i.show), (i) => `    <article><div><h3>${esc(i.name)}</h3><p class="stack">${esc(i.stack)}</p></div><div><p>${esc(i.text)}${i.note ? ` ${esc(i.note)}` : ''}</p><p><a href="${link(i.url)}">${esc(i.link)}<span class="hide">: ${esc(i.name)}</span></a></p></div></article>`)}
  </div>
</section>
<section class="band" id="experience">
  <div class="cols even">
    <div>
      <h2>${esc(c.experience.heading)}</h2>
${each(c.experience.items, (i) => `      <article class="job"><p class="stack">${esc(i.dates)}</p><h3>${esc(i.role)}, ${esc(i.company)}</h3><p>${esc(i.text)}</p></article>`)}
    </div>
    <div>
      <h2>${esc(c.skills.heading)}</h2>
      <dl>
${each(c.skills.items, (i) => `        <dt>${esc(i.name)}</dt><dd>${esc(i.text)}</dd>`)}
      </dl>
    </div>
  </div>
</section>
</main>
<footer class="band hero" id="contact">
  <h2>${esc(c.contact.heading)}</h2>
  <p class="lead">${esc(c.contact.text)}</p>
  <p class="actions"><a class="button" href="mailto:${esc(c.email)}">${esc(c.email)}</a><a href="${link(c.github)}">GitHub</a><a href="${link(c.linkedin)}">LinkedIn</a></p>
</footer>
<script src="/demo.js" defer></script>
</body>
</html>
`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('src', 'dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log(`Built dist/index.html (${html.length} characters)`);
