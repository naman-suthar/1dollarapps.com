// Screenshots the site at several scroll positions (dev QA). usage: node scripts/shoot.mjs <outdir> [width] [height]
import puppeteer from "puppeteer-core";
const out = process.argv[2], W = +(process.argv[3] || 1440), H = +(process.argv[4] || 900);
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new", args: ["--use-angle=metal", "--enable-webgl", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
const errs = [];
page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
page.on("pageerror", (e) => errs.push(String(e)));
await page.goto("http://localhost:5199/", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 2500));
const total = await page.evaluate(() => document.documentElement.scrollHeight);
const marks = { hero: 0, heroflat: H * 0.9 };
const story = await page.evaluate(() => { const s = document.getElementById("story"); return [s.offsetTop, s.offsetHeight]; });
for (let i = 0; i < 6; i++) marks[`story${i}`] = story[0] + (story[1] - H) * ((i + 0.5) / 6);
for (const id of ["apps", "why", "maker"]) marks[id] = await page.evaluate((id) => document.getElementById(id).offsetTop, id);
marks.flood = await page.evaluate(() => document.querySelector("canvas").closest("section").offsetTop);
marks.why2 = marks.why + H * 0.6;
marks.footer = total - H;
for (const [k, y] of Object.entries(marks)) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await new Promise((r) => setTimeout(r, k === "flood" ? 3500 : 1300));
  await page.screenshot({ path: `${out}/${k}.png` });
}
console.log("height", total, "errors:", errs.slice(0, 5));
await browser.close();
