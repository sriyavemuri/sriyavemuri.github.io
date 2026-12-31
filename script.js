/* =========================================================================
   MAIN CONTENT - This is what I edit to add links, projects, education, work.

   A project's `source` sets its color tag: "education" (blue),
   "work" (orange) or "personal" (yellow).
   ========================================================================= */
const LINKS = {
  linkedin: "https://www.linkedin.com/in/sriya-vemuri/",
  github: "https://github.com/sriyavemuri",
  email: "mailto:vemurisriya@gmail.com",
  dashboard: "https://public.tableau.com/views/SpongeBobDialogueAnalysis/SpongeBobDialogueAnalysis",
};

const PROJECTS = [
  /* =========================================================================
    A GUIDE ON VARIABLES USED FOR PROJECT CONSTS
      `id`: how each project is referenced internally (primary key)
      `file`: title of project. how each project is referenced within projects folder frontend
      `source`: changes color tag if project is associated with another experience (person, education, work)
      `date`: how long I worked on project. it is a string that is displayed as is on the frontend
      `tools`: what was used for each project. displayed next to date when you open the project
      `summary`: a few words on what the project is (string)
      `links`: access to project
        `label`: what button says to open project if it is available
          `url`: link to open in mock-browser or actual browser
            `browser`: true if you want to open in mock-browser
        `note`: if project unavailable here is where you mention that. make sure links is empty
   ========================================================================= */
  {
    id: "taxi-ml", file: "Predicting Taxi-Out Times at Newark", source: "personal",
    date: "Dec 2026", tools: "Python, pandas, scikit-learn, LightGBM",
    summary: "I built a model that predicts how long planes taxi before takeoff at Newark, using only what is known when the plane leaves the gate. It lands within 5 minutes for 64% of 21,592 flights it had never seen, and its average error is 37% lower than a 14-day running average.",
    links: [{ label: "Open project", url: "https://github.com/sriyavemuri/predicting-taxi-out-at-ewr" }],
  },
  {
    id: "weather", file: "How Does Bad Weather Disrupt Departures at Newark?", source: "personal",
    date: "Dec 2026 – present", tools: "In progress",
    summary: "I'm studying how thunderstorms, snow, heavy rain, gusts, low visibility and low ceilings affect cancellations, pushback delays and taxi-out times for 2024 departures from Newark.",
    links: [], note: "I will add the link when version 1 is published.",
  },
  {
    id: "spongebob", file: "SpongeBob Dialogue Analysis", source: "personal",
    date: "Dec 2025 – Dec 2026", tools: "Python, Tableau",
    summary: "I built a Python pipeline that scraped and cleaned 12,000 lines of dialogue from 115 episodes. Then I built an interactive Tableau Public dashboard on who talks most, who mentions whom, and how each character talks.",
    links: [{ label: "Open dashboard", url: LINKS.dashboard, browser: true },
            { label: "Open project", url: "https://github.com/sriyavemuri/spongebob-dialogue-analysis" }],
  },
  {
    id: "pipeline", file: "Application Data Pipeline", source: "work",
    date: "Jul 2026 – Present", tools: "Jupyter Notebook, Python, Looker Studio",
    summary: "I made an internal Jupyter Notebook that processes at least 12 semesters of externship applications (2,500+ applicants) in under 2 hours instead of 1 to 2 days. It feeds into an internal Looker Studio dashboard that I designed with a team and helped set up for program leadership.",
    links: [], note: "No public link.",
  },
  {
    id: "phillies", file: "Phillies Retail Analysis", source: "work",
    date: "Jan 2026 – May 2026", tools: "Python, Excel, statistics",
    summary: "I led a team of six through 12 weekly deliverables on a full season of retail sales, establishing KPI baselines and t-tests across stores, departments, categories and brands.",
    links: [], note: "Work not public due to NDA.",
  },
];

const EDUCATION = [
  /* =========================================================================
    A GUIDE ON VARIABLES USED FOR EDUCATION CONSTS
      `id`: how each degree is referenced internally (primary key)
      `file`: title of degree. how each degree is referenced within education folder frontend
      `heading`: title of degree's specific education page when you click on it within the education folder. normally full degree name
      `sub`: subtitle. normally where the degree is from, concentrations if applicable
      `date`: years you were in school for. include GPA here if you want
      `items`: bullet with relevant coursework. leave empty if not needed.
   ========================================================================= */
  { id: "mbs", file: "MBS in Analytics", heading: "Master of Business and Science in Analytics", sub: "Rutgers University", date: "Sep 2025 – (expected) May 2027 || GPA 3.946", items: [
      "Concentration in Data Science and AI",
      "Relevant coursework: Database and Data Warehousing, Fundamentals of Analytics and Discovery Informatics, Business Intelligence with Visual Analytics, Applied Regression Analysis, Introduction to Cloud and Big Data Systems, Basics of AI for Science Professionals, Principles of Accounting and Finance, Market Assessment and Analysis, Science-Based Project Management, Science and Technology Management Capstone, Data-Driven Management (Mini-MBA)",
    ] 
  },
  { id: "bs", file: "BS in Computer Science", heading: "B.S. in Computer Science", sub: "Rutgers University", date: "Sep 2021 – May 2025", items: [
      "Relevant coursework: Principles of Information and Data Management (SQL), Data Management for Data Science (Python, NumPy, pandas, matplotlib), Data Structures, Design and Analysis of Computer Algorithms, Discrete Mathematics I and II, Software Engineering (Agile, MongoDB, REST APIs)",
  ] },
];

const WORK = [
   /* =========================================================================
    A GUIDE ON VARIABLES USED FOR EDUCATION CONSTS
      `id`: how each work experience is referenced internally (primary key)
      `file`: semi-position title. how each work experience is referenced within work folder frontend
      `heading`: title of work experience's specific work page when you click on it within the education folder. normally full position title
      `sub`: subtitle. normally company name
      `date`: years you were at position for. include GPA here if you want
      `items`: bullet with relevant things that you did. leave empty if not needed
   ========================================================================= */
  {
    id: "student-worker", file: "Student Worker", heading: "Student Worker", sub: "Rutgers MBS Externship Exchange", date: "May 2026 – present",
    items: [
      "Built a Python program that processes at least 12 semesters of applications (2,500+ applicants), cutting processing time from 1 to 2 days to under 2 hours.",
      "Brought at least 12 semesters into a Looker Studio dashboard for program leadership, and am currently working on automating future intake.",
      "Grade and support 100+ students each semester (300+ in Fall 2026).",
    ],
  },
  {
    id: "phillies-extern", file: "Phillies Extern", heading: "Retail Analytics Team Lead Extern", sub: "Philadelphia Phillies via Rutgers MBS Externship Exchange", date: "Jan 2026 – May 2026",
    items: [
      "Led a team of six through 12 weekly deliverables (60+ charts across 4 focus areas) and a final presentation to senior data analytics leadership in the Phillies front office.",
      "Cleaned a full season of retail transaction data.",
      "Built KPI baselines and ran t-tests comparing stores, departments, categories and brands.",
      "Earned the competitive MBS Externship Fellowship.",
    ],
  },
];

// Calendar. type: "school" (blue), "chelsea" (royal blue) or "eagles" (midnight green).
// Times are Eastern. Sports dates come from the clubs' published schedules and can move.
const NOW_NOTE = "Working on a project about bad weather and departures at Newark";
const EVENTS = [
  { date: "2027-01-19", title: "Spring classes start", type: "school" },
  { date: "2027-05-11", title: "Graduation!", type: "school" },
];
fetch("events.json", { cache: "no-cache" })
  .then((r) => (r.ok ? r.json() : []))
  .then((games) => EVENTS.push(...games))
  .catch(() => {});

