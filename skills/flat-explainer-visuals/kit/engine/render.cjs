// Draws a video from its timeline, frame by frame, in a real browser, and encodes it.
// Usage: node render.cjs <video dir> stills 1.5,20,60 --size 1080x1920 --scene flat   -> <dir>/stills/*.jpg + sheet.jpg
//        node render.cjs <video dir> full --jobs 2   -> <dir>/out_1080x1920.mp4 (Short) or out_1920x1080.mp4 ("format": "long")
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path"); const { spawn, execFileSync } = require("child_process");
const DIR = path.resolve(process.argv[2]); const MODE = process.argv[3]; const ARG = process.argv[4] || "";
const opt = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const SCENE = opt("scene", "flat"); const _S = JSON.parse(fs.readFileSync(path.join(path.resolve(process.argv[2]), "script.json")));
const [W, H] = opt("size", _S.format === "long" ? "1920x1080" : "1080x1920").split("x").map(Number);   // "format": "long" in script.json = landscape
const JOBS = +opt("jobs", 3); const FPS = 30;
const ENGINE = __dirname; const rel = (p) => path.relative(ENGINE, p).split(path.sep).join("/");
const timeline = JSON.parse(fs.readFileSync(path.join(DIR, "timeline.json")));
const SCRIPT = JSON.parse(fs.readFileSync(path.join(DIR, "script.json"))); const FOOT = path.resolve(DIR, SCRIPT.footage || "footage");
// optional screen recording: <footage>/run.json = { frames: [{ t, f }], keys?: [...] } (capture.cjs writes it)
const run = fs.existsSync(path.join(FOOT, "run.json")) ? JSON.parse(fs.readFileSync(path.join(FOOT, "run.json"))) : { frames: [], keys: [] };
// every image in <dir>/assets (and <footage>/*.jpg) becomes IMG.<name> in the scene
const assets = {}; for (const d of [FOOT, path.join(DIR, "assets")]) if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) if (/\.(jpe?g|png|webp)$/i.test(f)) assets[f.replace(/\.[^.]+$/, "")] = rel(path.join(d, f));
const DATA = { W, H, timeline, footage: { frames: run.frames || [], keys: run.keys || [], dir: rel(FOOT) },
  film: rel(path.join(DIR, "film.js")), amp: fs.existsSync(path.join(DIR, "amp.json")) ? JSON.parse(fs.readFileSync(path.join(DIR, "amp.json"))) : {}, assets };

async function page(b) {
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.addInitScript((d) => { window.__DATA = d; }, DATA);
  await p.goto("file://" + path.join(ENGINE, SCENE + ".html")); await p.waitForFunction(() => window.render);
  p.on("pageerror", (e) => console.error("PAGE", e.message)); return p;
}

async function stills(ts) {
  const out = path.join(DIR, "stills"); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }); const p = await page(b); const files = [];
  for (const t of ts) { await p.evaluate((t) => window.render(t), t); const f = path.join(out, `s_${String(t).padStart(6, "0")}.jpg`); await p.screenshot({ path: f, type: "jpeg", quality: 88 }); files.push(f); }
  await b.close();
  // contact sheet, 3 across
  const cols = 3, tw = 640, th = Math.round(tw * H / W), rows = Math.ceil(files.length / cols);
  const args = ["-y", "-v", "error"]; files.forEach((f) => args.push("-i", f));
  const lay = files.map((_, i) => `${(i % cols) * tw}_${Math.floor(i / cols) * th}`).join("|");
  args.push("-filter_complex", files.map((_, i) => `[${i}]scale=${tw}:${th}[v${i}]`).join(";") + ";" + files.map((_, i) => `[v${i}]`).join("") + `xstack=inputs=${files.length}:layout=${lay}:fill=black`, path.join(DIR, "sheet.jpg"));
  if (files.length > 1) execFileSync("ffmpeg", args); console.log("stills:", files.length, "->", path.join(DIR, "sheet.jpg"));
}

async function segment(b, i, t0, t1, file) {
  const p = await page(b); const tmp = file.replace(/\.mp4$/, ".tmp.mp4");
  const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), tmp]);
  const n = Math.round((t1 - t0) * FPS);
  for (let k = 0; k < n; k++) { await p.evaluate((t) => window.render(t), t0 + k / FPS); const buf = await p.screenshot({ type: "jpeg", quality: 92 }); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (k % 300 === 0) console.log(`  seg ${i}: ${k}/${n}`); }
  ff.stdin.end(); await new Promise((r, j) => ff.on("close", (c) => (c === 0 ? r() : j(new Error("ffmpeg " + c)))));
  fs.renameSync(tmp, file); await p.close();
}

async function full() {
  const parts = path.join(DIR, `parts_${W}x${H}`); fs.rmSync(parts, { recursive: true, force: true }); fs.mkdirSync(parts, { recursive: true });   // always fresh: stale parts would hide film changes
  // split on chapter starts so each file starts on a cut (no crossfades between files)
  const cuts = timeline.chapters.map((c) => c.start).concat([timeline.duration]);
  const segs = cuts.slice(0, -1).map((t, i) => ({ i, t0: t, t1: cuts[i + 1], file: path.join(parts, `c${String(i).padStart(2, "0")}.mp4`) })).filter((s) => !fs.existsSync(s.file));
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }); let next = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => { while (next < segs.length) { const s = segs[next++]; await segment(b, s.i, s.t0, s.t1, s.file); console.log("done chapter", s.i); } }));
  await b.close();
  const list = path.join(parts, "list.txt"); fs.writeFileSync(list, cuts.slice(0, -1).map((_, i) => `file 'c${String(i).padStart(2, "0")}.mp4'`).join("\n"));
  const silent = path.join(DIR, `video_${W}x${H}.mp4`), out = path.join(DIR, `out_${W}x${H}.mp4`);
  execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", silent]);
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", silent, "-i", path.join(DIR, "mix.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out]);
  console.log("wrote", out);
}

(MODE === "stills" ? stills(ARG.split(",").map(Number)) : full()).catch((e) => { console.error(e); process.exit(1); });
