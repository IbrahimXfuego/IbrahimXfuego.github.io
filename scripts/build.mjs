import components from '../components.mjs';
import { mkdir, cp, writeFile, access, rm } from 'node:fs/promises';
import data from '../content.mjs';
import {palettes} from '../themes.mjs';
const selectedTheme=palettes.find(p=>p.id===data.theme);
if (!selectedTheme) throw new Error('Unknown theme: '+data.theme);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p = data.profile;
function href(url) {
  if (!url) return '';
  if (/^(https:\/\/|mailto:)/.test(url) || /^assets\/[\w./-]+$/.test(url)) return esc(url);
  throw new Error(`Unsupported URL: ${url}`);
}
const external = (url, label) => url ? `<a href="${href(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>` : '';
const resume = p.resume ? `<a class="resume-download" href="${href(p.resume)}" download aria-label="Download resume PDF"><span class="resume-file-icon" aria-hidden="true">↓</span><span class="resume-label">Download resume<span class="resume-format">PDF · Robotics & embedded systems</span></span><span class="resume-arrow" aria-hidden="true">↗</span></a>` : '';
const projects = data.projects.filter(x => x.published);
for (const project of projects) if (project.image) await access(new URL(`../${project.image}`, import.meta.url));
if (p.resume) await access(new URL(`../${p.resume}`, import.meta.url));
const projectGroups = [
  { key: 'building', title: 'Currently building', description: 'Active projects. Ideas being developed, tested, and refined.' },
  { key: 'completed', title: 'Completed work', description: 'Built prototypes that inform what comes next.' }
].map(g => ({ ...g, items: projects.filter(p => p.group === g.key) })).filter(g => g.items.length);
const description = 'Ibrahim Mallick — Electronics and Computer Science engineering student with honours in Robotics. Projects in embedded systems, computer vision, and intelligent physical systems.';
function partsPanel(project) {
  const groups = components[project.id];
  if (!groups?.length) throw new Error('Missing components for '+project.id);
  const label = project.id === 'ros-nav' ? 'Simulation components' : 'Components &amp; BOM';
  const tables = groups.map(([stage, rows]) => `<table>
    <caption>${esc(stage)}</caption>
    <thead><tr><th scope="col">Qty</th><th scope="col">Component and role</th></tr></thead>
    <tbody>${rows.map(([qty, name, role]) => `<tr><td>${esc(qty)}</td><td><b>${esc(name)}</b><span>${esc(role)}</span></td></tr>`).join('')}</tbody>
  </table>`).join('');
  return `<details class="parts"><summary>${label} <span aria-hidden="true">+</span></summary>
    ${tables}<a class="parts-download" href="assets/${esc(project.id)}-components.csv" download>Download component list (CSV) ↓</a></details>`;
}