// Browser links. The first 8 show as squares on the browser's start page (like Safari favorites);
// all of them are listed in list_of_browser_links.txt on the desktop. `note` shows only in that file.
// What plays inside the browser: Wikipedia pages, YouTube video links, OpenStreetMap, Tableau Public,
// and any other site that allows embedding (it's tried first).
const BROWSER_LINKS = [
  { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Main_Page", color: "#3A4660", note: "Click any link in an article to keep reading" },
  { label: "SpongeBob dashboard", url: LINKS.dashboard, color: "#E2A800", note: "My Tableau Public dashboard" },
  { label: "Newark Airport map", url: "https://www.openstreetmap.org/#map=14/40.6895/-74.1745", color: "#4E9F6E", note: "OpenStreetMap, where my EWR projects take place" },
  { label: "Newark Airport", url: "https://en.wikipedia.org/wiki/Newark_Liberty_International_Airport", color: "#2F7FC1" },
  { label: "Chelsea F.C.", url: "https://en.wikipedia.org/wiki/Chelsea_F.C.", color: "#1F4FA0" },
  { label: "Philadelphia Eagles", url: "https://en.wikipedia.org/wiki/Philadelphia_Eagles", color: "#004C54" },
  { label: "SpongeBob", url: "https://en.wikipedia.org/wiki/SpongeBob_SquarePants", color: "#E5534B" },
  { label: "My GitHub", url: LINKS.github, color: "#24292F", note: "Opens in a new tab" },
  { label: "Rutgers University", url: "https://en.wikipedia.org/wiki/Rutgers_University", color: "#B3261E" },
  { label: "Data analysis", url: "https://en.wikipedia.org/wiki/Data_analysis", color: "#8E6CC9" },
];

// Sites known to refuse being shown inside another page. These skip the test and open in a new tab.
// Visitors can add to their own copy of this list with the "Always open in a new tab" button.
const KNOWN_BLOCKED = ["google.", "github.com", "linkedin.com", "facebook.com", "instagram.com", "x.com", "twitter.com",
  "reddit.com", "amazon.", "netflix.com", "nytimes.com", "bing.com", "duckduckgo.com", "tiktok.com"];

// View > Try a font. `pixel` is the font for titles, labels and menus. The first one is the site's default.
// To change the default for good, add the font file to fonts/ and update @font-face and --pixel in style.css.
const FONTS = [
  { name: "Jersey 20" },                       // the site's font, stored in fonts/
  { name: "Pixelify Sans", family: "Pixelify+Sans:wght@400;600;700" },
  { name: "Silkscreen", family: "Silkscreen:wght@400;700" },
  { name: "VT323", family: "VT323" },
  { name: "Tiny5", family: "Tiny5" },
];

/* =========================================================================
   RECRUITER VIEW - the one-screen summary recruiters see. Keep it short.
   `projects` lists PROJECTS ids, in the order to show them.
   Share sriyavemuri.github.io/?recruiter to send people straight here.
   ========================================================================= */
const RECRUITER = {
  name: "Sriya Vemuri",
  headline: "Data Analyst",
  pitch: "I turn messy data into decisions people can act on. I'm looking for full-time analyst roles.",
  facts: [
    "M.B.S in Analytics (Data Science and AI), Rutgers – May 2027 – GPA 3.946",
    "B.S. in Computer Science, Rutgers – May 2025",
    "Based in New Jersey but open to relocate within the US",
    "Authorized to work in the US, no sponsorship needed"
  ],
  highlights: [
    "Built a machine learning model that predicts taxi-out times at Newark within 5 minutes for 64% of 21,592 unseen flights.",
    "Led a team of six through 12 weekly deliverables for the Philadelphia Phillies, ending in a presentation to front-office analytics leadership.",
    "Built a Python pipeline that cut internal application processing from 1 to 2 days to under 2 hours (2,500+ applicants, ≥ 12 semesters).",
    "Published an interactive Tableau Public dashboard built on 12,000 lines of scraped and cleaned data that I gathered.",
  ],
  skills: ["SQL", "Python (pandas, scikit-learn)", "Excel", "Tableau", "Looker Studio", "R", "Regression and t-tests", "Jupyter"],
  projects: ["taxi-ml", "weather", "phillies", "pipeline", "spongebob"],
};

// Messages app. Web3Forms access key to personal email. While it's empty, "Send" opens the visitor's email app instead.
const MESSAGE_KEY = "b3ff51bf-f820-4a4b-8c77-b26da5d32d53";

/* =========================================================================
   Helper functions
   ========================================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k === "html") n.innerHTML = v;
    else if (k === "on") Object.entries(v).forEach(([ev, fn]) => n.addEventListener(ev, fn));
    else n.setAttribute(k, v);
  }
  kids.flat().forEach((k) => k != null && n.append(k));
  return n;
};
const TAG = { education: "Education", work: "Work experience", personal: "Personal" };
let mode = null;   // "recruiter", "guest", or null while the login screen is up
const isSmall = () => matchMedia("(max-width: 760px)").matches;
const rand = (n) => Math.floor(Math.random() * n);
const safeGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } };

/* =========================================================================
   Pixel icons (8x8 grids)
   ========================================================================= */
const FOLDER = ["00000000", "11100000", "12211111", "13333331", "13333331", "13333331", "11111111", "00000000"];
const ICONS = {
  folder: FOLDER, "folder-edu": FOLDER, "folder-work": FOLDER, "folder-proj": FOLDER, "folder-games": FOLDER,
  doc:      ["01111100", "01222110", "01222211", "01333321", "01222221", "01333321", "01111111", "00000000"],
  pdf:      ["01111100", "01222110", "01222211", "01333321", "01222221", "01111111", "01111111", "00000000"],
  calendar: ["11111111", "11111111", "12222221", "12323231", "12222221", "12323221", "11111111", "00000000"],
  messages: ["01111110", "12222221", "12222221", "12222221", "01222210", "00122100", "00010000", "00000000"],
  snake:    ["00000000", "01111110", "12122211", "11122331", "12122331", "01111110", "00000000", "00000000"],
  maze:     ["11111111", "12000001", "11011101", "10010001", "10111011", "10000031", "11111111", "00000000"],
  bricks:   ["11221133", "11221133", "00000000", "33112211", "33112211", "00000000", "00022200", "00000000"],
  globe:    ["00111100", "01232310", "12323231", "13232321", "12323231", "01232310", "00111100", "00000000"],
  trash:    ["00111100", "11111111", "01222210", "01232310", "01232310", "01232310", "00111100", "00000000"],
  linkedin: ["11111111", "12111111", "11111111", "12122211", "12121121", "12121121", "11111111", "00000000"],
  github:   ["11111111", "11211211", "12111121", "12111121", "11211211", "11111111", "11111111", "00000000"],
  briefcase: ["00111100", "00100100", "11111111", "12222221", "13333331", "12222221", "11111111", "00000000"],
  person:   ["00111100", "01222210", "01222210", "00111100", "01333310", "13333331", "13333331", "00000000"],
  mail:     ["11111111", "11222211", "12111121", "12122121", "12122221", "12111111", "11222221", "11111111"],
};
const ICON_COLORS = {
  folder: ["#3A6EA5", "#5FA8E8", "#8CC6F7"],
  "folder-edu": ["#1F5F96", "#2F7FC1", "#7FBDEB"], "folder-work": ["#9A5F05", "#E08E0B", "#FFC46B"],
  "folder-proj": ["#2F6B47", "#4E9F6E", "#8FD1A6"], "folder-games": ["#5B3F8C", "#8E6CC9", "#C6B2EE"],
  doc: ["#3A4660", "#FFFFFF", "#C9D3E0"], pdf: ["#B3261E", "#FFFFFF", "#F2B8B5"],
  calendar: ["#D9534F", "#FFFFFF", "#3A4660"], messages: ["#2E9E5B", "#7CDB9F", "#FFFFFF"],
  snake: ["#2A2F3A", "#7CFC8A", "#E5534B"], maze: ["#3A4660", "#FFD84D", "#F2F4F7"], bricks: ["#E5534B", "#4BA3E5", "#FFD84D"],
  globe: ["#1F5F96", "#4E9F6E", "#7FC4F5"], trash: ["#4A5060", "#C9CDD4", "#8A919E"],
  linkedin: ["#0A66C2", "#FFFFFF", "#FFFFFF"], github: ["#24292F", "#FFFFFF", "#FFFFFF"], mail: ["#C97A06", "#FFFFFF", "#FFFFFF"],
  briefcase: ["#1d2433", "#C98E4F", "#8A5A2B"], person: ["#1d2433", "#FFD8A8", "#4BA3E5"],
};
function pixelIcon(name) {
  const rows = ICONS[name] || ICONS.doc, cols = ICON_COLORS[name] || ICON_COLORS.doc;
  let r = "";
  rows.forEach((row, y) => [...row].forEach((c, x) => { if (c !== "0") r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${cols[+c - 1]}"/>`; }));
  return `<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}

/* =========================================================================
   Apps
   ========================================================================= */
const APPS = {
  help:      { title: "Help.txt", icon: "doc", render: () => renderHelp(), w: 500 },
  about:     { title: "About Ramble OS", icon: "doc", render: () => renderAbout(), w: 420 },
  resume:    { title: "Resume.pdf", icon: "pdf", render: () => renderResume(), w: 680, h: 640 },
  projects:  { title: "Projects", icon: "folder-proj", legend: true, w: 560,
               render: () => renderFolder(PROJECTS.map((p) => ({ app: `project:${p.id}`, label: p.file, icon: "doc", tag: p.source }))) },
  education: { title: "Education", icon: "folder-edu", w: 460,
               render: () => renderFolder(EDUCATION.map((e) => ({ app: `edu:${e.id}`, label: e.file, icon: "doc", tag: "education" }))) },
  work:      { title: "Work Experience", icon: "folder-work", w: 460,
               render: () => renderFolder(WORK.map((w) => ({ app: `work:${w.id}`, label: w.file, icon: "doc", tag: "work" }))) },
  calendar:  { title: "Calendar", icon: "calendar", render: renderCalendar, w: 780, h: 580 },
  messages:  { title: "Messages", icon: "messages", render: renderMessages, w: 460 },
  browser:   { title: "Browser", icon: "globe", render: renderBrowser, w: 800, h: 560 },
  links:     { title: "list_of_browser_links.txt", icon: "doc", render: () => renderLinkList(), w: 460 },
  games:     { title: "Games", icon: "folder-games", w: 440,
               render: () => renderFolder([{ app: "maze", label: "Tug to the Plane", icon: "maze" }, { app: "bricks", label: "Brick Breaker", icon: "bricks" }, { app: "snake", label: "Snake", icon: "snake" }]) },
  maze:      { title: "Tug to the Plane", icon: "maze", render: renderMaze, w: 460 },
  bricks:    { title: "Brick Breaker", icon: "bricks", render: renderBricks, w: 460 },
  snake:     { title: "Snake", icon: "snake", render: renderSnake, w: 360 },
  trash:     { title: "Trash", icon: "trash", render: () => renderTrash(), w: 420 },
};

// Desktop icons fill top to bottom, then the next column, in this order:
// documents, then folders, then apps, then links. Trash sits on its own in the corner.
const DESKTOP = [
  { app: "help", label: "Help.txt" }, { app: "resume", label: "Resume.pdf" }, { app: "links", label: "list_of_browser_links.txt" },
  { app: "projects", label: "Projects" }, { app: "education", label: "Education" }, { app: "work", label: "Work Experience" }, { app: "games", label: "Games" },
  { app: "calendar", label: "Calendar" }, { app: "messages", label: "Messages" }, { app: "browser", label: "Browser" },
  { link: LINKS.linkedin, label: "LinkedIn", icon: "linkedin" }, { link: LINKS.github, label: "GitHub", icon: "github" }, { link: LINKS.email, label: "Email", icon: "mail" },
];
const DESKTOP_CORNER = { app: "trash", label: "Trash" };
const DOCK = [
  { app: "projects", label: "Projects" }, { app: "education", label: "Education" }, { app: "work", label: "Work Experience" },
  { app: "resume", label: "Resume" }, { app: "calendar", label: "Calendar" }, { app: "messages", label: "Messages" },
  { app: "browser", label: "Browser" }, { sep: true },
  { link: LINKS.linkedin, label: "LinkedIn", icon: "linkedin" }, { link: LINKS.github, label: "GitHub", icon: "github" },
  { link: LINKS.email, label: "Email", icon: "mail" }, { sep: true }, { app: "trash", label: "Trash" },
];

/* =========================================================================
   Desktop, dock and menu
   ========================================================================= */
const iconFor = (item) => item.icon || APPS[item.app]?.icon || "doc";
function launcher(item, cls) {
  const inner = [el("span", { class: "icon-img", html: pixelIcon(iconFor(item)) }), el("span", { class: "icon-label", text: item.label.replace(/_/g, "_\u200b") })];
  if (item.link) return el("a", { class: cls, href: item.link, target: item.link.startsWith("mailto") ? null : "_blank", rel: "noopener", "aria-label": item.label }, inner);
  return el("button", { class: cls, "data-open": item.app, "aria-label": `Open ${item.label}` }, inner);
}
DESKTOP.forEach((it) => $("#icons").append(el("li", {}, launcher(it, "desk-icon"))));
$("#desktop").append(el("div", { class: "desk-corner" }, launcher(DESKTOP_CORNER, "desk-icon")));
DOCK.forEach((it) => $("#dock").append(it.sep ? el("span", { class: "dock-sep" }) : launcher(it, "dock-icon")));

// Menu bar dropdowns (Ramble OS, File, View)
const closeMenus = () => document.querySelectorAll(".menu").forEach((m) => { $(".menu-pop", m).hidden = true; $(".menu-btn", m).setAttribute("aria-expanded", "false"); });
document.querySelectorAll(".menu-btn").forEach((btn) => btn.addEventListener("click", () => {
  const pop = btn.nextElementSibling, open = pop.hidden;
  closeMenus();
  pop.hidden = !open; btn.setAttribute("aria-expanded", String(open));
}));
document.addEventListener("click", (e) => {
  const opener = e.target.closest("[data-open]");
  if (opener) { closeMenus(); if (mode !== "guest") setMode("guest"); openApp(opener.dataset.open); }
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (action === "close-all") { closeMenus(); [...windows.keys()].forEach(closeWindow); }
  if (action === "phone-view") { closeMenus(); phoneView(); }
  if (action === "mode-recruiter") { closeMenus(); setMode("recruiter"); }
  if (action === "mode-guest") { closeMenus(); setMode("guest"); }
  if (action === "logout") { closeMenus(); logOut(); }
  if (!e.target.closest(".menu")) closeMenus();
});

/* =========================================================================
   Window manager: open, focus, drag, resize, maximize, close
   ========================================================================= */
const windows = new Map();
let zTop = 10, cascade = 0;

function openApp(id) {
  if (windows.has(id)) return focusWindow(windows.get(id));
  const app = resolveApp(id);
  if (!app) return;
  const win = el("section", { class: "win", role: "dialog", "aria-label": app.title, tabindex: "-1" });
  const bar = el("header", { class: "win-bar", on: { dblclick: (e) => { if (!e.target.closest("button")) toggleMax(win); } } },
    el("button", { class: "light red", "aria-label": `Close ${app.title}`, on: { click: () => closeWindow(id) } }),
    el("span", { class: "light yellow", "aria-hidden": "true" }),
    el("button", { class: "light green", "aria-label": "Maximize", on: { click: () => toggleMax(win) } }),
    el("span", { class: "win-title", text: app.title }));
  const body = el("div", { class: "win-body" });
  win.append(bar, body);
  win._cleanup = [];
  body.append(...[].concat(app.render(win)));
  if (app.legend) win.append(legend());
  win.append(el("span", { class: "grip", "aria-hidden": "true" }));

  if (!isSmall()) {
    const d = $("#desktop"), w = Math.min(app.w || 460, d.clientWidth - 40);
    win.style.width = `${w}px`;
    if (app.h) win.style.height = `${Math.min(app.h, d.clientHeight - 30)}px`;
    win.style.left = `${Math.max(16, Math.min(d.clientWidth - w - 16, 250 + cascade * 34))}px`;
    win.style.top = `${Math.max(10, 24 + cascade * 28)}px`;
    cascade = (cascade + 1) % 7;
    makeDraggable(win, bar);
    makeResizable(win, $(".grip", win));
  }
  win.addEventListener("pointerdown", () => focusWindow(win));
  $("#desktop").append(win);
  windows.set(id, win);
  focusWindow(win);
  win.focus({ preventScroll: true });
}

function resolveApp(id) {
  if (APPS[id]) return APPS[id];
  const [kind, key] = id.split(":");
  if (kind === "project") { const p = PROJECTS.find((x) => x.id === key); return p && { title: p.file, render: () => renderProject(p), w: 520 }; }
  if (kind === "edu") { const e = EDUCATION.find((x) => x.id === key); return e && { title: e.file, render: () => renderEntry(e, "education"), w: 480 }; }
  if (kind === "work") { const w = WORK.find((x) => x.id === key); return w && { title: w.file, render: () => renderEntry(w, "work"), w: 520 }; }
  return null;
}
function focusWindow(win) {
  win.style.zIndex = ++zTop;
  document.querySelectorAll(".win").forEach((w) => w.classList.toggle("active", w === win));
}
function closeWindow(id) {
  const win = windows.get(id);
  if (!win) return;
  win._cleanup.forEach((fn) => fn());
  win.remove();
  windows.delete(id);
}
function toggleMax(win) { if (!isSmall()) win.classList.toggle("max"); }
const topWindowId = () => [...windows.entries()].sort((a, b) => b[1].style.zIndex - a[1].style.zIndex)[0]?.[0];
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || mode !== "guest" || document.activeElement?.matches("input, textarea")) return;
  const id = topWindowId();
  if (id) closeWindow(id);
});

function makeDraggable(win, handle) {
  let sx = null, sy, ox, oy;
  handle.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || win.classList.contains("max")) return;
    sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop;
    handle.setPointerCapture(e.pointerId); win.classList.add("dragging");
  });
  handle.addEventListener("pointermove", (e) => {
    if (sx == null) return;
    const d = $("#desktop");
    win.style.left = `${Math.min(Math.max(ox + e.clientX - sx, -win.offsetWidth + 80), d.clientWidth - 80)}px`;
    win.style.top = `${Math.min(Math.max(oy + e.clientY - sy, 0), d.clientHeight - 40)}px`;
  });
  const end = () => { sx = null; win.classList.remove("dragging"); };
  handle.addEventListener("pointerup", end); handle.addEventListener("pointercancel", end);
}
function makeResizable(win, grip) {
  let sx = null, sy, ow, oh;
  grip.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    if (win.classList.contains("max")) return;
    sx = e.clientX; sy = e.clientY; ow = win.offsetWidth; oh = win.offsetHeight;
    grip.setPointerCapture(e.pointerId); win.classList.add("resizing");
  });
  grip.addEventListener("pointermove", (e) => {
    if (sx == null) return;
    win.style.width = `${Math.max(280, ow + e.clientX - sx)}px`;
    win.style.height = `${Math.max(180, oh + e.clientY - sy)}px`;
  });
  const end = () => { sx = null; win.classList.remove("resizing"); };
  grip.addEventListener("pointerup", end); grip.addEventListener("pointercancel", end);
}

/* =========================================================================
   Folders and documents
   ========================================================================= */
const renderFolder = (items) => el("ul", { class: "folder-grid" }, items.map((it) =>
  el("li", {}, el("button", { class: "file", "data-open": it.app },
    el("span", { class: "icon-img", html: pixelIcon(it.icon) }),
    el("span", { class: "file-label" }, it.tag ? el("span", { class: `tag-dot ${it.tag}`, title: TAG[it.tag] }) : null, it.label)))));

const legend = () => el("footer", { class: "win-legend" },
  ["education", "work", "personal"].map((t) => el("span", {}, el("span", { class: `tag-dot ${t}` }), TAG[t])));

const renderProject = (p) => el("article", { class: "doc" },
  el("p", { class: `doc-tag ${p.source}`, text: TAG[p.source] }),
  el("h2", { text: p.file }),
  el("p", { class: "doc-meta", text: `${p.date} · ${p.tools}` }),
  el("p", { text: p.summary }),
  p.note ? el("p", { class: "doc-note", text: p.note }) : null,
  p.links.length ? el("p", { class: "doc-links" }, p.links.map((l) => l.browser
    ? el("button", { class: "btn", text: `${l.label} →`, on: { click: () => browserGo(l.url) } })
    : el("a", { class: "btn", href: l.url, target: "_blank", rel: "noopener", text: `${l.label} ↗` }))) : null);

const renderEntry = (e, tag) => el("article", { class: "doc" },
  el("p", { class: `doc-tag ${tag}`, text: TAG[tag] }),
  el("h2", { text: e.heading }),
  el("p", { class: "doc-sub", text: e.sub }),
  el("p", { class: "doc-meta", text: e.date }),
  e.items.length ? el("ul", { class: "doc-list" }, e.items.map((t) => el("li", { text: t }))) : null);

const renderHelp = () => el("article", { class: "doc help" },
  el("h2", { text: "Welcome to Ramble OS" }),
  el("p", { text: "I'm Sriya Vemuri. I turn messy data into decisions people can act on. I'm finishing my MBS in Analytics at Rutgers in May 2027 and am currently looking for a full-time analyst role." }),
  el("h3", { text: "How to navigate this site" }),
  el("ul", { class: "doc-list" },
    el("li", { text: "Click an icon on the desktop or in the dock to open it." }),
    el("li", { text: "Resume.pdf is my resume that you can download. Projects, Education and Work Experience are folders with a file for each item." }),
    el("li", { text: "Project files have also have colored tags that correspond them to my experiences where applicable." }),
    el("li", { text: "Drag a window by its title bar and resize it from the bottom-right corner. The green button makes it full size." }),
    el("li", { text: "Close a window with the red button or the Escape key on your real-life keyboard." }),
    el("li", { text: "Want to say hi? Send me a Message through the Messages app :)" })),
  el("h3", { text: "There are also some easter eggs on this site!" }),
  el("p", { text: "Check out the calendar, a semi-working browser, a Games folder, and the Trash." }));

const renderAbout = () => el("article", { class: "doc" },
  el("h2", { text: "About Ramble OS" }),
  el("p", { text: "Ramble OS is my portfolio, built to feel like a tiny computer. It's plain HTML, CSS and JavaScript, hosted on GitHub Pages." }),
  el("p", { text: "AI Transparency Claim: I used Claude to help put the styling and parts of the site together. Web design is not a strength of mine by any means. However the ideas and content are all made by me. If you have any questions, please feel free to send a message through the Messages app." }),
  el("p", { text: "Weather comes from Open-Meteo. Fonts are Jersey 20 and Inter. Sports schedule comes from a calendar updated by the Premier League and NFL." }),
  el("p", { class: "doc-links" }, el("a", { class: "btn", href: LINKS.github, target: "_blank", rel: "noopener", text: "See my GitHub ↗" })));

const renderResume = () => [
  el("div", { class: "pdf-bar" },
    el("a", { class: "btn small", href: "resume.pdf", download: "Sriya Vemuri Resume.pdf", text: "Download" }),
    el("a", { class: "btn small", href: "resume.pdf", target: "_blank", rel: "noopener", text: "Open in new tab ↗" })),
  el("iframe", { class: "pdf", src: "resume.pdf#view=FitH", title: "Sriya Vemuri resume" }),
];

const renderLinkList = () => el("article", { class: "doc" },
  el("h2", { text: "Places to visit" }),
  el("p", { text: "Click one to open it in the Browser. Wikipedia pages, YouTube video links, OpenStreetMap and Tableau Public all work inside it. Other sites open in a new tab." }),
  el("ul", { class: "doc-list link-list" }, BROWSER_LINKS.map((l) => el("li", {},
    el("button", { class: "text-link", text: l.label, on: { click: () => browserGo(l.url) } }),
    l.note ? el("span", { class: "link-note", text: ` (${l.note})` }) : null))));

const renderTrash = () => el("article", { class: "doc" },
  el("p", { class: "doc-note", text: "Tip: try the Konami code on the desktop." }));

/* =========================================================================
   Calendar
   ========================================================================= */
const TYPE_LABEL = { school: "School", chelsea: "Chelsea", eagles: "Eagles" };
const nyDateKey = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(d); // YYYY-MM-DD

function renderCalendar(win) {
  const today = nyDateKey(new Date());
  let [y, m] = today.split("-").map(Number); m -= 1;
  const title = el("h2", { class: "cal-title" });
  const grid = el("div", { class: "cal-grid", role: "grid" });
  const detail = el("p", { class: "cal-detail", "aria-live": "polite" });

  function draw() {
    title.textContent = new Date(y, m, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
    grid.replaceChildren(...["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => el("span", { class: "cal-dow", text: d })));
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < first; i++) grid.append(el("span", { class: "cal-day empty" }));
    for (let d = 1; d <= days; d++) {
      const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const evs = EVENTS.filter((e) => e.date === key);
      grid.append(el("button", {
        class: `cal-day${key === today ? " today" : ""}${evs.length ? " has" : ""}`,
        "aria-label": `${key}${evs.length ? `, ${evs.map((e) => e.title).join(", ")}` : ""}`,
        on: { click: () => { detail.textContent = evs.length ? evs.map((e) => `${e.title}${e.time ? ` · ${e.time} ET` : ""}`).join("  |  ") : "Nothing scheduled."; } },
      }, el("span", { class: "cal-num", text: String(d) }), el("span", { class: "cal-dots" }, evs.map((e) => el("span", { class: `ev-dot ${e.type}` })))));
    }
  }
  const nav = el("div", { class: "cal-nav" },
    el("button", { class: "nav-btn", "aria-label": "Previous month", text: "◀", on: { click: () => { m--; if (m < 0) { m = 11; y--; } draw(); } } }),
    title,
    el("button", { class: "nav-btn", "aria-label": "Next month", text: "▶", on: { click: () => { m++; if (m > 11) { m = 0; y++; } draw(); } } }));

  const mins = (t) => { const m = /^(\d+):(\d+) (AM|PM)$/.exec(t || ""); return m ? (m[1] % 12 + (m[3] === "PM" ? 12 : 0)) * 60 + +m[2] : 1440; };
  const upcoming = EVENTS.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date) || mins(a.time) - mins(b.time)).slice(0, 9);
  const side = el("aside", { class: "cal-side" },
    el("h3", { text: "Coming up" }),
    el("ul", { class: "cal-list" }, upcoming.map((e) => el("li", {},
      el("span", { class: `ev-dot ${e.type}` }),
      el("span", {}, el("strong", { text: new Date(`${e.date}T12:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" }) }),
        ` ${e.title}`, e.time ? el("small", { text: ` · ${e.time}` }) : null)))),
    el("p", { class: "cal-now", text: NOW_NOTE }),
    el("p", { class: "cal-key" }, Object.entries(TYPE_LABEL).map(([t, l]) => el("span", {}, el("span", { class: `ev-dot ${t}` }), l))));
  draw();
  return el("div", { class: "cal" }, el("section", { class: "cal-main" }, nav, grid, detail), side);
}

