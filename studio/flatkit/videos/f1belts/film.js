// Why F1 cars have a six-point seat belt. Narrated explainer in the flat style (FX).
// Facts: F1 Chronicle (six-point harness, mechanic tightens, one-twist release, out in 5 s), Aston Martin F1 (six-point,
// compulsory since 1972), Yahoo/Under the Hood (5 g braking, harness + HANS, survived crashes well over 60 g).
(() => {
  const X = FX, P = X.P, st = (i) => LINE(i).start, en = (i) => LINE(i).end;

  // ── cast ──
  const NIA = { voice: 'Nia', skin: X.SKIN.peach, hair: { style: 'bob', color: '#8a4a22', tails: true }, eyes: { color: '#7a7a3a' },
    top: { style: 'scarf', color: '#f2e2c4', stripes: '#e3c9a0', scarf: '#a8ad7c' }, outer: { style: 'jacket', color: '#c9733f' } };
  const TEAM = '#2f8f9d', TEAM2 = '#ffb23f';   // our own made-up team colours (no real team)
  const DRIVER = { skin: X.SKIN.golden, eyes: { color: '#2a1b12' }, helmet: { color: '#f4f1ea', stripe: TEAM2, visor: '#24304a' }, top: { style: 'suit', color: TEAM, accent: TEAM2 }, legs: { color: TEAM, shoe: '#222' }, blinkOff: 1.3 };
  const MECH = { skin: X.SKIN.brown, hair: { style: 'short', color: '#2a1a14' }, eyes: { color: '#2a1b12' }, top: { style: 'suit', color: '#3b4a6b', accent: TEAM }, legs: { color: '#3b4a6b', shoe: '#222' }, blinkOff: 2.2 };
  const BELT = '#e0453a', BELT_S = '#b5322a';

  // ── drawings this story needs (built with the kit's recipes) ──
  // F1 car, side view, facing right; origin = ground under the middle; ~1000 long at k = 1. spin = wheel angle, glow = brake heat 0..1
  const car = (t, spin = 0, glow = 0, helmet = '#f4f1ea') => { const c = TEAM, cs = X.shade(c, .2), cd = X.shade(c, .4), k2 = TEAM2;
    const wheel = (x, r) => `<g transform="translate(${x},${-r})"><circle r="${r}" fill="#1d1f26"/><circle r="${r * .62}" fill="#3a3d48"/>` + (glow > 0 ? X.halo(0, 0, r * .9, '#ff7a2a', .8 * glow) + `<circle r="${r * .42}" fill="#ff8a3d" opacity="${glow}"/>` : '') +
      `<g transform="rotate(${spin})">${[0, 72, 144, 216, 288].map((a) => `<rect x="-6" y="${-r * .58}" width="12" height="${r * .3}" rx="6" fill="#c9cdd8" transform="rotate(${a})"/>`).join('')}</g><circle r="${r * .14}" fill="${k2}"/><path d="M${-r * .8} ${-r * .55} A${r} ${r} 0 0 1 ${r * .2} ${-r * .98}" stroke="#fff" stroke-width="8" fill="none" opacity=".12"/></g>`;
    let o = X.shadow(0, 6, 560, .35);
    o += `<path d="M-520 -60 L-380 -150 L-150 -170 L60 -230 L230 -235 L330 -170 L520 -120 L560 -80 L520 -40 L-480 -40Z" fill="${c}"/>`;          // body
    o += `<path d="M-150 -170 L60 -230 L230 -235 L330 -170 L330 -120 L-150 -110Z" fill="${cs}"/>`;                                            // sidepod shade
    o += `<path d="M560 -80 L700 -70 L720 -50 L540 -42Z" fill="${c}"/><rect x="630" y="-40" width="140" height="16" rx="6" fill="${cd}"/><rect x="740" y="-80" width="22" height="64" rx="8" fill="${k2}"/>`; // nose + front wing
    o += `<rect x="-560" y="-330" width="30" height="300" rx="8" fill="${cd}"/><rect x="-620" y="-350" width="200" height="40" rx="12" fill="${k2}"/><rect x="-620" y="-300" width="200" height="22" rx="10" fill="${cd}"/>`; // rear wing
    o += `<path d="M-60 -230 Q40 -330 170 -250" stroke="#2a2d36" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="-80" y="-250" width="30" height="40" rx="10" fill="#2a2d36"/>`; // halo
    o += X.sc(70, -262, .15, helmetSide(helmet));   // helmet in the cockpit
    o += `<rect x="-470" y="-40" width="1000" height="18" rx="9" fill="#2a2d36"/><text x="-230" y="-80" font-size="70" fill="#fff" opacity=".9">7</text><path d="M-380 -150 L-150 -170 L-150 -150 L-370 -136Z" fill="#fff" opacity=".18"/>`;
    return o + wheel(-380, 120) + wheel(420, 105); };
  // helmet seen from the side, facing right (no face opening)
  const helmetSide = (c = '#f4f1ea') => `<circle r="300" fill="${c}"/><path d="M120 -260 A300 300 0 0 1 300 0 L300 120 L80 120Z" fill="${X.shade(c, .16)}"/><path d="M40 -120 L300 -120 Q320 -40 290 40 L40 40Z" fill="#24304a"/><path d="M80 -100 L160 -100 L120 20 L60 20Z" fill="#fff" opacity=".22"/><path d="M-290 -60 Q0 -150 280 -150" stroke="${TEAM2}" stroke-width="50" fill="none"/><path d="M-160 -220 Q-40 -290 80 -270" stroke="#fff" stroke-width="26" fill="none" opacity=".3" stroke-linecap="round"/>`;
  // track: sky, grandstand, barrier, asphalt with kerb
  const track = (t, scroll = 0) => { let o = X.sky('#bfe3f0', '#f8efd6') + X.cloud(260, 420, 300) + X.cloud(820, 300, 220);
    o += `<rect x="0" y="900" width="1080" height="200" fill="#8a7fb8"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${i * 96 - (scroll * .3 % 96)}" y="${930 + (i % 3) * 40}" width="80" height="18" rx="9" fill="#a99fd6"/>`).join('');
    o += `<rect x="0" y="1090" width="1080" height="60" fill="#d9dde6"/><rect x="0" y="1146" width="1080" height="12" fill="#b0b5c2"/>`;
    o += `<rect x="0" y="1158" width="1080" height="800" fill="#5a5f6e"/>` + Array.from({ length: 14 }, (_, i) => `<rect x="${i * 160 - (scroll % 160)}" y="1420" width="90" height="16" rx="8" fill="#fff" opacity=".6"/>`).join('');
    o += Array.from({ length: 16 }, (_, i) => `<rect x="${i * 140 - (scroll % 280)}" y="1158" width="70" height="40" fill="${i % 2 ? '#fff' : P.red}"/>`).join('');
    return o; };
  // the cockpit from the front: tub sides + steering wheel; the driver sits behind it
  const wheelF = (x, y, k = 1) => X.sc(x, y, k, `<rect x="-210" y="-60" width="420" height="150" rx="40" fill="#2a2d36"/><rect x="-290" y="-80" width="120" height="190" rx="50" fill="#3a3d48"/><rect x="170" y="-80" width="120" height="190" rx="50" fill="#3a3d48"/><rect x="-110" y="-40" width="220" height="80" rx="12" fill="#1a2a3a"/><text x="0" y="22" font-family="Mono" font-size="48" text-anchor="middle" fill="${P.lime}">5G</text>` +
    [P.red, P.yel, P.cyan, P.lime].map((cc, i) => `<circle cx="${-150 + i * 100}" cy="66" r="16" fill="${cc}"/>`).join(''));
  const cockpitFront = (t, extra = '') => `<path d="M-40 1920 L-40 1220 Q140 1130 300 1160 L780 1160 Q940 1130 1120 1220 L1120 1920Z" fill="${TEAM}"/><path d="M780 1160 Q940 1130 1120 1220 L1120 1920 L860 1920Z" fill="${X.shade(TEAM, .2)}"/><path d="M300 1160 L780 1160 L760 1200 L320 1200Z" fill="#2a2d36"/>` + extra;
  // 6-point harness as an object: six straps into a round buckle at (cx, cy); n = how many straps shown, open = 0..1 straps flying off
  const STRAPS = [[-1, -1.9, .25], [1, -1.9, .25], [-1.4, .2, .55], [1.4, .2, .55], [-.35, 1.5, .95], [.35, 1.5, .95]];
  const buckle = (cx, cy, r, rot = 0) => X.shadow(cx + 10, cy + r + 20, r * .9, .25) + `<circle cx="${cx + 10}" cy="${cy + 12}" r="${r}" fill="#7a808e"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#c9cdd8"/><circle cx="${cx}" cy="${cy}" r="${r * .72}" fill="#e6e9ef"/>` +
    `<g transform="rotate(${rot} ${cx} ${cy})"><rect x="${cx - r * .62}" y="${cy - r * .16}" width="${r * 1.24}" height="${r * .32}" rx="${r * .16}" fill="#9aa1b0"/><circle cx="${cx}" cy="${cy}" r="${r * .2}" fill="${P.red}"/></g><path d="M${cx - r * .7} ${cy - r * .5} A${r * .86} ${r * .86} 0 0 1 ${cx + r * .1} ${cy - r * .86}" stroke="#fff" stroke-width="${r * .1}" fill="none" opacity=".6" stroke-linecap="round"/>`;
  const strap = (x1, y1, x2, y2, w = 64) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BELT_S}" stroke-width="${w}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BELT}" stroke-width="${w * .78}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" opacity=".5"/>`;
  // harness worn on a person drawn at (px, py, k): shoulder, hip, leg straps (show = which pairs), into a buckle on the belly
  const worn = (t, px, py, k, show = [1, 1, 1], tight = 0) => { const L = (x, y) => [px + x * k, py + y * k], B = L(0, 760), r = 70 * k * 1.4; let o = '';
    if (show[0]) o += strap(...L(-150, 300), ...B, 70 * k * 1.4) + strap(...L(150, 300), ...B, 70 * k * 1.4);
    if (show[1]) o += strap(...L(-300, 930 - tight * 20), ...B, 70 * k * 1.4) + strap(...L(300, 930 - tight * 20), ...B, 70 * k * 1.4);
    if (show[2]) o += strap(...L(-70, 1120), ...B, 54 * k * 1.4) + strap(...L(70, 1120), ...B, 54 * k * 1.4);
    return o + (show.some((s) => s) ? buckle(...B, r) : ''); };
  // HANS: a carbon collar on the shoulders with tethers to the helmet
  const hans = (px, py, k) => X.sc(px, py, k, `<path d="M-250 420 L-230 300 Q-200 200 -120 160 L120 160 Q200 200 230 300 L250 420 L170 440 L150 320 Q120 250 0 250 Q-120 250 -150 320 L-170 440Z" fill="#2b2f3a"/><path d="M120 160 Q200 200 230 300 L250 420 L200 430 Z" fill="#3c4150"/><path d="M-240 120 L-200 240 M240 120 L200 240" stroke="#ffb23f" stroke-width="18" stroke-linecap="round"/><path d="M-180 190 Q0 150 180 190" stroke="#fff" stroke-width="10" fill="none" opacity=".15"/>`);
  // side cut-away of a driver in the seat (for submarining); slide = 0..1 forward, crotch = straps on
  const seatSide = (t, slide, crotch) => { const s = slide * 150; let o = X.shadow(540, 1420, 420, .25) + `<path d="M180 640 Q160 1300 260 1360 L900 1360 L900 1290 L330 1270 Q290 1100 300 640Z" fill="#2b2f3a"/><path d="M300 640 Q290 1100 330 1270 L900 1290" stroke="#3c4150" stroke-width="18" fill="none"/>`;
    o += `<g transform="translate(${s},${s * .35})"><g transform="rotate(${-slide * 6} 360 1180)">` +
      `<rect x="250" y="760" width="200" height="440" rx="90" fill="${TEAM}" transform="rotate(-12 350 980)"/>` + X.sc(310, 650, .36, helmetSide()) +
      `<rect x="330" y="1130" width="420" height="150" rx="70" fill="${X.shade(TEAM, .1)}"/><rect x="680" y="1150" width="140" height="320" rx="60" fill="${TEAM}" transform="rotate(-24 750 1200)"/><ellipse cx="860" cy="1430" rx="70" ry="40" fill="#222"/></g></g>`;
    o += `<rect x="330" y="1100" width="110" height="64" rx="20" fill="${BELT}" transform="rotate(-20 385 1132)"/>`;     // the lap belt stays where it is
    if (crotch) o += strap(400, 1360, 400, 1150, 46);
    return o; };
  const submarine = (t, at) => t < at ? '' : X.sc(800, 640, pop(t, at), `<ellipse cx="0" cy="0" rx="150" ry="72" fill="${P.yel}"/><rect x="-40" y="-120" width="70" height="70" rx="16" fill="${P.yel}"/><rect x="-10" y="-170" width="14" height="60" rx="7" fill="#c98f2a"/><circle cx="-70" cy="0" r="24" fill="#33c9e0"/><circle cx="0" cy="0" r="24" fill="#33c9e0"/><circle cx="70" cy="0" r="24" fill="#33c9e0"/><path d="M150 0 L200 -40 L200 40Z" fill="#c98f2a"/>` + Array.from({ length: 4 }, (_, i) => `<circle cx="${-190 - i * 30}" cy="${-40 - ((t * 60 + i * 40) % 160)}" r="${10 + i * 2}" fill="#fff" opacity=".6"/>`).join(''), Math.sin(t * 2) * 4);
  const tyreWall = (x, y) => Array.from({ length: 4 }, (_, r) => Array.from({ length: 2 }, (_, c) => `<ellipse cx="${x + c * 120}" cy="${y - r * 90}" rx="60" ry="46" fill="#1d1f26"/><ellipse cx="${x + c * 120}" cy="${y - r * 90 - 8}" rx="30" ry="18" fill="#3a3d48"/>`).join('')).join('') + `<rect x="${x - 70}" y="${y - 330}" width="260" height="30" rx="10" fill="${P.red}"/>`;

  window.FILM = { keywords: [], capY: () => 1500, scenes: [
    // 0 narrator in her armchair
    { at: 0, draw: (lt, t) => X.room(t) + X.armchair(540, 1150, 980) + X.personAt(t, 540, 860, 1.12, NIA, { expr: [[0, 'curious'], [W(0, 'brakes') - .2, 'grin']], pose: [[0, 'down'], [.4, 'present']] }) },
    // braking hard on track: the car slows, brakes glow, skid lines
    { at: W(0, 'brakes') - .15, draw: (lt, t) => { const v = Math.max(0, 1 - lt / 1.4), x = 540 + 260 * (1 - Math.pow(v, 2)) - 260, sc = lt * 900 * v + 400;
      return track(t, sc) + `<rect x="${x - 600}" y="1338" width="${520}" height="14" rx="7" fill="#2a2d36" opacity="${.5 * (1 - v)}"/>` + X.sc(x, 1350, .9, car(t, -lt * 900 * v, cl(lt / .4) * (1 - cl((lt - 2) / 1))), 0) +
        Array.from({ length: 6 }, (_, i) => `<rect x="${x - 900 - i * 40}" y="${1120 + i * 40}" width="${260 * v}" height="10" rx="5" fill="#fff" opacity=".5"/>`).join('') + X.tag(t, W(0, 'brakes') + .1, 540, 820, 'Braking', P.red, 58, 'none'); } },
    // thrown forward with 5x their weight
    { at: W(0, 'thrown') - .15, draw: (lt, t) => { const lean = Math.sin(cl(lt / .5) * Math.PI / 2) * 60;
      return X.backdrop('orange', 540, 820, 700) + `<g transform="translate(0,${lean})">` + X.personAt(t, 540, 760, .82 + cl((t - W(0, 'forward')) / .4) * .14, DRIVER, { expr: 'shocked', pose: 'palmsUp', legs: false }) + '</g>' +
        (t >= W(0, 'forward') - .1 ? X.burst(t, 540, 900, 420, 760, 18, '#fff4d0', 14) : '') + X.tag(t, W(0, '5times'), 540, 300, '5 × body weight', P.purple, 60, 'none'); } },
    // 1 no belt: driver flies into the wheel
    { at: st(1) - .15, draw: (lt, t) => { const hit = W(1, 'wheel'), k = cl((t - W(1, 'slide') + .1) / (hit - W(1, 'slide') + .1));
      return X.room(t, { a: '#3a4a6a', b: '#141a2a', lamps: false }) + X.personAt(t, 540, 760 + eio(k) * 150, .9 + eio(k) * .22, DRIVER, { expr: t >= hit ? 'shocked' : 'worried', pose: 'palmsUp', legs: false }) +
        cockpitFront(t, wheelF(540, 1300)) + (t >= hit ? X.burst(t, 540, 1240, 140, 330, 12, P.yel, 16) + X.xMark(t, hit + .1, 820, 700, 60) : '') + X.tag(t, W(1, 'first') - .1, 300, 420, 'Turn 1', '#3b4a6b', 54, 'none'); } },
    // 2 the six-point harness as an object
    { at: st(2) - .15, draw: (lt, t) => { const cx = 540, cy = 860, R = 360; let o = X.backdrop('teal', 540, 860, 640);
      STRAPS.forEach(([dx, dy], i) => { const a0 = st(2) + .2 + i * .18; if (t < a0) return; const k = eo((t - a0) / .3); o += strap(cx + dx * R * k, cy + dy * R * k * .62, cx, cy, 70) + X.sc(cx + dx * R * 1.02, cy + dy * R * .64, pop(t, a0), `<rect x="-34" y="-20" width="68" height="40" rx="10" fill="#c9cdd8"/>`); });
      return o + buckle(cx, cy, 92) + X.tag(t, W(2, '6-point') - .05, 540, 330, '6-point harness', P.purple, 62, 'none'); } },
    // 3 the straps, pair by pair, on the driver
    { at: st(3) - .15, draw: (lt, t) => { const sh = t >= W(3, 'shoulders') - .1, hp = t >= W(3, 'hips') - .1, lg = t >= W(3, 'legs') - .1;
      return X.room(t, { a: '#5b4b8a', b: '#221a3e', lamps: false }) + X.personAt(t, 540, 520, .78, DRIVER, { expr: 'neutral', pose: 'down' }) + worn(t, 540, 520, .78, [sh, hp, lg]) +
        X.tag(t, W(3, 'shoulders') - .05, 230, 640, 'Shoulders', P.orange, 46, 'right') + X.tag(t, W(3, 'hips') - .05, 860, 1180, 'Hips', P.green, 46, 'left') + X.tag(t, W(3, 'legs') - .05, 230, 1380, 'Legs', P.pink, 46, 'right'); } },
    // 4 submarining: sliding under the lap belt, then the leg straps hold
    { at: st(4) - .15, draw: (lt, t) => { const sl = W(4, 'sliding'), sub = W(4, 'submarining'), slide = t < sub ? eo((t - sl) / .6) * (t >= sl) : 1 - eo((t - sub - .3) / .5), crotch = t >= sub + .2;
      return X.backdrop('blue', 540, 1000, 700) + seatSide(t, slide, crotch) + (t >= sl && !crotch ? X.tag(t, sl + .1, 760, 980, 'slides under', P.red, 44, 'left') : '') + submarine(t, sub - .05) + (crotch ? X.tag(t, sub + .3, 600, 1520 - 120, 'leg straps hold', P.green, 44, 'left') : ''); } },
    // 5a the driver can't reach
    { at: st(5) - .15, draw: (lt, t) => X.room(t, { a: '#6b5a3a', b: '#2a2010' }) + X.personAt(t, 540, 760, .9, DRIVER, { expr: [[0, 'worried'], [W(5, 'tight') - .1, 'sad']], pose: 'shrug', legs: false }) + cockpitFront(t) + X.tag(t, W(5, "can't") , 540, 300, "Can't reach", P.red, 56, 'none') },
    // 5b the mechanic pulls them tight
    { at: W(5, 'mechanic') - .15, draw: (lt, t) => { const pull = Math.max(0, Math.sin((lt - .4) * 5)) * (lt > .4) * 26, hurt = t >= W(5, 'hurt') - .2;
      return X.room(t) + X.personAt(t, 400, 820, .62, DRIVER, { expr: hurt ? 'shocked' : 'nervous', pose: 'down', legs: false }) + worn(t, 400, 820, .62, [1, 1, 1], pull / 26) + cockpitFront(t) +
        X.personAt(t, 840, 700 - pull * .3, .56, MECH, { expr: 'determined', pose: 'hold', legs: false, holding: () => strap(-60, 0, -420 - pull, 140, 50) }) + (hurt ? X.tag(t, W(5, 'hurt') - .1, 300, 420, 'Ouch', P.pink, 60, 'down') : '') + X.tag(t, W(5, 'mechanic') - .05, 820, 330, 'Mechanic', '#3b4a6b', 50, 'down'); } },
    // 6 HANS + harness hold the driver
    { at: st(6) - .15, draw: (lt, t) => X.backdrop('violet', 540, 820, 700) + X.personAt(t, 540, 640, .82, DRIVER, { expr: 'determined', pose: 'down', legs: false }) + worn(t, 540, 640, .82) +
      X.fadeIn(t, W(6, 'head') - .1, hans(540, 640 + 150 * .82, .82)) + X.tag(t, W(6, 'head') - .05, 250, 820, 'HANS', P.orange, 52, 'right') + X.tag(t, W(6, 'harness') - .05, 830, 1250, 'Harness', P.red, 50, 'left') },
    // 7a crash into the barrier, the g counter
    { at: st(7) - .15, draw: (lt, t) => { const hit = .8, x = lt < hit ? 120 + lt / hit * 470 : 590 - Math.sin((lt - hit) * 20) * 12 * Math.exp(-(lt - hit) * 3), shake = lt > hit ? Math.sin(lt * 60) * 14 * Math.exp(-(lt - hit) * 4) : 0;
      return `<g transform="translate(${shake},0)">` + track(t, 0) + tyreWall(880, 1330) + X.sc(x, 1350, .58, car(t, -lt * 800, 0)) + (lt > hit ? X.burst(t, 860, 1150, 120, 300, 14, P.yel, 18) : '') + '</g>' +
        (t >= W(7, '60g') - .2 ? X.counter(t, 430, 330, '60', cl((t - W(7, '60g') + .2) / .6), '#a4562d') + X.tag(t, W(7, '60g') + .4, 540, 600, 'more than 60 g', P.red, 54, 'up') : ''); } },
    // 7b and they walk away
    { at: W(7, 'walked') - .15, draw: (lt, t) => track(t, 0) + X.personAt(t, 300 + lt * 120, 980, .36, DRIVER, { expr: 'happy', pose: 'wave', walk: 1.6 }) + X.tag(t, W(7, 'walked') + .1, 700, 760, 'Walked away', P.green, 50, 'none') },
    // 8 one twist of the buckle
    { at: st(8) - .15, draw: (lt, t) => { const tw = W(8, 'twist'), go = W(8, 'lets'), rot = eio((t - tw) / .5) * 90 * (t >= tw), fly = eo((t - go) / .5) * (t >= go), cx = 540, cy = 900, R = 360; let o = X.backdrop('pink', 540, 900, 680);
      STRAPS.forEach(([dx, dy]) => { const f = 1 + fly * 1.4; o += `<g opacity="${1 - fly * .8}">` + strap(cx + dx * R * f, cy + dy * R * .62 * f, cx + dx * 110 * fly, cy + dy * 70 * fly, 70) + '</g>'; });
      return o + buckle(cx, cy, 110, rot) + (t >= tw ? `<path d="M${cx + 150} ${cy - 120} A190 190 0 0 1 ${cx + 190} ${cy + 60}" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${cx + 170} ${cy + 80} L${cx + 220} ${cy + 30} L${cx + 160} ${cy + 20}Z" fill="#fff"/>` : '') + X.tag(t, tw, 540, 330, 'One twist', P.purple, 60, 'none'); } },
    // 9 out in five seconds
    { at: st(9) - .15, draw: (lt, t) => { const s = Math.min(5, lt * 1.3); return X.backdrop('green', 540, 820, 700) + X.stopwatch(540, 780, s / 60 * 12, '0:0' + Math.floor(s)) + X.tag(t, W(9, '5seconds') - .05, 540, 1360, 'Out in 5 seconds', P.purple, 56, 'none'); } },
    // end: back to the narrator, calm
    { at: en(9) + .1, draw: (lt, t) => X.room(t) + X.armchair(540, 1150, 980) + X.personAt(t, 540, 860, 1.12, NIA, { expr: 'happy', pose: 'crossed' }) },
  ] };
})();