function projectDetails(x) {
  if (!x.timeline) return `<summary>Inside the project <span aria-hidden="true">+</span></summary><ul>${x.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`;
  const labels = {done:'Complete', current:'Latest milestone', next:'Planned'};
  return `<summary>Project timeline · HIL tested <span aria-hidden="true">+</span></summary>
    <ol class="milestones">${x.timeline.map(([phase,title,body])=>`<li class="${phase}" ${phase==='current'?'aria-current="step"':''}>
      <small>${labels[phase]}</small><strong>${esc(title)}</strong><p>${esc(body)}</p></li>`).join('')}</ol>
    <video controls playsinline preload="none" poster="assets/grasp-recent.png" aria-label="Simulated successful and failed grasps" src="${href(x.demoUrl)}"></video>
    <p class="demo-note">A successful hold and a failed grasp. Across 20 logged command pairs and three shapes, 57 of 60 simulated cycles succeeded.</p>
    <div class="project-links">${external(x.model,'Frozen model')}${external('assets/connections.svg','Wiring diagram')}${external('https://inmoov.fr/build-yours/hand-and-forarm-v2/','InMoov design')}</div>`;
}
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="${selectedTheme.colors[0]}"><title>Ibrahim Mallick · Electronics, Code & Robotics</title><meta name="description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:title" content="Ibrahim Mallick · Electronics. Code. Control. Robots."><meta property="og:description" content="${esc(description)}"><meta name="twitter:card" content="summary">${p.siteUrl ? `<link rel="canonical" href="${href(p.siteUrl)}"><meta property="og:url" content="${href(p.siteUrl)}">` : ''}<link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="styles.css"><style id="portfolio-theme">${selectedTheme.css}</style></head>
<body id="home"><a class="skip" href="#main">Skip to content</a>
<header class="header wrap"><a href="#home" class="brand" aria-label="Ibrahim Mallick, home"><span class="monogram">im<span>·</span></span><span class="brand-name">IBRAHIM MALLICK</span></a><nav aria-label="Main navigation"><a href="#projects">Projects</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#contact" class="nav-contact">Let’s talk <span aria-hidden="true">↗</span></a></nav></header>
<main id="main"><section class="hero wrap"><div class="hero-copy">${p.avatar ? `<div class="hero-avatar"><img src="${href(p.avatar)}" alt="${esc(p.avatarAlt)}" width="112" height="112" fetchpriority="high"></div>` : ''}<div class="eyebrow"><span class="status-dot"></span> STUDENT ENGINEER / BUILDER</div><h1>Electronics.<br>Code. Control.<br><span>Robots.</span></h1><p class="intro">I’m Ibrahim Mallick. I build systems that connect <strong>sensing, computation, and motion.</strong></p><p class="hero-detail">Electronics & Computer Science · Honours in Robotics</p><div class="actions"><a class="button primary" href="#projects">Explore my projects <span aria-hidden="true">↘</span></a><a class="button secondary" href="#contact">Get in touch <span aria-hidden="true">↗</span></a></div><a href="#prosthetic" class="currently"><span class="status-dot"></span><span>ON THE WORKBENCH<span class="current-title">TinyML prosthetic hand · In progress <span aria-hidden="true">→</span></span></span></a>${resume ? `<div class="hero-resume">${resume}</div>` : ''}</div><figure class="hero-visual"><div class="visual-top"><span>THE SPACE BETWEEN CODE & THE PHYSICAL WORLD</span><span>+ +</span></div><img src="assets/arm.svg" alt="Illustrative articulated robot arm showing actuation, motion, and control" width="640" height="600" fetchpriority="high"><figcaption><span>ROBOTICS / EMBEDDED / CONTROL</span><span>Concept illustration</span></figcaption></figure></section>
<div class="discipline-bar"><div class="wrap"><span>CURIOUS BY NATURE. HANDS-ON BY CHOICE.</span><span>SENSE <i>→</i> COMPUTE <i>→</i> ACTUATE <i>↺</i></span></div></div>
<section class="section wrap" id="projects"><div class="section-heading"><div><p class="eyebrow">01 / SELECTED WORK</p><h2>From ideas to<br><span>physical systems.</span></h2></div><p>Experiments in sensing, intelligence,<br>and making things move.</p></div>${projectGroups.map(group => `<div class="project-group"><div class="group-heading"><h3>${esc(group.title)}</h3><p>${esc(group.description)}</p></div><div class="project-grid ${group.key === 'completed' ? 'completed-grid' : ''}">${group.items.map(x => `<article class="project" id="${esc(x.id)}"><figure class="project-media"><img src="${href(x.image)}" alt="${esc(x.alt)}" width="760" height="450" loading="lazy"><figcaption>${esc(x.caption)}</figcaption><span class="project-number">${esc(x.number)} /</span></figure><div class="project-body"><div class="project-meta"><span class="eyebrow">${esc(x.category)}</span><span class="badge ${x.featured?'active':''}">${x.featured?'<span class="status-dot"></span>':''}${esc(x.status)}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p>${x.highlight ? `<div class="project-result"><strong>${esc(x.highlight[0])}</strong><div><b>${esc(x.highlight[1])}</b><p>${esc(x.highlight[2])}</p></div></div>` : ''}<div class="tags">${x.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div><details>${projectDetails(x)}</details>${partsPanel(x)}${x.repoUrl||x.demoUrl ? `<div class="project-links">${external(x.repoUrl,'Source code')}${external(x.demoUrl,'View demo')}${external(x.paper,'Preprint')}</div>`:''}</div></article>`).join('')}</div></div>`).join('')}</section>
<section class="about-section" id="about"><div class="section wrap about-grid"><div><p class="eyebrow">02 / THE ENGINEER BEHIND THE WORK</p><h2>I like knowing<br><span>why it works.</span></h2>${p.photo?`<img class="portrait" src="${href(p.photo)}" alt="Ibrahim Mallick" loading="lazy">`:''}<div class="education"><span class="education-icon" aria-hidden="true">⌁</span><div><strong>${esc(p.degree)}</strong><p>${esc(p.institution)} · ${esc(p.university)}</p><p>${esc(p.honours)} · ${esc(p.educationPeriod)}</p><p class="grade"><strong>${esc(p.semesterMean)}</strong> · Semester average (1–6)</p><span class="eyebrow">EXPECTED GRADUATION / ${esc(p.graduation).toUpperCase()}</span></div></div></div><div class="about-copy">${data.about.map(x=>`<p>${esc(x)}</p>`).join('')}<p>Currently, I’m an electronics and control systems intern at a defence startup, getting a closer look at how individual components become integrated systems.</p>${resume?`<div class="text-links">${resume}</div>`:''}</div></div></section>
<section class="section wrap" id="skills"><div class="section-heading"><div><p class="eyebrow">03 / MY TOOLKIT</p><h2>Across the stack.<br><span>Close to the hardware.</span></h2></div><p>Tools I use, concepts I’m exploring,<br>and skills I’m building through projects.</p></div><div class="skills-grid">${data.skills.map(s=>`<article class="skill"><span class="skill-number">${s.number} <span aria-hidden="true">/</span></span><h3>${esc(s.name)}</h3><p class="skill-note">${esc(s.note)}</p><ul>${s.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div></section>
<section class="section wrap experience-section" id="experience"><p class="eyebrow">04 / IN THE FIELD</p><div class="experience"><div><span class="badge active"><span class="status-dot"></span>${esc(data.experience.period)}</span><h2>${esc(data.experience.role)}</h2><p class="company">${esc(data.experience.company)}</p></div><div><p>${esc(data.experience.description)}</p><p class="internship-hands-on">${esc(data.experience.handsOn)}</p><p class="small-label">TOOLS & AREAS OF EXPERIENCE</p><div class="tags">${data.experience.areas.map(a=>`<span>${esc(a)}</span>`).join('')}</div><p class="discretion">Public overview; company and internal project details kept private.</p></div></div></section>
<section class="personal-section"><div class="section wrap"><div class="section-heading"><div><p class="eyebrow">05 / AWAY FROM THE WORKBENCH</p><h2>A little more <span>human.</span></h2></div><p>Outside engineering, there’s a trail to explore,<br>a match to follow, or something new to learn.</p></div><div class="personal-layout">${p.personalPhoto ? `<figure class="personal-photo"><img src="${href(p.personalPhoto)}" alt="${esc(p.personalPhotoAlt)}" width="450" height="800" loading="lazy"><figcaption>Away from the workbench.</figcaption></figure>` : ''}<div class="interests">${data.interests.map(i=>`<article><span class="interest-icon" aria-hidden="true">${esc(i.icon)}</span><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></article>`).join('')}</div></div></div></section>
<section class="section wrap contact" id="contact"><div><p class="eyebrow">06 / MAKE A CONNECTION</p><h2>Good things start<br>with <span>a conversation.</span></h2><p>Robotics, research, an interesting build.<br>I’d love to hear what you’re working on.</p></div><div class="contact-links">${p.email?`<a class="email-link" href="mailto:${esc(p.email)}">${esc(p.email)} <span aria-hidden="true">↗</span></a>`:''}<div class="social-links">${external(p.linkedin,'LinkedIn')}${external(p.instagram,'Instagram')}${external(p.github,'GitHub')}${resume}</div></div></section>
</main><footer class="wrap footer"><span>© ${new Date().getUTCFullYear()} ${esc(p.name)}</span><span>BUILT WITH CURIOSITY & A LITTLE PATIENCE.</span><a href="#home">Back to top <span aria-hidden="true">↑</span></a></footer></body></html>`;
await mkdir('dist', { recursive: true });
// Design review pages are local-only; normal builds must not publish them.
for (const filename of ['compare.html','palette-original.html','palette-cyan.html','palette-coral.html']) {
  await rm(`dist/${filename}`, { force: true });
}
await cp('assets', 'dist/assets', { recursive: true });
for (const project of projects) {
  const rows = components[project.id].flatMap(([stage, items]) => items.map(item => [stage, ...item]));
  rows.unshift(['Stage', 'Quantity', 'Component', 'Role']);
  const csv = rows.map(row => row.map(value => '"' + value.replaceAll('"','""') + '"').join(',')).join('\n');
  await writeFile(`dist/assets/${project.id}-components.csv`, '\uFEFF' + csv + '\n');
}
await cp('styles.css', 'dist/styles.css');
await writeFile('dist/index.html', html);
await writeFile('dist/.nojekyll', '');
console.log(`Built dist/index.html: ${projects.length} published projects; all content rendered as static HTML.`);
