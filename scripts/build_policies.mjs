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
*{box-sizing:border-box}html{background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased;scroll-behavior:smooth}
body{margin:0;font:16px/1.7 Manrope,ui-sans-serif,system-ui,sans-serif}
a{color:var(--accent);text-underline-offset:3px}
img{display:block}
.wrap{max-width:1040px;margin:0 auto;padding:0 24px}
header.top{border-bottom:1px solid var(--line)}
.bar{display:flex;justify-content:space-between;align-items:center;padding-top:16px;padding-bottom:16px;gap:16px}
.brand{color:var(--ink);text-decoration:none;font-weight:800;font-size:19px;letter-spacing:-.03em}.brand b{color:var(--accent)}
.bar nav a{color:var(--soft);text-decoration:none;font-size:14px;font-weight:600}.bar nav a:hover{color:var(--ink)}
.hero{position:relative;overflow:hidden;border-bottom:1px solid var(--line)}
.hero::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 120% at 12% 0%,var(--app) 0%,transparent 60%);opacity:.16;pointer-events:none}
.hero .wrap{position:relative;display:flex;gap:28px;align-items:center;padding-top:56px;padding-bottom:48px}
.icon{width:104px;height:104px;border-radius:24%;flex:none;box-shadow:0 18px 50px -12px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.08)}
.kicker{font-size:12px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--app)}
h1{font-size:clamp(30px,5vw,48px);line-height:1.05;letter-spacing:-.035em;margin:8px 0 6px}
.tagline{color:var(--soft);margin:0}
.meta{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;margin-top:18px;font-size:14px;color:var(--soft)}
.badge img{height:44px;width:auto}
.layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:56px;padding-top:40px;padding-bottom:80px}
.toc{position:sticky;top:24px;align-self:start;font-size:13.5px}
.toc b{display:block;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--mute);margin-bottom:10px}
.toc a{display:block;color:var(--soft);text-decoration:none;padding:5px 0 5px 12px;border-left:2px solid var(--line);line-height:1.4}
.toc a:hover{color:var(--ink);border-left-color:var(--app)}
article{max-width:700px}
article>:first-child{margin-top:0}
h2{font-size:21px;letter-spacing:-.01em;margin:44px 0 8px;scroll-margin-top:24px}
p,li{color:#D5D7DB}strong{color:var(--ink)}em{color:var(--soft);font-style:normal}
.table{overflow-x:auto;border:1px solid var(--line);border-radius:14px;margin:16px 0}
table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.5}
th,td{text-align:left;padding:10px 14px;border-bottom:1px solid var(--line);vertical-align:top}
th{background:var(--panel);color:var(--soft);font-weight:700}tr:last-child td{border-bottom:0}
footer{border-top:1px solid var(--line);color:var(--mute);font-size:13px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;padding-top:36px;padding-bottom:80px}
.card{display:flex;gap:14px;align-items:center;padding:14px;border:1px solid var(--line);border-radius:18px;background:var(--panel);text-decoration:none;transition:border-color .2s}
.card:hover{border-color:rgba(255,255,255,.28)}
.card img{width:48px;height:48px;border-radius:24%;flex:none}
.card span{display:block;color:var(--ink);font-weight:700;line-height:1.3}
.card small{display:block;color:var(--mute);font-size:12.5px;line-height:1.4;margin-top:2px}
@media (max-width:820px){.layout{grid-template-columns:1fr;gap:0}.toc{display:none}.hero .wrap{flex-direction:column;align-items:flex-start;gap:18px;padding-top:36px}.icon{width:80px;height:80px}}
`;

const page = ({ title, description, canonical, color = "#3DDC84", body }) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}"><link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta name="theme-color" content="#0D0E11">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body style="--app:${color}">
<header class="top"><div class="wrap bar"><a class="brand" href="/"><b>1</b> Dollar Apps</a><nav><a href="/privacy/">All privacy policies</a></nav></div></header>
${body}
<footer><div class="wrap bar"><span>© ${new Date().getFullYear()} 1 Dollar Apps</span><a href="mailto:dev@1dollarapps.com">dev@1dollarapps.com</a></div></footer>
</body></html>
`;

