// Short 1, playbook layout, v2: big drawn props (like the reference), each carrying one huge real number from the run.
// Every number comes from the real run (run.json keys, result.json). Visual beats hang on spoken words: W(line, word).
(() => {
  const KEYS = window.__DATA.footage.keys, KEND = K0 + 60;
  const ENT = []; KEYS.forEach((k) => { if (k.k !== 'Enter') (ENT[k.entry - 1] = ENT[k.entry - 1] || []).push(k.k); });
  const NUM = ENT.map((e) => e.join(''));
  const START = W(0, 'here') + 0.55, FAST0 = W(2, 'the', 0) - 0.1, FAST1 = 17.3;
  const real = K0 + (FAST0 - START);
  const runAt = (t) => (t < START ? K0 - 1 : t < FAST0 ? K0 + (t - START) : t < FAST1 ? real + (t - FAST0) * (KEND - 0.2 - real) / (FAST1 - FAST0) : KEND - 0.2);
  const speed = Math.round((KEND - 0.2 - real) / (FAST1 - FAST0));
  const run = (rt) => { const done = KEYS.filter((k) => k.t <= rt), n = done.filter((k) => k.k === 'Enter').length;
    return { n, typed: done.filter((k) => k.k !== 'Enter' && k.entry === n + 1).map((k) => k.k).join(''), last: done[done.length - 1], secs: rt < K0 ? 60 : Math.max(0, 60 - Math.floor(rt - K0)) }; };
  const clk = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const S1 = W(1, 'a'), S2 = W(2, 'this') - 0.1, S3 = W(3, 'and') - 0.1, S4 = W(4, 'the') - 0.1, SITE = W(4, 'the', 1) - 0.2;
  const PAD = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '⏎'];
  window.FILM = {
    issue: '10-KEY PREP #01',
    presenter: { look: 'nico', beard: true, glasses: true, skin: '#E2A77E', skinS: '#C98A62', hair: '#231915', hairS: '#160F0C', knit: '#4E5B67', knitS: '#3C4752', knitH: '#66737f', top: '#F7F4EE', cheek: '#E07D68' },
    chapters: [[0, 'THE HOOK'], [S1, 'THE SCREEN'], [S3, 'THE SCORE'], [S4, 'YOUR MOVE']],
    heads: [[0, 'Nobody shows you <r>this.</r>'], [W(0, 'here'), 'Here it <g>is.</g>'], [W(1, 'column'), 'A <g>column</g> of numbers.'], [W(1, 'timer'), 'A <g>timer.</g>'], [W(1, 'keypad'), 'One <g>keypad.</g>'],
      [S2, '<g>1 minute.</g> Some run <r>3.</r>'], [W(2, 'listing'), 'Check the <g>listing.</g>'], [S3, 'Two numbers <r>decide.</r>'], [S4, 'Full video <g>here.</g>'], [SITE, 'Try it <g>free.</g>']],
    accents: { nobody: 'r', here: 'g', column: 'g', timer: 'g', keypad: 'g', minute: 'g', three: 'r', listing: 'g', two: 'r', pass: 'g', channel: 'g', free: 'g', '10keytypingtest.com': 'g' },
    notes: [[W(0, 'here'), 'The real test'], [W(1, 'numbers'), 'Numbers, one by one'], [W(1, 'timer'), 'A timer'], [W(1, 'keypad'), 'One keypad'], [W(2, 'minute'), '1 minute (some: 3)'],
      [W(3, 'numbers'), 'Net KPH · 9,540'], [W(3, 'pass'), 'Accuracy · 95.7%'], [W(4, 'channel'), 'Full video: this channel'], [W(4, 'free'), 'Free test, no sign-up']],
    poses: [[0, 'rest'], [0.3, 'think'], [W(0, 'here') - 0.1, 'present'], [W(1, 'column') - 0.1, 'point'], [W(1, 'keypad') - 0.1, 'thumbs'], [W(2, 'minute') - 0.2, 'present'], [W(2, 'three') - 0.2, 'think'],
      [W(2, 'listing') - 0.2, 'point'], [S3 + 0.1, 'present'], [W(3, 'two') - 0.1, 'point'], [W(3, 'pass') - 0.1, 'thumbs'], [S4 + 0.1, 'wave'], [SITE + 0.1, 'point'], [W(4, 'free') - 0.1, 'thumbs'], [W(4, 'free') + 1.6, 'rest']],
    stage: `
<style>
.env{width:760px;height:470px;background:#e9c27a;border:6px solid #141414;border-radius:22px;box-shadow:16px 16px 0 #141414;position:relative;overflow:hidden}
.env:before{content:'';position:absolute;left:-6px;right:-6px;top:-6px;height:250px;background:#dcae5c;clip-path:polygon(0 0,100% 0,50% 100%);border-bottom:6px solid #141414}
.env .lbl{position:absolute;left:150px;top:300px;width:460px;background:#fff;border:5px solid #141414;border-radius:14px;padding:18px 0;text-align:center;font:800 54px Inter;letter-spacing:-.02em}
.seal{position:absolute;left:330px;top:170px;width:100px;height:100px;border-radius:50%;background:#d7263d;border:6px solid #141414;color:#fff;font:800 30px/88px Inter;text-align:center}
.tag{width:max-content;background:#ffd23f;border:6px solid #141414;border-radius:20px 20px 20px 20px;box-shadow:10px 10px 0 #141414;padding:16px 34px 18px 70px}
.tag:before{content:'';position:absolute;left:22px;top:50%;width:26px;height:26px;margin-top:-13px;border-radius:50%;background:#f1eee7;border:5px solid #141414}
.tag small{display:block;font:500 26px Mono;letter-spacing:.1em}.tag b{display:block;font:800 104px/1 Inter;letter-spacing:-.04em}.tag i{font:800 40px Inter;font-style:normal;letter-spacing:-.02em}
.tag.g{background:#5fd38d;color:#141414}
.card{background:#151a17;color:#f3f1ea;border:6px solid #141414;border-radius:30px;box-shadow:16px 16px 0 #141414;padding:30px 40px}
.card .top{display:flex;justify-content:space-between;font:700 34px Mono;color:#9fb0a5;letter-spacing:.06em}.card .top b{color:#ffd23f}
.card .big{font:700 190px/1.1 Mono;text-align:center;margin-top:10px;letter-spacing:-.02em}
.card .in{height:130px;border:5px solid #3ccb6e;border-radius:18px;font:700 92px/120px Mono;text-align:center;color:#fff}
.card .in.e{border-color:#3d4a42;color:#55635a;font-size:60px}
.slip{width:840px;height:170px;background:#fff;border:6px solid #141414;border-radius:20px;box-shadow:10px 10px 0 #141414;display:flex;align-items:center;justify-content:space-between;padding:0 40px;position:absolute;left:0}
.slip b{font:700 120px Mono;letter-spacing:-.02em}.slip span{font:500 30px Mono;color:#8a8378}
.slip.on{background:#ffd23f}
.watch{width:460px;height:520px;position:relative}
.pad{display:grid;grid-template-columns:repeat(3,170px);gap:18px;padding:26px;background:#2b3036;border:6px solid #141414;border-radius:34px;box-shadow:16px 16px 0 #141414}
.pk{height:120px;border-radius:22px;background:#f7f5ef;border:5px solid #141414;box-shadow:0 8px 0 #141414;font:800 72px/110px Inter;text-align:center;color:#141414}
.pk.on{background:#5fd38d;transform:translateY(8px);box-shadow:0 0 0 #141414}.pk.ent{background:#ffd23f}
.yt{width:860px;background:#fff;border:6px solid #141414;border-radius:30px;box-shadow:16px 16px 0 #141414;overflow:hidden}
.yt .th{height:330px;background:#151a17;position:relative;display:flex;align-items:center;justify-content:center}
.yt .pl{width:170px;height:120px;border-radius:34px;background:#e62117;border:6px solid #141414;display:flex;align-items:center;justify-content:center}
.yt .pl:after{content:'';border-left:56px solid #fff;border-top:34px solid transparent;border-bottom:34px solid transparent;margin-left:12px}
.yt .tl{padding:22px 30px;font:800 46px/1.15 Inter;letter-spacing:-.02em}
.br{width:940px;background:#fff;border:6px solid #141414;border-radius:30px;box-shadow:16px 16px 0 #141414;overflow:hidden}
.br .bar{height:110px;display:flex;align-items:center;gap:14px;padding:0 28px;border-bottom:6px solid #141414;background:#f7f5ef}
.br .bar i{width:24px;height:24px;border-radius:50%;border:4px solid #141414}
.br .u{margin-left:12px;flex:1;height:72px;border-radius:36px;background:#fff;border:4px solid #141414;font:700 46px/64px Mono;padding:0 26px;white-space:nowrap;overflow:hidden}
</style>
<div class="el" id="env" style="left:160px;top:470px"><div class="env"><div class="seal">10</div><div class="lbl">10-KEY TEST</div></div></div>
<div class="el tag" id="t1m" style="left:640px;top:480px"><small>LENGTH</small><b>1 min</b></div>
<div class="el card" id="tc" style="left:70px;top:430px;width:940px"><div class="top"><span id="tce">ENTRY 001</span><span>TIME <b id="tcc">1:00</b></span></div><div class="big" id="tcn"></div><div class="in" id="tci"></div></div>
<div class="el" id="col" style="left:120px;top:430px;width:860px;height:620px"><div class="slip" id="sl0"></div><div class="slip" id="sl1"></div><div class="slip" id="sl2"></div></div>
<div class="el" id="wt" style="left:310px;top:410px"><svg class="watch" viewBox="0 0 460 520"><rect x="190" y="0" width="80" height="50" rx="12" fill="#d7263d" stroke="#141414" stroke-width="8"/><rect x="210" y="44" width="40" height="30" fill="#141414"/>
  <circle cx="238" cy="300" r="210" fill="#141414"/><circle cx="230" cy="292" r="210" fill="#fff" stroke="#141414" stroke-width="10"/><path id="arc" fill="#ffd23f"/><circle cx="230" cy="292" r="150" fill="#fff" stroke="#141414" stroke-width="6"/>
  <text id="wtt" x="230" y="330" text-anchor="middle" font-family="Mono" font-weight="700" font-size="110" fill="#141414">1:00</text></svg></div>
<div class="el tagk" id="ff" style="left:700px;top:460px;font-size:54px">▶▶ ${speed}×</div>
<div class="el" id="pad" style="left:220px;top:400px"><div class="pad">${PAD.map((k) => `<div class="pk${k === '⏎' ? ' ent' : ''}" id="pk${k === '.' ? 'd' : k === '⏎' ? 'e' : k}">${k}</div>`).join('')}</div></div>
<div class="el" id="dur" style="left:70px;top:420px;display:flex;gap:22px"><span class="chipr" id="c1" style="font-size:72px;padding:26px 36px">1 min</span><span class="chipr" id="c3" style="font-size:72px;padding:26px 36px">3 min</span><span class="chipr" id="c5" style="font-size:72px;padding:26px 36px">5 min</span></div>
<div class="el stamp" id="stl" style="left:610px;top:780px;font-size:60px;white-space:normal;width:400px;text-align:center;line-height:1.05">check the listing</div>
<div class="el tag" id="tnet" style="left:70px;top:560px"><small>NET KPH</small><b>9,540</b></div>
<div class="el tag g" id="tacc" style="left:450px;top:800px"><small>ACCURACY</small><b>95.7%</b></div>
<div class="el" id="pf" style="left:640px;top:420px;width:380px"><div class="stk" style="box-shadow:8px 8px 0 #141414;border-width:4px"><div class="cap" style="font-size:18px;padding:10px 14px 6px">proof · same run</div><canvas id="k2" width="372" height="163" style="margin:0 0 0 0"></canvas></div></div>
<div class="el" id="yt" style="left:110px;top:430px"><div class="yt"><div class="th"><div class="pl"></div></div><div class="tl">10-Key Test for a Job Interview: What to Expect</div></div></div>
<div class="el" id="fol" style="left:600px;top:880px;background:#141414;color:#fff;border-radius:50px;padding:22px 40px;font:800 50px Inter;box-shadow:8px 8px 0 #d7263d">+ Follow</div>
<div class="el" id="br" style="left:70px;top:420px"><div class="br"><div class="bar"><i style="background:#d7263d"></i><i style="background:#ffd23f"></i><i style="background:#5fd38d"></i><div class="u" id="url"></div></div><canvas id="k3" width="928" height="520"></canvas></div></div>
<div class="el stamp g" id="sf" style="left:620px;top:860px;font-size:80px">free</div>
<div class="el stamp" id="sn" style="left:90px;top:900px;font-size:64px">no sign-up</div>`,
    async update(t) {
      ['env', 't1m', 'tc', 'col', 'wt', 'ff', 'pad', 'dur', 'stl', 'tnet', 'tacc', 'pf', 'yt', 'fol', 'br', 'sf', 'sn'].forEach(hide);
      const fl = (k) => Math.sin(t * 1.6 + k) * 6, rt = runAt(t), R = run(rt);
      const H = W(0, 'here'), C = W(1, 'column'), T = W(1, 'timer'), K = W(1, 'keypad');
      // 1. the sealed test, then it opens
      if (t < H + 0.3) { pop('env', t, 0.05, { r: -3, y: fl(0) }); pop('t1m', t, 1.2, { r: 8 }); if (t > H) { const k = (t - H) / 0.3; set('env', { o: 1 - k, y: 300 * k, r: -3 - 20 * k, s: 1 }); set('t1m', { o: 1 - k, y: -200 * k, r: 8 + 30 * k, s: 1 }); } }
      // 2. the test itself: the real entry and what is typed
      if (t >= H && t < C) { pop('tc', t, H + 0.05, { r: -1, y: fl(1) }); out('tc', t, C - 0.3);
        $('tce').textContent = 'ENTRY ' + String(R.n + 1).padStart(3, '0'); $('tcc').textContent = clk(R.secs); $('tcn').textContent = NUM[R.n];
        $('tci').textContent = R.typed || 'Type here'; $('tci').className = 'in' + (R.typed ? '' : ' e'); }
      // 3. a column of numbers: the real entries, the current one on top
      if (t >= C - 0.1 && t < T) { pop('col', t, C); out('col', t, T - 0.3);
        for (let i = 0; i < 3; i++) { const e = $('sl' + i), n = R.n + i; e.className = 'slip' + (i ? '' : ' on'); e.innerHTML = `<b>${NUM[n]}</b><span>#${String(n + 1).padStart(2, '0')}</span>`;
          e.style.top = (i * 210) + 'px'; e.style.transform = `rotate(${[-1.5, 1, -0.5][i]}deg) translateX(${i * 14}px)`; e.style.opacity = i ? 0.9 - i * 0.15 : 1; } }
      // 4. the timer: the real clock
      const watch = (s, frac) => { $('wtt').textContent = clk(s); const a = frac * 2 * Math.PI, r = 200; $('arc').setAttribute('d', frac <= 0 ? '' : `M230 292 L230 ${292 - r} A${r} ${r} 0 ${frac > .5 ? 1 : 0} 1 ${230 + r * Math.sin(a)} ${292 - r * Math.cos(a)} Z`); };
      if (t >= T - 0.1 && t < K) { pop('wt', t, T, { r: 2, y: fl(2) }); out('wt', t, K - 0.3); watch(R.secs, Math.max(0, rt - K0) / 60); }
      // 5. the keypad: keys light with the real keystrokes
      if (t >= K - 0.1 && t < S2) { pop('pad', t, K, { r: -1, y: fl(3) }); out('pad', t, S2 - 0.3);
        document.querySelectorAll('.pk').forEach((e) => e.classList.remove('on'));
        if (R.last && rt - R.last.t < 0.15) { const id = R.last.k === 'Enter' ? 'pke' : R.last.k === '.' ? 'pkd' : 'pk' + R.last.k; $(id) && $(id).classList.add('on'); } }
      // 6. how long: 1 / 3 / 5 min (the site's options) and the clock running out
      if (t >= S2 - 0.1 && t < S3) { pop('dur', t, S2); pop('wt', t, S2 + 0.15, { s: 0.9, x: -170, y: 140 + fl(2) }); for (const id of ['dur', 'wt']) out(id, t, S3 - 0.3);
        $('c1').className = 'chipr' + (t >= W(2, 'minute') ? ' on' : ''); $('c3').className = 'chipr' + (t >= W(2, 'three') ? ' on' : ''); $('c3').style.background = t >= W(2, 'three') ? 'var(--red)' : '';
        watch(R.secs, Math.min(1, Math.max(0, rt - K0) / 60));
        if (t >= FAST0 && t < FAST1 + 0.2) { pop('ff', t, FAST0, { r: 4, x: -40, y: 160 }); $('ff').style.opacity = (t * 3) % 1 < 0.7 ? 1 : 0.6; }
        if (t >= W(2, 'listing')) { slam('stl', t, W(2, 'listing'), { r: -4 }); out('stl', t, S3 - 0.3); } }
      // 7. the two numbers that decide it, with the real result screen as proof
      if (t >= S3 - 0.1 && t < S4) { pop('pf', t, S3, { r: 3 }); await crop('k2', IMG.result, 0.1, 0, 0.8, 620 / 1706);
        if (t >= W(3, 'two') - 0.1) slam('tnet', t, W(3, 'two'), { r: -4, y: fl(4) }); if (t >= W(3, 'pass') - 0.1) slam('tacc', t, W(3, 'pass'), { r: 3, y: fl(5) });
        for (const id of ['pf', 'tnet', 'tacc']) out(id, t, S4 - 0.3); }
      // 8. the full video on this channel
      if (t >= S4 - 0.1 && t < SITE) { pop('yt', t, S4, { r: -1.5, y: fl(6) }); if (t >= W(4, 'channel') - 0.1) pop('fol', t, W(4, 'channel'), { r: -4 }); for (const id of ['yt', 'fol']) out(id, t, SITE - 0.3); }
      // 9. the site, big
      if (t >= SITE - 0.1) { pop('br', t, SITE, { r: 1, y: fl(7) }); await crop('k3', IMG.home, 0.18, 0.02, 0.64, 0.36, '#fff');
        const u = '10keytypingtest.com', n = Math.round(clamp((t - W(4, '10keytypingtest.com') + 0.1) / 0.7) * u.length); $('url').innerHTML = (n ? u.slice(0, n) : '') + `<span style="color:var(--red);opacity:${Math.sin(t * 8) > 0 ? 1 : 0}">|</span>`;
        if (t >= W(4, 'free')) slam('sf', t, W(4, 'free'), { r: -8 }); if (t >= W(4, 'free') + 0.9) slam('sn', t, W(4, 'free') + 0.9, { r: 5 }); }
    },
  };
})();
