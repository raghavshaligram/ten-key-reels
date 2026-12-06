const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('console', (m) => console.log('console:', m.text())); p.on('pageerror', (e) => console.log('ERR', e.message));
  for (const s of process.argv.slice(2)) { await p.goto('file://' + __dirname + '/lock3d.html?shot=' + s); await p.waitForFunction('window.done', null, { timeout: 60000 }); await p.screenshot({ path: __dirname + '/shot_' + s + '.jpg', quality: 92, type: 'jpeg' }); console.log('ok', s); }
  await b.close(); })();
