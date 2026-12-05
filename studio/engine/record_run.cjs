// Records a real 1-minute 10-key run on the live site, typed key by key, as sharp screenshots.
// Usage: node record_run.cjs <outDir> '{"gap":330,"slips":[12]}'
// Writes frames/f0000.jpg... (whole-minute capture of the test panel), run.json {frames:[{t,f}], keys:[{t,k}]},
// result.jpg, result.json (numbers parsed from the site's own result screen), home.jpg.
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path");
const OUT = path.resolve(process.argv[2]);
const O = Object.assign({ gap: 330, slips: [] }, JSON.parse(process.argv[3] || "{}"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(path.join(OUT, "frames"), { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  await p.goto("https://10keytypingtest.com/?utm_source=studio", { waitUntil: "networkidle" });
  await p.screenshot({ path: path.join(OUT, "home.jpg"), type: "jpeg", quality: 92 });
  await p.addStyleTag({ content: "header{display:none!important}" });
  const panel = p.locator('section[aria-label$="panel"]').first();
  await p.evaluate(() => scrollBy(0, document.querySelector('section[aria-label$="panel"]').getBoundingClientRect().top - 20));
  await p.click("input[inputmode]"); await sleep(500);
  const box = await panel.boundingBox(); const stats = await p.locator('section[aria-label="Live score"]').boundingBox();
  const clip = { x: box.x, y: box.y, width: box.width, height: stats.y + stats.height - box.y };
  const shots = [], keys = []; const t0 = Date.now(); let stop = false;
  const shooter = (async () => { while (!stop) {
    const t = (Date.now() - t0) / 1000, f = `frames/f${String(shots.length).padStart(4, "0")}.jpg`;
    await p.screenshot({ path: path.join(OUT, f), type: "jpeg", quality: 88, clip }); shots.push({ t, f }); } })();
  await sleep(2000);
  let n = 0, tStart = 0;
  while (true) {
    const tl = p.locator('[data-testid="target-number"]').first();
    if (!(await tl.isVisible().catch(() => false))) break;
    const target = (await tl.innerText({ timeout: 800 }).catch(() => "")).trim(); if (!target) break;
    if (tStart && (Date.now() - tStart) + (target.length + 1) * O.gap * 1.3 > 59300) {   // don't start an entry the clock will cut off
      while (await tl.isVisible().catch(() => false)) await sleep(200); break; }
    if (!tStart) tStart = Date.now();
    n++; const slipAt = O.slips.includes(n) ? Math.max(0, [...target].findIndex((c) => /\d/.test(c)) + 1) : -1;
    for (let i = 0; i < target.length; i++) {
      let ch = target[i]; if (i === slipAt && /\d/.test(ch)) ch = String((+ch + 1) % 10);
      const k = /\d/.test(ch) ? "Numpad" + ch : ch === "." ? "NumpadDecimal" : ch === "-" ? "NumpadSubtract" : null;
      if (k) { await p.keyboard.press(k).catch(() => {}); keys.push({ t: (Date.now() - t0) / 1000, k: ch, entry: n, slip: i === slipAt }); }
      await sleep(O.gap * (0.8 + Math.random() * 0.4));
    }
    await p.keyboard.press("Enter").catch(() => {}); keys.push({ t: (Date.now() - t0) / 1000, k: "Enter", entry: n });
    await sleep(O.gap);
  }
  await sleep(2500); stop = true; await shooter;
  const res = p.locator('[data-testid="results"]'); await res.scrollIntoViewIfNeeded();
  await res.screenshot({ path: path.join(OUT, "result.jpg"), type: "jpeg", quality: 92 });
  const txt = (await res.innerText()).replace(/\s+/g, " ");
  const num = (re) => { const m = txt.match(re); return m ? m[1] : null; };
  const result = { net: +(num(/([\d,]+) net KPH/) || "0").replace(/,/g, ""), gross: +(num(/([\d,]+) Gross KPH/) || "0").replace(/,/g, ""),
    acc: +(num(/([\d.]+)% Accuracy/) || 0), right: num(/(\d+ \/ \d+) Correct entries/), entries: n, slips: O.slips, text: txt.slice(0, 300) };
  fs.writeFileSync(path.join(OUT, "run.json"), JSON.stringify({ clip, frames: shots, keys }));
  fs.writeFileSync(path.join(OUT, "result.json"), JSON.stringify(result, null, 1));
  console.log(JSON.stringify(result), "frames", shots.length, "fps", (shots.length / shots[shots.length - 1].t).toFixed(1));
  await b.close();
})();
