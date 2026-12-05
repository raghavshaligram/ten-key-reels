// Short 1 as a dialogue: Dev (Will) asks, Kip (the robot) shows the real test in three steps.
// Numbers come from the real run (run.json, result.json). Beats hang on spoken words: W(line, word).
(() => {
  const KEYS = window.__DATA.footage.keys, SLIP = KEYS.find((k) => k.slip);
  const ENT = []; KEYS.forEach((k) => { if (k.k !== 'Enter') (ENT[k.entry - 1] = ENT[k.entry - 1] || []).push(k); });
  const st = (i) => LINE(i).start;
  const C1 = st(4) - 0.3, C2 = st(6) - 0.3, C3 = st(12) - 0.3, END = LINE(18).end + 0.35;
  // step 2 plays the real run at about 2x, so the slip lands on "slip"
  const R0 = C2 + 0.6, R1 = W(10, 'slip') + 0.2; const SP = (SLIP.t - K0) / (R1 - R0);
  const runAt = (t) => (t < R0 ? K0 - 0.5 : t < R1 ? K0 + (t - R0) * SP : SLIP.t + Math.min(t - R1, 1.2) * 0.25);
  const state = (rt) => { const done = KEYS.filter((k) => k.t <= rt), ents = done.filter((k) => k.k === 'Enter').map((k) => k.entry);
    const bad = ents.filter((e) => ENT[e - 1].some((k) => k.slip)).length; const last = done[done.length - 1];
    return { n: ents.length, right: ents.length - bad, secs: Math.max(0, 60 - Math.floor(rt - K0)), last, slipNow: last && last.slip }; };
  const pill = (id, cls, txt) => `<span class="pill ${cls}" id="${id}">${txt}</span>`;
  window.FILM = {
    subSlots: (t) => (t < C1 - 0.2 || t >= END ? [1640, 1560, 1720, 900] : [1062, 1640, 1720, 1560]),
    keywords: ['10-key', 'three', 'steps', '10keytypingtest.com', 'free', 'sign-up', 'enter', 'minute', 'three.', 'slip', '4%', 'mistake', 'numbers', 'net', 'kph', 'accuracy', '9,540', '95.7%', 'pass', '10,000', '95%', 'tonight', 'timed', 'friday'],
    cy: (t) => (t < C1 - 0.4 ? 1240 : t >= END ? 1480 : lerp(1240, 1480, sm((t - (C1 - 0.4)) / 0.6))),
    shots: [[0, 'two'], [W(0, 'what') - 0.1, 'dev'], [st(1), 'kip'], [st(2), 'dev'], [st(3), 'two'], [st(5), 'dev'], [st(6), 'two'], [st(7), 'dev'], [st(8), 'kip'],
      [st(9), 'dev'], [st(10), 'two'], [st(11), 'dev'], [st(12), 'two'], [st(13), 'dev'], [st(14), 'kip'], [st(15), 'dev'], [st(16), 'kip'], [st(17), 'dev'], [st(18), 'two']],
    dev: [[0, 'wow'], [1.4, 'talk'], [st(1), 'rest'], [st(2), 'shrug'], [st(3), 'rest'], [st(5), 'shrug'], [st(6), 'rest'], [st(7), 'talk'], [st(8), 'rest'],
      [st(9), 'fist'], [st(10), 'rest'], [W(10, 'slip'), 'chin'], [st(11), 'wow'], [st(12), 'rest'], [st(13), 'point'], [st(14), 'rest'], [st(15), 'shrug'], [st(16), 'chin'], [st(17), 'fist'], [st(18), 'rest']],
    brow: [[st(2), LINE(2).end], [st(15), LINE(15).end]],
    kipEyes: [[st(3), st(3) + 1.6, 'happy'], [st(18) + 1.2, 99, 'happy']],
    setup() {
      $('cards').innerHTML = `<div class="cardi" id="ca" style="left:60px;top:230px;width:560px;height:330px"><canvas id="cv1" width="550" height="320"></canvas><b>THE TEST</b></div>
        <div class="cardi" id="cb" style="left:470px;top:390px;width:540px;height:340px"><canvas id="cv2" width="530" height="330"></canvas><b>YOUR SCORE</b></div>`;
      $('end').innerHTML = `<div class="ic"><svg width="170" height="200" viewBox="0 0 170 200">${[0, 1, 2].flatMap((c) => [0, 1, 2, 3].map((r) => `<rect x="${c * 56 + 4}" y="${r * 50 + 4}" width="48" height="42" rx="9" fill="${r === 1 ? '#e0673d' : '#f3c35b'}"/>`)).join('')}</svg></div>
        <h2>Send this to a friend with a data entry interview</h2><p>Free 1-minute test: 10keytypingtest.com</p><small>Follow for the next one</small>`;
      $('strip').style.opacity = 0;
    },
    async update(t) {
      // intro: two real cards above the set
      const intro = t < C1;
      for (const id of ['ca', 'cb']) $(id).style.opacity = 0;
      if (intro) { pop('ca', t, W(1, 'see'), { r: -4 }); pop('cb', t, W(1, 'show'), { r: 3 }); for (const id of ['ca', 'cb']) out(id, t, C1 - 0.45);
        await crop('cv1', book.at(K0 + 8), 0.2, 0, 0.8, 0.62); await crop('cv2', IMG.result, 0.1, 0, 0.8, 620 / 1706); }
      // the step panel
      const P = $('panel');
      if (t < C1 - 0.2 || t >= END) P.style.opacity = 0; else { const k = easeOut((t - (C1 - 0.2)) / 0.4); P.style.opacity = k; P.style.transform = `translateY(${(1 - k) * -60}px)`; }
      $('end').style.opacity = t >= END ? easeOut((t - END) / 0.35) : 0;
      if (t < C1 - 0.2 || t >= END) return;
      const step = t < C2 ? 1 : t < C3 ? 2 : 3, c0 = [C1, C2, C3][step - 1], c1 = [C2, C3, END][step - 1];
      $('pstep').textContent = `STEP ${step}/3`;
      [...$('pbars').children].forEach((b, i) => { b.className = i === step - 1 ? 'on' : ''; b.firstChild.style.transform = `scaleX(${i < step - 1 ? 1 : i > step - 1 ? 0 : clamp((t - c0) / (c1 - c0))})`; });
      const B = $('pbody');
      if (step === 1) {
        $('ptitle').textContent = 'Open the test';
        if (B.dataset.s !== '1') { B.dataset.s = '1'; B.innerHTML = `<div class="brw"><div class="bar"><i style="background:#ff6058"></i><i style="background:#ffbd2e"></i><i style="background:#28c840"></i><span id="u1"></span></div><canvas id="h1" width="944" height="392"></canvas></div>
          <div class="pills">${pill('p1', 'g', 'FREE')}${pill('p2', '', 'NO SIGN-UP')}${pill('p3', 'o', '1 MINUTE')}</div>`; }
        await crop('h1', IMG.home, 0.22, 0.03, 0.56, 0.33, '#fff');
        const u = '10keytypingtest.com', n = Math.round(clamp((t - W(4, 'open')) / 0.9) * u.length); $('u1').textContent = u.slice(0, n);
        hide('p1'); hide('p2'); hide('p3'); if (t >= W(4, 'free') - 0.05) slam('p1', t, W(4, 'free')); if (t >= W(4, 'sign-up') - 0.1) slam('p2', t, W(4, 'sign-up')); if (t >= st(5)) slam('p3', t, st(5) + 0.1);
      }
      if (step === 2) {
        $('ptitle').textContent = 'Type for one minute';
        if (B.dataset.s !== '2') { B.dataset.s = '2'; B.innerHTML = `<div class="brw" style="position:relative"><div class="bar"><i style="background:#ff6058"></i><i style="background:#ffbd2e"></i><i style="background:#28c840"></i><span>10keytypingtest.com</span></div>
            <div style="position:relative"><canvas id="h2" width="944" height="387"></canvas><div class="ring" id="rg1" style="left:36px;top:110px;width:360px;height:144px"></div><div class="ring" id="rg2" style="left:802px;top:0px;width:140px;height:74px"></div><div class="ring" id="rg3" style="left:0;top:248px;width:644px;height:92px;border-color:#ff6b5e"></div><div class="ff" id="ffx">▶▶ ${Math.round(SP)}×</div></div></div>
          <div class="term" id="tm"></div>`; }
        const rt = runAt(t), S = state(rt); await crop('h2', book.at(rt), 0.2, 0, 0.8, 0.62);
        ring('rg1', t, W(6, 'number'), st(7) - 0.2); ring('rg2', t, st(8), st(9) + 1); ring('rg3', t, R1 - 0.05, C3 - 0.3);
        $('ffx').style.opacity = t >= R0 && t < R1 ? ((t * 3) % 1 < 0.7 ? 1 : 0.6) : 0;
        const slipped = rt >= SLIP.t;
        $('tm').innerHTML = `<div class="k">LIVE · THIS RUN</div>Entry <span class="y">${String(Math.min(S.n + 1, 99)).padStart(3, '0')}</span> · <span class="y">0:${String(S.secs % 60).padStart(2, '0')}</span> left<br>`
          + (slipped ? `<span class="bad">✕ one wrong entry</span> · ${S.right} / ${S.n + (slipped && S.n < 12 ? 1 : 0)} right<br><span class="${t >= W(10, '4%') ? 'bad' : 'k'}">${t >= W(10, '4%') ? 'cost at the end: −4.3% accuracy' : ''}</span>`
            : `<span class="ok">✓ ${S.right} right</span> · 0 wrong`);
      }
      if (step === 3) {
        $('ptitle').textContent = 'Read two numbers';
        if (B.dataset.s !== '3') { B.dataset.s = '3'; B.innerHTML = `<div class="brw"><div class="bar"><i style="background:#ff6058"></i><i style="background:#ffbd2e"></i><i style="background:#28c840"></i><span>Your result</span></div>
            <div style="position:relative;background:#0f1512"><canvas id="h3" width="944" height="409"></canvas><div class="ring" id="rn" style="left:292px;top:54px;width:366px;height:118px"></div><div class="ring" id="ra" style="left:278px;top:278px;width:160px;height:106px"></div></div></div>
          <div class="term" id="tm3"></div>`; }
        await crop('h3', IMG.result, 0.1, 0, 0.8, 620 / 1706);
        ring('rn', t, W(14, '9,540'), W(14, '95.7%') - 0.15); ring('ra', t, W(14, '95.7%'), st(15) + 0.6);
        const pm = t >= W(16, 'common');
        $('tm3').innerHTML = pm ? `<div class="k">A COMMON PASS MARK</div><span class="y">10,000 KPH · 95%</span><br>This run: 9,540 KPH · 95.7% → <span class="bad">460 to go</span>`
          + (t >= W(18, 'one') ? `<br><span class="ok">One timed test a day</span>` : '')
          : `<div class="k">THIS RUN</div>Net KPH <span class="y">${t >= W(14, '9,540') ? '9,540' : '…'}</span> · Accuracy <span class="y">${t >= W(14, '95.7%') ? '95.7%' : '…'}</span>`;
      }
    },
  };
})();