/* =========================================================================
   Messages: visitors write to me
   ========================================================================= */
function renderMessages() {
  const status = el("p", { class: "msg-status", "aria-live": "polite" });
  const form = el("form", { class: "msg-form" },
    el("p", { class: "msg-to" }, el("span", { text: "To:" }), el("span", { class: "msg-chip", text: "Sriya Vemuri" })),
    el("label", {}, "Your name", el("input", { name: "name", required: true, autocomplete: "name" })),
    el("label", {}, "Your email (so I can reply)", el("input", { name: "email", type: "email", required: true, autocomplete: "email" })),
    el("label", {}, "Message", el("textarea", { name: "message", rows: 5, required: true, maxlength: 3000 })),
    el("input", { name: "botcheck", type: "checkbox", class: "hp", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" }),
    el("button", { class: "btn", type: "submit", text: "Send ➤" }),
    status);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return;
    if (!MESSAGE_KEY) {
      const body = `${data.message}\n\n${data.name} (${data.email})`;
      location.href = `${LINKS.email}?subject=${encodeURIComponent(`Hello from Ramble OS: ${data.name}`)}&body=${encodeURIComponent(body)}`;
      status.textContent = "Opening your email app to send it.";
      return;
    }
    status.textContent = "Sending…";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: MESSAGE_KEY, subject: `Ramble OS message from ${data.name}`, from_name: "Ramble OS", name: data.name, email: data.email, message: data.message }),
      });
      const out = await res.json();
      if (!out.success) throw new Error(out.message);
      form.reset();
      status.textContent = "Sent! Thanks for reaching out. I'll reply soon.";
    } catch {
      status.textContent = "That didn't send. You can email me at vemurisriya@gmail.com instead.";
    }
  });
  return form;
}

