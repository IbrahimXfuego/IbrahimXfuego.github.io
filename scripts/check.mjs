import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import data from '../content.mjs';
const html = await readFile('dist/index.html', 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size, ids.length, 'Unique anchor IDs');
for (const [,url] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
  assert(url, 'No empty URLs');
  if (url.startsWith('#')) assert(ids.includes(url.slice(1)), `Anchor ${url} exists`);
  else if (!/^(https:\/\/|mailto:)/.test(url)) await access(`dist/${url.split("?")[0]}`);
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
const emg = html.split('id="prosthetic"')[1].split('</article>')[0];
assert.deepEqual([...emg.matchAll(/<a href="[^"]+"[^>]*>([^<]+)/g)].map(m=>m[1].trim()), ['Code','Paper','ML model']);
assert(!emg.includes('<video') && !emg.includes('grasp-demo.mp4'));
const completed = html.split('<h3>Completed work</h3>')[1];
assert(completed && !completed.includes('id="prosthetic"'));
for (const id of ['stabilization','tracking']) {
  const card = completed.split('id="'+id+'"')[1].split('</article>')[0];
  assert(card.includes('Completed prototype') && card.includes('src="assets/'+id+'.mp4"'));
  assert(card.includes('poster="assets/'+id+'.jpg"'));
  await access('dist/assets/'+id+'.jpg');
}
assert(html.includes(data.profile.semesterMean));
assert(!html.includes('class="parts"') && !html.includes('-components.csv'));
assert(html.includes('MPU-6500') && html.includes('Single-IMU Two-Axis Stabilization'));
assert(!/predictive camera|mpu6050/i.test(html));
console.log('Passed portfolio checks, completed prototypes, EMG links and demo assets.');
