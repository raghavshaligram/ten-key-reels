// node render.cjs <name> [stills t,t,...]   renders <name>/scene.html at 1080x1920, 30 fps, 10.5 s, with vo.wav
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path"); const { spawn, execFileSync } = require("child_process");
const NAME = process.argv[2], MODE = process.argv[3] || "full", W = 1080, H = 1920, FPS = 30, DUR = 10.5;
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "data.json")));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  p.on("pageerror", (e) => console.error("PAGE", e.message)); p.on("console", (m) => m.type() === "error" && console.error("CON", m.text()));
  await p.addInitScript((d) => { window.__DATA = d; }, DATA);
  await p.goto("file://" + path.join(__dirname, NAME, "scene.html")); await p.waitForFunction(() => window.render); await p.evaluate(() => document.fonts.ready);
  if (MODE === "stills") {
    const ts = process.argv[4].split(",").map(Number), files = [];
    for (const t of ts) { await p.evaluate((t) => window.render(t), t); const f = path.join(__dirname, NAME, `s${t}.jpg`); await p.screenshot({ path: f, type: "jpeg", quality: 85 }); files.push(f); }
    const tw = 360, th = 640; const args = ["-y", "-v", "error"]; files.forEach((f) => args.push("-i", f));
    args.push("-filter_complex", files.map((_, i) => `[${i}]scale=${tw}:${th}[v${i}]`).join(";") + ";" + files.map((_, i) => `[v${i}]`).join("") + `hstack=inputs=${files.length}`, path.join(__dirname, NAME, "sheet.jpg"));
    execFileSync("ffmpeg", args); console.log("sheet", NAME);
  } else {
    const tmp = path.join(__dirname, NAME, "video.tmp.mp4");
    const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", tmp]);
    for (let k = 0; k < DUR * FPS; k++) { await p.evaluate((t) => window.render(t), k / FPS); const buf = await p.screenshot({ type: "jpeg", quality: 92 }); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r)); }
    ff.stdin.end(); await new Promise((r) => ff.on("close", r));
    const sfx = path.join(__dirname, NAME, "sfx.wav"); const audio = fs.existsSync(sfx) ? ["-i", sfx, "-filter_complex", "[2:a]volume=0.5[s];[1:a][s]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]", "-map", "0:v", "-map", "[a]"] : ["-map", "0:v", "-map", "1:a", "-af", "loudnorm=I=-14:TP=-1.5"];
    execFileSync("ffmpeg", ["-y", "-v", "error", "-i", tmp, "-i", path.join(__dirname, "vo.wav"), ...audio, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart", path.join(__dirname, NAME, "test.mp4")]);
    fs.unlinkSync(tmp); console.log("wrote", NAME);
  }
  await b.close();
})();
