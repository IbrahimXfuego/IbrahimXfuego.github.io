# Ibrahim Mallick — personal portfolio

A small, fully static portfolio with original technical SVG illustrations. No runtime JavaScript, dependencies, backend, database, API keys, or paid services. The generated page works with JavaScript disabled.

## Preview locally

1. Install Node.js 22 or newer from the official Node.js website.
2. Open this folder in a terminal.
3. Run `npm run dev`.
4. Open http://127.0.0.1:4173 in your browser.

The server builds once at startup. After editing, run `npm run build` in another terminal and refresh the browser. Stop the server with Ctrl+C. No `npm install` is needed.

## Edit your information

Open `content.mjs`. It contains profile information, social links, education, projects, skills, experience, and interests. Save the file and rebuild. Appearance is in `styles.css`; page composition is in `scripts/build.mjs`.

- Set `profile.email` to your email. Contact opens the visitor’s email application.
- LinkedIn and Instagram are already configured. Tracking parameters have been removed.
- Leave unavailable links as `''`; the page hides them.
- Add your final website address to `profile.siteUrl` after publication for canonical and social URL metadata.
- All text is escaped when rendered. External URLs must use HTTPS; local media and resume paths must start with `assets/`.

## Replace illustrations or add a portrait

Copy your optimized `.webp`, `.jpg`, or `.png` photos into `assets/`. Aim for project images around 1200 pixels wide and under 250 KB. Update the project’s `image`, descriptive `alt`, and `caption`. The current 760 × 450 illustrations reserve space and scale to any screen.

Set `profile.photo` to a local image path to display an optional About portrait. A clear head-and-shoulders or waist-up photo with natural light and some space around you works well. Photos are optional.

Your provided outdoor photograph is included in the personality section. Change `profile.personalPhoto` and `profile.personalPhotoAlt` to replace it, or clear the path to hide it.

The circular hero profile image uses `profile.avatar` and `profile.avatarAlt`. Replace the asset path to change the picture. Adjust `.hero-avatar img` in `styles.css` to refine the face crop for a different image.

For a video, add its real HTTPS URL to the project’s `demoUrl`; a working demo link then appears. You can link a locally stored `assets/` video too. Keep large videos outside the repository when possible.

The updated resume is included as `assets/mohammed-ibrahim-resume.pdf`. To replace it, copy your approved PDF into `assets/` and set `profile.resume` to its path. The build checks that it exists. The older resume is not published.

## Add projects and GitHub repositories

Copy an existing object inside `projects` in `content.mjs`. Give it a unique `id`, `number`, title, category, status, description, 3–4 factual bullets, tags, image, alt text, and caption. Use `group: 'building'` for active projects or `group: 'completed'` for completed work. Set `published: true` when it is ready.

Set `repoUrl` to a real repository URL, such as your actual `https://github.com/username/repository` URL. A **Source code** link appears automatically. Empty repository URLs display no button. Your profile’s `github` field works the same way. Do not copy example URLs into the live content.

Surveillance/access control, LoRa telemetry, the original pan-tilt tracker, and the human-following robot are in Completed work. The prosthetic hand and vision/estimation tracking upgrade are in Currently building. Future projects can be added without changing the layout.

## Publish free with GitHub Pages

Your GitHub account is **IbrahimXfuego**. The intended repository is **IbrahimXfuego.github.io**.

1. Create a public repository named **YOURUSERNAME.github.io**, replacing YOURUSERNAME with your exact GitHub username.
2. Upload this project’s files and folders to its `main` branch, including `.github/workflows/deploy.yml`. You do not need to upload `dist` or `node_modules`.
3. In the repository, go to **Settings → Pages → Build and deployment → Source**, and choose **GitHub Actions**.
4. Open the **Actions** tab. The “Deploy portfolio to GitHub Pages” workflow builds the site and publishes the `dist` folder. You can also select the workflow and click **Run workflow**.
5. After the workflow succeeds, visit `https://YOURUSERNAME.github.io`.
6. Set `profile.siteUrl` to this real address and commit the change.

Each later push to `main` rebuilds and publishes your updates automatically. You can edit `content.mjs` directly on GitHub and commit the edit, or edit locally and upload/push it. Relative asset paths also support repository subpaths.

## Content review notes

- Latest brief takes priority over the older resume: Ibrahim Mallick; May 2027 graduation; new Gmail contact; GitHub profile IbrahimXfuego, with project repositories pending upload.
- The resume confirms Rizvi College of Engineering, Mumbai University, 2023–2027.
- No CGPA, quantified project results, certificates, or extra project completion claims are published.
- Internship keeps employer and dates private. Confirmed EtherCAT/SOEM, Jetson-to-actuator, SDO/PDO, and SYNC0 experience is included.
- See `ATTRIBUTION.md` for visual sources. Project illustrations are labelled on the page and are not presented as photographs of completed builds.

## Build and quality checks

Run `npm run build` for production. The output is `dist/`. Run `node scripts/check.mjs` after building to verify local links, images, anchor targets, content omissions, and deployment configuration. Browser review should also cover desktop/mobile layout, Tab focus, native project disclosures, and reduced-motion settings.

## Regenerate the resume

The PDF is committed in `assets/`, so GitHub Pages needs no Python installation. To regenerate it locally, install Python and reportlab, then run `npm run resume`. Set `RESUME_PYTHON` to your Python executable if needed. Profile, education, experience, summary, skills, and project `resumeBullets` come from `content.mjs`; PDF formatting is in `scripts/create_resume.py`. Rebuild the website after regenerating the PDF. Review the PDF before publishing changes.

## Compare colours locally

With the preview server running, run `npm run compare`, then open `http://127.0.0.1:4173/compare.html`. Explore the original green, cyan/cobalt, and indigo/coral versions. The main page stays unchanged. These pages are for review only: a normal `npm run build` removes them from `dist`, so the Pages workflow will not publish the comparison.

The selected website palette is **cyan and cobalt**. Set `theme` in `content.mjs` to `cyan`, `original`, or `coral` to change it. Palette definitions are in `themes.mjs`. The production build applies the selected colours to the full site, including technical illustrations, labels, buttons, and the resume download box.

The selected website palette is **cyan and cobalt**. Set `theme` in `content.mjs` to `cyan`, `original`, or `coral` to change it. Palette definitions are in `themes.mjs`. The production build applies the selected colours to the full site, including technical illustrations, labels, buttons, and the resume download box.
