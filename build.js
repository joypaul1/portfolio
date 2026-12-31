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

const tags = (stack) => `<ul class="tags" aria-label="Built with">${stack.split(', ').map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
const shot = (name, alt, eager) =>
  `<img src="img/${esc(name)}.webp" alt="${esc(alt)}" width="1200" height="720"${eager ? '' : ' loading="lazy"'}>`;
const links = `<a href="${link(c.github)}">GitHub</a><a href="${link(c.linkedin)}">LinkedIn</a>`;
const shown = c.projects.items.filter((i) => i.show);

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
<meta name="theme-color" content="#4fb3e8">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600&display=swap">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="band top">
  <a class="brand" href="#main">${esc(c.name)}</a>
  <nav aria-label="Sections">
    <a href="#projects">Projects</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
  </nav>
</header>
<main id="main">
<section class="band hero">
  <div>
    <p class="role">${esc(c.role)}</p>
    <h1>${esc(c.headline)}</h1>
    <p class="lead">${esc(c.intro)}</p>
    <p class="actions"><a class="button" href="mailto:${esc(c.email)}">Email me</a>${links}</p>
  </div>
  <div class="stage">
    <div class="window">${shot('gari', 'Gari Mela, a vehicle bidding site', true)}</div>
    <div class="window">${shot('fieldops', 'FieldOps Dispatch, a job board for technicians', true)}</div>
  </div>
</section>
<section class="band" id="projects">
  <h2>${esc(c.projects.heading)}</h2>
  <div class="projects">
${each(shown, (i) => `    <article${i.image ? '' : ' class="plain"'}>${i.image ? `<div class="window">${shot(i.image, i.alt)}</div>` : ''}<div><h3>${esc(i.name)}</h3><p>${esc(i.text)}${i.note ? ` ${esc(i.note)}` : ''}</p>${tags(i.stack)}<p><a class="go" href="${link(i.url)}">${esc(i.link)}<span class="hide">: ${esc(i.name)}</span></a></p></div></article>`)}
  </div>
</section>
<section class="band tint" id="work">
  <h2>${esc(c.work.heading)}</h2>
  <p class="note">${esc(c.work.note)}</p>
  <div class="groups">
${each(c.work.groups, (g) => `    <section><h3>${esc(g.name)}</h3>
${each(g.items, (i) => `      <article>${i.image ? `<a class="zoom" href="img/${esc(i.image)}.webp"><img src="img/${esc(i.image)}.webp" alt="${esc(i.alt)}" width="1200" height="${Number(i.height)}" loading="lazy"></a>` : ''}<h4>${esc(i.name)}</h4><p>${esc(i.text)}</p><p class="stack">${esc(i.stack)}</p></article>`)}
    </section>`)}
  </div>
</section>
<section class="band dark" id="demo">
  <div>
    <h2>Two technicians accept the same job</h2>
    <p class="lead">Without a row lock, both are told yes. Turn the lock off and see what happens.</p>
    <div class="controls" hidden>
      <button type="button" id="run">Accept at the same time</button>
      <label><input type="checkbox" id="lock" checked> Row lock on</label>
    </div>
    <p class="small">A simulation of the rule used in <a href="https://github.com/joypaul1/fieldops-dispatch">FieldOps Dispatch</a>.</p>
  </div>
  <div class="board">
    <div class="lanes">
      <div><h3>Technician A</h3><ol id="lane-a"><li>Locks the job row</li><li>Job is open, so saves</li><li class="good">Gets the job</li></ol></div>
      <div><h3>Technician B</h3><ol id="lane-b"><li>Waits for the row</li><li>Reads it: already taken</li><li class="calm">Is told right away</li></ol></div>
    </div>
    <p class="result" id="result" role="status">One job, one technician.</p>
  </div>
</section>
<section class="band" id="experience">
  <h2>${esc(c.experience.heading)}</h2>
  <div class="jobs">
${each(c.experience.items, (i) => `    <article><p class="dates">${esc(i.dates)}</p><div><h3>${esc(i.role)}</h3><p class="company">${esc(i.company)}</p><p>${esc(i.text)}</p></div></article>`)}
  </div>
  <div class="about">
    <div>
      <h2>${esc(c.skills.heading)}</h2>
${each(c.skills.items, (i) => `      <div class="skill"><h3>${esc(i.name)}</h3>${tags(i.text)}</div>`)}
    </div>
    <div>
      <h2>${esc(c.education.heading)}</h2>
${each(c.education.items, (i) => `      <div class="school"><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p></div>`)}
    </div>
  </div>
</section>
</main>
<footer class="band contact" id="contact">
  <h2>${esc(c.contact.heading)}</h2>
  <p class="lead">${esc(c.contact.text)}</p>
  <p class="actions"><a class="button" href="mailto:${esc(c.email)}">${esc(c.email)}</a>${links}</p>
</footer>
<script src="demo.js" defer></script>
</body>
</html>
`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('src', 'dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log(`Built dist/index.html (${html.length} characters)`);
