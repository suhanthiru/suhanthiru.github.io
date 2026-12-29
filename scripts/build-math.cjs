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
      if (tag === "img" || tag === "source") return "<" + tag + props + ">";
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
const labels = {proposed:"Proposed solution",partial:"Partial result",active:"Active investigation"};
const groups = {proposed:"Proposed solutions",partial:"Partial results",active:"Active investigations"};
const person = {"@type":"Person","@id":origin+"/#person",name:profile.name,alternateName:"Suhan",url:origin+"/",
  sameAs:[...new Set(["https://github.com/suhanthiru",...links.map(l=>l.url).filter(u=>/^https:\/\//.test(u))])],
  knowsAbout:[...new Set(["Mathematics","AI-assisted mathematical research","Lean theorem prover",...MATH.map(p=>p.field)])]};
const pathFor = p => "/math/"+p.slug+"/";
const titles = require("./math-paper-titles.json");
const paperName = r => titles[r.pdf] || r.file.split("/").pop().replace(/\.pdf$/i,"").replace(/[-_]/g," ");
const papers = [];
for(const p of MATH) {
  // Merge publication milestones only for rendering, leaving research logs intact.
  for (const paper of p.hexagon || []) {
    if (!paper.publishedAt) continue;
    p.updates.push({ at: paper.publishedAt, headline: "Published on Hexagon",
      text: paper.title, publication: "https://hexagonmath.org/abs/" + paper.id });
  }
  if (p.hexagon?.length) p.updates.sort((a,b) => Date.parse(b.at) - Date.parse(a.at));
  if(!/^[a-z0-9-]+$/.test(p.slug)) throw Error("Invalid slug");
  p.result ??= {status:"active",title:p.title,summary:p.question,at:p.updates.at(-1).at};
  if(!Object.hasOwn(labels,p.result.status)) throw Error("Invalid research status");
  if(p.pdf) papers.push({p,title:p.result.paper || p.title,pdf:p.pdf});
  for(const r of p.resources||[]) if(r.pdf) papers.push({p,title:paperName(r),pdf:r.pdf});
}
const projects = [...MATH].sort((a,b)=>b.result.at.localeCompare(a.result.at));
const inGroup = id => projects.filter(p=>p.result.status===id);
const stats = el("div",{class:"research-counts"},
  el("a",{href:"/math/",text:MATH.length+" projects"}),
  el("a",{href:"/research/#proposed",text:inGroup("proposed").length+" proposed solutions"}),
  el("a",{href:"/research/#papers",text:papers.length+" PDFs"}));
const shortDate = at=>new Date(at).toLocaleDateString("en-US",{timeZone:"America/New_York",month:"short",day:"numeric",year:"numeric"});
function resultList() {
  const root = el("section", {class:"results"},el("h1",{text:"Research results"}),
    el("p",{class:"meta",text:"By "+profile.name}),
    el("p",{}, profile.name+" presents "+inGroup("proposed").length+" proposed solutions across "+MATH.length+" mathematics projects. These AI-assisted drafts include proofs, computational experiments and Lean formalizations. Each project describes what has been checked."),
    el("div",{class:"jump-links"},el("a",{href:"#record",text:"Chronology"}),...Object.entries(groups).map(([id,name])=>el("a",{href:"#"+id,text:name+" ("+inGroup(id).length+")"})),el("a",{href:"#papers",text:"Papers ("+papers.length+")"})));
  for(const [id,name] of Object.entries(groups)) {
    const section=el("section",{id},el("h2",{text:name}));
    for(const p of inGroup(id)){
      const r=p.result;
      section.append(el("article",{class:"finding",id:p.slug},
        el("div",{class:"meta"},el("time",{datetime:r.at,text:shortDate(r.at)})," · ",p.field),
        el("h3",{},el("a",{href:pathFor(p),text:r.title})),
        el("p",{text:r.summary}),
        el("div",{class:"evidence"},
          p.pdf && el("a",{href:"/"+p.pdf,text:"PDF"}),
          p.sources.Lean && el("a",{href:mathSource(p,p.sources.Lean),text:"Lean"}),
          el("a",{href:pathFor(p)+"#timeline",text:"Timeline"}))));
    }
    root.append(section);
  }
  const record=el("ol",{class:"record"});
  // Only explicitly selected breakthroughs and published papers belong in the global chronology.
  const events=MATH.flatMap(p=>p.updates.filter(u=>u.publication || (u.majorMilestone === true && (u.headline || u.result))).map(u=>({u,p}))).sort((a,b)=>b.u.at.localeCompare(a.u.at));
  for (const {p,u} of events) record.append(el("li",{},el("time",{class:"meta",datetime:u.at,text:shortDate(u.at)}),
    el("div",{},el("a",{href:pathFor(p)+"#event-"+Date.parse(u.at),text:u.headline||u.result.title}),el("div",{class:"meta",text:p.title}))));
  root.append(el("section",{id:"record"},el("h2",{text:"Milestones by date"}),record));
  const list=el("ul",{class:"papers"});
  for(const {p,title,pdf} of papers) list.append(el("li",{},el("a",{href:"/"+pdf,text:title})," ",el("a",{class:"meta",href:pathFor(p),text:"Project"})));
  root.append(el("section",{id:"papers"},el("h2",{text:"Papers and research notes"}),el("p",{class:"meta",text:"Each title opens the PDF. Project pages include source code and verification notes."}),list));
  return root;
}
function meta(name,content){return '<meta name="'+name+'" content="'+escape(content)+'">';}
function citation(p) {
  const fields = {citation_title:p.result.paper || p.result.title,citation_author:profile.name,citation_abstract_html_url:origin+pathFor(p),
    citation_abstract:p.result.summary,citation_keywords:p.field+"; "+p.title};
  if(p.pdf) fields.citation_pdf_url=origin+"/"+p.pdf;
  if(p.result.issued) fields.citation_publication_date=p.result.issued;
  if(p.result.doi) fields.citation_doi=p.result.doi;
  return Object.entries(fields).map(([k,v])=>meta(k,v)).join("\n");
}

function renderMath() {
  const list = el("ul", { class: "math-list" });
  for (const p of MATH) {
    list.append(el("li", {}, el("a", { class: "math-doc", href: "/math/" + p.slug + "/" },
      el("span", { class: "doc-info meta" }, p.field, mathTime(p.updates[0].at, true)),
      el("span", { class: "doc-formula", "aria-hidden": "true", text: p.formula }),
      el("span", { class: "doc-title", text: p.title }),el("span",{class:"doc-status meta",text:labels[p.result.status]}))));
  }
  return el("section", {}, el("h1", { text: "Math" }),
    el("p", { class: "meta" }, "Open problems and research notes, most recently updated first. ",
      el("a",{href:"/research/",text:"Research results"})," · ",el("a", { href: mathRepo, text: "GitHub" })), list);
}
function renderProblem(p) {
  const links = el("div", { class: "math-links" });
  if (p.pdf) links.append(el("a", { href: "/" + p.pdf, text: "Read paper (PDF)" }));
  for (const { id, title } of p.hexagon || []) {
    if (!/^\d{4}\.\d{5}v[1-9]\d*$/.test(id)) throw Error("Invalid Hexagon record");
    links.append(el("a", { href: "https://hexagonmath.org/abs/" + id, title,
      text: p.hexagon.length === 1 ? "View on Hexagon" : "Hexagon · " + id }));
  }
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
  const log = el("section", { class: "research-log", id:"timeline" },
    el("div", { class: "log-intro" }, el("h2", { text: "Research timeline" }),
      el("p", { class: "meta", text: "These entries summarize AI-assisted drafts and experiments. Dates reflect project creation and research file updates. Linked dates open the published source." })));
  const entries = el("div", { class: "log-entries" });
  log.append(entries);
  for (const u of p.updates) {
    entries.append(el("section", { class: "update", id:"event-"+Date.parse(u.at) },
      u.file ? el("a", { href: mathSource(p, u.file), class: "meta", title: u.file }, mathTime(u.at))
        : el("div", { class: "stamp meta" }, mathTime(u.at)),
      el("div", {}, (u.milestone || u.publication) && u.headline && el("h3", { text: u.headline }),
        u.publication ? el("p", {}, el("a", { href: u.publication, text: u.text })) : el("p", { text: u.text }))));
  }
  const animation = "/images/math-animations/" + p.slug;
  const illustration = p.animationAlt && el("picture", { class: "math-illustration" },
    el("source", { media: "(prefers-reduced-motion: reduce)", srcset: animation + ".png" }),
    el("img", { src: animation + ".gif", alt: p.animationAlt, width: 360, height: 240 }));
  return el("article", {}, el("a", { class: "back", href: "/math/", text: "← Math" }),
    el("div", { class: "math-project-heading" },
      el("div", {}, el("h1", { text: p.result.title }),
        el("div", { class: "meta" }, "By "+profile.name+" · ",
          el("a", { href:"/research/#"+p.slug, text:labels[p.result.status] }))),
      illustration),
    el("p",{class:"result-lead",text:p.result.summary}),
    p.result.paper && el("p",{class:"meta"}, "Research draft · ",el("cite",{text:p.result.paper})),
    p.result.verification && el("p",{class:"verification meta",text:p.result.verification}),
    p.awaitingFiles ? null : links,
    el("div", { class: "problem-summary" }, el("p", { class: "question", text: p.question }), el("p", { text: p.history })),
    el("section", { class: "solution" }, el("h2", { text: "What would it change in science?" }),
      el("p", { text: p.impact })),
    p.eli5 && el("section", { class: "math-eli5" }, el("h2", { text: "Explain it like I’m five" }),
      el("p", { text: p.eli5 })), log);
}
const homepage = fs.readFileSync("index.html", "utf8");
const header = homepage.match(/<header>[\s\S]*?<\/header>/)[0]
  .replaceAll('href="#', 'href="/#')
  .replace('id="site-name"></a>', 'id="site-name">' + escape(profile.name) + '</a>')
;
const footer = el("footer", {}, el("span", {text: "© " + new Date().getFullYear() + " " + profile.name}),
  ...links.filter(l => /^https?:/.test(l.url)).map(l => el("a", {href:l.url, rel:"me", text:l.handle || l.platform})));

function writePage(path, title, description, body, schema, extra = "") {
  const active = path === "/research/" ? "research" : "math";
  const url = origin + path;
  const data = { "@context": "https://schema.org", url, ...schema };
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · ${escape(profile.name)}</title>
<meta name="description" content="${escape(description)}">
${extra}
<link rel="canonical" href="${url}">
${homepage.match(/<link rel="preconnect"[\s\S]*?href="\/site.css">/)[0]}
<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>
</head>
<body>
<div class="wrap ${active === "research" ? "results-wrap" : "math-wide"}">
  ${header.replace('data-nav="'+active+'"','aria-current="page"')}
  <main id="view">${body}</main>
  ${footer}
</div>
</body>
</html>
`;
  fs.mkdirSync("." + path, { recursive: true });
  fs.writeFileSync("." + path + "index.html", html);
}

const catalogSchema = { "@type":"CollectionPage",author:person, mainEntity:{"@type":"ItemList",numberOfItems:MATH.length,
  itemListElement:MATH.map((p,i)=>({"@type":"ListItem",position:i+1,url:origin+pathFor(p),name:p.result.title}))}};
const summary=profile.name+"’s AI-assisted mathematics research covers "+MATH.length+" projects, including "+inGroup("proposed").length+" proposed solutions. Explore the results, manuscripts and Lean proofs.";
writePage("/math/","Math",summary,renderMath(),{...catalogSchema,name:"Math"});
writePage("/research/","Research results",summary,resultList(),{...catalogSchema,name:"Research results"});
for(const p of MATH){
  const r=p.result;
  const description=profile.name+" · "+labels[r.status]+". "+r.summary;
  writePage(pathFor(p),r.title,description,renderProblem(p),{
    "@type":"ScholarlyArticle",author:person,headline:r.title,description,abstract:r.summary,
    creativeWorkStatus:labels[r.status],dateModified:p.updates[0].at,about:p.title,keywords:[p.field,p.title],
    ...(r.published?{datePublished:r.published}:{}),
    ...(r.doi?{identifier:"https://doi.org/"+r.doi}:{}),
    hasPart:papers.filter(a=>a.p===p).map(a=>({"@type":"DigitalDocument",name:a.title,url:origin+"/"+a.pdf,encodingFormat:"application/pdf"})),
    ...(p.awaitingFiles?{}:{isBasedOn:mathSource(p)})
  },citation(p));
}
const picks=el("section",{class:"research-picks","aria-labelledby":"research-heading"},
  el("h2",{class:"eyebrow",id:"research-heading",text:"Proposed solutions"}));
for(const p of inGroup("proposed")) picks.append(el("h3",{},el("a",{href:pathFor(p),text:p.result.title.replace(/^A proposed (proof of |counterexample to )/i,"").replace(/^./,c=>c.toUpperCase())})));
picks.append(el("p",{},el("a",{href:"/research/",text:"All research results →"})));
const json=JSON.stringify({"@context":"https://schema.org","@type":"ProfilePage",url:origin+"/",mainEntity:person}).replaceAll("<","\\u003c");
const home=homepage.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,()=>'<script type="application/ld+json">'+json+'</script>')
  .replace(/<meta name="description" content="[^"]*">/,()=>meta("description",summary))
  .replace(/<main id="view">[\s\S]*?<\/main>/,()=>'<main id="view">\n    '+stats+'\n    '+picks+'\n  </main>');
if(home!==homepage)fs.writeFileSync("index.html",home);
const pages=["/","/math/","/research/",...MATH.map(pathFor)];
fs.writeFileSync("sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(path=>"  <url><loc>"+origin+path+"</loc></url>").join("\n")+"\n</urlset>\n");
fs.writeFileSync("robots.txt","User-agent: OAI-SearchBot\nAllow: /\nDisallow: /post/\n\nUser-agent: *\nAllow: /\nDisallow: /post/\n\nSitemap: "+origin+"/sitemap.xml\n");