/* =========================================================================
   Browser. Wikipedia is read through its public API and drawn here; YouTube,
   OpenStreetMap and Tableau Public use their official embeds. Any other site
   is tried inside the window, except the ones in KNOWN_BLOCKED (or that a
   visitor marked), which open in a new tab.
   ========================================================================= */
const WIKI = "https://en.wikipedia.org/wiki/";
let browserApi = null;

// Work out what kind of page an address is.
function browserRoute(raw) {
  let u = raw.trim();
  if (!u) return null;
  if (!/^https?:\/\//i.test(u)) {
    if (/^[^\s]+\.[a-z]{2,}(\/.*)?$/i.test(u)) u = `https://${u}`;
    else return { kind: "wiki", title: u, url: WIKI + encodeURIComponent(u.replace(/ /g, "_")) };   // plain words search Wikipedia
  }
  let url;
  try { url = new URL(u); } catch { return null; }
  const host = url.hostname.replace(/^www\.|^m\./, "");

  if (/(^|\.)wikipedia\.(org|com)$/.test(host)) {
    const title = url.pathname.startsWith("/wiki/") ? decodeURIComponent(url.pathname.slice(6)) : url.searchParams.get("search") || "Main_Page";
    return { kind: "wiki", title, url: WIKI + encodeURIComponent(title.replace(/ /g, "_")) };
  }
  if (host === "youtu.be" || host.endsWith("youtube.com")) {
    const id = host === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v") || (url.pathname.match(/^\/(shorts|embed)\/([\w-]+)/) || [])[2];
    if (id) return { kind: "frame", url: u, src: `https://www.youtube-nocookie.com/embed/${id}` };
    return { kind: "tab", url: u, why: "YouTube's home page can't be shown here, but a video link can." };
  }
  if (host.endsWith("openstreetmap.org")) {
    const m = (url.hash.match(/map=([\d.]+)\/(-?[\d.]+)\/(-?[\d.]+)/) || []);
    const [z, lat, lon] = m.length ? [Number(m[1]), Number(m[2]), Number(m[3])] : [12, 40.6895, -74.1745];
    const dx = 360 / 2 ** z * 1.5, dy = dx * 0.55;
    return { kind: "frame", url: u, src: `https://www.openstreetmap.org/export/embed.html?bbox=${lon - dx},${lat - dy},${lon + dx},${lat + dy}&layer=mapnik&marker=${lat},${lon}` };
  }
  if (host === "public.tableau.com" && url.pathname.startsWith("/views/")) {
    return { kind: "frame", url: u, src: u.includes(":embed") ? u : `${u}${u.includes("?") ? "&" : "?"}:showVizHome=no&:embed=true` };
  }
  if (KNOWN_BLOCKED.some((d) => host.includes(d)) || blockedByVisitor().includes(host)) {
    return { kind: "tab", url: u, why: `${host} doesn't allow being shown inside other pages` };
  }
  // Anything else: try it inside the window. Browsers don't tell a page when a site refuses to be
  // embedded, so the notice bar offers a new tab if the page comes up blank.
  return { kind: "frame", url: u, src: u.replace(/^http:/i, "https:"), host, tryIt: true };
}
const BLOCK_KEY = "browser-blocked";
const blockedByVisitor = () => { try { return JSON.parse(safeGet(BLOCK_KEY) || "[]"); } catch { return []; } };
const rememberBlocked = (host) => safeSet(BLOCK_KEY, JSON.stringify([...new Set([...blockedByVisitor(), host])]));

