// Run from the site root after editing math.js or the site navigation.
const fs = require("node:fs");
const { profile, links } = require("../content.json");
const MATH = JSON.parse(fs.readFileSync("math.js", "utf8").replace(/^const MATH = /, "").replace(/;\s*$/, ""));
const origin = "https://suhanthiru.github.io";
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");

// Keep the same element builder interface as the site, serializing text safely.
function el(tag, attrs, ...children) {
  const { text, ...attributes } = attrs;
  const props = Object.entries(attributes).map(([k, v]) => ' ' + k + '="' + escape(v) + '"').join("");
  const content = [text, ...children];
  return {
    append(...items) { content.push(...items); },
    toString() {
      const html = content.filter(item => item != null && item !== false)
        .map(item => typeof item === "object" ? String(item) : escape(item)).join("");
      return "<" + tag + props + ">" + html + "</" + tag + ">";
    }
  };
}

const mathRepo = "https://github.com/suhanthiru/Math";
function mathSource(problem, file = "") {
  const type = file.includes(".") ? "blob" : "tree";
  const path = [problem.folder, ...file.split("/")].map(encodeURIComponent).join("/");
  return mathRepo + "/" + type + "/main/" + path;
}
function mathTime(at, short = false) {
  const format = { timeZone: "America/New_York", month: "short", day: "numeric" };
  const date = new Date(at);
  if (!short) format.year = "numeric";
  const day = date.toLocaleDateString("en-US", format);
  const clock = date.toLocaleTimeString("en-US", { timeZone: format.timeZone, hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  return el("time", { class: "meta", datetime: at }, day, !short && el("span", { text: clock }));
}
function renderMath() {
  const list = el("ul", { class: "math-list" });
  for (const p of MATH) {
    list.append(el("li", {}, el("a", { class: "math-doc", href: "/math/" + p.slug + "/" },
      el("span", { class: "doc-info meta" }, p.field, mathTime(p.updates[0].at, true)),
      el("span", { class: "doc-formula", "aria-hidden": "true", text: p.formula }),
      el("span", { class: "doc-title", text: p.title }))));
  }
  return el("section", {}, el("h1", { text: "Math" }),
    el("p", { class: "meta" }, "Open problems and research notes, most recently updated first. ",
      el("a", { href: mathRepo, text: "GitHub" })), list);
}
function renderProblem(p) {
  const links = el("div", { class: "math-links" });
  if (p.pdf) links.append(el("a", { href: "/" + p.pdf, text: "Read paper (PDF)" }));
  for (const [label, file] of Object.entries(p.sources)) {
    const text = label === "LaTeX" ? "LaTeX source" : label;
    links.append(el("a", { href: mathSource(p, file), text }));
  }
  if (!p.awaitingFiles) links.append(el("a", { href: mathSource(p), text: "Project files" }));
  for (const resource of p.resources || []) {
    const name = resource.file.split("/").pop();
    const text = resource.pdf
      ? name.replace(/\.pdf$/i, "").replace(/[-_]/g, " ").replace(/^./, c => c.toUpperCase()) + " (PDF)"
      : "Lean · " + name.replace(/\.lean$/i, "");
    links.append(el("a", { href: resource.pdf ? "/" + resource.pdf : mathSource(p, resource.file), text }));
  }
  const log = el("section", { class: "research-log" },
    el("div", { class: "log-intro" }, el("h2", { text: "Research timeline" }),
      el("p", { class: "meta", text: "These entries summarize AI-assisted drafts and experiments. Dates reflect project creation and research file updates. Linked dates open the published source." })));
  const entries = el("div", { class: "log-entries" });
  log.append(entries);
  for (const u of p.updates) {
    entries.append(el("section", { class: "update" },
      u.file ? el("a", { href: mathSource(p, u.file), class: "meta", title: u.file }, mathTime(u.at))
        : el("div", { class: "stamp meta" }, mathTime(u.at)),
      el("div", {}, u.headline && el("h3", { text: u.headline }), el("p", { text: u.text }))));
  }
  return el("article", {}, el("a", { class: "back", href: "/math/", text: "← Math" }),
    el("h1", { text: p.title }), el("div", { class: "meta", text: "By " + profile.name }), p.awaitingFiles ? null : links,
    el("div", { class: "problem-summary" }, el("p", { class: "question", text: p.question }), el("p", { text: p.history })),
    el("section", { class: "solution" }, el("h2", { text: "What would a solution mean?" }),
      el("div", {}, el("p", { text: p.goal }), el("p", { text: p.impact }))), log);
}
const homepage = fs.readFileSync("index.html", "utf8");
const header = homepage.match(/<header>[\s\S]*?<\/header>/)[0]
  .replaceAll('href="#', 'href="/#')
  .replace('id="site-name"></a>', 'id="site-name">' + escape(profile.name) + '</a>')
  .replace('data-nav="math"', 'aria-current="page"');
const footer = el("footer", {}, el("span", {text: "© " + new Date().getFullYear() + " " + profile.name}),
  ...links.filter(l => /^https?:/.test(l.url)).map(l => el("a", {href:l.url, rel:"me", text:l.handle || l.platform})));

function writePage(path, title, description, body, schema) {
  const url = origin + path;
  const data = { "@context": "https://schema.org", url, ...schema };
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · ${escape(profile.name)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}">
${homepage.match(/<link rel="preconnect"[\s\S]*?href="\/site.css">/)[0]}
<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>
</head>
<body>
<div class="wrap math-wide">
  ${header}
  <main id="view">${body}</main>
  ${footer}
</div>
</body>
</html>
`;
  fs.mkdirSync("." + path, { recursive: true });
  fs.writeFileSync("." + path + "index.html", html);
}

writePage("/math/", "Math", profile.name + "’s research notes, proofs and experiments on open problems in mathematics.",
  renderMath(), { "@type": "CollectionPage", name: "Math" });
for (const p of MATH) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw Error("Invalid math slug");
  writePage("/math/" + p.slug + "/", p.title, p.question + " Research notes by " + profile.name + ".",
    renderProblem(p), {
      "@type": "Article", headline: p.title, description: p.question,
      author: { "@type": "Person", name: profile.name, url: origin + "/" }
    });
}
