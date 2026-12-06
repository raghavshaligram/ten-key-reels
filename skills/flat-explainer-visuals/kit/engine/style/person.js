// person.js — draw ANY person in the flat explainer style from a spec, and animate them.
//
//   FX.person(t, spec, state)  ->  SVG, origin = centre of the head, head ~570 wide, feet at y ~1500.
//
// spec (who they are; stays the same all video):
//   voice   'Dev'                       speaker name in the script, drives lip sync (optional)
//   skin    FX.SKIN.tan | '#hex'
//   hair    { style: 'spiky'|'bob'|'short'|'side'|'long'|'bun'|'curly'|'bald', color, tails: false }
//   eyes    { color: '#3a2a1c', size: 1 }       brows { color (= hair), thick: 30 }
//   helmet  false | { color, stripe, visor }   (replaces hair; the face shows through the opening)
//   beard   false|'stubble'|'full'      glasses false|'round'|'square'      mask false|'#hex' (surgical mask)
//   top     { style: 'tee'|'hoodie'|'shirt'|'sweater'|'scarf'|'suit' (race suit; accent), color, stripes: null|'#hex', tie: null|'#hex', scarf: '#hex' }
//   outer   null | { style: 'jacket'|'coat'|'cardigan', color }       (open layer over the top)
//   legs    { color: '#3b4a6b', shoe: '#2a1b12' }        build  1 (torso width)
//
// state (what they do; animate it per frame, every field can be a track [[time, value], ...]):
//   expr    neutral|happy|grin|laugh|sad|worried|angry|surprised|shocked|skeptical|curious|smug|determined|nervous|sleepy|hopeful|panicked
//   pose    down|crossed|palmsUp|chin|fistUp|point|pointUp|wave|shrug|hips|hold|present|raise  (or a custom {L, R} pose)
//   look    -1..1 (eyes left/right)      lookY -1..1 (eyes up/down)      walk  steps per second (0 = standing)      talk  override mouth 0..1
//   flip    true = mirrored (one-arm poses then use the left arm)
//   holding (t) => svg drawn between the hands for pose 'hold' (a sign, a phone, a cup), origin at the hands
(() => {
  const X = window.FX;
  // brows [dy, tilt]: dy < 0 raises them; tilt > 0 pulls the inner ends DOWN (angry, determined), tilt < 0 lifts them (sad, worried)
  const EXPR = {
    neutral: { b: [-8, 0], e: 'open', m: 'smile' }, happy: { b: [-20, -6], e: 'happy', m: 'grin' }, grin: { b: [-14, 0], e: 'open', m: 'grin' }, laugh: { b: [-26, -6], e: 'happy', m: 'laugh' },
    sad: { b: [-14, -18], e: 'open', m: 'frown', s: .9 }, worried: { b: [-22, -16], e: 'open', m: 'wavy' }, angry: { b: [8, 20], e: 'open', m: 'frown', s: .9 },
    surprised: { b: [-34, 0], e: 'wide', m: 'o' }, shocked: { b: [-42, 0], e: 'wide', m: 'O' }, skeptical: { b: [-6, 10], e: 'open', m: 'flat', one: true, tilt: 4 },
    curious: { b: [-22, -8], e: 'open', m: 'smile', tilt: -5 }, smug: { b: [2, 8], e: 'half', m: 'smirk', tilt: -4 }, determined: { b: [6, 18], e: 'open', m: 'flat', s: .9 },
    nervous: { b: [-18, -16], e: 'open', m: 'wavy', sweat: true, tilt: -2 }, sleepy: { b: [-2, -4], e: 'half', m: 'flat' }, hopeful: { b: [-26, -10], e: 'open', m: 'smile', tilt: 3 },
    panicked: { b: [-30, -14], e: 'wide', m: 'grin', sweat: true },
  };
  // poses: per arm [shoulder, elbow, wrist] in head-local coords (right arm; the left is mirrored), hand type, front?
  const R = (s, e, w, hand, front) => ({ pts: [s, e, w], hand, front });
  const DOWN = R([255, 430], [300, 700], [290, 950], 'relax');
  const POSES = {
    down: { L: DOWN, R: DOWN },
    crossed: { L: R([255, 430], [300, 650], [-150, 610], 'relax'), R: R([255, 450], [290, 760], [-150, 720], 'relax', true) },
    palmsUp: { L: R([255, 430], [400, 640], [330, 380], 'open'), R: R([255, 430], [400, 640], [330, 380], 'open') },
    chin: { L: DOWN, R: R([255, 430], [310, 700], [140, 340], 'fist', true) },
    fistUp: { L: DOWN, R: R([255, 430], [420, 620], [340, 330], 'fist') },
    point: { L: DOWN, R: R([255, 430], [470, 560], [700, 500], 'point') },
    pointUp: { L: DOWN, R: R([255, 430], [420, 520], [400, 230], 'point') },
    wave: { L: DOWN, R: R([255, 430], [430, 560], [430, 300], 'open') },
    raise: { L: DOWN, R: R([255, 430], [340, 220], [360, -60], 'open') },
    shrug: { L: R([255, 430], [420, 640], [560, 560], 'palm'), R: R([255, 430], [420, 640], [560, 560], 'palm') },
    hips: { L: R([255, 430], [430, 640], [270, 860], 'fist'), R: R([255, 430], [430, 640], [270, 860], 'fist') },
    hold: { L: R([255, 430], [300, 720], [110, 720], 'grip', true), R: R([255, 430], [300, 720], [110, 720], 'grip', true) },
    present: { L: DOWN, R: R([255, 430], [440, 620], [620, 580], 'palm') },
  };
  X.EXPR = EXPR; X.POSES = POSES;

  // ── hands (fingers along +y of their own frame = along the forearm) ──
  const hand = (type, x, y, ang, skin, skinS, t = 0) => {
    const g = (inner, extra = 0) => `<g transform="translate(${x},${y}) rotate(${ang + extra})">${inner}</g>`;
    const finger = (fx, fy, l, w = 30) => `<rect x="${fx - w / 2}" y="${fy}" width="${w}" height="${l}" rx="${w / 2}" fill="${skin}"/>`;
    const palm = `<rect x="-62" y="-60" width="124" height="116" rx="48" fill="${skin}"/><rect x="34" y="-60" width="28" height="116" rx="14" fill="${skinS}" opacity=".45"/>`;
    if (type === 'open' || type === 'palm') return g(finger(-42, 10, 70) + finger(-14, 16, 84) + finger(14, 16, 84) + finger(42, 10, 72) + palm + `<rect x="-100" y="-50" width="34" height="92" rx="17" fill="${skin}" transform="rotate(-34 -83 -50)"/><path d="M-30 18 L-30 34 M0 22 L0 38 M30 18 L30 34" stroke="${skinS}" stroke-width="6" stroke-linecap="round" opacity=".6"/>`);
    if (type === 'point') return g(`<rect x="-62" y="-56" width="124" height="112" rx="46" fill="${skin}"/>` + finger(-30, 20, 120, 32) + `<path d="M-6 30 L50 30 M-6 0 L50 0" stroke="${skinS}" stroke-width="7" stroke-linecap="round"/><rect x="34" y="-56" width="28" height="112" rx="14" fill="${skinS}" opacity=".45"/>`);
    if (type === 'relax') return g(`<rect x="-52" y="-50" width="104" height="110" rx="44" fill="${skin}"/>` + finger(-30, 30, 54, 26) + finger(-6, 36, 58, 26) + finger(18, 34, 54, 26) + `<rect x="28" y="-50" width="24" height="110" rx="12" fill="${skinS}" opacity=".45"/>`);
    if (type === 'grip') return g(`<rect x="-60" y="-56" width="120" height="112" rx="46" fill="${skin}"/><path d="M-36 -10 L36 -10 M-36 18 L36 18 M-36 44 L36 44" stroke="${skinS}" stroke-width="7" stroke-linecap="round"/>`);
    // fist
    return g(`<rect x="-66" y="-58" width="132" height="120" rx="46" fill="${skin}"/><rect x="34" y="-58" width="32" height="120" rx="16" fill="${skinS}" opacity=".45"/><path d="M-40 24 L-40 56 M-6 26 L-6 58 M28 24 L28 56" stroke="${skinS}" stroke-width="7" stroke-linecap="round"/><rect x="-56" y="-40" width="34" height="76" rx="17" fill="${skinS}" opacity=".5"/>`);
  };
  X.hand = hand;

  const mirrorPts = (p) => p.pts.map(([x, y]) => [-x, y]);
  const lerpPts = (a, b, k) => a.map((p, i) => [X.lerp(b[i][0], p[0], k), X.lerp(b[i][1], p[1], k)]);

  // ── hair ──
  function hairBack(h, c) {
    const s = h.style; let o = '';
    if (h.tails) o += [-1, 1].map((sg) => `<ellipse cx="${sg * 330}" cy="${150}" rx="${95}" ry="${135}" fill="${c}" transform="rotate(${sg * -14} ${sg * 330} 150)"/><ellipse cx="${sg * 300}" cy="${40}" rx="34" ry="22" fill="${X.light(c, .3)}"/>`).join('');
    if (s === 'bob') o += `<rect x="-335" y="-345" width="670" height="560" rx="300" fill="${c}"/>`;
    if (s === 'long') o += `<path d="M-330 -100 Q-340 -360 0 -360 Q340 -360 330 -100 L360 560 Q0 620 -360 560Z" fill="${c}"/>`;
    if (s === 'bun') o += `<circle cx="0" cy="-370" r="120" fill="${c}"/>`;
    if (s === 'curly') for (let i = 0; i < 11; i++) { const a = Math.PI * (1.02 + i / 10 * .96); o += `<circle cx="${Math.cos(a) * 300}" cy="${-40 + Math.sin(a) * 300}" r="${105}" fill="${c}"/>`; }
    return o;
  }
  function hairFront(h, c) {
    const s = h.style, hl = X.light(c, .14); let o = '';
    const dome = (fr) => `<path d="M-298 70 Q-318 -340 0 -344 Q318 -340 298 70 L268 70 ${fr} -268 70Z" fill="${c}"/>`;
    if (s === 'spiky') o += dome('Q266 -60 214 -120 L170 -60 L130 -150 L70 -88 L20 -170 L-30 -96 L-90 -164 L-130 -86 L-190 -140 Q-262 -70');
    else if (s === 'bob') o += `<path d="M-306 130 Q-326 -352 0 -352 Q326 -352 306 130 Q300 0 276 -66 L44 -66 L24 -124 L6 -66 L-276 -66 Q-300 0 -306 130Z" fill="${c}"/>`;
    else if (s === 'short' || s === 'bun') o += dome('Q252 -110 120 -126 Q40 -96 -60 -150 Q-200 -126');
    else if (s === 'side' || s === 'long') o += dome('Q262 -150 90 -170 Q-80 -60 -250 -10 Q-268 20');
    else if (s === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i / 8 * .84); o += `<circle cx="${Math.cos(a) * 250}" cy="${-70 + Math.sin(a) * 250}" r="${88}" fill="${c}"/>`; } }
    else if (s === 'bald') o += `<path d="M-298 70 Q-300 -60 -250 -120 L-262 70Z M298 70 Q300 -60 250 -120 L262 70Z" fill="${c}"/><path d="M-160 -230 Q0 -290 120 -250" stroke="#fff" stroke-width="26" fill="none" stroke-linecap="round" opacity=".18"/>`;
    if (s !== 'bald' && s !== 'curly') o += `<path d="M-200 -250 Q-80 -322 60 -312 Q-60 -292 -150 -222Z" fill="${hl}"/>`;
    return o;
  }

  // racing / riding helmet over the head: shell with a face opening, raised visor, a stripe. spec.helmet = { color, stripe, visor }
  function helmet(h) { const c = h.color || '#e8e8ee', cs = X.shade(c, .16), st = h.stripe || '#ef4b4b', vz = h.visor || '#2a3348', id = X.uid();
    const outer = 'M-330 120 Q-340 -390 0 -392 Q340 -390 330 120 Q330 330 180 360 L-180 360 Q-330 330 -330 120Z', hole = 'M-246 -96 L246 -96 Q262 -96 262 -70 L262 170 Q262 262 150 282 L-150 282 Q-262 262 -262 170 L-262 -70 Q-262 -96 -246 -96Z';
    return `<path d="${outer} ${hole}" fill="${c}" fill-rule="evenodd"/><path d="M200 -330 Q330 -250 330 120 Q330 330 180 360 L150 282 Q262 262 262 170 L262 -70 Q262 -96 246 -96 L200 -96Z" fill="${cs}" fill-rule="evenodd"/>` +
      `<path d="M-300 -230 Q0 -330 300 -230 L300 -170 Q0 -270 -300 -170Z" fill="${st}"/>` +
      `<rect x="-280" y="-200" width="560" height="96" rx="44" fill="${vz}"/><path d="M-200 -190 L-120 -190 L-170 -114 L-250 -114Z" fill="#fff" opacity=".25"/><circle cx="-300" cy="-150" r="22" fill="${cs}"/><circle cx="300" cy="-150" r="22" fill="${cs}"/>` +
      `<path d="M-200 -300 Q-60 -372 80 -360" stroke="#fff" stroke-width="26" fill="none" stroke-linecap="round" opacity=".3"/>`; }
  X.helmet = helmet;

  // ── the person ──
  X.person = function (t, spec, state = {}) {
    const skin = spec.skin || X.SKIN.tan, skinS = X.shade(skin, .12), skinD = X.shade(skin, .24);
    const H = spec.hair || { style: 'short', color: X.HAIR.darkBrown }, hc = H.color || X.HAIR.darkBrown;
    const top = spec.top || { style: 'tee', color: '#a3b08a' }, outer = spec.outer, b = spec.build || 1;
    const legs = spec.legs || { color: '#3b4a6b', shoe: '#2a1b12' };
    const exK = X.key(state.expr || 'neutral', t), ex = EXPR[exK.v] || EXPR.neutral;
    const look = X.track(state.look || 0, t), lookY = X.track(state.lookY || 0, t), walk = X.track(state.walk || 0, t);
    const voice = spec.voice, talking = voice && SPEAKER(t) === voice, a = state.talk != null ? X.track(state.talk, t) : talking ? AMP(voice, t) : 0, open = Math.min(1, a * 1.3);
    const breath = X.breath(t), nod = talking ? Math.sin(t * 7.3) * a * 6 : 0, tilt = ex.tilt || 0;
    const step = walk ? Math.sin(t * walk * Math.PI) : 0, bob = walk ? Math.abs(Math.cos(t * walk * Math.PI)) * -14 : 0;
    let o = `<g transform="${state.flip ? 'scale(-1,1) ' : ''}translate(0,${breath + bob})">`;   // flip: face the other way
    if (!spec.helmet) o += `<g>${hairBack(H, X.shade(hc, .1))}</g>`;
    // legs (seen in full-body shots; cropped away in close-ups)
    if (state.legs !== false) { const lc = legs.color, ls = X.shade(lc, .2);
      [-1, 1].forEach((sg) => { const sw = sg * step * 16; o += `<g transform="rotate(${sw} ${sg * 120} 1000)"><rect x="${sg * 120 - 95}" y="980" width="190" height="480" rx="60" fill="${sg > 0 ? ls : lc}"/><ellipse cx="${sg * 120 + sg * 20}" cy="1470" rx="120" ry="58" fill="${legs.shoe}"/><rect x="${sg * 120 - 100}" y="1460" width="200" height="22" rx="11" fill="#fff" opacity=".12"/></g>`; }); }
    // torso
    const tc = top.color, ts = X.shade(tc, .15), sw = 300 * b;
    const torso = `M${-sw} 1010 L${-sw} 540 Q${-sw} 360 -150 330 L150 330 Q${sw} 360 ${sw} 540 L${sw} 1010 Q0 1040 ${-sw} 1010Z`;
    o += `<path d="${torso}" fill="${tc}"/>`;
    o += `<path d="M${sw * .62} 360 Q${sw} 380 ${sw} 540 L${sw} 1010 L${sw * .62} 1016Z" fill="${ts}"/>`;
    if (top.stripes) for (let y = 470; y < 1000; y += 70) o += `<rect x="${-sw * .55}" y="${y}" width="${sw * 1.1}" height="30" fill="${top.stripes}" opacity=".9"/>`;
    // neck
    o += `<rect x="-72" y="190" width="144" height="160" rx="40" fill="${skinS}"/>`;
    // collar by top style
    if (top.style === 'hoodie') o += `<path d="M-230 340 Q0 470 230 340 Q220 260 140 250 L-140 250 Q-220 260 -230 340Z" fill="${tc}"/><path d="M-165 305 Q0 400 165 305" fill="none" stroke="${ts}" stroke-width="22" stroke-linecap="round"/><path d="M-56 410 L-64 560 M56 410 L64 560" stroke="${X.light(tc, .6)}" stroke-width="12" stroke-linecap="round"/><circle cx="-64" cy="566" r="11" fill="${X.light(tc, .6)}"/><circle cx="64" cy="566" r="11" fill="${X.light(tc, .6)}"/>`;
    else if (top.style === 'shirt') o += `<path d="M-130 320 L0 420 L-40 470 L-150 400Z M130 320 L0 420 L40 470 L150 400Z" fill="${X.light(tc, .5)}"/>` + (top.tie ? `<path d="M-24 420 L24 420 L36 700 L0 760 L-36 700Z" fill="${top.tie}"/><path d="M-30 420 L30 420 L18 470 L-18 470Z" fill="${X.shade(top.tie, .2)}"/>` : `<path d="M0 430 L0 1000" stroke="${ts}" stroke-width="6"/>${[500, 620, 740, 860].map((y) => `<circle cx="0" cy="${y}" r="9" fill="${ts}"/>`).join('')}`);
    else if (top.style === 'suit') { const ac = top.accent || X.light(tc, .5); o += `<path d="M-150 320 L150 320 L140 380 L-140 380Z" fill="${ts}"/><path d="M0 380 L0 1000" stroke="${ts}" stroke-width="10"/><path d="M${-sw} 620 L${sw} 620" stroke="${ac}" stroke-width="44"/><rect x="-170" y="470" width="110" height="60" rx="10" fill="${ac}"/>`; }
    else if (top.style === 'sweater') o += `<path d="M-160 330 Q0 430 160 330" fill="none" stroke="${ts}" stroke-width="40" stroke-linecap="round"/>`;
    else if (top.style === 'scarf') { const s = top.scarf || '#a3a86f', ss = X.shade(s, .15); o += `<path d="M-250 330 Q0 300 250 330 Q260 430 150 470 L180 700 Q0 760 -180 700 L-150 470 Q-260 430 -250 330Z" fill="${s}"/><path d="M-250 330 Q0 460 250 330" fill="none" stroke="${ss}" stroke-width="26"/><path d="M60 470 L180 700 Q120 730 70 740Z" fill="${ss}" opacity=".6"/>`; }
    else o += `<path d="M-120 330 Q0 400 120 330" fill="none" stroke="${ts}" stroke-width="16" stroke-linecap="round"/>`;
    // outer layer: open jacket / coat / cardigan
    if (outer) { const oc = outer.color, os = X.shade(oc, .16), long = outer.style === 'coat' ? 1280 : 1020;
      o += `<path d="M${-sw - 14} ${long} L${-sw - 14} 540 Q${-sw - 10} 360 -150 322 L-110 330 L-140 ${long}Z" fill="${oc}"/><path d="M${sw + 14} ${long} L${sw + 14} 540 Q${sw + 10} 360 150 322 L110 330 L140 ${long}Z" fill="${os}"/>`;
      if (outer.style !== 'cardigan') o += `<path d="M-150 322 L-215 530 L-112 480Z" fill="${os}"/><path d="M150 322 L215 530 L112 480Z" fill="${X.shade(oc, .28)}"/>`;
      if (outer.style === 'coat') o += `<rect x="${-sw + 30}" y="760" width="110" height="80" rx="14" fill="${os}"/><circle cx="-125" cy="640" r="10" fill="${os}"/><circle cx="-125" cy="760" r="10" fill="${os}"/>`; }
    // head
    o += `<g transform="rotate(${tilt} 0 120) translate(0,${nod})">`;
    o += [-1, 1].map((sg) => `<circle cx="${sg * 282}" cy="40" r="56" fill="${skin}"/><circle cx="${sg * 286}" cy="44" r="28" fill="${skinS}"/>`).join('');
    o += `<rect x="-285" y="-300" width="570" height="590" rx="255" fill="${skin}"/><path d="M285 -20 Q290 230 120 284 Q250 220 262 -20Z" fill="${skinS}" opacity=".5"/>`;
    if (spec.beard) o += `<path d="M-262 60 Q-260 280 0 300 Q260 280 262 60 Q250 210 150 230 Q0 ${spec.beard === 'full' ? 330 : 250} -150 230 Q-250 210 -262 60Z" fill="${hc}" opacity="${spec.beard === 'full' ? .95 : .5}"/>`;
    // brows
    const B = ex.b, bc = (spec.brows && spec.brows.color) || hc, bt = (spec.brows && spec.brows.thick) || 30;
    const brow = (x, sg) => `<rect x="${x - 58}" y="${-62 + B[0]}" width="116" height="${bt}" rx="${bt / 2}" fill="${bc}" transform="rotate(${sg * B[1]} ${x} ${-47 + B[0]})"/>`;
    // eyes: solid, one highlight; shapes by expression; blink
    const E = spec.eyes || {}, ec = E.color || '#3a2a1c', es = (E.size || 1) * (ex.e === 'wide' ? 1.15 : 1) * (ex.s || 1);
    for (const x of [-126, 126]) {
      if (X.blink(t, (spec.blinkOff || .6)) || ex.e === 'closed') o += `<path d="M${x - 40} 36 Q${x} 50 ${x + 40} 36" stroke="${ec}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
      else if (ex.e === 'happy') o += `<path d="M${x - 42} 44 Q${x} -6 ${x + 42} 44" stroke="${ec}" stroke-width="18" fill="none" stroke-linecap="round"/>`;
      else { o += `<circle cx="${x + look * 8}" cy="${32 + lookY * 12}" r="${46 * es}" fill="${ec}"/><circle cx="${x + look * 8 + 15 * es}" cy="${32 + lookY * 12 - 16 * es}" r="${12 * es}" fill="#fff" opacity=".85"/>`;
        if (ex.e === 'half') o += `<rect x="${x - 56}" y="${-30}" width="112" height="${56}" fill="${skin}"/><path d="M${x - 50} 26 L${x + 50} 26" stroke="${ec}" stroke-width="10" stroke-linecap="round"/>`; }
    }
    // nose, cheeks
    o += `<rect x="-17" y="62" width="34" height="78" rx="17" fill="${skinD}"/>`;
    if (spec.blush !== false) o += `<ellipse cx="-180" cy="132" rx="58" ry="36" fill="#e9806b" opacity=".45"/><ellipse cx="180" cy="132" rx="58" ry="36" fill="#e9806b" opacity=".45"/>`;
    // mouth
    const MC = '#8a2f2a', TC = '#d9605c';
    if (!spec.mask) {
      if (open > .08 || ex.m === 'laugh') { const op = Math.max(open, ex.m === 'laugh' ? .7 + Math.abs(Math.sin(t * 12)) * .2 : 0), mw = 88 - op * 12, mh = 24 + op * 96, id = X.uid(), d = `M${-mw} 180 L${mw} 180 Q${mw} ${180 + mh} 0 ${180 + mh} Q${-mw} ${180 + mh} ${-mw} 180Z`;
        o += `<path d="${d}" fill="${MC}"/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><rect x="${-mw}" y="176" width="${mw * 2}" height="26" fill="#fff"/><rect x="-6" y="176" width="4" height="26" fill="#e7ddd0"/><ellipse cx="0" cy="${180 + mh}" rx="${mw * .62}" ry="${mh * .38}" fill="${TC}"/></g>`; }
      else o += ({ o: `<ellipse cx="0" cy="206" rx="30" ry="36" fill="${MC}"/>`, O: `<ellipse cx="0" cy="214" rx="44" ry="56" fill="${MC}"/><ellipse cx="0" cy="240" rx="26" ry="18" fill="${TC}"/>`,
        flat: `<path d="M-50 200 L50 200" stroke="${MC}" stroke-width="12" stroke-linecap="round"/>`, wavy: `<path d="M-50 200 Q-20 190 0 202 Q25 214 52 196" stroke="${MC}" stroke-width="12" fill="none" stroke-linecap="round"/>`,
        frown: `<path d="M-52 214 Q0 176 52 214" stroke="${MC}" stroke-width="12" fill="none" stroke-linecap="round"/>`, smirk: `<path d="M-46 200 Q10 214 58 182" stroke="${MC}" stroke-width="12" fill="none" stroke-linecap="round"/>`,
        smile: `<path d="M-62 186 Q0 236 62 186Z" fill="${MC}"/><path d="M-50 188 L50 188 L46 200 L-46 200Z" fill="#fff"/>`, grin: `<path d="M-80 180 Q0 260 80 180Z" fill="${MC}"/><path d="M-70 182 L70 182 L62 202 L-62 202Z" fill="#fff"/>` })[ex.m] || '';
    } else { const mk = spec.mask; o += `<path d="M-262 90 Q0 60 262 90 L250 230 Q0 320 -250 230Z" fill="${mk}"/><path d="M-230 140 Q0 120 230 140 M-236 190 Q0 175 236 190" stroke="${X.shade(mk, .12)}" stroke-width="8" fill="none"/><path d="M-262 100 L-286 40 M262 100 L286 40" stroke="${X.light(mk, .4)}" stroke-width="8"/>`; }
    if (ex.sweat) o += `<path d="M236 -150 Q262 -100 246 -76 Q226 -64 216 -90 Q214 -116 236 -150Z" fill="#bfe8ff"/>`;
    if (spec.glasses) { const gc = '#2a1b12'; o += spec.glasses === 'square' ? `<rect x="-196" y="-24" width="140" height="110" rx="24" fill="#fff" fill-opacity=".12" stroke="${gc}" stroke-width="14"/><rect x="56" y="-24" width="140" height="110" rx="24" fill="#fff" fill-opacity=".12" stroke="${gc}" stroke-width="14"/><path d="M-56 20 L56 20" stroke="${gc}" stroke-width="12"/>` : `<circle cx="-126" cy="32" r="74" fill="#fff" fill-opacity=".12" stroke="${gc}" stroke-width="14"/><circle cx="126" cy="32" r="74" fill="#fff" fill-opacity=".12" stroke="${gc}" stroke-width="14"/><path d="M-52 24 Q0 6 52 24" stroke="${gc}" stroke-width="12" fill="none"/>`; }
    if (spec.helmet) o += helmet(spec.helmet); else o += hairFront(H, hc);
    o += brow(-128, 1) + (ex.one ? `<rect x="70" y="-86" width="116" height="${bt}" rx="${bt / 2}" fill="${bc}" transform="rotate(8 128 -71)"/>` : brow(128, -1));   // brows over the fringe edge
    o += `</g>`;
    // arms (pose may be a track: the arms ease from the last pose to the new one)
    const pk = X.key(state.pose || 'down', t), P1 = typeof pk.v === 'string' ? POSES[pk.v] || POSES.down : pk.v, P0 = typeof pk.prev === 'string' ? POSES[pk.prev] || POSES.down : pk.prev, k = eio(pk.k);
    const sleeve = outer ? X.shade(outer.color, .3) : X.shade(tc, .25), sleeveF = outer ? X.light(outer.color, .1) : X.light(tc, .1), cuff = outer ? tc : X.shade(tc, .4);
    const arms = [['L', -1], ['R', 1]].map(([side, sg]) => { const a1 = P1[side], a0 = P0[side];
      let pts = lerpPts(a1.pts, a0.pts, k); if (sg < 0) pts = pts.map(([x, y]) => [-x, y]); pts = pts.map(([x, y], i) => [i === 0 ? x * b : x, y]);
      const wv = (k > .5 ? a1 : a0), w = pts[2], v = pts[1], ang = Math.atan2(w[1] - v[1], w[0] - v[0]);
      const d = 'M' + pts.map((q) => q.join(' ')).join(' L'), col = wv.front ? sleeveF : sleeve;
      let s = '', hs = '';
      s += `<path d="${d}" stroke="${col}" stroke-width="128" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".07" transform="translate(-22,-10)"/>`;
      s += `<line x1="${w[0] - Math.cos(ang) * 26}" y1="${w[1] - Math.sin(ang) * 26}" x2="${w[0] + Math.cos(ang) * 8}" y2="${w[1] + Math.sin(ang) * 8}" stroke="${cuff}" stroke-width="138"/>`;
      const hx = w[0] + Math.cos(ang) * 60, hy = w[1] + Math.sin(ang) * 60, waveRot = (wv === POSES.wave.R) ? Math.sin(t * 9) * 14 : 0;
      const am = sg > 0 ? ang : Math.PI - ang;   // the left hand is drawn mirrored, so the thumb is always on the inside
      let hr = am * 180 / Math.PI - 90 + waveRot; if (wv.hand === 'palm') hr = -100;
      hs = `<g transform="translate(${hx},${hy}) scale(${sg},1)">${hand(wv.hand, 0, 0, hr, skin, skinS, t)}</g>`;
      return { s, hs, front: wv.front }; });
    if (state.holding && (pk.v === 'hold')) o += `<g transform="translate(0,720)">${state.holding(t)}</g>`;
    // sleeves (back arm, then front arm), then both hands on top, so a hand resting on the other arm stays visible
    o += arms.filter((q) => !q.front).map((q) => q.s).join('') + arms.filter((q) => q.front).map((q) => q.s).join('') + arms.map((q) => q.hs).join('');
    return o + '</g>';
  };
  X.personAt = (t, x, y, k, spec, state) => X.sc(x, y, k, X.person(t, spec, state));
  // the back of a person's head and shoulders, for over-the-shoulder shots (place it in a lower corner)
  X.personBack = (t, spec, x = 150, y = 1600, rot = 6) => { const hc = (spec.hair || {}).color || X.HAIR.darkBrown, oc = (spec.outer || spec.top || {}).color || '#888';
    return `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-300" y="-330" width="600" height="640" rx="270" fill="${hc}"/><path d="M-250 -250 Q-80 -330 80 -300 Q-80 -270 -180 -200Z" fill="${X.light(hc, .14)}"/><circle cx="292" cy="40" r="56" fill="${X.shade(spec.skin || X.SKIN.tan, .12)}"/><rect x="-400" y="250" width="800" height="600" rx="200" fill="${X.shade(oc, .15)}"/></g>`; };
  // a quick random person for crowds: seed -> spec
  X.randomPerson = (seed) => { const r = (n) => rnd(seed * 7 + n), pick = (arr, n) => arr[Math.floor(r(n) * arr.length) % arr.length];
    const skins = Object.values(X.SKIN), hairs = Object.values(X.HAIR).slice(0, 6), styles = ['short', 'bob', 'side', 'long', 'curly', 'bun', 'spiky'], tops = ['#e07a5f', '#81b29a', '#f2cc8f', '#3d85c6', '#a26fd6', '#f28aa0', '#5fb3b3', '#e9a23b'];
    return { skin: pick(skins, 1), hair: { style: pick(styles, 2), color: pick(hairs, 3), tails: r(4) > .8 }, top: { style: pick(['tee', 'hoodie', 'sweater'], 5), color: pick(tops, 6), stripes: r(7) > .8 ? '#fff4e0' : null }, legs: { color: pick(['#3b4a6b', '#6b4a3b', '#2f3b52', '#7a6a58'], 8), shoe: '#2a1b12' }, glasses: r(9) > .85 ? 'round' : false, blinkOff: r(10) * 3 }; };
})();
