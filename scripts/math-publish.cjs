// Run plan, review .math-sync/public.json, copy, push Math, then run site.
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { execFileSync } = require("node:child_process");
process.chdir(path.resolve(__dirname, ".."));
const src = "../Math", repo = "../Math-public", manifest = ".math-sync/public.json";
const baseline = "eb213cb198c6ae0ad99835a89b0015e79f2a47bf";
const problems = JSON.parse(fs.readFileSync("math.js","utf8").replace(/^const MATH = /,"").replace(/;\s*$/,""));
const git = (...args) => execFileSync("git",["-C",repo,...args],{encoding:"utf8",maxBuffer:32e6}).trimEnd();
const digest = data => createHash("sha256").update(data).digest("hex");
const ignored = /^\.|^(?:work|tmp|scratch|third_party|refs|sources|node_modules|__pycache__|vendor|jeong|lean-.*-windows|draft|dist-info|cache|build|target|venv|env|downloads|backups?)$|unsent|outreach|email|private|secret|credentials?|password|token|^to-|^prompt\b|correspondence|^letter\b|^message\b/i;
const allowed = /\.(?:md|tex|bib|lean|py|rs|js|mjs|cjs|cpp|hpp|h|c|json|csv|tsv|txt|toml|pdf)$/i;
const folders = [...problems.map(p=>p.folder),"Partial results"];
const safe = key => folders.includes(key.split("/")[0]) && allowed.test(key) &&
  key.split("/").every(part=>part && !ignored.test(part) && !/[:\\\x00-\x1f]/.test(part));