function renderBrowser(win) {
  const input = el("input", { class: "url", "aria-label": "Address", placeholder: "Search Wikipedia or type an address", autocomplete: "off", spellcheck: "false" });
  const view = el("div", { class: "page-view" });
  const notice = el("p", { class: "frame-notice" });
  const hist = ["start"]; let pos = 0;

  const startPage = () => el("div", { class: "start-page" },
    el("h2", { text: "Favorites" }),
    el("ul", { class: "fav-grid" }, BROWSER_LINKS.slice(0, 8).map((l) => el("li", {},
      el("button", { class: "fav", on: { click: () => go(l.url) } },
        el("span", { class: "fav-tile", style: `background:${l.color || "#3A4660"}`, text: l.label.replace(/^My /, "").slice(0, 1) }),
        el("span", { class: "fav-label", text: l.label }))))),
    el("p", { class: "start-tip" }, el("strong", { text: "Tip: " }), "Type words to search Wikipedia, or paste a YouTube video, OpenStreetMap or Tableau Public link. More ideas are in list_of_browser_links.txt."));

  async function wikiPage(title, entry) {
    view.replaceChildren(el("p", { class: "reader-msg", text: "Loading…" }));
    const api = (q) => fetch(`https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&${q}`).then((r) => r.json());
    try {
      let data = await api(`action=parse&prop=text&redirects=1&disableeditsection=1&disabletoc=1&page=${encodeURIComponent(title)}`);
      if (data.error) {     // no article with that exact name, so search for one
        const found = await api(`action=query&list=search&srlimit=1&srsearch=${encodeURIComponent(title.replace(/_/g, " "))}`);
        const hit = found.query?.search?.[0]?.title;
        if (!hit) { view.replaceChildren(el("p", { class: "reader-msg", text: `No Wikipedia article found for "${title.replace(/_/g, " ")}".` })); return; }
        data = await api(`action=parse&prop=text&redirects=1&disableeditsection=1&disabletoc=1&page=${encodeURIComponent(hit)}`);
      }
      if (hist[pos] !== entry) return;            // the visitor moved on while this loaded
      const realTitle = data.parse.title;
      hist[pos] = WIKI + encodeURIComponent(realTitle.replace(/ /g, "_")); input.value = hist[pos];
      const doc = new DOMParser().parseFromString(data.parse.text, "text/html");
      doc.querySelectorAll("script, style, link, meta, iframe, .mw-editsection, .navbox, .navbox-styles, .metadata, .mw-empty-elt, .noprint").forEach((n) => n.remove());
      doc.querySelectorAll("*").forEach((n) => [...n.attributes].forEach((a) => { if (a.name.startsWith("on")) n.removeAttribute(a.name); }));
      doc.querySelectorAll("img").forEach((img) => {
        ["src", "srcset"].forEach((k) => { const v = img.getAttribute(k); if (v) img.setAttribute(k, v.replace(/(^|\s)\/\//g, "$1https://")); });
        img.loading = "lazy";
      });
      doc.querySelectorAll("a[href]").forEach((a) => {
        const h = a.getAttribute("href");
        if (h.startsWith("#")) return;
        if (h.startsWith("/wiki/") && !/^\/wiki\/(File|Special|Help|Template|Category|Wikipedia|Portal|Talk):/.test(h)) { a.dataset.wiki = h.slice(6).split("#")[0]; a.href = `https://en.wikipedia.org${h}`; return; }
        a.href = h.startsWith("//") ? `https:${h}` : h.startsWith("/") ? `https://en.wikipedia.org${h}` : h;
        a.target = "_blank"; a.rel = "noopener";
      });
      view.replaceChildren(el("article", { class: "wiki" }, el("h1", { text: realTitle }), ...doc.body.childNodes));
      view.scrollTop = 0;
      notice.replaceChildren("From Wikipedia, shared under CC BY-SA. ", el("a", { href: hist[pos], target: "_blank", rel: "noopener", text: "Open on wikipedia.org ↗" }));
    } catch {
      view.replaceChildren(el("p", { class: "reader-msg", text: "Couldn't reach Wikipedia. Check your connection and press ⟳." }));
    }
  }

  function show() {
    const entry = hist[pos];
    notice.replaceChildren();
    if (entry === "start") { input.value = ""; view.replaceChildren(startPage()); return; }
    const r = browserRoute(entry);
    input.value = r.url;
    if (r.kind === "wiki") return wikiPage(r.title, entry);
    view.replaceChildren(el("iframe", { class: "frame", src: r.src, title: "Browser page", referrerpolicy: "no-referrer-when-downgrade", allow: "fullscreen; encrypted-media; picture-in-picture", allowfullscreen: "" }));
    if (r.tryIt) notice.replaceChildren(
      "Blank page or \"refused to connect\"? This site blocks embedding. ",
      el("a", { href: r.url, target: "_blank", rel: "noopener", text: "Open in a new tab ↗" }), "  ·  ",
      el("button", { class: "text-link", type: "button", text: "Always open in a new tab", on: { click: () => {
        rememberBlocked(r.host); window.open(r.url, "_blank", "noopener");
        notice.replaceChildren(`Got it. ${r.host} will open in a new tab from now on.`);
      } } }));
  }

  function go(raw) {
    if (raw === "start") { hist.splice(pos + 1); hist.push("start"); pos = hist.length - 1; return show(); }
    const r = browserRoute(raw);
    if (!r) return;
    if (r.kind === "tab") {
      window.open(r.url, "_blank", "noopener");
      notice.replaceChildren(`${r.why}, so it opened in a new tab.`);
      return;
    }
    hist.splice(pos + 1); hist.push(r.url); pos = hist.length - 1;
    show();
  }
  const step = (d) => { if (pos + d >= 0 && pos + d < hist.length) { pos += d; show(); } };

  // Links inside a Wikipedia article stay in the browser
  view.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-wiki]");
    if (a) { e.preventDefault(); go(`${WIKI}${a.dataset.wiki}`); return; }
    const jump = e.target.closest("a[href^='#']");
    if (jump) { e.preventDefault(); view.querySelector(`[id="${CSS.escape(decodeURIComponent(jump.getAttribute("href").slice(1)))}"]`)?.scrollIntoView({ behavior: "smooth" }); }
  });

  const toolbar = el("form", { class: "toolbar", on: { submit: (e) => { e.preventDefault(); go(input.value); } } },
    el("button", { type: "button", class: "nav-btn", "aria-label": "Back", title: "Back", text: "◀", on: { click: () => step(-1) } }),
    el("button", { type: "button", class: "nav-btn", "aria-label": "Forward", title: "Forward", text: "▶", on: { click: () => step(1) } }),
    el("button", { type: "button", class: "nav-btn", "aria-label": "Reload", title: "Reload", text: "⟳", on: { click: show } }),
    el("button", { type: "button", class: "nav-btn", "aria-label": "Start page", title: "Start page", text: "⌂", on: { click: () => go("start") } }),
    input, el("button", { class: "btn small", type: "submit", text: "Go" }));

  browserApi = { go };
  win._cleanup.push(() => { browserApi = null; });
  show();
  return [toolbar, el("div", { class: "frame-wrap" }, view), notice];
}
function browserGo(url) { openApp("browser"); setTimeout(() => browserApi?.go(url), 0); }

/* =========================================================================
   View menu: phone view and font picker
   ========================================================================= */
const inPreview = window.self !== window.top;
if (inPreview) $("#view-menu")?.remove();     // no phone view inside the phone view

function phoneView() {
  if ($(".phone-overlay")) return;
  const close = () => { overlay.remove(); document.removeEventListener("keydown", onKey); };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  const overlay = el("div", { class: "phone-overlay", on: { click: (e) => { if (e.target === overlay) close(); } } },
    el("div", { class: "phone-shell" },
      el("iframe", { class: "phone-screen", src: `${location.pathname}?${mode || ""}`, title: "Ramble OS on a phone" })),
    el("button", { class: "btn", text: "Back to desktop view", on: { click: close } }));
  document.body.append(overlay);
  document.addEventListener("keydown", onKey);
}

function setFont(f) {
  const id = `font-${f.name.replace(/\W/g, "")}`;
  if (f.family && !document.getElementById(id)) document.head.append(el("link", { id, rel: "stylesheet", href: `https://fonts.googleapis.com/css2?family=${f.family}&display=swap` }));
  document.documentElement.style.setProperty("--pixel", `"${f.name}", "Courier New", monospace`);
  document.querySelectorAll(".font-opt").forEach((b) => b.classList.toggle("on", b.dataset.font === f.name));
}
$("#font-options")?.append(...FONTS.map((f, i) => el("button", { class: `font-opt${i ? "" : " on"}`, "data-font": f.name, text: f.name, on: { click: () => setFont(f) } })));

/* =========================================================================
   Games: shared on-screen arrow pad
   ========================================================================= */
const arrowPad = (onDir) => el("div", { class: "pad" },
  [["↑", "up"], ["←", "left"], ["↓", "down"], ["→", "right"]].map(([a, d]) => el("button", { class: "pad-btn", text: a, "aria-label": d, on: { click: () => onDir(d) } })));
const KEY_DIR = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right", W: "up", S: "down", A: "left", D: "right" };
function listenKeys(win, handler) {
  const fn = (e) => { if (mode === "guest" && win.classList.contains("active") && !e.target.matches("input, textarea") && handler(e)) e.preventDefault(); };
  document.addEventListener("keydown", fn);
  win._cleanup.push(() => document.removeEventListener("keydown", fn));
}

/* ---- Tug to the Plane: 20 maze levels ---- */
function seeded(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function makeMaze(n, rnd) {
  // walls[y][x] = {n,e,s,w}; carved with a depth-first search
  const cells = Array.from({ length: n }, () => Array.from({ length: n }, () => ({ n: 1, e: 1, s: 1, w: 1, v: 0 })));
  const stack = [[0, 0]]; cells[0][0].v = 1;
  const dirs = [[0, -1, "n", "s"], [1, 0, "e", "w"], [0, 1, "s", "n"], [-1, 0, "w", "e"]];
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const opts = dirs.filter(([dx, dy]) => cells[y + dy]?.[x + dx] && !cells[y + dy][x + dx].v);
    if (!opts.length) { stack.pop(); continue; }
    const [dx, dy, a, b] = opts[Math.floor(rnd() * opts.length)];
    cells[y][x][a] = 0; cells[y + dy][x + dx][b] = 0; cells[y + dy][x + dx].v = 1;
    stack.push([x + dx, y + dy]);
  }
  return cells;
}
function renderMaze(win) {
  const SIZE = 400;
  const canvas = el("canvas", { class: "game-canvas", width: SIZE, height: SIZE, "aria-label": "Maze. Use the arrow keys to drive the baggage tractor to the plane." });
  const ctx = canvas.getContext("2d");
  const info = el("p", { class: "game-score" });
  const msg = el("p", { class: "game-msg" });
  let unlocked = Math.max(1, Number(safeGet("maze-unlocked") || 1));
  let level = unlocked, maze, n, pos, moves;
  const select = el("select", { class: "level-select", "aria-label": "Level", on: { change: () => load(Number(select.value)) } });
  function fillSelect() { select.replaceChildren(...Array.from({ length: 20 }, (_, i) => el("option", { value: i + 1, text: `Level ${i + 1}`, disabled: i + 1 > unlocked ? "" : null }))); select.value = level; }

  function load(l) {
    level = l; n = 5 + l; maze = makeMaze(n, seeded(l * 7919)); pos = { x: 0, y: 0 }; moves = 0;
    msg.textContent = l === 1 ? "Drive the baggage tractor to the plane at gate B." : `Level ${l}. The airport keeps getting bigger.`;
    fillSelect(); draw();
  }
  function draw() {
    const c = SIZE / n;
    ctx.fillStyle = "#3E4452"; ctx.fillRect(0, 0, SIZE, SIZE);              // tarmac
    ctx.strokeStyle = "#FFD84D"; ctx.lineWidth = Math.max(2, c / 8); ctx.lineCap = "square";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const w = maze[y][x], X = x * c, Y = y * c;
      ctx.beginPath();
      if (w.n) { ctx.moveTo(X, Y); ctx.lineTo(X + c, Y); }
      if (w.w) { ctx.moveTo(X, Y); ctx.lineTo(X, Y + c); }
      if (y === n - 1 && w.s) { ctx.moveTo(X, Y + c); ctx.lineTo(X + c, Y + c); }
      if (x === n - 1 && w.e) { ctx.moveTo(X + c, Y); ctx.lineTo(X + c, Y + c); }
      ctx.stroke();
    }
    drawPlane((n - 1) * c, (n - 1) * c, c);
    drawTractor(pos.x * c, pos.y * c, c);
    info.textContent = `Level ${level} of 20 · Moves ${moves}`;
  }
  function drawTractor(X, Y, c) {
    const p = c / 8;
    ctx.fillStyle = "#F5A623"; ctx.fillRect(X + p * 1.5, Y + p * 2.5, p * 5, p * 2.5);
    ctx.fillStyle = "#9AD0F5"; ctx.fillRect(X + p * 3.5, Y + p * 1.5, p * 2, p * 1.2);
    ctx.fillStyle = "#1d2433"; ctx.fillRect(X + p * 1.5, Y + p * 5, p * 1.6, p * 1.6); ctx.fillRect(X + p * 4.9, Y + p * 5, p * 1.6, p * 1.6);
  }
  function drawPlane(X, Y, c) {
    const p = c / 8;
    ctx.fillStyle = "#F2F4F7"; ctx.fillRect(X + p, Y + p * 3.4, p * 6, p * 1.4);
    ctx.fillRect(X + p * 3, Y + p * 1.6, p * 1.4, p * 5);
    ctx.fillStyle = "#2F7FC1"; ctx.fillRect(X + p, Y + p * 2.4, p, p * 1.2);
  }
  function move(dir) {
    const d = { up: [0, -1, "n"], down: [0, 1, "s"], left: [-1, 0, "w"], right: [1, 0, "e"] }[dir];
    if (!d || maze[pos.y][pos.x][d[2]]) return;
    pos = { x: pos.x + d[0], y: pos.y + d[1] }; moves++;
    draw();
    if (pos.x === n - 1 && pos.y === n - 1) {
      if (level === 20) { msg.textContent = `All 20 gates done in ${moves} moves on the last one. Wheels up!`; return; }
      unlocked = Math.max(unlocked, level + 1); safeSet("maze-unlocked", unlocked);
      msg.textContent = `Made it in ${moves} moves! Loading level ${level + 1}…`;
      setTimeout(() => load(level + 1), 900);
    }
  }
  listenKeys(win, (e) => { const d = KEY_DIR[e.key]; if (d) { move(d); return true; } });
  load(level);
  return el("div", { class: "game" }, el("div", { class: "game-top" }, info, select), canvas, msg, arrowPad(move));
}

