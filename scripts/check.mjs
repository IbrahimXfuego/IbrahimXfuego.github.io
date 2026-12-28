import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import data from '../content.mjs';
const html = await readFile('dist/index.html', 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size, ids.length, 'Unique anchor IDs');
for (const [,url] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
  assert(url, 'No empty URLs');
  if (url.startsWith('#')) assert(ids.includes(url.slice(1)), `Anchor ${url} exists`);
  else if (!/^(https:\/\/|mailto:)/.test(url)) await access(`dist/${url}`);
}
for (const project of data.projects) {
  assert.equal(html.includes(`id="${project.id}"`), project.published, `Publication flag for ${project.id}`);
  if (project.published && project.repoUrl) assert(html.includes(project.repoUrl), 'Configured repository appears');
}
if (!data.projects.some(p=>p.published && p.repoUrl)) assert(!html.includes('Source code'), 'No source buttons for empty repositories');
if (!data.profile.resume) assert(!html.includes('download>'), 'Resume remains hidden until updated');
for (const excluded of ['9.5/10','99.2%','15+ km','mdibrahimmallick8','9004075993']) assert(!html.includes(excluded), `Unconfirmed or private detail excluded: ${excluded}`);
assert(html.includes(`mailto:${data.profile.email}`));
const css = await readFile('dist/styles.css','utf8');
assert(css.includes('prefers-reduced-motion:reduce'));
assert(css.includes(':focus-visible'));
assert(!css.includes('@import'));
assert(!/^\+\./m.test(css), 'No stray patch markers in CSS');
assert.equal(data.projects.find(p=>p.id==='prosthetic').status,'In progress');
assert.equal(data.projects.find(p=>p.id==='ros-nav').group,'completed');
assert(!html.includes('id="vision-estimation"'));
assert(html.includes('Currently building') && html.includes('Completed work'));
assert(html.includes('<style id="portfolio-theme">'), 'Selected palette is included in the static page');
const workflow=await readFile('.github/workflows/deploy.yml','utf8');
assert(workflow.includes('branches: [main]') && workflow.includes('actions/deploy-pages@v4'));
console.log('Passed: assets, anchors, optional links, publication flags, content exclusions, accessibility styles, and Pages workflow.');

assert.equal((html.match(/aria-current="step"/g)||[]).length,1);
assert(html.includes('Hardware-in-the-loop tested') && html.includes('InMoov'));
assert(html.includes('id="stabilization"') && html.includes('assets/grasp-demo.mp4'));

assert(html.includes('40/40 correct final commands') && html.includes(data.profile.semesterMean));

for (const project of data.projects.filter(p => p.published)) {
  const card = html.split(`id="${project.id}"`)[1].split('</article>')[0];
  assert(card.includes('class="parts"') && card.includes('<tbody><tr>'));
  const file = `assets/${project.id}-components.csv`;
  assert(card.includes(file));
  const csv = await readFile('dist/'+file,'utf8');
  assert.equal(csv.trim().split('\n').length-1, (card.match(/<tr><td>/g)||[]).length);
}
assert(!/predictive camera|gimbal|mpu6050/i.test(html));
assert(html.includes('STM32F103C6T6A') && html.includes('MPU-6500'));
