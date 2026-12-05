const { chromium } = require("playwright");
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2560, height: 2300 } });
await p.goto("file://" + __dirname + "/kit.html"); await p.evaluate(() => document.fonts.ready);
await (await p.$("#avatar")).screenshot({ path: __dirname + "/avatar.png" });
await (await p.$("#banner")).screenshot({ path: __dirname + "/banner.jpg", type: "jpeg", quality: 92 }); await b.close(); })();
