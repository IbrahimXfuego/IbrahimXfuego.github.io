// Visual palettes. Select the main site palette with theme in content.mjs.
export const palettes = [
  {id:'original',name:'Workshop green',tag:'CURRENT',description:'Quiet, grounded, and focused on the engineering.',colors:['#101715','#91d8ba','#e9ede6'], css:''},
  {id:'cyan',name:'Cyan + cobalt',tag:'MORE VIBRANT',description:'Crisp cyan, deep navy, and cobalt details. My pick for a brighter engineering feel.',colors:['#0b1220','#4bdcff','#758bff'],css:`
    :root{--bg:#0b1220;--panel:#111e30;--text:#eef4ff;--muted:#a3b5ce;--line:#293c58;--accent:#4bdcff}
    .hero-visual{background:radial-gradient(ellipse at 55% 45%,#19529f38,transparent 68%)}
    .hero-visual img,.project-media img{filter:hue-rotate(65deg) saturate(1.65)}
    .hero h1>span{color:#4bdcff}.hero-copy>.eyebrow{color:#96aaff}
    .about-section{background:#111c30}.personal-section{background:#121b32}
    .project{background:#101c2d}.completed-grid .project-media{background:#102333}
    .primary,.resume-download{background:#4bdcff;border-color:#8aebff;color:#071b2b}
    .primary:hover,.resume-download:hover{background:#91ebff;color:#071b2b}
    .resume-download .resume-label{color:#071b2b}.resume-download .resume-format{color:#194b60}
    .resume-download .resume-arrow,.resume-download .resume-file-icon{color:#123e59;border-color:#28728d}
    .badge.active{color:#71e5ff;border-color:#346a84;background:#2bc7ff10}
    .tags>span{background:#142b42;border-color:#314b69;color:#b5d9f1}
    .skill li:before{color:#758bff}.skill ul{color:#bccce1}
    .hero-avatar{border-color:#4bdcff;background:#162e49;box-shadow:0 0 0 7px #4bdcff0c}
    .nav-contact,.secondary,.education-icon{border-color:#3b5f83}.education .eyebrow{color:#76dfff}
    .email-link{border-color:#4b8eaa}.personal-photo{border-color:#395a78}
    .personal-photo figcaption{background:linear-gradient(transparent,#0b1220ed)}
    .skill-number span{color:#57688e}.hero-visual figcaption,.visual-top{color:#99accd}
    .group-heading h3{color:#adbcff}.resume-download:focus-visible{outline-color:#b4bfff}
  `},
  {id:'coral',name:'Indigo + coral',tag:'WARMER & EXPRESSIVE',description:'Lavender details and warm coral highlights, with a more personal workshop feel.',colors:['#151225','#ffa580','#bba5ff'],css:`
    :root{--bg:#151225;--panel:#201b34;--text:#f5f0ff;--muted:#b7aecb;--line:#3b3150;--accent:#ffa580}
    .hero-visual{background:radial-gradient(ellipse at 55% 45%,#8d57c32a,transparent 68%)}
    .hero-visual img,.project-media img{filter:hue-rotate(170deg) saturate(1.35)}
    .hero h1>span{color:#ffa580}.hero-copy>.eyebrow{color:#bba5ff}
    .about-section{background:#1d1830}.personal-section{background:#251c34}
    .project{background:#1b172c}.completed-grid .project-media{background:#211b31}
    .primary,.resume-download{background:#ffa580;border-color:#ffc5a9;color:#351728}
    .primary:hover,.resume-download:hover{background:#ffc2a4;color:#351728}
    .resume-download .resume-label{color:#351728}.resume-download .resume-format{color:#653b43}
    .resume-download .resume-arrow,.resume-download .resume-file-icon{color:#663746;border-color:#a86467}
    .badge.active{color:#ffc2a5;border-color:#80594d;background:#ffad8010}
    .tags>span{background:#2b2240;border-color:#54416d;color:#d7c4ee}
    .skill li:before{color:#bba5ff}.skill ul{color:#cec3dd}
    .hero-avatar{border-color:#ffa580;background:#38253d;box-shadow:0 0 0 7px #ffa5800d}
    .nav-contact,.secondary,.education-icon{border-color:#6b527d}.education .eyebrow{color:#c4adff}
    .email-link{border-color:#966d87}.personal-photo{border-color:#6c5073}
    .personal-photo figcaption{background:linear-gradient(transparent,#151225ed)}
    .skill-number span{color:#80668a}.hero-visual figcaption,.visual-top{color:#b6a6cf}
    .group-heading h3{color:#c4adff}.resume-download:focus-visible{outline-color:#c4adff}
  `}
];
