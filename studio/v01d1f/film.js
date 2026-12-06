// Short 1 (Dev & Kip), flat illustrated v2: drawn to match the reference explainer's craft (warm muted rooms,
// big close-ups, solid eyes, two-tone shading, chunky pseudo-3D props with glow halos, small labels with pointers,
// grain). Our own characters and drawings. Numbers come from the real run (v01 footage) and the site's score guide.
(() => {
  const st = (i) => LINE(i).start;
  const P = { // palette
    wallA: '#7a4630', wallB: '#3a1d12', lampA: '#a9643f', lampB: '#8a4d2e', glowL: '#fff1cf',
    skin: '#e0a578', skinS: '#c98a5f', skinD: '#b0714a', blush: '#e9806b', hair: '#3d2416', hairH: '#57351f', eye: '#3a2a1c',
    jacket: '#c4683b', jacketS: '#a2512b', hood: '#a3b08a', hoodS: '#86946d', tee: '#efe3c9',
    kip: '#8fd3a5', kipS: '#62aa7c', kipD: '#4e8f66', kipH: '#b8e9c8', screen: '#22403a', led: '#d8ff8c', bulb: '#ff9a52',
    purA: '#6a3fb0', purB: '#2b1650', blueA: '#5b4bff', blueB: '#24127a', tealA: '#3fc4c0', tealB: '#0f4f63',
    desk: '#f2c487', deskE: '#dd9d5a', deskL: '#a95f3a', paper: '#fdf1e0', ink: '#2a1b12', rust: '#c06a42',
    lime: '#b9f26a', pink: '#ff5aa0', orange: '#ff8a3d', red: '#ef4b4b', yel: '#ffd34d', cyan: '#33d1f0', green: '#58c46a',
  };
  let UID = 0; const uid = () => 'g' + (++UID);
  const sc = (x, y, k, inner, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${Math.max(0.0001, k)})">${inner}</g>`;
  const blink = (t, off = 0) => ((t + off) % 3.7) < 0.11;
  const rad = (a, b, cx = 50, cy = 42, r = 75) => { const id = uid(); return [`<defs><radialGradient id="${id}" cx="${cx}%" cy="${cy}%" r="${r}%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>`, `url(#${id})`]; };
  const bgRad = (a, b, cx, cy, r) => { const [d, u] = rad(a, b, cx, cy, r); return d + `<rect width="1080" height="1920" fill="${u}"/>`; };
  const halo = (x, y, r, c, o = .55) => { const id = uid(); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".55" stop-color="${c}" stop-opacity="${o * .35}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
  // a chunky box: darker side/bottom face, front face, soft top highlight
  const box = (x, y, w, h, r, front, side, d = 26, hl = .18) => `<rect x="${x + d}" y="${y + d * .7}" width="${w}" height="${h}" rx="${r}" fill="${side}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${front}"/><rect x="${x + r * .5}" y="${y + 10}" width="${w - r}" height="${Math.min(26, h * .1)}" rx="12" fill="#fff" opacity="${hl}"/>`;
  const shadow = (x, y, rx, o = .22) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .12}" fill="#000" opacity="${o}"/>`;
  const screw = (x, y, r = 16, c = P.kipD) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * .55} ${y + r * .3} L${x + r * .55} ${y - r * .3}" stroke="${P.kipH}" stroke-width="${r * .35}" stroke-linecap="round" opacity=".7"/>`;
  // a flat label with a pointer (the explainer kind), slides in
  const tag = (t, at, x, y, txt, col, fs = 50, dir = 'down') => { if (t < at - .02) return ''; const k = eo((t - at) / .28), w = txt.length * fs * .56 + 56, h = fs * 1.55;
    const tri = dir === 'down' ? `<path d="M-18 ${h / 2 - 2} L18 ${h / 2 - 2} L0 ${h / 2 + 22}Z" fill="${col}"/>` : dir === 'left' ? `<path d="M${-w / 2 + 2} -16 L${-w / 2 + 2} 16 L${-w / 2 - 22} 0Z" fill="${col}"/>` : dir === 'right' ? `<path d="M${w / 2 - 2} -16 L${w / 2 - 2} 16 L${w / 2 + 22} 0Z" fill="${col}"/>` : '';
    return `<g transform="translate(${x},${y + (1 - k) * 30})" opacity="${k}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8" fill="${col}"/>${tri}<text y="${fs * .36}" font-size="${fs}" text-anchor="middle" fill="#fff">${txt}</text></g>`; };
  const title = (t, at, txt, col = '#fff', y = 330) => { const k = eo((t - at) / .35); return `<text x="540" y="${y + (1 - k) * 24}" font-size="92" text-anchor="middle" fill="${col}" opacity="${k}" style="paint-order:stroke" stroke="#000" stroke-opacity=".12" stroke-width="10">${txt}</text>`; };

  // ── rooms ──
  const lamps = (t, x0 = [-40, 420, 880], y = -60) => x0.map((x, i) => { const sw = Math.sin(t * .8 + i) * 2; return `<g transform="rotate(${sw} ${x + 100} -200)"><path d="M${x - 20} ${y} L${x + 220} ${y} L${x + 260} ${y + 150} L${x - 60} ${y + 150}Z" fill="${P.lampA}"/><path d="M${x + 150} ${y} L${x + 220} ${y} L${x + 260} ${y + 150} L${x + 190} ${y + 150}Z" fill="${P.lampB}"/>
      <ellipse cx="${x + 100}" cy="${y + 150}" rx="164" ry="62" fill="#e9b98a"/><ellipse cx="${x + 100}" cy="${y + 154}" rx="138" ry="46" fill="${P.glowL}"/><ellipse cx="${x + 100}" cy="${y + 158}" rx="104" ry="30" fill="#fff"/></g>`; }).join('');
  const room = (t, night = false) => bgRad(night ? '#43306e' : P.wallA, night ? '#160d2c' : P.wallB, 50, 30, 80) +
    `<rect x="60" y="0" width="14" height="1920" fill="#000" opacity=".06"/><rect x="1000" y="0" width="14" height="1920" fill="#000" opacity=".06"/>` +
    (night ? '' : halo(540, 140, 700, '#ffcf8a', .25) + lamps(t));
  const nightWindow = (t) => { let o = `<rect x="110" y="220" width="860" height="640" rx="24" fill="#2c2258"/><rect x="140" y="250" width="800" height="580" rx="10" fill="#4b3c9a"/>` + halo(700, 420, 380, '#9d8cff', .45);
    o += `<circle cx="720" cy="400" r="80" fill="#fff3c8"/><circle cx="752" cy="378" r="70" fill="#4b3c9a"/>`;
    for (let i = 0; i < 16; i++) o += `<circle cx="${170 + rnd(i) * 740}" cy="${280 + rnd(i + 9) * 520}" r="${3 + rnd(i + 3) * 5}" fill="#fff" opacity="${.35 + .55 * Math.abs(Math.sin(t * 1.6 + i))}"/>`;
    o += `<path d="M140 830 L210 690 L300 760 L390 620 L470 720 L560 650 L660 740 L760 640 L860 730 L940 680 L940 830Z" fill="#2d2466"/>`;
    o += `<rect x="530" y="250" width="20" height="580" fill="#2c2258"/><rect x="140" y="530" width="800" height="18" fill="#2c2258"/>`;
    o += `<path d="M90 200 Q160 520 120 900 L40 900 L40 200Z" fill="#7a3f6a"/><path d="M990 200 Q920 520 960 900 L1040 900 L1040 200Z" fill="#7a3f6a"/><rect x="60" y="190" width="960" height="30" rx="15" fill="#5c2f52"/>`;
    return o; };
  const deskTop = (y = 1380, c = P.desk, e = P.deskE) => `<rect x="-20" y="${y}" width="1120" height="200" fill="${c}"/><rect x="-20" y="${y + 200}" width="1120" height="60" fill="${e}"/><rect x="-20" y="${y + 260}" width="1120" height="400" fill="#000" opacity=".25"/><rect x="120" y="${y + 260}" width="60" height="400" fill="${P.deskL}"/><rect x="900" y="${y + 260}" width="60" height="400" fill="${P.deskL}"/>`;

  // ── Dev: big rounded head, solid eyes, two-tone jacket. Local origin = head centre. ──
  // mood: neutral|panicked|surprised|skeptical|curious|cocky|shocked|nervous|hopeful|determined
  function dev(t, mood = 'neutral', look = 0) {
    const a = AMP('Dev', t), tk = SPEAKER(t) === 'Dev', open = tk ? Math.min(1, a * 1.3) : 0;
    const breath = Math.sin(t * 2.1) * 5, nod = tk ? Math.sin(t * 7.3) * a * 6 : 0, tilt = { curious: -5, skeptical: 4, cocky: -4, hopeful: 3, nervous: -2 }[mood] || 0;
    const B = { panicked: [-30, 14], surprised: [-34, 0], skeptical: [-6, -16], curious: [-22, 8], cocky: [2, -10], shocked: [-40, 0], nervous: [-18, 16], hopeful: [-26, 10], determined: [6, -18], neutral: [-8, 0] }[mood] || [0, 0];
    const big = mood === 'surprised' || mood === 'shocked' ? 1.15 : mood === 'determined' || mood === 'cocky' ? .9 : 1;
    let o = `<g transform="translate(0,${breath})">`;
    // torso: sage hoodie under a rust jacket, side shading
    o += `<path d="M-430 1150 L-420 560 Q-400 360 -200 320 L200 320 Q400 360 420 560 L430 1150Z" fill="${P.jacket}"/>`;
    o += `<path d="M200 320 Q400 360 420 560 L430 1150 L300 1150 L300 520 Q300 400 200 320Z" fill="${P.jacketS}"/>`;
    o += `<path d="M-200 320 L-120 1150 L120 1150 L200 320Z" fill="${P.hood}"/><path d="M60 320 L200 320 L120 1150 L40 1150Z" fill="${P.hoodS}"/>`;
    o += `<path d="M-240 330 Q0 470 240 330 Q230 250 150 240 L-150 240 Q-230 250 -240 330Z" fill="${P.hood}"/><path d="M-170 300 Q0 400 170 300" fill="none" stroke="${P.hoodS}" stroke-width="22" stroke-linecap="round"/>`;
    o += `<path d="M-60 420 L-70 560 M60 420 L70 560" stroke="${P.tee}" stroke-width="12" stroke-linecap="round"/><circle cx="-70" cy="566" r="11" fill="${P.tee}"/><circle cx="70" cy="566" r="11" fill="${P.tee}"/>`;
    o += `<path d="M-200 320 L-250 520 L-160 470Z M200 320 L250 520 L160 470Z" fill="${P.jacketS}" opacity=".8"/>`;
    // neck
    o += `<rect x="-78" y="190" width="156" height="150" rx="40" fill="${P.skinS}"/>`;
    // head (tilts, nods)
    o += `<g transform="rotate(${tilt} 0 120) translate(0,${nod})">`;
    o += `<circle cx="-282" cy="40" r="56" fill="${P.skin}"/><circle cx="-286" cy="44" r="28" fill="${P.skinS}"/><circle cx="282" cy="40" r="56" fill="${P.skin}"/><circle cx="286" cy="44" r="28" fill="${P.skinS}"/>`;
    o += `<rect x="-285" y="-300" width="570" height="590" rx="255" fill="${P.skin}"/>`;
    o += `<path d="M285 -20 Q290 230 120 284 Q250 220 262 -20Z" fill="${P.skinS}" opacity=".45"/>`;
    // hair: dome with a pointed fringe, sideburns, highlight
    o += `<path d="M-298 70 Q-318 -340 0 -344 Q318 -340 298 70 L268 70 Q266 -60 214 -120 L170 -60 L130 -150 L70 -88 L20 -170 L-30 -96 L-90 -164 L-130 -86 L-190 -140 Q-262 -70 -268 70Z" fill="${P.hair}"/>`;
    o += `<path d="M-200 -250 Q-80 -320 60 -310 Q-60 -290 -150 -220Z" fill="${P.hairH}"/>`;
    // brows
    const brow = (x, s) => `<rect x="${x - 58}" y="${-62 + B[0]}" width="116" height="30" rx="15" fill="${P.hair}" transform="rotate(${s * B[1]} ${x} ${-47 + B[0]})"/>`;
    o += brow(-128, 1) + (mood === 'skeptical' ? `<rect x="70" y="${-86}" width="116" height="30" rx="15" fill="${P.hair}" transform="rotate(8 128 -71)"/>` : brow(128, -1));
    // eyes: solid, with a highlight; blink
    for (const x of [-126, 126]) o += blink(t, .6) ? `<path d="M${x - 40} 36 Q${x} 50 ${x + 40} 36" stroke="${P.eye}" stroke-width="12" fill="none" stroke-linecap="round"/>` :
      `<circle cx="${x + look * 8}" cy="32" r="${46 * big}" fill="${P.eye}"/><circle cx="${x + look * 8 + 15}" cy="${16}" r="${12 * big}" fill="#fff" opacity=".85"/>`;
    // nose, cheeks
    o += `<rect x="-17" y="62" width="34" height="78" rx="17" fill="${P.skinD}"/>`;
    o += `<ellipse cx="-180" cy="132" rx="58" ry="36" fill="${P.blush}" opacity=".45"/><ellipse cx="180" cy="132" rx="58" ry="36" fill="${P.blush}" opacity=".45"/>`;
    // mouth
    if (open > .08) { const mw = 88 - open * 12, mh = 24 + open * 96;
      o += `<path d="M${-mw} 180 L${mw} 180 Q${mw} ${180 + mh} 0 ${180 + mh} Q${-mw} ${180 + mh} ${-mw} 180Z" fill="#8a2f2a"/><clipPath id="mc${Math.round(t * 1000)}"><path d="M${-mw} 180 L${mw} 180 Q${mw} ${180 + mh} 0 ${180 + mh} Q${-mw} ${180 + mh} ${-mw} 180Z"/></clipPath>`;
      o += `<g clip-path="url(#mc${Math.round(t * 1000)})"><rect x="${-mw}" y="176" width="${mw * 2}" height="26" fill="#fff"/><rect x="-6" y="176" width="4" height="26" fill="#e7ddd0"/><ellipse cx="0" cy="${180 + mh}" rx="${mw * .62}" ry="${mh * .38}" fill="#d9605c"/></g>`; }
    else if (mood === 'shocked' || mood === 'surprised') o += `<ellipse cx="0" cy="206" rx="30" ry="36" fill="#8a2f2a"/>`;
    else if (mood === 'skeptical' || mood === 'nervous') o += `<path d="M-50 200 Q-20 190 0 202 Q25 214 52 196" stroke="#8a2f2a" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    else o += `<path d="M-62 186 Q0 ${mood === 'cocky' ? 214 : 236} 62 ${mood === 'cocky' ? 176 : 186}Z" fill="#8a2f2a"/><path d="M-50 188 L50 188 L46 200 L-46 200Z" fill="#fff"/>`;
    if (mood === 'panicked' || mood === 'nervous') o += `<path d="M236 -150 Q262 -100 246 -76 Q226 -64 216 -90 Q214 -116 236 -150Z" fill="#bfe8ff"/>`;
    o += `</g>`;
    // arms / hands by mood
    // arms: a jacket sleeve (shoulder -> elbow -> wrist) with a sage cuff, then a hand with fingers
    const arm = (pts, c) => { const d = 'M' + pts.map((q) => q.join(' ')).join(' L'), w = pts[pts.length - 1], v = pts[pts.length - 2], ang = Math.atan2(w[1] - v[1], w[0] - v[0]);
      const cx = w[0] - Math.cos(ang) * 30, cy = w[1] - Math.sin(ang) * 30;
      return `<path d="${d}" stroke="${c}" stroke-width="140" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-width="40" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".07" transform="translate(-26,-10)"/>` +
        `<line x1="${cx}" y1="${cy}" x2="${w[0] + Math.cos(ang) * 6}" y2="${w[1] + Math.sin(ang) * 6}" stroke="${P.hood}" stroke-width="150" stroke-linecap="butt"/>`; };
    // open hand, fingers pointing "up" in its own frame; s = 1 right hand, -1 left hand
    const openHand = (x, y, r, sgn = 1) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sgn},1)">` +
      [[-42, -78, 70], [-14, -96, 84], [14, -96, 84], [42, -82, 72]].map(([fx, fy, l]) => `<rect x="${fx - 15}" y="${fy}" width="30" height="${l}" rx="15" fill="${P.skin}"/>`).join('') +
      `<rect x="-62" y="-40" width="124" height="120" rx="48" fill="${P.skin}"/><rect x="-62" y="-40" width="34" height="120" rx="17" fill="${P.skinS}" opacity=".45"/>` +
      `<rect x="-26" y="-18" width="32" height="96" rx="16" fill="${P.skin}" transform="rotate(-48 -60 40) translate(-62,10)"/>` +
      `<path d="M-30 -12 L-30 6 M0 -16 L0 4 M30 -12 L30 6" stroke="${P.skinS}" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>`;
    const fist = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-70" y="-62" width="140" height="124" rx="46" fill="${P.skin}"/><rect x="-70" y="-62" width="38" height="124" rx="19" fill="${P.skinS}" opacity=".45"/>
      <path d="M-40 -60 L-40 -20 M-6 -62 L-6 -20 M28 -60 L28 -20" stroke="${P.skinS}" stroke-width="7" stroke-linecap="round"/><rect x="-60" y="4" width="96" height="34" rx="17" fill="${P.skinS}" opacity=".55"/></g>`;
    const AD = '#8a4122', AF = '#d67a4a';   // sleeves: darker than the jacket behind, or lighter in front, so the arm reads
    if (mood === 'panicked' || mood === 'shocked') { const w = Math.sin(t * 9) * 8;
      o += arm([[-330, 560], [-450, 760], [-370, 470 + w]], AD) + openHand(-362, 385 + w, -12, -1);
      o += arm([[330, 560], [450, 760], [370, 470 - w]], AD) + openHand(362, 385 - w, 12, 1); }
    else if (mood === 'curious' || mood === 'skeptical' || mood === 'hopeful') o += arm([[340, 600], [380, 860], [190, 470]], AD) + fist(160, 385, -18);
    else if (mood === 'determined') { const p = Math.sin(t * 5) * 12; o += arm([[300, 600], [420, 800], [330, 500 + p]], AD) + fist(325, 400 + p, 6); }
    else { o += arm([[-360, 560], [-390, 640], [200, 590]], AD) + fist(240, 585, 90);
      o += arm([[360, 600], [370, 800], [-200, 770]], AF) + fist(-240, 768, -90); }
    return o + '</g>';
  }
  const devAt = (t, x, y, k, mood, look) => sc(x, y, k, dev(t, mood, look));

  // ── Kip: a chunky mint box robot with a screen face, LED eyes, voice bars and a gauge. Origin = screen centre. ──
  function kip(t, mood = 'neutral', arm = 'rest') {
    const a = AMP('Kip', t), tk = SPEAKER(t) === 'Kip', fl = Math.sin(t * 1.7) * 10, tilt = Math.sin(t * 1.1) * 2.5 + (tk ? Math.sin(t * 6) * a * 3 : 0);
    const happy = mood === 'happy';
    let o = `<g transform="translate(0,${fl})">`;
    // arms behind the body
    const armL = arm === 'wave' ? `<path d="M-250 470 Q-420 400 -430 200" stroke="${P.kipD}" stroke-width="56" fill="none" stroke-linecap="round"/><g transform="rotate(${Math.sin(t * 8) * 14} -430 200)"><circle cx="-430" cy="170" r="62" fill="${P.bulb}"/></g>` : `<path d="M-250 470 Q-400 560 -360 720" stroke="${P.kipD}" stroke-width="56" fill="none" stroke-linecap="round"/><circle cx="-360" cy="740" r="58" fill="${P.bulb}"/>`;
    const armR = arm === 'point' ? `<path d="M250 470 Q420 420 470 260" stroke="${P.kipD}" stroke-width="56" fill="none" stroke-linecap="round"/><circle cx="476" cy="236" r="58" fill="${P.bulb}"/>` : `<path d="M250 470 Q400 560 360 720" stroke="${P.kipD}" stroke-width="56" fill="none" stroke-linecap="round"/><circle cx="360" cy="740" r="58" fill="${P.bulb}"/>`;
    o += armL + armR;
    // body box with gauge panel and keypad dots
    o += box(-250, 360, 500, 470, 70, P.kip, P.kipS, 30);
    o += `<rect x="-190" y="420" width="380" height="200" rx="26" fill="${P.kipD}"/><rect x="-176" y="432" width="352" height="176" rx="20" fill="#f6f1e4"/>`;
    const ang = -60 + (tk ? a * 120 : 8 + Math.sin(t * 2) * 6);
    for (let i = 0; i <= 6; i++) { const q = (-60 + i * 20) * Math.PI / 180; o += `<line x1="${Math.sin(q) * 120}" y1="${590 - Math.cos(q) * 120}" x2="${Math.sin(q) * 140}" y2="${590 - Math.cos(q) * 140}" stroke="#c9c2b0" stroke-width="8" stroke-linecap="round"/>`; }
    o += `<path d="M-100 590 A100 100 0 0 1 100 590" fill="none" stroke="#e5ded0" stroke-width="12"/><line x1="0" y1="590" x2="${Math.sin(ang * Math.PI / 180) * 118}" y2="${590 - Math.cos(ang * Math.PI / 180) * 118}" stroke="${P.red}" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="592" r="26" fill="${P.kipS}"/>`;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o += `<circle cx="${-60 + j * 60}" cy="${680 + i * 44}" r="15" fill="${P.kipD}"/>`;
    o += `<circle cx="150" cy="720" r="30" fill="${P.yel}"/><circle cx="-150" cy="720" r="22" fill="${P.kipD}"/>`;
    o += `<rect x="-90" y="300" width="180" height="80" rx="20" fill="${P.kipD}"/>`;
    // head
    o += `<g transform="rotate(${tilt} 0 200)">`;
    const ant = `<rect x="-10" y="-410" width="20" height="130" rx="10" fill="${P.kipD}"/>` + halo(0, -420, 110, P.bulb, .6) + `<circle cx="0" cy="-420" r="38" fill="${P.bulb}"/><circle cx="-11" cy="-432" r="11" fill="#fff" opacity=".7"/>`;
    o += ant + `<rect x="-372" y="-60" width="70" height="140" rx="30" fill="${P.bulb}"/><rect x="302" y="-60" width="90" height="140" rx="30" fill="${P.kipD}"/>`;
    o += box(-320, -300, 640, 560, 96, P.kip, P.kipS, 34, .25);
    o += screw(-262, -242) + screw(262, -242) + screw(-262, 202) + screw(262, 202);
    o += `<rect x="-250" y="-200" width="500" height="370" rx="70" fill="${P.kipD}"/><rect x="-236" y="-188" width="472" height="346" rx="60" fill="${P.screen}"/><path d="M-200 -188 L-20 -188 L-180 158 L-236 158 L-236 -150Z" fill="#fff" opacity=".05"/>`;
    // eyes
    for (const x of [-110, 110]) {
      o += halo(x, -50, 110, P.led, .35);
      if (happy) o += `<path d="M${x - 48} -20 Q${x} -100 ${x + 48} -20" stroke="${P.led}" stroke-width="30" fill="none" stroke-linecap="round"/>`;
      else if (blink(t, 1.8)) o += `<rect x="${x - 46}" y="-50" width="92" height="18" rx="9" fill="${P.led}"/>`;
      else o += `<rect x="${x - 38}" y="-110" width="76" height="120" rx="38" fill="${P.led}"/><circle cx="${x + 12}" cy="-82" r="12" fill="#fff" opacity=".7"/>`;
    }
    // mouth: voice bars
    for (let i = 0; i < 9; i++) { const h = tk ? 12 + (0.35 + Math.abs(Math.sin(t * 19 + i * 1.7))) * a * 90 : happy && i > 1 && i < 7 ? 12 : 10; o += `<rect x="${-88 + i * 22 - 6}" y="${95 - h / 2}" width="13" height="${h}" rx="6" fill="${P.led}"/>`; }
    return o + '</g></g>';
  }
  const kipAt = (t, x, y, k, mood, arm) => sc(x, y, k, kip(t, mood, arm));

  // ── shots ──
  const devClose = (at, mood, opts = {}) => ({ at, draw: (lt, t) => (opts.night ? room(t, true) + nightWindow(t) : room(t)) + (opts.extra ? opts.extra(lt, t) : '') + devAt(t, 540, 800, 1.22, mood, opts.look || 0) + (opts.ots ? kipOts(t) : '') });
  // over-the-shoulder: the back of Kip's head big in the foreground corner
  const kipOts = (t) => `<g transform="translate(${900 + Math.sin(t * 1.7) * 6},1640) rotate(-6)"><rect x="-330" y="-130" width="90" height="150" rx="34" fill="${P.bulb}"/>${box(-300, -300, 620, 560, 100, P.kip, P.kipS, 0, .25)}<rect x="-210" y="-200" width="420" height="300" rx="50" fill="${P.kipS}"/>${[0, 1, 2, 3].map((i) => `<rect x="-150" y="${-150 + i * 56}" width="300" height="20" rx="10" fill="${P.kipD}"/>`).join('')}${screw(-250, -250, 16)}${screw(250, -250, 16)}<rect x="-10" y="-430" width="22" height="140" rx="11" fill="${P.kipD}"/>${halo(1, -440, 100, P.bulb, .55)}<circle cx="1" cy="-440" r="36" fill="${P.bulb}"/></g>`;
  const devOts = (t) => `<g transform="translate(150,1600) rotate(6)"><rect x="-300" y="-330" width="600" height="640" rx="270" fill="${P.hair}"/><path d="M-250 -250 Q-80 -330 80 -300 Q-80 -270 -180 -200Z" fill="${P.hairH}"/><circle cx="292" cy="40" r="56" fill="${P.skinS}"/><rect x="-400" y="250" width="800" height="600" rx="200" fill="${P.jacketS}"/></g>`;
  const kipClose = (at, mood, arm, opts = {}) => ({ at, draw: (lt, t) => bgRad(P.purA, P.purB, 50, 40, 70) + halo(540, 800, 620, '#b07bff', .35) + deskTop(1420, '#e9b680', '#cf8f55') + shadow(540, 1430, 330, .3) + kipAt(t, 540, 760, .98, mood, arm) + (opts.ots ? devOts(t) : '') + (opts.extra ? opts.extra(lt, t) : '') });
  // two-shot at the desk
  const twoShot = (at, devMood, kipMood, kipArm, extra = () => '', night = false) => ({ at, draw: (lt, t) => room(t, night) + (night ? nightWindow(t) : '') + extra(lt, t, 'back') +
    devAt(t, 310, 900, .7, devMood, 1) + deskTop(1340) + shadow(770, 1350, 190, .3) + kipAt(t, 770, 1000, .45, kipMood, kipArm) + extra(lt, t, 'front') });

  // ── props ──
  const laptop = (img, fx, fw, inner = '') => `${shadow(540, 1330, 470, .3)}<path d="M130 1200 L950 1200 L1030 1300 L50 1300Z" fill="#c9cdd8"/><path d="M50 1300 L1030 1300 L1030 1330 Q1030 1340 1020 1340 L60 1340 Q50 1340 50 1330Z" fill="#9097ab"/><rect x="470" y="1300" width="140" height="14" rx="7" fill="#7a8096"/>
    <rect x="170" y="600" width="740" height="610" rx="34" fill="#2c2f3d"/><rect x="200" y="630" width="680" height="550" rx="10" fill="#fff"/>
    <svg x="200" y="630" width="680" height="550" viewBox="0 0 1000 809" preserveAspectRatio="xMidYMin slice"><image href="${img}" x="${-fx * 1000 / fw}" y="0" width="${1000 / fw}" preserveAspectRatio="xMinYMin meet"/></svg><path d="M200 630 L520 630 L300 1180 L200 1180Z" fill="#fff" opacity=".06"/>${inner}`;
  const KEYS = [['7', 0, 0], ['8', 1, 0], ['9', 2, 0], ['4', 0, 1], ['5', 1, 1], ['6', 2, 1], ['1', 0, 2], ['2', 1, 2], ['3', 2, 2], ['0', 0, 3], ['.', 1, 3], ['⏎', 2, 3]];
  // a chunky number-pad device with an LCD on top; lit = {key: colour}; origin top-left of the device front at (x,y), 600 wide
  const numpad = (x, y, lcd = '', lit = {}) => { let o = shadow(x + 320, y + 1010, 360, .3) + box(x, y, 600, 980, 70, '#f0ece2', '#c9c2b3', 34, .4);
    o += `<rect x="${x + 50}" y="${y + 50}" width="500" height="150" rx="24" fill="#3c4a3e"/><rect x="${x + 64}" y="${y + 64}" width="472" height="122" rx="16" fill="#b9d98a"/><text x="${x + 516}" y="${y + 154}" font-family="Mono" font-size="86" text-anchor="end" fill="#2e3b23">${lcd}</text>`;
    KEYS.forEach(([k, c, r]) => { const on = lit[k], kx = x + 50 + c * 172, ky = y + 250 + r * 172, dn = on ? 10 : 0;
      o += `<rect x="${kx}" y="${ky + 14}" width="150" height="150" rx="30" fill="${k === '⏎' ? '#c98f2a' : '#a9a193'}"/><rect x="${kx}" y="${ky + dn}" width="150" height="150" rx="30" fill="${on || (k === '⏎' ? P.yel : '#fffaf0')}"/><text x="${kx + 75}" y="${ky + 104 + dn}" font-size="80" text-anchor="middle" fill="${P.ink}">${k}</text>`;
      if (k === '5') o += `<rect x="${kx + 55}" y="${ky + 124 + dn}" width="40" height="8" rx="4" fill="#c9c2b3"/>`; });
    return o; };

  const NUMS = ['943472', '66111', '3677', '62609', '18576', '96484', '8.59', '81.82', '50552.90', '96648', '22382.68', '495499'];

  window.FILM = {
    keywords: [],
    capY: () => 1500,
    scenes: [
      // 0 "Kip! My data entry interview has a 10-key test. What even IS that?"
      devClose(0, 'panicked'),
      { at: W(0, '10-key') - 0.2, draw: (lt, t) => { let o = bgRad('#6d52ff', '#21106b', 50, 45, 72) + halo(540, 900, 620, '#9b7bff', .5);
        o += sc(540, 920, .78, numpad(-300, -490, ''), Math.sin(t * 1.3) * 2);
        o += tag(t, W(0, 'test') - .05, 300, 380, '10-key', P.pink, 54, 'down');
        if (t > W(0, 'what') - .1) for (let i = 0; i < 3; i++) o += sc(720 + i * 110, 300 + (i % 2) * 90 + Math.sin(t * 3 + i) * 12, pop(t, W(0, 'what') + i * .15), `<circle r="54" fill="${[P.yel, P.cyan, P.lime][i]}"/><text y="27" font-size="76" text-anchor="middle" fill="${P.ink}">?</text>`, (i - 1) * 10);
        return o; } },
      // 1 "Want to see it before they show you?"
      kipClose(st(1) - .15, 'happy', 'wave'),
      // 2 "Wait, you can DO that?"
      devClose(st(2) - .15, 'surprised', { ots: true, look: 1 }),
      // 3 "Three steps. Watch."
      twoShot(st(3) - .15, 'curious', 'happy', 'point', (lt, t, layer) => layer !== 'front' ? '' : [0, 1, 2].map((i) => { const at = W(3, 'three') + i * .2; if (t < at) return ''; const k = pop(t, at);
        return sc(250 + i * 290, 430, k, `<circle cx="10" cy="12" r="100" fill="#000" opacity=".2"/><circle r="100" fill="${[P.yel, P.lime, P.cyan][i]}"/><circle r="100" fill="none" stroke="#fff" stroke-width="10" opacity=".5"/><text y="44" font-size="128" text-anchor="middle" fill="${P.ink}">${i + 1}</text>`); }).join('')),
      // 4 Step one: the real site on a laptop
      { at: st(4) - .2, draw: (lt, t) => { const u = '10keytypingtest.com', n = Math.round(cl((t - W(4, 'open')) / .8) * u.length);
        let o = bgRad('#3fc4c0', '#0f4f63', 50, 45, 72) + halo(540, 900, 600, '#a9fff4', .35) + title(t, st(4) - .1, 'Step one');
        o += laptop(ASSET.home, .18, .64, `<rect x="250" y="500" width="580" height="74" rx="37" fill="#fff"/><rect x="250" y="508" width="580" height="74" rx="37" fill="#000" opacity=".08"/><rect x="250" y="500" width="580" height="74" rx="37" fill="#fff"/><text x="540" y="551" font-family="Mono" font-size="36" text-anchor="middle" fill="${P.ink}">${u.slice(0, n)}${Math.sin(t * 8) > 0 && n < u.length ? '|' : ''}</text>`);
        o += tag(t, W(4, 'free'), 300, 1440, 'Free', P.green, 64, 'none') + tag(t, W(4, 'sign-up'), 750, 1440, 'No sign-up', P.pink, 64, 'none');
        return o; } },
      // 5 "That's IT?"
      devClose(st(5) - .15, 'skeptical'),
      // 6 Step two: number comes up, typed on the pad, Enter, next
      { at: st(6) - .2, draw: (lt, t) => { const num = W(6, 'number'), typ = W(6, 'type'), ent = W(6, 'enter'), nx = W(6, 'next');
        const d = '943472', ki = Math.floor(cl((t - typ) / 1.2) * 6), lit = {};
        if (t >= typ && t < typ + 1.25) lit[d[Math.min(5, ki)]] = P.lime; if (t >= ent && t < ent + .45) lit['⏎'] = P.green;
        let o = bgRad('#5b4bff', '#1d0f66', 50, 45, 72) + halo(540, 1000, 620, '#7f9bff', .45) + title(t, st(6) - .1, 'Step two', '#fff', 300);
        o += sc(540, 1080, .78, numpad(-300, -490, t >= nx ? '' : t >= typ ? d.slice(0, ki + 1) : ''));
        const shown = t >= nx ? '66111' : '943472', ok = t >= num - .1;
        if (ok) o += `<g opacity="${t >= ent && t < nx ? 1 - eo((t - ent) / .3) : 1}">` + tag(t, t >= nx ? nx : num - .1, 540, 470, shown, P.orange, 84, 'down') + '</g>';
        return o; } },
      // 7 "For how long?"
      devClose(st(7) - .15, 'curious', { ots: true }),
      // 8 "One minute. Some employers use three. The listing will say."
      { at: st(8) - .15, draw: (lt, t) => { const secs = Math.max(0, 60 - Math.floor(lt * 2)), a = (60 - secs) / 60 * Math.PI * 2;
        let o = bgRad('#ffb85c', '#c4541f', 50, 42, 72) + halo(540, 820, 600, '#fff1b0', .5);
        const sw = `${shadow(540, 1240, 330, .25)}<rect x="480" y="300" width="120" height="90" rx="20" fill="${P.red}"/><rect x="470" y="380" width="140" height="40" rx="14" fill="#b23a3a"/>
          <circle cx="572" cy="826" r="380" fill="#c9c2b3"/><circle cx="540" cy="800" r="380" fill="#f6f1e4"/><circle cx="540" cy="800" r="330" fill="#fff"/>`;
        o += sw; for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6; o += `<line x1="${540 + Math.sin(q) * 290}" y1="${800 - Math.cos(q) * 290}" x2="${540 + Math.sin(q) * 316}" y2="${800 - Math.cos(q) * 316}" stroke="#d4cdbd" stroke-width="12" stroke-linecap="round"/>`; }
        if (a > 0) o += `<path d="M540 800 L540 520 A280 280 0 ${a > Math.PI ? 1 : 0} 1 ${540 + 280 * Math.sin(a)} ${800 - 280 * Math.cos(a)}Z" fill="${P.yel}" opacity=".8"/>`;
        o += `<line x1="540" y1="800" x2="${540 + 250 * Math.sin(a)}" y2="${800 - 250 * Math.cos(a)}" stroke="${P.red}" stroke-width="14" stroke-linecap="round"/><circle cx="540" cy="800" r="26" fill="${P.ink}"/>`;
        o += `<text x="540" y="1010" font-family="Mono" font-size="96" text-anchor="middle" fill="${P.ink}">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</text>`;
        o += tag(t, W(8, 'one'), 230, 300, '1 min', P.green, 58, 'right') + tag(t, W(8, 'three'), 850, 300, '3 min', P.rust, 58, 'left');
        if (t >= W(8, 'listing') - .1) { const k = eo((t - W(8, 'listing') + .1) / .35);
          o += `<g transform="translate(540,${1640 - k * 420}) rotate(-3)">${shadow(0, 230, 300, .25)}<rect x="-330" y="-200" width="660" height="400" rx="18" fill="${P.paper}"/><rect x="-330" y="-200" width="660" height="90" rx="18" fill="${P.rust}"/><text x="-290" y="-138" font-size="44" fill="#fff">Job listing</text>
            <rect x="-290" y="-70" width="420" height="22" rx="11" fill="#e3d3bd"/><rect x="-290" y="-30" width="520" height="22" rx="11" fill="#e3d3bd"/><rect x="-300" y="20" width="600" height="80" rx="12" fill="${P.yel}"/><text x="0" y="74" font-size="46" text-anchor="middle" fill="${P.ink}">10-key test: 1 or 3 min</text><rect x="-290" y="130" width="380" height="22" rx="11" fill="#e3d3bd"/></g>`; }
        return o; } },
      // 9 "ONE minute? Easy."
      devClose(st(9) - .15, 'cocky'),
      // 10 "Watch this slip. One wrong entry cost this run more than 4%."  adding-machine tape + accuracy pie
      { at: st(10) - .15, draw: (lt, t) => { const sl = W(10, 'slip'), p4 = W(10, '4%');
        let o = bgRad('#7a3fd0', '#1e0c4a', 50, 40, 72) + halo(340, 820, 520, '#c08bff', .4);
        const roll = eo(lt / 1.6) * 420;
        o += `<g><rect x="120" y="140" width="420" height="${780 + roll * .2}" fill="${P.paper}"/><rect x="120" y="140" width="40" height="${780 + roll * .2}" fill="#000" opacity=".05"/>`;
        NUMS.slice(0, 11).forEach((n, i) => { const y = 240 + i * 68 + 420 - roll - 80, red = i === 10 && t >= sl; if (y < 190 || y > 900) return;
          o += (red ? `<rect x="130" y="${y - 48}" width="400" height="64" fill="${P.red}" opacity=".9"/>` : '') + `<text x="500" y="${y}" font-family="Mono" font-size="46" text-anchor="end" fill="${red ? '#fff' : '#5a4636'}">${red ? '495499' : n}</text>`; });
        o += `<path d="M120 ${920 + roll * .2} l35 30 l35 -30 l35 30 l35 -30 l35 30 l35 -30 l35 30 l35 -30 l35 30 l35 -30 l35 30 l35 -30 L540 ${920 + roll * .2}Z" fill="${P.paper}"/></g>`;
        if (t >= sl) o += sc(560, 240 + 10 * 68 - 80 - 16, pop(t, sl + .05), `<circle r="46" fill="#fff"/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="${P.red}" stroke-width="12" stroke-linecap="round"/>`);
        // pie: accuracy
        const acc = t >= p4 ? 95.7 : 100, sweep = 1 - (t >= p4 ? eo((t - p4) / .5) * .043 : 0), A = sweep * Math.PI * 2, cx = 760, cy = 1170, R = 210;
        o += `<g transform="translate(0,${(1 - eo((lt - .5) / .4)) * 600})">${shadow(cx, cy + 250, 200, .25)}<circle cx="${cx}" cy="${cy}" r="${R}" fill="${P.red}"/>` + (sweep >= .999 ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${P.pink}"/>` : `<path d="M${cx} ${cy} L${cx} ${cy - R} A${R} ${R} 0 1 1 ${cx + R * Math.sin(A)} ${cy - R * Math.cos(A)}Z" fill="${P.pink}"/>`) +
          `<circle cx="${cx}" cy="${cy}" r="${R * .55}" fill="#3a1a6a"/><text x="${cx}" y="${cy + 22}" font-size="64" text-anchor="middle" fill="#fff">${acc}%</text></g>`;
        o += tag(t, W(10, 'entry'), 760, 880, 'Accuracy', P.pink, 50, 'down');
        if (t >= p4) o += tag(t, p4 + .2, 330, 1150, '−4.3%', P.red, 66, 'right');
        return o; } },
      // 11 "4%? For ONE mistake?"
      devClose(st(11) - .15, 'shocked'),
      // 12 Step three: two dials, Net KPH and Accuracy
      { at: st(12) - .2, draw: (lt, t) => { let o = bgRad('#ff7aa8', '#7b1f55', 50, 42, 72) + halo(540, 900, 600, '#ffd0e4', .35) + title(t, st(12) - .1, 'Step three');
        const dial = (cx, cy, at, label, col, val) => { if (t < at - .02) return ''; const k = pop(t, at), ang = -70 + eo((t - at - .2) / .8) * val;
          let d = shadow(0, 300, 230, .25) + box(-230, -230, 460, 500, 60, '#f6f1e4', '#d1c8b4', 28, .5) + `<circle cx="0" cy="40" r="170" fill="#fff"/><path d="M-150 40 A150 150 0 0 1 150 40" fill="none" stroke="${col}" stroke-width="26" stroke-linecap="round"/>`;
          d += `<line x1="0" y1="40" x2="${Math.sin(ang * Math.PI / 180) * 130}" y2="${40 - Math.cos(ang * Math.PI / 180) * 130}" stroke="${P.ink}" stroke-width="14" stroke-linecap="round"/><circle cy="40" r="24" fill="${P.ink}"/>`;
          return sc(cx, cy, k, d) + tag(t, at + .15, cx, cy - 310, label, col, 54, 'down'); };
        o += dial(290, 900, W(12, 'net'), 'Net KPH', P.orange, 110) + dial(790, 980, W(12, 'accuracy'), 'Accuracy', P.purA, 125);
        return o; } },
      // 13 "And this run?"
      devClose(st(13) - .15, 'nervous', { ots: true }),
      // 14 "9,540. 95.7%." the real result + a rolling counter
      { at: st(14) - .15, draw: (lt, t) => { const v = W(14, '9,540'), p = W(14, '95.7%');
        let o = bgRad('#5fd08a', '#145a3c', 50, 45, 72) + halo(540, 900, 600, '#d4ffb0', .35) + laptop(ASSET.result, .08, .84);
        const roll = (x, y, digits, prog) => { let s = `<rect x="${x - 14}" y="${y - 14}" width="${digits.length * 112 + 28}" height="188" rx="26" fill="${P.rust}"/><rect x="${x - 14}" y="${y - 6}" width="${digits.length * 112 + 28}" height="188" rx="26" fill="#000" opacity=".15"/><rect x="${x - 14}" y="${y - 14}" width="${digits.length * 112 + 28}" height="188" rx="26" fill="${P.rust}"/>`;
          [...digits].forEach((c, i) => { const isD = /\d/.test(c), shown = isD ? Math.floor(cl(prog * (1 + i * .25)) * 9.99 * 0 + (prog >= 1 ? +c : Math.floor((t * 23 + i * 3) % 10))) : c;
            s += `<rect x="${x + i * 112}" y="${y}" width="100" height="160" rx="12" fill="${P.paper}"/><rect x="${x + i * 112}" y="${y + 74}" width="100" height="10" fill="#000" opacity=".06"/><text x="${x + i * 112 + 50}" y="${y + 118}" font-family="Mono" font-size="110" text-anchor="middle" fill="${P.ink}">${shown}</text>`; });
          return s; };
        if (t >= v - .1) { const pr = cl((t - v) / .7); o += `<g transform="translate(0,${(1 - eo((t - v + .1) / .3)) * -300})">${roll(330, 330, '9540', pr)}</g>`; }
        if (t >= p - .1) o += tag(t, p, 540, 1380, '95.7% accuracy', P.purA, 60, 'none');
        return o; } },
      // 15 "Is that a pass?"
      devClose(st(15) - .15, 'hopeful'),
      // 16 "A common pass mark is 10,000 at 95%. So, close."  paper chart
      { at: st(16) - .15, draw: (lt, t) => { const rise = eio((lt - .3) / 1.3), close = t >= W(16, 'close');
        let o = bgRad('#f6dcc0', '#d9a57c', 50, 40, 80);
        o += `<text x="540" y="330" font-size="92" text-anchor="middle" fill="${P.rust}" font-style="italic">Pass mark</text>`;
        o += `${shadow(540, 1395, 440, .2)}<rect x="110" y="420" width="860" height="960" fill="#fff" stroke="${P.rust}" stroke-width="10"/>`;
        for (let i = 0; i <= 8; i++) o += `<line x1="200" y1="${500 + i * 100}" x2="900" y2="${500 + i * 100}" stroke="#ead9c6" stroke-width="4"/><line x1="${200 + i * 87.5}" y1="500" x2="${200 + i * 87.5}" y2="1300" stroke="#ead9c6" stroke-width="4"/>`;
        o += `<line x1="200" y1="500" x2="200" y2="1300" stroke="${P.ink}" stroke-width="8"/><line x1="200" y1="1300" x2="900" y2="1300" stroke="${P.ink}" stroke-width="8"/>`;
        const top = 1300 - 700, H = 700 * .954 * rise;
        o += `<rect x="340" y="${1300 - H}" width="220" height="${H}" fill="${close ? P.orange : P.green}"/><rect x="340" y="${1300 - H}" width="60" height="${H}" fill="#fff" opacity=".2"/>`;
        if (rise > .95) o += `<text x="450" y="${1300 - H + 80}" font-size="58" text-anchor="middle" fill="#fff">9,540</text>`;
        if (t >= W(16, 'mark') - .1) o += `<line x1="200" y1="${top}" x2="900" y2="${top}" stroke="${P.red}" stroke-width="10" stroke-dasharray="${eo((t - W(16, 'mark')) / .5) * 700} 2000"/>` + tag(t, W(16, 'mark') + .1, 740, top - 70, '10,000 at 95%', P.red, 44, 'down');
        if (close) o += tag(t, W(16, 'close'), 760, 900, '460 to go', P.rust, 52, 'left');
        return o; } },
      // 17 "Then I'm practising TONIGHT."
      devClose(st(17) - .15, 'determined', { night: true }),
      // 18 "Take one timed test a day. Your interview's on Friday."  calendar, then the site
      { at: st(18) - .15, draw: (lt, t) => { let o = room(t) + halo(540, 800, 560, '#ffd9a0', .25);
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
        o += `${shadow(540, 1150, 440, .2)}<rect x="90" y="400" width="900" height="560" rx="24" fill="${P.paper}"/><rect x="90" y="400" width="900" height="130" rx="24" fill="${P.rust}"/><rect x="90" y="490" width="900" height="40" fill="${P.rust}"/><text x="540" y="490" font-size="64" text-anchor="middle" fill="#fff">This week</text>`;
        o += `<circle cx="300" cy="400" r="20" fill="#5a3020"/><circle cx="780" cy="400" r="20" fill="#5a3020"/>`;
        days.forEach((d, i) => { const x = 160 + i * 160, done = i < 4 && lt > .6 + i * .35, fri = i === 4;
          o += `<rect x="${x}" y="570" width="140" height="320" rx="16" fill="${fri ? '#ffe7b0' : '#f3e4cf'}"/><text x="${x + 70}" y="642" font-size="48" text-anchor="middle" fill="${P.ink}">${d}</text>`;
          if (done) o += sc(x + 70, 780, pop(lt, .6 + i * .35), `<path d="M-40 0 L-10 32 L44 -34" stroke="${P.green}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
          if (fri && t >= W(18, 'friday')) o += `<ellipse cx="${x + 70}" cy="730" rx="96" ry="170" fill="none" stroke="${P.red}" stroke-width="12" stroke-dasharray="${eo((t - W(18, 'friday')) / .5) * 900} 2000"/>`; });
        if (t >= W(18, 'friday')) o += tag(t, W(18, 'friday') + .15, 830, 320, 'Interview', P.red, 50, 'down');
        o += deskTop(1340) + kipAt(t, 820, 1110, .36, 'happy', lt > 2.5 ? 'wave' : 'rest') + shadow(820, 1350, 150, .3);
        if (lt > 2.6) o += tag(t, st(18) + 2.6, 380, 1240, '10keytypingtest.com', P.pink, 50, 'none');
        return o; } },
    ],
  };
})();
