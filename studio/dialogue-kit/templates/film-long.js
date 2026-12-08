// Film for a LONG-FORM dialogue video (1920x1080, "format": "long" in script.json). Edit CFG, not the code below it.
// Layout: Dev and Kip on the left third, the panel on the right, captions along the bottom, a chapter card before
// every named chapter (the script's chapter "name"; the cold open has name ""). Same helpers as templates/film.js:
// W(line, word), LINE(i), IMG.<name>, book.at(sec), crop(), pop/slam/out/hide, ring().
(() => {
  const at = (a) => (Array.isArray(a) ? W(a[0], a[1], a[2] || 0) : a);
  const CFG = {
    // one entry per script chapter, in order (the cold open first). Each shows one panel; give each a NEW visual.
    // kind: 'shot' (asset + crop), 'live' (the recording: from, speed, crop), or 'html' (your own markup + an update fn)
    panels: [
      { pill: 'APP TUTORIAL', title: 'The problem', kind: 'live', live: { from: 0, speed: 1, crop: [0, 0, 1, 0.62] }, url: 'app.example.com', h: 408,
        rings: [{ x: 700, y: 80, w: 280, h: 300, at: [0, 'keypad'], until: [1, 'they'] }],
        term: [{ at: [0, 'looking'], html: '<div class="k">THE HABIT TO BREAK</div>…' }] },
      { pill: 'CHAPTER 1', title: 'Chapter one title', kind: 'shot', asset: 'home', crop: [0.2, 0.03, 0.6, 0.35], url: 'app.example.com', h: 408,
        pills: [{ text: 'FREE', cls: 'g', at: [2, 'free'] }] },
      // { pill: 'CHAPTER 2', title: '…', kind: 'html', html: '<div id="mine">…</div>', update: (t) => { … } },
    ],
    end: { title: 'Send this to a friend who needs it', line: 'Free: app.example.com', small: 'Subscribe for the next one' },
    // streak celebration on a word, e.g. [[W(14, 'five'), '5 IN A ROW']] (only for real streaks in a recorded run)
    celebrate: [],
    keywords: ['free'],
    endCard: true,
  };
  // ── chapters from the timeline; shots, gestures and eyes from who speaks and the tags ──
  const TL = window.__DATA.timeline, CH = TL.chapters; const lines = []; for (let i = 0; LINE(i); i++) lines.push(LINE(i));
  const END = lines[lines.length - 1].end + 0.35;
  const POSE_OF = { surprised: 'wow', shocked: 'wow', panicked: 'wow', excited: 'wow', frustrated: 'chin', skeptical: 'shrug', hopeful: 'shrug', confused: 'shrug', cocky: 'fist', determined: 'fist', proud: 'fist', nervous: 'chin', thinking: 'chin', curious: 'talk' };
  const shots = [[0, 'two']], dev = [[0, 'rest']], kipEyes = [], brow = [], devFace = [[0, null]], kipFace = [];
  // "characters": "tenkey" cast: Dev's face and Kip's LED eyes follow the tags too (rest = hands on the keypad, focused)
  const DEV_FACE = { panicked: 'frustrated', nervous: 'frustrated', frustrated: 'frustrated', surprised: 'surprised', shocked: 'surprised', cocky: 'achieved', proud: 'achieved', excited: 'achieved', relieved: 'achieved', determined: 'focus', thinking: 'focus', curious: 'focus' };
  const KIP_FACE = { warm: 'encourage', gently: 'encourage', calm: 'encourage', amused: 'encourage', confident: 'encourage', teasing: 'encourage', proud: 'excited', excited: 'excited', happy: 'excited', sad: 'disappointed', disappointed: 'disappointed', sighs: 'disappointed' };
  lines.forEach((l, i) => { const short = l.end - l.start < 2.6, tag = (l.tag || '').split(/[ ,]+/)[0];
    shots.push([l.start, short ? (l.who === 'Dev' ? 'dev' : 'kip') : ['two', l.who === 'Dev' ? 'dev' : 'kip', 'wide'][i % 3]]);
    if (l.who === 'Dev') { dev.push([l.start, POSE_OF[tag] || 'talk']); devFace.push([l.start, DEV_FACE[tag] || 'neutral'], [l.end + 0.4, null]); if (/surprised|shocked|skeptical|hopeful/.test(l.tag || '')) brow.push([l.start, l.end]); }
    else { dev.push([l.start, 'rest']); if (KIP_FACE[tag]) kipFace.push([l.end - 0.6, l.end + 0.9, KIP_FACE[tag]]); if (/warm|amused|proud|happy|confident/.test(l.tag || '')) kipEyes.push([l.end - 0.6, l.end + 0.8, 'happy']); } });
  const chOf = (t) => { let k = 0; CH.forEach((c, i) => { if (t >= (c.lines[0] ? c.lines[0].start : c.start) - 0.15) k = i; }); return k; };
  window.FILM = {
    shots, dev, brow, kipEyes, devFace, kipFace, keywords: CFG.keywords,
    // streak celebration (tenkey cast): Kip spins, the ring glows gold, keys chase, confetti, a badge. [[time, 'BADGE TEXT'], ...]
    celebrate: CFG.celebrate || [],
    cx: () => 400, cy: () => 610, subSlots: () => [962],
    setup() {
      const css = document.createElement('style'); css.textContent = `#chapcard{left:0;top:0;width:1920px;height:1080px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(10,7,6,.72)}
        #chapcard small{font:800 34px Inter;letter-spacing:.3em;color:#e0673d}#chapcard b{font:700 130px Lora;color:#f6efe6;margin-top:10px}`;
      document.head.appendChild(css);
      const cc = document.createElement('div'); cc.className = 'el'; cc.id = 'chapcard'; cc.innerHTML = '<small></small><b></b>'; document.body.insertBefore(cc, $('sub'));
      $('strip').style.opacity = 0; $('cards').innerHTML = '';
      $('end').innerHTML = `<div class="ic"><svg width="170" height="200" viewBox="0 0 170 200">${[0, 1, 2].flatMap((c) => [0, 1, 2, 3].map((r) => `<rect x="${c * 56 + 4}" y="${r * 50 + 4}" width="48" height="42" rx="9" fill="${r === 1 ? '#e0673d' : '#f3c35b'}"/>`)).join('')}</svg></div>
        <h2>${CFG.end.title}</h2><p>${CFG.end.line}</p><small>${CFG.end.small}</small>`;
    },
    async update(t) {
      // chapter card in the pause before each named chapter
      let card = 0, cn = 0; CH.forEach((c, i) => { if (!c.name || !c.lines[0]) return; cn++; const a = c.start, b = c.lines[0].start;
        if (t >= a && t < b + 0.2) { card = Math.min(easeOut((t - a) / 0.25), 1 - easeOut((t - (b - 0.1)) / 0.3)); $('chapcard').firstChild.textContent = 'CHAPTER ' + cn; $('chapcard').lastChild.textContent = c.name; } });
      $('chapcard').style.opacity = card; $('chapcard').style.transform = `scale(${1.04 - 0.04 * card})`;
      $('end').style.opacity = CFG.endCard && t >= END ? easeOut((t - END) / 0.35) : 0; $('panel').style.opacity = t >= END && CFG.endCard ? 0 : 1; $('panel').style.transform = 'none';
      const k = Math.min(chOf(t), CFG.panels.length - 1), P = CFG.panels[k], B = $('pbody');
      $('pstep').textContent = P.pill; $('pbars').innerHTML = ''; $('ptitle').textContent = P.title;
      if (B.dataset.s !== String(k)) { B.dataset.s = String(k);
        B.innerHTML = P.kind === 'html' ? P.html : `<div class="brw"><div class="bar"><i style="background:#ff6058"></i><i style="background:#ffbd2e"></i><i style="background:#28c840"></i><span>${P.url || ''}</span></div>
          <div style="position:relative;background:#0f1512"><canvas id="pc" width="996" height="${P.h || 408}"></canvas>${(P.rings || []).map((r, i) => `<div class="ring" id="rg${i}" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px${r.red ? ';border-color:#ff6b5e' : ''}"></div>`).join('')}</div></div>
          <div class="pills">${(P.pills || []).map((p, i) => `<span class="pill ${p.cls}" id="pl${i}">${p.text}</span>`).join('')}</div><div class="term" id="tm" style="display:none"></div>`; }
      if (P.kind === 'html') { if (P.update) await P.update(t); return; }
      if (P.kind === 'live') await crop('pc', book.at(Math.max(0, K0 + (t - at(P.live.from)) * (P.live.speed || 1))), ...P.live.crop);
      else if (IMG[P.asset]) await crop('pc', IMG[P.asset], ...P.crop, '#fff');
      (P.rings || []).forEach((r, i) => ring('rg' + i, t, at(r.at), r.until ? at(r.until) : 1e9));
      (P.pills || []).forEach((p, i) => { hide('pl' + i); if (t >= at(p.at) - 0.05) slam('pl' + i, t, at(p.at)); });
      const tm = (P.term || []).filter((x) => t >= at(x.at)).pop(); $('tm').style.display = tm ? '' : 'none'; if (tm) $('tm').innerHTML = tm.html;
    },
  };
})();
