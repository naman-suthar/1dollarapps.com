// Renders policies/<route>.md to dist/<route>/privacy/index.html, plus an index at dist/privacy/index.html.
// Plain static HTML with no JavaScript, so Google Play and search crawlers read it directly.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const policies = JSON.parse(readFileSync(join(root, "policies/index.json"), "utf8"));
const apps = JSON.parse(readFileSync(join(root, "src/data/apps.json"), "utf8"));
const external = JSON.parse(readFileSync(join(root, "src/data/privacy-external.json"), "utf8"));
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const CSS = `
:root{--bg:#0D0E11;--panel:#15161A;--line:#24262C;--ink:#F2F3F5;--soft:#A3A6AD;--mute:#6C6F76;--accent:#3DDC84}
*{box-sizing:border-box}html{background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased}
body{margin:0;font:16px/1.7 Manrope,ui-sans-serif,system-ui,sans-serif}
a{color:var(--accent);text-underline-offset:3px}
header{border-bottom:1px solid var(--line)}
.bar{max-width:760px;margin:0 auto;padding:16px 24px;display:flex;justify-content:space-between;align-items:center}
.brand{color:var(--ink);text-decoration:none;font-weight:800;font-size:19px;letter-spacing:-.03em}.brand b{color:var(--accent)}
.bar nav a{color:var(--soft);text-decoration:none;font-size:14px;font-weight:600}.bar nav a:hover{color:var(--ink)}
main{max-width:760px;margin:0 auto;padding:48px 24px 72px}
.kicker{font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--accent)}
h1{font-size:clamp(30px,5vw,44px);line-height:1.1;letter-spacing:-.03em;margin:10px 0 6px}
h2{font-size:21px;letter-spacing:-.01em;margin:40px 0 8px}
p,li{color:#D5D7DB}strong{color:var(--ink)}em{color:var(--soft);font-style:normal}
.date{color:var(--soft);font-size:14px;margin:0 0 28px}
.table{overflow-x:auto;border:1px solid var(--line);border-radius:14px;margin:16px 0}
table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.5}
th,td{text-align:left;padding:10px 14px;border-bottom:1px solid var(--line);vertical-align:top}
th{background:var(--panel);color:var(--soft);font-weight:700}tr:last-child td{border-bottom:0}
footer{border-top:1px solid var(--line);color:var(--mute);font-size:13px}
.list{list-style:none;padding:0;margin:24px 0 0}.list li{display:flex;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid var(--line)}
.list a{font-weight:600}.list span{color:var(--mute);font-size:13px}
`;

const page = ({ title, description, canonical, body }) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}"><link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta name="theme-color" content="#0D0E11">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>
<header><div class="bar"><a class="brand" href="/"><b>1</b> Dollar Apps</a><nav><a href="/privacy/">All privacy policies</a></nav></div></header>
<main>${body}</main>
<footer><div class="bar"><span>© ${new Date().getFullYear()} 1 Dollar Apps</span><a href="mailto:dev@1dollarapps.com">dev@1dollarapps.com</a></div></footer>
</body></html>
`;

for (const p of policies) {
  let md = readFileSync(join(root, "policies", `${p.route}.md`), "utf8");
  md = md.replace(/^# .*\n/, ""); // the page draws its own title
  const date = md.match(/^_(Effective:[^_]+)_\s*$/m);
  if (date) md = md.replace(date[0], "");
  let html = marked.parse(md.trim());
  html = html.replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, "</table></div>");
  const out = join(dist, p.route, "privacy");
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "index.html"), page({
    title: `Privacy Policy · ${p.name} · 1 Dollar Apps`,
    description: `How ${p.name} by 1 Dollar Apps handles your data.`,
    canonical: `https://1dollarapps.com/${p.route}/privacy/`,
    body: `<div class="kicker">Privacy Policy</div><h1>${esc(p.name)}</h1>${date ? `<p class="date">${esc(date[1])}</p>` : ""}${html}`,
  }));
}

// index: policies hosted here first, then the apps whose policy hasn't moved yet
const here = new Set(policies.map((p) => p.app).filter(Boolean));
const rows = [
  ...policies.map((p) => ({ name: p.name, href: `/${p.route}/privacy/` })),
  ...apps.filter((a) => !here.has(a.slug) && external[a.slug]).map((a) => ({ name: a.name, href: external[a.slug] })),
].sort((a, b) => a.name.localeCompare(b.name));
mkdirSync(join(dist, "privacy"), { recursive: true });
writeFileSync(join(dist, "privacy", "index.html"), page({
  title: "Privacy Policies · 1 Dollar Apps",
  description: "Privacy policies for every 1 Dollar Apps Android app.",
  canonical: "https://1dollarapps.com/privacy/",
  body: `<div class="kicker">1 Dollar Apps</div><h1>Privacy policies</h1><p class="date">One for each app. Questions: <a href="mailto:dev@1dollarapps.com">dev@1dollarapps.com</a></p>
<ul class="list">${rows.map((r) => `<li><a href="${esc(r.href)}">${esc(r.name)}</a></li>`).join("")}</ul>`,
}));
console.log(`policies: ${policies.length} page(s) + index (${rows.length} apps)`);
