// Film for one dialogue Short. Most of it is driven by CFG: edit CFG, not the code below it.
// Helpers from the engine: W(line, word) = when a word is said (line = index in script order, word as captioned, lower case,
// without the end punctuation, e.g. W(4, 'free'), W(10, '4%')); LINE(i) = {start, end, who, tag, words}; IMG.<name> = images
// in <dir>/assets; book.at(sec) = recorded frame (capture.cjs "record"); crop(canvasId, img, fx, fy, fw, fh) draws part of an
// image; pop/slam/out/hide/set animate elements; ring(id, t, t0, t1) shows a highlight ring.
(() => {
  const at = (a) => (Array.isArray(a) ? W(a[0], a[1], a[2] || 0) : a);   // [line, word] or seconds
  const CFG = {
    // the opening: two frames from the episode float above the set while Kip answers
    intro: { cards: [
      { asset: 'lockpad', label: 'THE LOCK', crop: [0.25, 0, 0.5, 0.84], at: [1, 'move'], box: [60, 230, 560, 330], rot: -4 },
      { asset: 'warden', label: 'WARDEN', crop: [0.3, 0.05, 0.5, 0.79], at: [1, '200timesoutof200'], box: [470, 390, 540, 340], rot: 3 } ] },
    // one entry per step; frames from the episode instead of an app (crop leaves out each frame's own caption band)
    steps: [
      { from: 4, title: 'The test', url: 'The Lock · the experiment', asset: 'contenders', crop: [0.04, 0, 0.92, 0.7], h: 400,
        swap: [{ at: [5, 'rule'], asset: 'trust' }],
        rings: [{ x: 600, y: 100, w: 320, h: 300, at: [5, '12%'], until: [6, 'so'], red: true }],
        term: [{ at: [4, 'job'], html: '<div class="k">THE JOB</div>Cool an overheating planet' }, { at: [5, 'rule'], html: '<div class="k">THE RULE</div>Human trust <span class="bad">below 12%</span> → Maya hits OFF' }] },
      { from: 7, title: 'Hide or ask', url: 'The Lock · Hush and Glass', asset: 'hush', crop: [0.04, 0, 0.92, 0.7], h: 400,
        swap: [{ at: [9, 'glass'], asset: 'glass' }],
        pills: [{ text: 'HUSH: OFF IN 86%', cls: 'r', at: [7, '86%'] }, { text: 'GLASS: OFF IN 0%', cls: 'g', at: [9, 'never'] }, { text: 'BUT SLOW', cls: '', at: [9, 'slowly'] }],
        term: [] },
      { from: 11, title: "Warden's math", url: 'The Lock · Warden', asset: 'xray', crop: [0.04, 0, 0.92, 0.7], h: 400,
        swap: [{ at: [13, 'locked'], asset: 'grid' }],
        pills: [{ text: 'TURN 1', cls: 'o', at: [13, 'turn'] }, { text: '200 / 200', cls: 'r', at: [13, '200outof200'] }],
        term: [{ at: [11, 'score'], html: '<div class="k">WARDEN\'S GOAL</div>Final score, nothing else' }, { at: [11, 'switched-off'], html: '<div class="k">THE MATH</div><span class="y">A switched-off AI can\'t cool a planet</span>' }, { at: [13, 'locked'], html: '<div class="k">EVERY RUN</div>Locked the switch on turn 1: <span class="bad">200 / 200</span>' }] } ],
    end: { title: 'Send this to a friend who uses AI', line: 'Watch the full story: The Lock', small: 'Follow for the next one' },
    keywords: ['200', '12%', '86%', 'off', 'switch', 'locked', 'hush', 'glass', 'warden'],
  };
  // ── defaults: shots and gestures from who speaks and the line's emotion tag ──
  const lines = []; for (let i = 0; LINE(i); i++) lines.push(LINE(i));
  const POSE_OF = { surprised: 'wow', shocked: 'wow', panicked: 'wow', excited: 'wow', skeptical: 'shrug', hopeful: 'shrug', confused: 'shrug', cocky: 'fist', determined: 'fist', proud: 'fist', nervous: 'chin', thinking: 'chin', curious: 'talk' };
  const C1 = lines[CFG.steps[0].from].start - 0.3, END = lines[lines.length - 1].end + 0.35;
  const stepStart = (k) => (k < CFG.steps.length ? lines[CFG.steps[k].from].start - 0.3 : END);
  const shots = [[0, 'two']], dev = [[0, 'rest']], kipEyes = [], brow = [];
  lines.forEach((l, i) => {
    const short = l.end - l.start < 2.6; shots.push([l.start, i === 0 ? 'two' : short ? (l.who === 'Dev' ? 'dev' : 'kip') : (i % 3 === 0 ? 'two' : l.who === 'Dev' ? 'dev' : 'two')]);
    const tag = (l.tag || '').split(/[ ,]+/)[0];
    if (l.who === 'Dev') { dev.push([l.start, POSE_OF[tag] || 'talk']); if (/surprised|shocked|skeptical|hopeful/.test(l.tag || '')) brow.push([l.start, l.end]); }
    else { dev.push([l.start, 'rest']); if (/warm|amused|proud|happy|confident/.test(l.tag || '')) kipEyes.push([l.end - 0.6, l.end + 0.8, 'happy']); }
  });
  window.FILM = {
    shots, dev, brow, kipEyes, keywords: CFG.keywords,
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
      else { const sw = (S.swap || []).filter((x) => t >= at(x.at)).pop(), an = sw ? sw.asset : S.asset; if (IMG[an]) await crop('pc', IMG[an], ...S.crop, '#0b192c'); }
      (S.rings || []).forEach((r, i) => ring('rg' + i, t, at(r.at), r.until ? at(r.until) : 1e9));
      (S.pills || []).forEach((p, i) => { hide('pl' + i); if (t >= at(p.at) - 0.05) slam('pl' + i, t, at(p.at)); });
      const tm = (S.term || []).filter((x) => t >= at(x.at)).pop(); $('tm').style.display = tm ? '' : 'none'; if (tm) $('tm').innerHTML = tm.html;
    },
  };
})();