/* ---- Brick Breaker: 6 levels ---- */
const BRICK_LEVELS = [
  ["##########", "##########", "##########"],
  ["#.#.#.#.#.", ".#.#.#.#.#", "#.#.#.#.#.", ".#.#.#.#.#"],
  ["....##....", "...####...", "..######..", ".########.", "##########"],
  ["##########", "#........#", "#.######.#", "#.#....#.#", "#.######.#"],
  ["#########.", "########..", "#######...", "######....", "#####....."],
  ["##.####.##", "##.####.##", "..........", "##########", "#.#.##.#.#", "##########"],
];
function renderBricks(win) {
  const W = 400, H = 320;
  const canvas = el("canvas", { class: "game-canvas", width: W, height: H, "aria-label": "Brick breaker. Move the paddle with the mouse or arrow keys." });
  const ctx = canvas.getContext("2d");
  const info = el("p", { class: "game-score" });
  const msg = el("p", { class: "game-msg", text: "Click or press Space to launch." });
  const COLORS = ["#E5534B", "#F5A623", "#FFD84D", "#5FD36E", "#4BA3E5", "#8E6CC9"];
  let level = 0, lives = 3, score = 0, bricks, paddle, ball, running = false, raf = null, keys = {};

  function load(l) {
    level = l;
    const rows = BRICK_LEVELS[l], bw = W / 10, bh = 16;
    bricks = [];
    rows.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === "#") bricks.push({ x: c * bw + 2, y: 40 + r * (bh + 4), w: bw - 4, h: bh, color: COLORS[(r + l) % COLORS.length] }); }));
    resetBall();
  }
  function resetBall() {
    paddle = { x: W / 2 - 40, w: 80, y: H - 18 };
    ball = { x: W / 2, y: H - 30, vx: 2.6 + level * 0.25, vy: -(2.8 + level * 0.3), r: 5 };
    running = false; draw();
  }
  function launch() { if (!running && lives > 0) { running = true; msg.textContent = ""; loop(); } }
  function loop() {
    if (!running) return;
    if (keys.left) paddle.x -= 6; if (keys.right) paddle.x += 6;
    paddle.x = Math.max(0, Math.min(W - paddle.w, paddle.x));
    ball.x += ball.vx; ball.y += ball.vy;
    if (ball.x < ball.r || ball.x > W - ball.r) ball.vx *= -1;
    if (ball.y < ball.r) ball.vy *= -1;
    if (ball.y > paddle.y - ball.r && ball.y < paddle.y + 6 && ball.x > paddle.x && ball.x < paddle.x + paddle.w && ball.vy > 0) {
      const hit = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
      const speed = Math.hypot(ball.vx, ball.vy);
      ball.vx = speed * hit * 0.8; ball.vy = -Math.sqrt(Math.max(1, speed * speed - ball.vx * ball.vx));
    }
    for (const b of bricks) {
      if (!b.hit && ball.x > b.x - ball.r && ball.x < b.x + b.w + ball.r && ball.y > b.y - ball.r && ball.y < b.y + b.h + ball.r) {
        b.hit = true; score += 10; ball.vy *= -1; break;
      }
    }
    if (ball.y > H + 10) {
      lives--;
      if (lives <= 0) { running = false; draw(); msg.textContent = `Game over at level ${level + 1}. Click to try again.`; return; }
      resetBall(); msg.textContent = "Missed! Click or press Space to launch."; return;
    }
    if (bricks.every((b) => b.hit)) {
      running = false;
      if (level === BRICK_LEVELS.length - 1) { draw(); msg.textContent = `You cleared all ${BRICK_LEVELS.length} levels! Score ${score}.`; return; }
      msg.textContent = `Level ${level + 1} cleared! Click for level ${level + 2}.`; load(level + 1); return;
    }
    draw();
    raf = requestAnimationFrame(loop);
  }
  function draw() {
    ctx.fillStyle = "#1d2433"; ctx.fillRect(0, 0, W, H);
    bricks.forEach((b) => { if (!b.hit) { ctx.fillStyle = b.color; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(b.x, b.y, b.w, 3); } });
    ctx.fillStyle = "#F2F4F7"; ctx.fillRect(paddle.x, paddle.y, paddle.w, 8);
    ctx.fillRect(ball.x - ball.r, ball.y - ball.r, ball.r * 2, ball.r * 2);
    info.textContent = `Level ${level + 1} of ${BRICK_LEVELS.length} · Lives ${lives} · Score ${score}`;
  }
  canvas.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); paddle.x = ((e.clientX - r.left) / r.width) * W - paddle.w / 2; if (!running) { ball.x = paddle.x + paddle.w / 2; draw(); } });
  canvas.addEventListener("click", () => { if (lives <= 0) { lives = 3; score = 0; load(0); } launch(); });
  listenKeys(win, (e) => {
    if (e.key === " ") { if (lives <= 0) { lives = 3; score = 0; load(0); } launch(); return true; }
    const d = KEY_DIR[e.key]; if (d === "left" || d === "right") { keys[d] = true; return true; }
  });
  const up = (e) => { const d = KEY_DIR[e.key]; if (d) keys[d] = false; };
  document.addEventListener("keyup", up);
  win._cleanup.push(() => { running = false; cancelAnimationFrame(raf); document.removeEventListener("keyup", up); });
  load(0);
  return el("div", { class: "game" }, info, canvas, msg);
}