function clean() {
  if (git("remote","get-url","origin") !== "https://github.com/suhanthiru/Math.git" ||
      git("branch","--show-current") !== "main" || git("status","--porcelain") ||
      git("rev-parse","HEAD") !== git("rev-parse","origin/main")) throw Error("Check Math-public checkout");
}
function verifyPath(base,key) {
  if (!safe(key)) throw Error("Invalid publication path");
  let p = base;
  for (const part of key.split("/")) {
    p = path.join(p,part);
    if (fs.existsSync(p) && fs.lstatSync(p).isSymbolicLink()) throw Error("Unexpected link " + p);
  }
  return p;
}
function acceptable(key,bytes) {
  if (/\.pdf$/i.test(key)) return bytes.subarray(0,5).toString()==="%PDF-" &&
    bytes.subarray(-1024).includes("%%EOF") && !/\/(?:JavaScript|EmbeddedFiles|Launch)\b/.test(bytes.toString("latin1"));
  const text = bytes.toString();
  // Python's matrix operator can look like an address in A@np.outer(...).
  const inspected = key.endsWith(".py") ? text.replace(/@(?=(?:[\w.-]+\.)+\w+\(|(?:m|self)\.(?:weights|host)\b)/g, " ") : text;
  return !bytes.includes(0) && !/gh[pousr]_[a-z0-9]{30}|github_pat_|sk-[a-z0-9_-]{25}|BEGIN .*PRIVATE KEY|AKIA[A-Z0-9]{16}|(?:token|password|api_key)\s*[:=]\s*["'][^\s"']{8}|^\s*(?:Dear\s+(?:Prof|Dr)|To: .+@|Subject:|Best regards|Sincerely,)|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|[A-Z]:[\\/]Users[\\/]/im.test(inspected);
}
function plan() {
  clean();
  const files = [], held = [];
  function walk(dir) {
    for (const item of fs.readdirSync(path.join(src,dir),{withFileTypes:true})) {
      const key = dir+"/"+item.name;
      if (item.isSymbolicLink() || ignored.test(item.name)) continue;
      if (item.isDirectory()) { walk(key); continue; }
      if (!item.isFile() || !safe(key)) continue;
      const file = path.join(src,key), stat = fs.statSync(file);
      if (!stat.size || stat.size>20e6 || Date.now()-stat.mtimeMs<90000) continue;
      const target = verifyPath(repo,key);
      if (fs.existsSync(target) && stat.mtimeMs <= Date.parse("2026-12-16T16:15Z") &&
          fs.statSync(target).size===stat.size) continue;
      const data = fs.readFileSync(file);
      if (fs.existsSync(target) && fs.readFileSync(target).equals(data)) continue;
      if (!acceptable(key,data)) { held.push(key); continue; }
      files.push({key,hash:digest(data),size:data.length});
    }
  }
  for (const folder of folders) {
    if (!fs.lstatSync(path.join(src,folder)).isDirectory()) throw Error(folder);
    walk(folder);
  }
  fs.mkdirSync(".math-sync",{recursive:true});
  fs.writeFileSync(manifest,JSON.stringify(files,null,2));
  console.log(files.length,"candidates,",files.reduce((sum,f)=>sum+f.size,0),"bytes. Held:",held);
  for (const f of files) if (/\.(md|pdf|lean|tex)$/i.test(f.key)) console.log(f.key);
}
function copy() {
  clean();
  const files = JSON.parse(fs.readFileSync(manifest));
  if (files.reduce((sum,f)=>sum+f.size,0)>150e6) throw Error("Split large batch");
  const batch = files.map(({key,hash})=>{
    const file = verifyPath(src,key), target = verifyPath(repo,key);
    const data = fs.readFileSync(file);
    if (digest(data)!==hash) { console.log("Deferred active file",key); return null; }
    if (!data.length || data.length>20e6 || !acceptable(key,data))
      throw Error("Review again: "+key);
    return {target,data};
  }).filter(Boolean);
  for (const {target,data} of batch) {
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,data);
  }
  console.log(batch.length,"files copied");
}

const primary = {
  tsp:"../Partial results/TSP-four-thirds.pdf",snark:"../Partial results/Genus-two.pdf",
  efx:"output/pdf/four_agents.pdf",entropy:"output/pdf/T8-note.pdf",
  packing:"output/pdf/packing.pdf",removable:"output/pdf/removable.pdf",
  quantum:"output/pdf/qubit-qutrit-cqc.pdf"
};
function site() {
  clean();
  const tracked = new Set(git("ls-files","-z").split("\0").filter(Boolean));
  const changed = git("diff","--no-renames","--name-only","--diff-filter=AM","-z",baseline,"HEAD")
    .split("\0").filter(key=>safe(key) && tracked.has(key));
  for (const p of problems) {
    const prefix = p.folder+"/";
    if (p.discovered) connectFiles(p,changed.filter(k=>k.startsWith(prefix)).map(k=>k.slice(prefix.length)));
    const main = path.posix.normalize(prefix+(p.mainPaper || primary[p.slug] || "output/pdf/note.pdf"));
    const extras = [];
    const candidates = changed.filter(k=>k.startsWith(prefix));
    if (tracked.has(main)) {
      p.pdf = "papers/"+p.slug+".pdf";
      fs.copyFileSync(verifyPath(repo,main),p.pdf);
    }
    for (const key of candidates) {
      const file = key.slice(prefix.length);
      if (key === main || Object.values(p.sources).includes(file)) continue;
      if (/\.pdf$/i.test(key)) {
        const pdf = "papers/"+p.slug+"-"+digest(key).slice(0,12)+".pdf";
        fs.copyFileSync(verifyPath(repo,key),pdf);
        extras.push({file,pdf});
      } else if (/\.lean$/i.test(key) && !/lakefile\.lean$/i.test(key)) extras.push({file});
    }
    if (extras.length) p.resources = extras;
    else delete p.resources;
    // Link summaries only when the exact dated source has reached GitHub.
    const times = new Set(p.updates.filter(u=>!u.file).map(u=>u.at));
    if (times.size) for (const key of candidates) {
      const local = verifyPath(src,key);
      if (!fs.existsSync(local)) continue;
      const at = fs.statSync(local).mtime.toISOString();
      if (times.has(at) && fs.readFileSync(local).equals(fs.readFileSync(verifyPath(repo,key))))
        for (const u of p.updates) if (u.at===at && !u.file) u.file=key.slice(prefix.length);
    }
  }
  save();
}


function discover() {
  const known = new Set([...folders,"EFX for Four Additive Agents"].map(s=>s.toLowerCase()));
  return fs.readdirSync(src,{withFileTypes:true})
    .filter(d=>d.isDirectory() && !d.isSymbolicLink() && !known.has(d.name.toLowerCase()) &&
      !ignored.test(d.name) && !/^(?:archive|misc|templates?|shared|tools|scripts|data|outputs?|results?|experiments?|logs?|test|temp)$/i.test(d.name))
    .map(d=>d.name);
}

// The scheduled reviewer supplies public prose, never the raw brief or research log.
function addProblems() {
  const candidates = discover();
  const drafts = JSON.parse(fs.readFileSync(0,"utf8").replace(/^\uFEFF/,""));
  if (!Array.isArray(drafts)) throw Error("Expected a list of problem descriptions");
  for (const draft of drafts) {
    const {folder,slug} = draft;
    if (problems.some(p=>p.folder===folder)) continue;
    if (!candidates.includes(folder) || typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
        problems.some(p=>p.slug===slug) || Object.hasOwn(Object.prototype,slug))
      throw Error("Check folder and unique slug: "+slug);
    const p = {folder,slug,sources:{},discovered:true,awaitingFiles:true};
    for (const name of ["title","field","formula","question","history","goal","impact","text"]) {
      const value = draft[name];
      if (typeof value !== "string" || !value.trim() || value.length > 800 ||
          /https?:|@|[\r\n\\]|ghp_|github_pat_|sk-[\w-]{20}/i.test(value)) throw Error("Check public "+name);
      if (name !== "text") p[name] = value.trim();
    }
    const at = fs.statSync(path.join(src,folder)).birthtime.toISOString();
    p.updates = [{at,text:draft.text.trim()}];
    problems.push(p);
  }
  problems.sort((a,b)=>b.updates[0].at.localeCompare(a.updates[0].at));
  save();
}

function save() {
  fs.writeFileSync("math.js","const MATH = "+JSON.stringify(problems,null,2)+";\n");
  require("./build-math.cjs");
}

function connectFiles(p,files) {
  if (!files.length) return;
  delete p.awaitingFiles;
  const pick = (pattern,preferred) => {
    const matches = files.filter(f=>pattern.test(f));
    return matches.find(f=>preferred.test(f)) || matches[0];
  };
  const pdf = pick(/\.pdf$/i,/(^|\/)(main|paper|note|manuscript)\.pdf$/i);
  const tex = pick(/\.tex$/i,/(^|\/)(main|paper|note|manuscript)\.tex$/i);
  const lean = files.filter(f=>/\.lean$/i.test(f) && !/lakefile\.lean$/i.test(f));
  if (pdf) p.mainPaper ??= pdf;
  if (tex) p.sources.LaTeX ??= tex;
  if (lean.length) p.sources.Lean ??= lean.find(f=>/(^|\/)Main\.lean$/i.test(f)) || lean[0];
}

switch(process.argv[2]) {
  case "discover": console.log(JSON.stringify(discover())); break;
  case "add": addProblems(); break;
  case "plan": plan(); break;
  case "copy": copy(); break;
  case "site": site(); break;
  default: throw Error("Use discover, add, plan, copy or site");
}
