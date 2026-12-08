// Film for one dialogue Short. Most of it is driven by CFG: edit CFG, not the code below it.
// Helpers from the engine: W(line, word) = when a word is said (line = index in script order, word as captioned, lower case,
// without the end punctuation, e.g. W(4, 'free'), W(10, '4%')); LINE(i) = {start, end, who, tag, words}; IMG.<name> = images
// in <dir>/assets; book.at(sec) = recorded frame (capture.cjs "record"); crop(canvasId, img, fx, fy, fw, fh) draws part of an
// image; pop/slam/out/hide/set animate elements; ring(id, t, t0, t1) shows a highlight ring.
(() => {
  const at = (a) => (Array.isArray(a) ? W(a[0], a[1], a[2] || 0) : a);   // [line, word] or seconds
  const CFG = {
    // the opening: two or three real screens float above the set while Dev asks
    intro: { cards: [
      { asset: 'home', label: 'THE APP', crop: [0, 0, 1, 0.6], at: [1, 'see'], box: [60, 230, 560, 330], rot: -4 },
      { asset: 'result', label: 'THE RESULT', crop: [0, 0, 1, 0.5], at: [1, 'show'], box: [470, 390, 540, 340], rot: 3 } ] },
    // one entry per step; "from" = index of the line that starts the step (Kip's "Step one…")
    steps: [
      { from: 4, title: 'Open the app', url: 'app.example.com', asset: 'home', crop: [0.2, 0.03, 0.6, 0.35], h: 392,
        pills: [{ text: 'FREE', cls: 'g', at: [4, 'free'] }, { text: 'NO SIGN-UP', cls: '', at: [4, 'sign-up'] }],
        term: [] },
      { from: 6, title: 'Do the thing', url: 'app.example.com', asset: null, live: { from: [6, 'step'], speed: 1, crop: [0, 0, 1, 0.62] }, h: 387,
        rings: [{ x: 40, y: 110, w: 360, h: 140, at: [6, 'number'], until: [7, 'for'] }],
        term: [{ at: [6, 'step'], html: '<div class="k">LIVE</div>What the app shows, from the recording' }] },
      { from: 12, title: 'Read the result', url: 'Your result', asset: 'result', crop: [0.1, 0, 0.8, 0.36], h: 409,
        rings: [{ x: 290, y: 54, w: 366, h: 118, at: [14, 'first-number'], until: [14, 'second-number'] }],
        term: [{ at: [12, 'step'], html: '<div class="k">THIS RESULT</div>…' }] } ],
    end: { title: 'Send this to a friend who needs it', line: 'Free: app.example.com', small: 'Follow for the next one' },
    // gold words in the captions (lower case, as captioned); words said in CAPITALS are gold automatically
    // streak celebration on a word, e.g. [[W(14, 'five'), '5 IN A ROW']] (only for real streaks in a recorded run)
    celebrate: [],
    keywords: ['free', 'sign-up'],
  };
  // ── defaults: shots and gestures from who speaks and the line's emotion tag ──
  const lines = []; for (let i = 0; LINE(i); i++) lines.push(LINE(i));
  const POSE_OF = { surprised: 'wow', shocked: 'wow', panicked: 'wow', excited: 'wow', skeptical: 'shrug', hopeful: 'shrug', confused: 'shrug', cocky: 'fist', determined: 'fist', proud: 'fist', nervous: 'chin', thinking: 'chin', curious: 'talk' };
  const C1 = lines[CFG.steps[0].from].start - 0.3, END = lines[lines.length - 1].end + 0.35;
  const stepStart = (k) => (k < CFG.steps.length ? lines[CFG.steps[k].from].start - 0.3 : END);
  const shots = [[0, 'two']], dev = [[0, 'rest']], kipEyes = [], brow = [], devFace = [[0, null]], kipFace = [];
  // "characters": "tenkey" cast: Dev's face and Kip's LED eyes follow the tags too (rest = hands on the keypad, focused)
  const DEV_FACE = { panicked: 'frustrated', nervous: 'frustrated', frustrated: 'frustrated', surprised: 'surprised', shocked: 'surprised', cocky: 'achieved', proud: 'achieved', excited: 'achieved', relieved: 'achieved', determined: 'focus', thinking: 'focus', curious: 'focus' };
  const KIP_FACE = { warm: 'encourage', gently: 'encourage', calm: 'encourage', amused: 'encourage', confident: 'encourage', teasing: 'encourage', proud: 'excited', excited: 'excited', happy: 'excited', sad: 'disappointed', disappointed: 'disappointed', sighs: 'disappointed' };
  lines.forEach((l, i) => {
    const short = l.end - l.start < 2.6; shots.push([l.start, i === 0 ? 'two' : short ? (l.who === 'Dev' ? 'dev' : 'kip') : (i % 3 === 0 ? 'two' : l.who === 'Dev' ? 'dev' : 'two')]);
    const tag = (l.tag || '').split(/[ ,]+/)[0];
    if (l.who === 'Dev') { dev.push([l.start, POSE_OF[tag] || 'talk']); devFace.push([l.start, DEV_FACE[tag] || 'neutral'], [l.end + 0.4, null]); if (/surprised|shocked|skeptical|hopeful/.test(l.tag || '')) brow.push([l.start, l.end]); }
    else { dev.push([l.start, 'rest']); if (KIP_FACE[tag]) kipFace.push([l.end - 0.6, l.end + 0.9, KIP_FACE[tag]]); if (/warm|amused|proud|happy|confident/.test(l.tag || '')) kipEyes.push([l.end - 0.6, l.end + 0.8, 'happy']); }
  });
  window.FILM = {
    shots, dev, brow, kipEyes, devFace, kipFace, keywords: CFG.keywords,
    // streak celebration (tenkey cast): Kip spins, the ring glows gold, keys chase, confetti, a badge. [[time, 'BADGE TEXT'], ...]
    celebrate: CFG.celebrate || [],
    subSlots: (t) => (t < C1 - 0.2 || t >= END ? [1640, 1560, 1720, 900] : [1062, 1640, 1720, 1560]),
    cy: (t) => (t < C1 - 0.4 ? 1240 : t >= END ? 1480 : lerp(1240, 1480, sm((t - (C1 - 0.4)) / 0.6))),
    setup() {
      $('cards').innerHTML = CFG.intro.cards.map((c, i) => `<div class="cardi" id="ic${i}" style="left:${c.box[0]}px;top:${c.box[1]}px;width:${c.box[2]}px;height:${c.box[3]}px"><canvas id="icv${i}" width="${c.box[2] - 10}" height="${c.box[3] - 10}"></canvas><b>${c.label}</b></div>`).join('');
      $('end').innerHTML = `<div class="ic"><svg width="170" height="200" viewBox="0 0 170 200">${[0, 1, 2].flatMap((c) => [0, 1, 2, 3].map((r) => `<rect x="${c * 56 + 4}" y="${r * 50 + 4}" width="48" height="42" rx="9" fill="${r === 1 ? '#e0673d' : '#f3c35b'}"/>`)).join('')}</svg></div>
        <h2>${CFG.end.title}</h2><p>${CFG.end.line}</p><small>${CFG.end.small}</small>`;
      $('strip').style.opacity = 0;
    },
    async update(t) {
      CFG.intro.cards.forEach((c, i) => ($('ic' + i).style.opacity = 0));
      if (t < C1) for (const [i, c] of CFG.intro.cards.entries()) { pop('ic' + i, t, at(c.at), { r: c.rot || 0 }); out('ic' + i, t, C1 - 0.45); if (IMG[c.asset]) await crop('icv' + i, IMG[c.asset], ...c.crop); }
      const P = $('panel');
      if (t < C1 - 0.2 || t >= END) P.style.opacity = 0; else { const k = easeOut((t - (C1 - 0.2)) / 0.4); P.style.opacity = k; P.style.transform = `translateY(${(1 - k) * -60}px)`; }
      $('end').style.opacity = t >= END ? easeOut((t - END) / 0.35) : 0;
      if (t < C1 - 0.2 || t >= END) return;
      let si = 0; while (si < CFG.steps.length - 1 && t >= stepStart(si + 1)) si++;
      const S = CFG.steps[si], c0 = stepStart(si), c1 = stepStart(si + 1), n = CFG.steps.length;
      $('pstep').textContent = `STEP ${si + 1}/${n}`;
      $('pbars').innerHTML = CFG.steps.map((_, i) => `<i class="${i === si ? 'on' : ''}"><u style="transform:scaleX(${i < si ? 1 : i > si ? 0 : clamp((t - c0) / (c1 - c0))})"></u></i>`).join('');
      $('ptitle').textContent = S.title;
      const B = $('pbody');
      if (B.dataset.s !== String(si)) { B.dataset.s = String(si);
        B.innerHTML = `<div class="brw"><div class="bar"><i style="background:#ff6058"></i><i style="background:#ffbd2e"></i><i style="background:#28c840"></i><span>${S.url}</span></div>
          <div style="position:relative;background:#0f1512"><canvas id="pc" width="944" height="${S.h}"></canvas>${(S.rings || []).map((r, i) => `<div class="ring" id="rg${i}" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px${r.red ? ';border-color:#ff6b5e' : ''}"></div>`).join('')}</div></div>
          <div class="pills">${(S.pills || []).map((p, i) => `<span class="pill ${p.cls}" id="pl${i}">${p.text}</span>`).join('')}</div><div class="term" id="tm" style="display:none"></div>`; }
      if (S.live) { const rt = (t - at(S.live.from)) * (S.live.speed || 1); await crop('pc', book.at(Math.max(0, rt)), ...S.live.crop); }
      else if (IMG[S.asset]) await crop('pc', IMG[S.asset], ...S.crop, '#fff');
      (S.rings || []).forEach((r, i) => ring('rg' + i, t, at(r.at), r.until ? at(r.until) : 1e9));
      (S.pills || []).forEach((p, i) => { hide('pl' + i); if (t >= at(p.at) - 0.05) slam('pl' + i, t, at(p.at)); });
      const tm = (S.term || []).filter((x) => t >= at(x.at)).pop(); $('tm').style.display = tm ? '' : 'none'; if (tm) $('tm').innerHTML = tm.html;
    },
  };
})();