/* ---- Snake ---- */
function renderSnake(win) {
  const N = 16, S = 18;
  const canvas = el("canvas", { class: "game-canvas snake", width: N * S, height: N * S, "aria-label": "Snake. Use the arrow keys." });
  const ctx = canvas.getContext("2d");
  const score = el("p", { class: "game-score" });
  const msg = el("p", { class: "game-msg", text: "Press an arrow key (or tap the buttons) to start." });
  let snake, dir, food, timer, best = Number(safeGet("snake-best") || 0), alive = false;
  const V = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
  function reset() { snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }]; dir = V.right; placeFood(); draw(); score.textContent = `Score 0 · Best ${best}`; }
  function placeFood() { do { food = { x: rand(N), y: rand(N) }; } while (snake.some((s) => s.x === food.x && s.y === food.y)); }
  function step() {
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.y < 0 || head.x >= N || head.y >= N || snake.some((s) => s.x === head.x && s.y === head.y)) {
      clearInterval(timer); alive = false; msg.textContent = "Game over. Press an arrow key to play again."; return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) placeFood(); else snake.pop();
    const sc = snake.length - 3;
    if (sc > best) { best = sc; safeSet("snake-best", best); }
    score.textContent = `Score ${sc} · Best ${best}`;
    draw();
  }
  function draw() {
    ctx.fillStyle = "#13261A"; ctx.fillRect(0, 0, N * S, N * S);
    ctx.fillStyle = "#E5534B"; ctx.fillRect(food.x * S + 3, food.y * S + 3, S - 6, S - 6);
    snake.forEach((s, i) => { ctx.fillStyle = i ? "#5FD36E" : "#7CFC8A"; ctx.fillRect(s.x * S + 1, s.y * S + 1, S - 2, S - 2); });
  }
  function turn(d) {
    const v = V[d];
    if (!alive) { reset(); alive = true; msg.textContent = ""; clearInterval(timer); timer = setInterval(step, 120); }
    if (v.x !== -dir.x || v.y !== -dir.y) dir = v;
  }
  listenKeys(win, (e) => { const d = KEY_DIR[e.key]; if (d) { turn(d); return true; } });
  win._cleanup.push(() => clearInterval(timer));
  reset();
  return el("div", { class: "game" }, canvas, score, msg, arrowPad(turn));
}

/* =========================================================================
   Konami code easter egg
   ========================================================================= */
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a", "Enter"];
let kpos = 0;
document.addEventListener("keydown", (e) => {
  if (windows.size && document.querySelector(".win.active canvas")) return;    // don't fire mid-game
  kpos = e.key === KONAMI[kpos] ? kpos + 1 : e.key === KONAMI[0] ? 1 : 0;
  if (kpos === KONAMI.length) { kpos = 0; confetti(); }
});
function confetti() {
  const colors = ["#BFE3FF", "#FFD8A8", "#FFF07A", "#7CFC8A", "#FFA8CB"];
  for (let i = 0; i < 80; i++) {
    const p = el("span", { class: "confetti" });
    p.style.left = `${Math.random() * 100}vw`; p.style.background = colors[i % colors.length];
    p.style.animationDelay = `${Math.random() * .6}s`; p.style.setProperty("--drift", `${(Math.random() - .5) * 200}px`);
    document.body.append(p); setTimeout(() => p.remove(), 3200);
  }
}

/* =========================================================================
   Menu bar clock + weather icon (New York)
   ========================================================================= */
const nyClock = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
const nyClockShort = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });
function tick() { $("#menu-clock").textContent = isSmall() ? nyClockShort.format(new Date()) : nyClock.format(new Date()).replace(",", ""); }   // phones get just the time
matchMedia("(max-width: 760px)").addEventListener("change", tick);
tick(); setInterval(tick, 15000);

