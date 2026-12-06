// node render30.cjs stills 1,6.9,... | node render30.cjs full [jobs]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const DIR = __dirname, VID = path.join(DIR, '../videos/the-lock-30'), TL = JSON.parse(fs.readFileSync(path.join(VID, 'timeline.json'), 'utf8'));
const FPS = 30, N = Math.ceil(TL.duration * FPS);
async function worker(frames, out, tag) { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', (e) => console.log('ERR', e.message)); await p.addInitScript((tl) => { window.__TL = tl; }, TL);
  await p.goto('file://' + DIR + '/lock30.html'); await p.waitForFunction('window.ready'); await p.evaluate(() => document.fonts.ready);
  let n = 0; for (const [f, t] of frames) { await p.evaluate((t) => window.renderAt(t), t); await p.screenshot({ path: out(f, t), type: 'jpeg', quality: 92 }); if (++n % 60 === 0) console.log(tag, n, '/', frames.length); }
  await b.close(); }
(async () => { const mode = process.argv[2];
  if (mode === 'stills') { const ts = process.argv[3].split(',').map(Number); fs.mkdirSync(DIR + '/stills', { recursive: true });
    await worker(ts.map((t, i) => [i, t]), (f, t) => `${DIR}/stills/s_${t.toFixed(1)}.jpg`, 'stills');
    execSync(`ffmpeg -loglevel error -y ${ts.map((t) => `-i ${DIR}/stills/s_${t.toFixed(1)}.jpg`).join(' ')} -filter_complex "${ts.map((_, i) => `[${i}]scale=640:360[v${i}]`).join(';')};${ts.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${ts.length}:layout=${ts.map((_, i) => `${(i % 3) * 640}_${Math.floor(i / 3) * 360}`).join('|')}:fill=black" ${DIR}/sheet.jpg`); console.log('sheet'); return; }
  const J = +(process.argv[3] || 3); fs.rmSync(DIR + '/frames', { recursive: true, force: true }); fs.mkdirSync(DIR + '/frames');
  const all = [...Array(N).keys()].map((f) => [f, f / FPS]); const per = Math.ceil(N / J);
  await Promise.all([...Array(J).keys()].map((j) => worker(all.slice(j * per, (j + 1) * per), (f) => `${DIR}/frames/f_${String(f).padStart(5, '0')}.jpg`, 'job' + j)));
  execSync(`ffmpeg -loglevel error -y -framerate ${FPS} -i ${DIR}/frames/f_%05d.jpg -i ${VID}/mix.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest ${DIR}/lock30_3d.mp4`); console.log('wrote lock30_3d.mp4'); })();
