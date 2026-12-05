// Short 1 in the playbook layout. Visual beats hang on spoken words: W(line, word).
(() => {
  const START = W(0, 'here') + 0.55, FAST0 = W(2, 'the', 0) - 0.1, FAST1 = 17.3, KEND = K0 + 60;
  const real = K0 + (FAST0 - START);
  const runAt = (t) => (t < START ? K0 - 1 : t < FAST0 ? K0 + (t - START) : t < FAST1 ? real + (t - FAST0) * (KEND - 0.2 - real) / (FAST1 - FAST0) : KEND - 0.2);
  const speed = Math.round((KEND - 0.2 - real) / (FAST1 - FAST0));
  const S1 = W(1, 'a'), S2 = W(2, 'this') - 0.1, S3 = W(3, 'and') - 0.1, S4 = W(4, 'the') - 0.1;
  const lock = `<svg width="150" height="170" viewBox="0 0 150 170"><path d="M35 75 V50 a40 40 0 0 1 80 0 V75" fill="none" stroke="#141414" stroke-width="16"/><rect x="12" y="70" width="126" height="92" rx="18" fill="#ffd23f" stroke="#141414" stroke-width="7"/><circle cx="75" cy="112" r="13" fill="#141414"/><rect x="69" y="112" width="12" height="28" rx="5" fill="#141414"/></svg>`;
  window.FILM = {
    issue: '10-KEY PREP #01',
    // the presenter matches the voice (Will): an original man with short curly hair, a beard and round glasses
    presenter: { look: 'nico', beard: true, glasses: true, skin: '#E2A77E', skinS: '#C98A62', hair: '#231915', hairS: '#160F0C', knit: '#4E5B67', knitS: '#3C4752', knitH: '#66737f', top: '#F7F4EE', cheek: '#E07D68' },
    chapters: [[0, 'THE HOOK'], [S1, 'THE SCREEN'], [S3, 'THE SCORE'], [S4, 'YOUR MOVE']],
    heads: [[0, 'Nobody shows you <r>this.</r>'], [W(0, 'here'), 'Here it <g>is.</g>'], [W(1, 'column'), 'A <g>column</g> of numbers.'], [W(1, 'timer'), 'A <g>timer.</g>'], [W(1, 'keypad'), 'One <g>keypad.</g>'],
      [S2, '<g>1 minute.</g> Some run <r>3.</r>'], [W(2, 'listing'), 'Check the <g>listing.</g>'], [S3, 'Two numbers <r>decide.</r>'], [S4, 'Full video <g>here.</g>'], [W(4, 'test', 0), 'Try it <g>free.</g>']],
    accents: { nobody: 'r', here: 'g', column: 'g', timer: 'g', keypad: 'g', minute: 'g', three: 'r', listing: 'g', two: 'r', pass: 'g', channel: 'g', free: 'g', '10keytypingtest.com': 'g' },
    notes: [[W(0, 'here'), 'The real test'], [W(1, 'numbers'), 'Numbers, one by one'], [W(1, 'timer'), 'A timer'], [W(1, 'keypad'), 'One keypad'], [W(2, 'minute'), '1 minute (some: 3)'],
      [W(3, 'numbers'), 'Net KPH · 9,540'], [W(3, 'pass'), 'Accuracy · 95.7%'], [W(4, 'channel'), 'Full video: this channel'], [W(4, 'free'), 'Free test, no sign-up']],
    poses: [[0, 'rest'], [0.3, 'think'], [W(0, 'here') - 0.1, 'present'], [W(1, 'column') - 0.1, 'point'], [W(1, 'keypad') - 0.1, 'thumbs'], [W(2, 'minute') - 0.2, 'present'], [W(2, 'three') - 0.2, 'think'],
      [W(2, 'listing') - 0.2, 'point'], [S3 + 0.1, 'present'], [W(3, 'two') - 0.1, 'point'], [W(3, 'pass') - 0.1, 'thumbs'], [S4 + 0.1, 'wave'], [W(4, 'test', 0) - 0.1, 'point'], [W(4, 'free') - 0.1, 'thumbs'], [W(4, 'free') + 1.6, 'rest']],
    stage: `
      <div class="el stk" id="pt" style="left:75px;top:440px;width:920px"><div class="cap">10-key test · live · 1 minute</div><div style="position:relative;margin:0 14px 14px"><div class="win"><canvas id="k0" width="882" height="361"></canvas></div>
        <div class="ring" id="r-col" style="left:40px;top:108px;width:320px;height:126px"></div><div class="ring" id="r-tim" style="left:756px;top:2px;width:120px;height:62px"></div><div class="ring" id="r-key" style="left:626px;top:80px;width:252px;height:280px"></div></div></div>
      <div class="el" id="lock" style="left:465px;top:600px">${lock}</div>
      <div class="el" id="dur" style="left:80px;top:450px;display:flex;gap:22px"><span class="chipr" id="c1">1 min</span><span class="chipr" id="c3">3 min</span><span class="chipr" id="c5">5 min</span></div>
      <div class="el stk" id="pc" style="left:180px;top:620px;width:720px"><div class="cap">the real clock</div><div class="win" style="margin:0 14px 14px"><canvas id="k1" width="682" height="250"></canvas></div></div>
      <div class="el tagk" id="ff" style="left:700px;top:600px">▶▶ ${speed}×</div>
      <div class="el stamp" id="st3" style="left:640px;top:430px">some: 3 min</div>
      <div class="el stamp g" id="stl" style="left:120px;top:960px">check the listing</div>
      <div class="el stk" id="pr" style="left:75px;top:450px;width:920px"><div class="cap">your result · same run</div><div style="position:relative;margin:0 14px 14px"><div class="win"><canvas id="k2" width="882" height="386"></canvas></div>
        <div class="ring" id="r-net" style="left:272px;top:52px;width:340px;height:108px"></div><div class="ring" id="r-acc" style="left:260px;top:258px;width:150px;height:100px"></div></div></div>
      <div class="el stk y" id="pv" style="left:110px;top:520px;width:860px;padding:40px 46px"><div style="font:800 46px/1.1 Inter">▶ Full walkthrough</div><div style="font:600 34px/1.3 Inter;margin-top:12px">10-Key Test for a Job Interview: What to Expect</div><div style="display:inline-block;margin-top:26px;background:#141414;color:#fff;border-radius:40px;padding:16px 30px;font:800 34px Inter">+ Follow</div></div>
      <div class="el stk" id="ps" style="left:75px;top:450px;width:920px"><div style="height:70px;display:flex;align-items:center;gap:12px;padding:0 22px;border-bottom:4px solid #141414;font:500 30px Mono"><i style="width:16px;height:16px;border-radius:50%;background:#d7263d"></i><i style="width:16px;height:16px;border-radius:50%;background:#ffd23f"></i><i style="width:16px;height:16px;border-radius:50%;background:#1f9d55"></i><span style="margin-left:14px" id="url"></span></div><canvas id="k3" width="910" height="397"></canvas></div>
      <div class="el stamp g" id="sf" style="left:640px;top:820px">free</div>
      <div class="el stamp" id="sn" style="left:110px;top:880px">no sign-up</div>`,
    poses_note: '',
    async update(t) {
      const ids = ['pt', 'lock', 'dur', 'pc', 'ff', 'st3', 'stl', 'pr', 'pv', 'ps', 'sf', 'sn']; ids.forEach(hide);
      const fl = (k) => Math.sin(t * 1.6 + k) * 5;
      if (t < S2) { // the test: locked, then live
        pop('pt', t, 0.05, { r: -1, y: fl(0) }); out('pt', t, S2 - 0.25);
        const rt = runAt(t); await crop('k0', book.at(Math.max(0, rt)), 0.2, 0, 0.8, 0.62);
        const b = Math.max(0, 14 * (1 - clamp((t - W(0, 'here')) / 0.3))); $('k0').style.filter = b ? `blur(${b}px)` : 'none';
        if (t < W(0, 'here') + 0.35) { pop('lock', t, 0.35); if (t > W(0, 'here')) { const k = (t - W(0, 'here')) / 0.35; set('lock', { o: 1 - k, y: -300 * k, r: 40 * k, s: 1 }); } }
        ring('r-col', t, W(1, 'column'), W(1, 'timer') - 0.1); ring('r-tim', t, W(1, 'timer'), W(1, 'keypad') - 0.1); ring('r-key', t, W(1, 'keypad'), S2 - 0.3);
      }
      if (t >= S2 - 0.1 && t < S3) { // how long it runs
        pop('dur', t, S2); pop('pc', t, S2 + 0.15, { r: 1, y: fl(1) }); for (const id of ['dur', 'pc']) out(id, t, S3 - 0.25);
        $('c1').className = 'chipr' + (t >= W(2, 'minute') ? ' on' : ''); $('c3').className = 'chipr' + (t >= W(2, 'three') ? ' on' : ''); $('c3').style.background = t >= W(2, 'three') ? 'var(--red)' : '';
        const rt = runAt(t); await crop('k1', book.at(rt), 0.78, 0, 0.22, 0.11);
        if (t >= W(2, 'three')) slam('st3', t, W(2, 'three') + 0.1, { r: 6 }); if (t >= W(2, 'listing')) slam('stl', t, W(2, 'listing'), { r: -5 });
        if (t >= FAST0 && t < FAST1 + 0.2) { pop('ff', t, FAST0, { r: 4 }); $('ff').style.opacity = (t * 3) % 1 < 0.7 ? 1 : 0.6; }
        for (const id of ['st3', 'stl']) out(id, t, S3 - 0.25);
      }
      if (t >= S3 - 0.1 && t < S4) { // the result of the same run
        pop('pr', t, S3, { r: -1, y: fl(2) }); out('pr', t, S4 - 0.25); await crop('k2', IMG.result, 0.1, 0, 0.8, 620 / 1706);
        ring('r-net', t, W(3, 'two'), W(3, 'pass') - 0.1); ring('r-acc', t, W(3, 'pass'), 99);
      }
      if (t >= S4 - 0.1 && t < W(4, 'the', 1) - 0.1) { pop('pv', t, S4, { r: -1.5, y: fl(3) }); out('pv', t, W(4, 'the', 1) - 0.35); }
      if (t >= W(4, 'the', 1) - 0.3) { const a = W(4, 'the', 1) - 0.2; pop('ps', t, a, { r: 1, y: fl(4) }); await crop('k3', IMG.home, 0, 0, 1, 0.62, '#fff');
        const u = '10keytypingtest.com', n = Math.round(clamp((t - W(4, '10keytypingtest.com') + 0.1) / 0.7) * u.length); $('url').innerHTML = u.slice(0, n) + `<span style="color:var(--red);opacity:${Math.sin(t * 8) > 0 ? 1 : 0}">|</span>`;
        if (t >= W(4, 'free')) slam('sf', t, W(4, 'free'), { r: -8 }); if (t >= W(4, 'free') + 0.9) slam('sn', t, W(4, 'free') + 0.9, { r: 5 }); }
    },
  };
})();