const WX_ICONS = {   // 8x8, 1 = main color, 2 = accent
  sun:   { rows: ["00100100", "00011000", "10111101", "01111110", "01111110", "10111101", "00011000", "00100100"], c: ["#FFC83D", "#FFE58A"] },
  moon:  { rows: ["00011100", "00111000", "01110000", "01110000", "01110000", "01111000", "00111110", "00011100"], c: ["#F4E9B0", "#F4E9B0"] },
  cloud: { rows: ["00000000", "00011000", "00111100", "01111110", "11111111", "11111111", "00000000", "00000000"], c: ["#9AA5B2", "#9AA5B2"] },
  rain:  { rows: ["00011000", "00111100", "01111110", "11111111", "00000000", "02020200", "20202000", "00000000"], c: ["#9AA5B2", "#3F8FD9"] },
  snow:  { rows: ["00011000", "00111100", "01111110", "11111111", "00000000", "20202020", "02020200", "00000000"], c: ["#9AA5B2", "#7FBDEB"] },
  storm: { rows: ["00011000", "00111100", "01111110", "11111111", "00022000", "00220000", "00020000", "00000000"], c: ["#6E7886", "#FFC83D"] },
  wind:  { rows: ["00000000", "11111100", "00000010", "11111110", "00000000", "11111000", "00000100", "00000000"], c: ["#5B6478", "#5B6478"] },
  fog:   { rows: ["00000000", "11111110", "00000000", "01111111", "00000000", "11111110", "00000000", "00000000"], c: ["#9AA5B2", "#9AA5B2"] },
};
function wxIcon(kind) {
  const { rows, c } = WX_ICONS[kind];
  let r = "";
  rows.forEach((row, y) => [...row].forEach((v, x) => { if (v !== "0") r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${c[+v - 1]}"/>`; }));
  return `<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
const WORD = { sun: "Clear", moon: "Clear night", cloud: "Cloudy", rain: "Rain", snow: "Snow", storm: "Thunderstorms", wind: "Windy", fog: "Foggy" };
function weatherKind(code, isDay, wind) {
  if (code >= 95) return "storm";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if (code === 45 || code === 48) return "fog";
  if (wind >= 20) return "wind";
  if (code === 3) return "cloud";
  return isDay ? "sun" : "moon";
}
function showWeather(kind, temp) {
  const box = $("#menu-weather");
  box.innerHTML = `${wxIcon(kind)}<span>${temp == null ? "" : `${temp}°F`}</span>`;
  box.title = `New York: ${WORD[kind]}${temp == null ? "" : `, ${temp}°F`}`;
  box.setAttribute("aria-label", box.title);
}
async function loadWeather() {
  const q = new URLSearchParams(location.search).get("weather");     // preview: ?weather=sun|moon|cloud|rain|snow|storm|wind|fog
  if (q && WX_ICONS[q]) return showWeather(q, 41);
  try {
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current=temperature_2m,weather_code,is_day,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FNew_York");
    if (!res.ok) throw new Error(res.status);
    const { current: c } = await res.json();
    showWeather(weatherKind(c.weather_code, c.is_day === 1, c.wind_speed_10m), Math.round(c.temperature_2m));
  } catch {
    $("#menu-weather").replaceChildren();
  }
}
loadWeather(); setInterval(loadWeather, 20 * 60 * 1000);

/* =========================================================================
   Login screen, recruiter view, and switching between users
   ========================================================================= */
const MODE_KEY = "ramble-mode"; // irl default LOL :)
let guestStarted = false;

function renderRecruiter() {
  const r = RECRUITER;
  const projects = r.projects.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  const outLink = (l) => el("a", { class: "btn small", href: l.url, target: "_blank", rel: "noopener", text: `${l.label} ↗` });
  const lines = (list) => el("ul", { class: "rec-lines" }, list.map((x) => el("li", {},
    el("strong", { text: x.heading }), el("span", { text: x.sub }), el("small", { text: x.date }))));
  return el("div", { class: "rec-page" },
    el("header", { class: "rec-card rec-hero" },
      el("p", { class: "rec-kicker", text: "Recruiter view (~ 1-min read)" }),
      el("h1", { text: r.name }),
      el("p", { class: "rec-headline", text: r.headline }),
      el("p", { class: "rec-pitch", text: r.pitch }),
      el("ul", { class: "rec-facts" }, r.facts.map((f) => el("li", { text: f }))),
      el("p", { class: "rec-actions" },
        el("a", { class: "btn", href: "resume.pdf", download: "Sriya Vemuri Resume.pdf", text: "Download Resume ⤓" }),
        el("a", { class: "btn", href: LINKS.email, text: "Email Me ↗" }),
        el("a", { class: "btn", href: LINKS.linkedin, target: "_blank", rel: "noopener", text: "LinkedIn ↗" }),
        el("a", { class: "btn", href: LINKS.github, target: "_blank", rel: "noopener", text: "GitHub ↗" }))),
    el("section", { class: "rec-card" }, el("h2", { text: "Highlights" }),
      el("ul", { class: "doc-list" }, r.highlights.map((h) => el("li", { text: h })))),
    el("section", { class: "rec-card" }, el("h2", { text: "Top projects" }),
      el("div", { class: "rec-projects" }, projects.map((p) => el("article", { class: "rec-proj" },
        el("p", { class: `doc-tag ${p.source}`, text: TAG[p.source] }),
        el("h3", { text: p.file }),
        el("p", { class: "doc-meta", text: `${p.date} · ${p.tools}` }),
        el("p", { text: p.summary }),
        p.links.length ? el("p", { class: "doc-links" }, p.links.map(outLink)) : el("p", { class: "doc-note", text: p.note }))))),
    el("section", { class: "rec-card rec-two" },
      el("div", {}, el("h2", { text: "Experience" }), lines(WORK)),
      el("div", {}, el("h2", { text: "Education" }), lines(EDUCATION))),
    el("section", { class: "rec-card" }, el("h2", { text: "Skills" }),
      el("ul", { class: "rec-skills" }, r.skills.map((s) => el("li", { text: s })))),
    el("footer", { class: "rec-foot" },
      el("p", { text: "Have a few more minutes? The rest of my portfolio is a tiny pixel computer with more of my projects, a calendar, a semi-working browser and games." }),
      el("button", { class: "btn", text: "Explore the full site ↗", on: { click: () => setMode("guest") } })));
}
const recView = el("main", { class: "recruiter-view", "aria-label": "Recruiter summary" });
recView.hidden = true;
document.body.append(recView);

const loginTime = el("p", { class: "login-time" }), loginDate = el("p", { class: "login-date" });
const userTile = (m, name, hint, icon) => el("button", { class: "login-user", on: { click: () => setMode(m) } },
  el("span", { class: "login-avatar", html: pixelIcon(icon) }),
  el("span", { class: "login-name", text: name }),
  el("span", { class: "login-hint", text: hint }));
const loginScreen = el("section", { class: "login", "aria-label": "Choose how to view this site" },
  loginTime, loginDate,
  el("div", { class: "login-box" },
    el("h1", { class: "login-title", text: "❀ Ramble OS" }),
    el("p", { class: "login-sub", text: "Sriya Vemuri's data analytics career portfolio." }),
    el("p", { class: "login-sub", text: "Pick a user to log in." }),
    el("div", { class: "login-users" },
      userTile("recruiter", "Recruiter", "~ 1-min overview", "briefcase"),
      userTile("guest", "Guest", "The full site", "person"))),
  el("p", { class: "login-foot", text: "You can switch users anytime from the top-right corner." }));
loginScreen.hidden = true;
document.body.append(loginScreen);

const nyTime = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });
const nyDate = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long", month: "long", day: "numeric" });
function tickLogin() { loginTime.textContent = nyTime.format(new Date()).replace(/ ?[AP]M/, ""); loginDate.textContent = nyDate.format(new Date()); }
setInterval(() => { if (!loginScreen.hidden) tickLogin(); }, 15000);

function showLogin() {
  mode = null;
  document.body.classList.add("logged-out");
  document.body.classList.remove("mode-recruiter");
  recView.hidden = true;
  tickLogin();
  loginScreen.hidden = false;
  $(".login-user", loginScreen).focus({ preventScroll: true });
}
function logOut() {
  safeSet(MODE_KEY, "");
  [...windows.keys()].forEach(closeWindow);
  guestStarted = false;
  showLogin();
}
// Switch between Recruiter and Guest. Nothing reloads: open windows stay where they were.
function setMode(m) {
  mode = m;
  safeSet(MODE_KEY, m);
  loginScreen.hidden = true;
  document.body.classList.remove("logged-out");
  document.body.classList.toggle("mode-recruiter", m === "recruiter");
  recView.hidden = m !== "recruiter";
  if (m === "recruiter") { if (!recView.firstChild) recView.append(renderRecruiter()); recView.scrollTop = 0; }
  $("#user-name").textContent = m === "recruiter" ? "Recruiter" : "Guest";
  document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("on", b.dataset.mode === m));
  if (m === "guest" && !guestStarted) { guestStarted = true; if (!windows.size) openApp("help"); }
}

// Start: a link like ?recruiter or ?guest skips the login screen; so does a choice made on an earlier visit.
const params = new URLSearchParams(location.search);
const asked = params.has("recruiter") || params.get("mode") === "recruiter" ? "recruiter"
  : params.has("guest") || params.get("mode") === "guest" ? "guest" : null;
const startMode = asked || safeGet(MODE_KEY);
if (startMode === "recruiter" || startMode === "guest") setMode(startMode); else showLogin();