const bySlug = Object.fromEntries(apps.map((a) => [a.slug, a]));
// what to show for a policy: the live app's details, or the ones given in index.json for apps not on the site yet
const info = (p) => {
  const a = p.app ? bySlug[p.app] : undefined;
  return { name: a?.name ?? p.name, icon: p.icon ?? a?.icon, color: p.color ?? a?.color ?? "#3DDC84", tagline: p.tagline ?? a?.tagline ?? a?.description, play: a?.play };
};
const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

for (const p of policies) {
  let md = readFileSync(join(root, "policies", `${p.route}.md`), "utf8");
  md = md.replace(/^# .*\n/, ""); // the page draws its own title
  const date = md.match(/^_(Effective:[^_]+)_\s*$/m);
  if (date) md = md.replace(date[0], "");
  let html = marked.parse(md.trim());
  html = html.replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, "</table></div>");
  const toc = [];
  html = html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => {
    const id = slugify(t);
    toc.push(`<a href="#${id}">${t.replace(/<[^>]+>/g, "")}</a>`);
    return `<h2 id="${id}">${t}</h2>`;
  });
  const a = info(p);
  const out = join(dist, p.route, "privacy");
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "index.html"), page({
    title: `Privacy Policy · ${p.name} · 1 Dollar Apps`,
    description: `How ${p.name} by 1 Dollar Apps handles your data.`,
    canonical: `https://1dollarapps.com/${p.route}/privacy/`,
    color: a.color,
    body: `<section class="hero"><div class="wrap">
  ${a.icon ? `<img class="icon" src="${a.icon}" alt="${esc(p.name)} icon" width="104" height="104">` : ""}
  <div><div class="kicker">Privacy Policy</div><h1>${esc(a.name)}</h1>${a.tagline ? `<p class="tagline">${esc(a.tagline)}</p>` : ""}
  <div class="meta">${date ? `<span>${esc(date[1])}</span>` : ""}${a.play ? `<a class="badge" href="${a.play}" target="_blank" rel="noreferrer"><img src="/google-play-badge.png" alt="Get it on Google Play"></a>` : ""}</div></div>
</div></section>
<div class="wrap layout">${toc.length > 2 ? `<nav class="toc"><b>On this page</b>${toc.join("")}</nav>` : "<div></div>"}<article>${html}</article></div>`,
  }));
}

// index: policies hosted here first, then the apps whose policy hasn't moved yet
const here = new Set(policies.map((p) => p.app).filter(Boolean));
const rows = [
  ...policies.map((p) => ({ ...info(p), href: `/${p.route}/privacy/`, ext: false })),
  ...apps.filter((a) => !here.has(a.slug) && external[a.slug]).map((a) => ({ name: a.name, icon: a.icon, href: external[a.slug], ext: true })),
].sort((a, b) => a.name.localeCompare(b.name));
mkdirSync(join(dist, "privacy"), { recursive: true });
writeFileSync(join(dist, "privacy", "index.html"), page({
  title: "Privacy Policies · 1 Dollar Apps",
  description: "Privacy policies for every 1 Dollar Apps Android app.",
  canonical: "https://1dollarapps.com/privacy/",
  body: `<section class="hero"><div class="wrap"><div><div class="kicker">1 Dollar Apps</div><h1>Privacy policies</h1>
<p class="tagline">One for each app. Questions: <a href="mailto:dev@1dollarapps.com">dev@1dollarapps.com</a></p></div></div></section>
<div class="wrap grid">${rows.map((r) => `<a class="card" href="${esc(r.href)}"${r.ext ? ' target="_blank" rel="noreferrer"' : ""}>${r.icon ? `<img src="${r.icon}" alt="" width="48" height="48" loading="lazy">` : ""}<div><span>${esc(r.name)}</span><small>${r.ext ? "Privacy policy ↗" : "Privacy policy"}</small></div></a>`).join("")}</div>`,
}));
console.log(`policies: ${policies.length} page(s) + index (${rows.length} apps)`);
