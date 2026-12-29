// Draws the content from data.js onto the page.
const data = window.PORTFOLIO;

// Light / dark button. Its label names the theme you will switch to.
const root = document.documentElement;
const themeButton = document.getElementById("theme");
const label = () => { themeButton.textContent = root.dataset.theme === "dark" ? "☀ Light" : "☾ Dark"; };
themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  label();
});
label();

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href) {
  const a = el("a", text);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

const put = (id, nodes) => document.getElementById(id).append(...nodes);

put("about-text", data.about.map(t => el("p", t)));

function row(side, ...content) {
  const item = el("article", "", "row");
  const body = el("div");
  body.append(...content);
  item.append(el("p", side, "date"), body);
  return item;
}

put("project-list", data.projects.map(p => {
  const tags = el("p", "", "chips");
  tags.append(...p.tags.map(t => el("span", t)));
  const content = [el("h3", p.title), el("p", p.text), tags];
  if (p.link) content.push(link("View on GitHub ↗", p.link));
  const item = row("Project", ...content);
  if (p.image) {
    const picture = link("", p.image);
    picture.className = "shot";
    const img = el("img");
    img.src = p.image;
    img.alt = p.title + " screenshot";
    img.loading = "lazy";
    picture.append(img);
    item.firstChild.replaceChildren(picture); // picture sits where the "Project" label was
  }
  return item;
}));

put("skill-list", data.skills.map(s => {
  const row = el("div", "", "skill-row");
  const items = el("p", "", "chips");
  items.append(...s.items.map(t => el("span", t)));
  row.append(el("h3", s.group), items);
  return row;
}));

function timeline(entry) {
  const content = [el("h3", entry.role), el("p", entry.place, "place")];
  if (entry.text) content.push(el("p", entry.text));
  if (entry.certificate) content.push(link("View certificate ↗", entry.certificate));
  return row(entry.date, ...content);
}
put("experience-list", data.experience.map(timeline));
put("education-list", data.education.map(timeline));

put("certificate-list", data.certificates.map(c => {
  const li = el("li");
  li.append(link(c.title, c.image), el("span", [c.by, c.date].filter(Boolean).join(" · ")));
  return li;
}));

// Certificate links open the picture in a popup on this page.
const viewer = document.getElementById("viewer");
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="certificates/"], a.shot');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const picture = viewer.querySelector("img");
  picture.src = a.getAttribute("href");
  picture.alt = a.querySelector("img")?.alt || "Certificate";
  viewer.showModal();
});
// A click on the dark area around the picture closes it (Esc works too).
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });

// Projects show the first 3; the button reveals the rest.
for (const id of ["project-list"]) {
  const list = document.getElementById(id);
  const extra = [...list.children].slice(3);
  if (!extra.length) continue;
  const button = el("button", "", "btn more");
  button.type = "button";
  let open = false;
  const update = () => {
    extra.forEach(item => { item.hidden = !open; });
    button.textContent = open ? "Show less" : `Show more (${extra.length})`;
    button.setAttribute("aria-expanded", open);
  };
  button.addEventListener("click", () => { open = !open; update(); });
  list.after(button);
  update();
}

// Highlight the menu entry of the section being read.
const menu = [...document.querySelectorAll("nav a")];
const sections = menu.map(a => document.querySelector(a.getAttribute("href")));
function markSection() {
  let current = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 2) current = menu.length - 1;
  menu.forEach((a, i) => a.classList.toggle("active", i === current));
}
addEventListener("scroll", markSection, { passive: true });
markSection();
