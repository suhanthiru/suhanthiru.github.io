// Run from the site root. Only reviewed summaries enter math.js.
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
process.chdir(root);
const stateDir = ".math-sync";
fs.mkdirSync(stateDir, {recursive: true});
const read = file => JSON.parse(fs.readFileSync(file, "utf8"));
const hash = data => createHash("sha256").update(data).digest("hex");
const state = stateDir + "/seen.json";
const pending = stateDir + "/pending.json";
const problems = JSON.parse(fs.readFileSync("math.js", "utf8").replace(/^const MATH = /,"").replace(/;\s*$/, ""));
const snapshot = Date.parse("2026-12-16T16:15:00Z");
const previous = fs.existsSync(state) ? read(state) : {};
const newest = (a,b) => b.at.localeCompare(a.at);

function collect(dir, prefix, out, discovered) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const name = entry.name;
    if (entry.isSymbolicLink() || /^\.|unsent|outreach|email|private|secret|^to-|^prompt\b/i.test(name)) continue;
    const file = path.join(dir, name);
    if (entry.isDirectory()) {
      if (!/^(work|tmp|scratch|third_party|refs|sources|node_modules|__pycache__|vendor|jeong|lean-.*-windows)$/i.test(name))
        collect(file, prefix + name + "/", out, discovered);
    } else if (entry.isFile() && /\.(md|tex|lean|py|rs|js|cpp|c|log|txt|json|csv|pdf)$/i.test(name)) {
      const info = fs.statSync(file);
      if ((!discovered && info.mtimeMs <= snapshot) || info.size > 20000000 || !info.size) continue;
      const key = prefix + name;
      const at = info.mtime.toISOString();
      const old = previous[key];
      if (old?.at === at && old.size === info.size) { out[key] = old; continue; }
      const digest = hash(fs.readFileSync(file));
      if (fs.statSync(file).mtimeMs === info.mtimeMs) out[key] = {at, size:info.size, digest};
    }
  }
}

function scan() {
  const files = {};
  for (const p of problems) {
    const dir = path.join("..", "Math", p.folder);
    if (!fs.lstatSync(dir).isDirectory()) throw Error("Missing research directory for " + p.slug);
    collect(dir, p.slug + "/", files, p.discovered);
  }
  const changes = Object.keys(files).filter(k => previous[k]?.digest !== files[k].digest);
  fs.writeFileSync(pending, JSON.stringify({files, changes}));
  for (const p of problems) {
    const keys = changes.filter(k => k.startsWith(p.slug + "/")).sort((a,b)=>newest(files[a], files[b]));
    if (!keys.length) continue;
    console.log(p.slug, keys.length, "changed files");
    const notes = keys.filter(k => /\.(md|tex|lean)$/i.test(k));
    for (const k of new Set([...notes,...keys.slice(0,5)])) console.log(files[k].at, k);
  }
  if (!changes.length) console.log("No changes");
}

// A timeline note cannot upgrade a claim by itself. The scheduled reviewer
// supplies the scope and evidence after reading the changed source.
function recordResult(p, entry, at) {
  if (!entry.result) return;
  const {status,summary,verification,title,sourceType} = entry.result;
  if (!["active","partial","proposed"].includes(status)) throw Error("Unsupported research status");
  for (const str of [summary,verification,title]) {
    if(typeof str!=="string" || !str.trim() || str.length>620 ||
       /https?:|@|[\\\r\n]|github_pat_|ghp_/i.test(str)) throw Error("Review public result wording");
  }
  if (status==="proposed" && (!/\.(tex|md|pdf|lean)$/i.test(entry.source) ||
      sourceType!=="full-argument" || !/proposed/i.test(title))) throw Error("A proposed solution needs a complete argument and a qualified title");
  const record={status,title,summary,verification,at};
  if(!p.result?.at || p.result.at<=at) p.result={...p.result,...record};
  const update=p.updates.find(u=>u.at===at);
  if(update) update.result=record;
}

function apply() {
  const {files,changes} = read(pending);
  const entries = JSON.parse(fs.readFileSync(0, "utf8"));
  for (const entry of entries) {
    const {source,text,headline}=entry;
    if (!changes.includes(source)) throw Error("Unknown change " + source);
    const p = problems.find(p => source.startsWith(p.slug + "/"));
    const file = path.join("..","Math",p.folder,source.slice(p.slug.length+1));
    if (hash(fs.readFileSync(file)) !== files[source].digest) throw Error("Rescan changed source " + source);
    if (!text?.trim() || text.length > 650 || headline?.length > 120 ||
        /https?:|[\\\/]|@|[\r\n]|ghp_|github_pat_|sk-[\w-]{20}/i.test([text,headline].join(" ")))
      throw Error("Expected a short public summary");
    const at = files[source].at;
    if (!p.updates.some(u => u.text === text || (u.at === at && !u.file)))
      p.updates.push({at,headline,text});
    recordResult(p,entry,at);
    p.updates.sort(newest);
  }
  problems.sort((a,b)=>newest(a.updates[0],b.updates[0]));
  fs.writeFileSync("math.js", "const MATH = " + JSON.stringify(problems,null,2) + ";\n");
  require("./build-math.cjs");
}

function finish() {
  const git = (...args) => execFileSync("git",args,{encoding:"utf8"}).trim();
  if (git("hash-object","math.js") !== git("rev-parse","origin/master:math.js"))
    throw Error("Publish math.js before acknowledging changes");
  fs.writeFileSync(state + ".tmp",JSON.stringify({...previous,...read(pending).files}));
  fs.renameSync(state + ".tmp",state);
}

switch(process.argv[2]) {
  case "scan": scan(); break;
  case "apply": apply(); break;
  case "finish": finish(); break;
  default: throw Error("Use scan, apply, or finish");
}
