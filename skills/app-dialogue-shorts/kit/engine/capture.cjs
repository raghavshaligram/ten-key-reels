// Real material from the user's app: screenshots, and optionally a short screen recording.
// Usage: node capture.cjs <video dir>   (reads <dir>/capture.json)
// capture.json:
// { "shots": [ { "name": "home", "url": "https://app.example.com", "width": 1280, "height": 900, "scale": 2, "wait": 1200,
//                "steps": [ { "click": "text=Start" }, { "type": ["#search", "hello"] }, { "press": "Enter" }, { "wait": 800 } ],
//                "clip": { "x": 0, "y": 0, "width": 1280, "height": 700 } } ],
//   "record": { "url": "https://app.example.com/tool", "width": 1280, "height": 900, "scale": 2, "seconds": 20, "fps": 10,
//               "steps": [ ... before recording ... ], "during": [ { "at": 1.5, "type": ["#q", "1234"] }, { "at": 3, "click": "text=Go" } ] } }
// Writes <dir>/assets/<name>.jpg for each shot and, for "record", <dir>/footage/frames/f0000.jpg... + <dir>/footage/run.json {frames:[{t,f}]}.
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path");
const DIR = path.resolve(process.argv[2]); const C = JSON.parse(fs.readFileSync(path.join(DIR, "capture.json")));
async function act(p, s) {
  if (s.click) await p.click(s.click); if (s.type) await p.fill(s.type[0], s.type[1]).catch(() => p.type(s.type[0], s.type[1]));
  if (s.keys) await p.keyboard.type(s.keys, { delay: s.delay || 60 }); if (s.press) await p.keyboard.press(s.press);
  if (s.scroll) await p.mouse.wheel(0, s.scroll); if (s.wait) await p.waitForTimeout(s.wait);
}
(async () => {
  const b = await chromium.launch();
  fs.mkdirSync(path.join(DIR, "assets"), { recursive: true });
  for (const s of C.shots || []) {
    const ctx = await b.newContext({ viewport: { width: s.width || 1280, height: s.height || 900 }, deviceScaleFactor: s.scale || 2 }); const p = await ctx.newPage();
    await p.goto(s.url, { waitUntil: "networkidle" }).catch(() => {}); await p.waitForTimeout(s.wait || 1200);
    for (const st of s.steps || []) await act(p, st);
    const f = path.join(DIR, "assets", s.name + ".jpg"); await p.screenshot({ path: f, type: "jpeg", quality: 92, clip: s.clip, fullPage: !!s.fullPage });
    console.log("shot", s.name, "->", f); await ctx.close();
  }
  if (C.record) {
    const r = C.record, out = path.join(DIR, "footage", "frames"); fs.mkdirSync(out, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: r.width || 1280, height: r.height || 900 }, deviceScaleFactor: r.scale || 2 }); const p = await ctx.newPage();
    await p.goto(r.url, { waitUntil: "networkidle" }).catch(() => {}); await p.waitForTimeout(r.wait || 1200);
    for (const st of r.steps || []) await act(p, st);
    const frames = [], t0 = Date.now(), during = [...(r.during || [])].sort((a, z) => a.at - z.at); let k = 0;
    while ((Date.now() - t0) / 1000 < (r.seconds || 15)) {
      const t = (Date.now() - t0) / 1000; while (during.length && during[0].at <= t) await act(p, during.shift());
      const f = `frames/f${String(k++).padStart(4, "0")}.jpg`; await p.screenshot({ path: path.join(DIR, "footage", f), type: "jpeg", quality: 88, clip: r.clip });
      frames.push({ t: +((Date.now() - t0) / 1000).toFixed(3), f }); const wait = 1000 / (r.fps || 10) - 10; if (wait > 0) await p.waitForTimeout(wait);
    }
    fs.writeFileSync(path.join(DIR, "footage", "run.json"), JSON.stringify({ frames }, null, 0)); console.log("recorded", frames.length, "frames");
    await ctx.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
