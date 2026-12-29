// Extra features: "Ask my portfolio" search and copy email.

// 1. Ask my portfolio. A small retrieval search over data.js, the "R" in RAG.
// It only returns text already on this page; no AI model or server is involved.
(() => {
  const d = window.PORTFOLIO;
  const chunks = [];
  const add = (section, keys, text) => chunks.push({ section, keys, text });
  d.about.forEach(t => add("about", "about who profile background goal", t));
  d.projects.forEach(p => add("projects", "project projects work built " + p.tags.join(" "), p.title + ": " + p.text));
  d.skills.forEach(s => add("skills", "skill skills technology tools language know", s.group + ": " + s.items.join(", ")));
  d.experience.forEach(e => add("experience", "experience internship intern job work company", `${e.role}, ${e.place} (${e.date}). ${e.text}`));
  d.education.forEach(e => add("experience", "education study studies degree university college cgpa", `${e.role}, ${e.place} (${e.date}). ${e.text}`));
  add("certificates", "certificate certificates award achievement course", d.certificates.map(c => c.title).join("; "));
  add("contact", "contact hire reach email phone whatsapp freelance available remote job", "Available for freelance projects and remote jobs. Email, WhatsApp, LinkedIn, GitHub and Fiverr are in the Contact section.");

  const skip = new Set("a an the is are was do does did you your he his i me my of in on to for and or with what which where how can have has any about tell aashir".split(" "));
  const words = t => (t.toLowerCase().match(/[a-z0-9+]+/g) || []).filter(w => !skip.has(w)).map(w => w.length > 3 ? w.replace(/s$/, "") : w);
  const indexed = chunks.map(c => ({ ...c, k: new Set(words(c.keys)), t: new Set(words(c.text)) }));

  const form = document.getElementById("ask-form");
  const input = document.getElementById("ask-input");
  const out = document.getElementById("ask-results");

  function ask(question) {
    const q = [...new Set(words(question))];
    const scored = indexed
      .map(c => ({ c, score: q.reduce((n, w) => n + (c.k.has(w) ? 3 : 0) + (c.t.has(w) ? 1 : 0), 0) }))
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score);
    const best = scored.filter(r => r.score >= scored[0].score / 2).slice(0, 3);
    out.replaceChildren(...best.map(({ c }) => {
      const box = document.createElement("article");
      const text = document.createElement("p");
      text.textContent = c.text;
      const source = document.createElement("a");
      source.href = "#" + c.section;
      source.textContent = "Source: " + c.section + " →";
      box.append(text, source);
      return box;
    }));
    if (!best.length) out.textContent = "Nothing on this page matches that. Try “projects”, “skills” or “experience”.";
  }

  form.addEventListener("submit", e => { e.preventDefault(); ask(input.value); });
  document.querySelectorAll("#ask-examples button").forEach(b =>
    b.addEventListener("click", () => { input.value = b.textContent; ask(b.textContent); }));
})();

// 2. Copy email button.
(() => {
  const button = document.getElementById("copy-email");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      button.textContent = "Copied ✓";
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 2000);
  });
})();
