// Run from the site root. Optional reviewed matches: node scripts/sync-hexagon.cjs 2612.03858=gradient
const fs = require("node:fs");
const titles = require("./math-paper-titles.json");
const normalize = s => s.normalize("NFKC").toLowerCase().replace(/[\s‐‑–—-]+/gu, " ").trim();

async function publicWorks(request = fetch) {
  const url = new URL("https://hexagonmath.org/api/v1/works");
  url.searchParams.set("author", "Suhanraj Thirumal");
  const works = [], seen = new Set();
  for (;;) {
    const response = await request(url.href, { redirect: "error", signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw Error("Hexagon returned " + response.status);
    const data = await response.json();
    works.push(...data.works);
    if (data.page.has_more === false) return works;
    const cursor = data.page.next_cursor;
    if (!cursor || seen.has(cursor)) throw Error("Invalid Hexagon pagination");
    seen.add(cursor);
    url.searchParams.set("cursor", cursor);
  }
}

function merge(projects, works, overrides = new Map()) {
  const unmatched = new Set();
  for (const work of works) {
    const match = /^https:\/\/hexagonmath\.org\/abs\/(\d{4}\.\d{5})v([1-9]\d*)$/.exec(work.links?.record);
    if (!match || match[1] !== work.identifier || !(Date.parse(work.publishedAt) <= Date.now()) ||
        !work.authors?.some(a => a.orcid === "0009-0000-6586-3171") || !work.title?.trim()) continue;
    const [, key, version] = match;
    const existing = p => p.hexagon?.find(entry => entry.id.split("v")[0] === key);
    const previous = projects.find(existing);
    const slug = overrides.get(key);
    if (slug && previous && previous.slug !== slug) throw Error("Conflicting mapping for " + key);
    const matches = projects.filter(p => [p.title, p.result?.paper,
      ...(p.resources || []).map(r => titles[r.pdf])]
      .some(title => title && normalize(title) === normalize(work.title)));
    const project = previous || (slug ? projects.find(p => p.slug === slug) :
      matches.length === 1 && matches[0]);
    if (!project) {
      unmatched.add(key);
      continue;
    }
    overrides.delete(key);
    const old = existing(project);
    const publishedAt = old?.publishedAt || new Date(work.publishedAt).toISOString();
    const entry = { id: key + "v" + version, title: work.title, publishedAt };
    if (!old) (project.hexagon ??= []).push(entry);
    else if (Number(old.id.split("v")[1]) < Number(version)) Object.assign(old, entry);
    else if (entry.id === old.id) old.publishedAt = publishedAt;
  }
  if (overrides.size) throw Error("Unknown project or unpublished record");
  return [...unmatched];
}

async function main() {
  const overrides = new Map(process.argv.slice(2).map(arg => arg.split("=")));
  const works = await publicWorks();
  const source = fs.readFileSync("math.js", "utf8");
  const projects = JSON.parse(source.replace(/^const MATH = /, "").replace(/;\s*$/, ""));
  const before = JSON.stringify(projects);
  for (const key of merge(projects, works, overrides)) console.warn("Review Hexagon match", key);
  if (before !== JSON.stringify(projects)) {
    fs.writeFileSync("math.js", "const MATH = " + JSON.stringify(projects, null, 2) + ";\n");
    console.log("Updated Hexagon links");
  } else console.log("Hexagon links unchanged");
}

module.exports = { publicWorks, merge };
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
