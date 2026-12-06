// Long-form sample (1920x1080): "Why F1 drivers wear a six-point seat belt", cold open + chapter 1, in the flat style.
// Landscape rule: the character holds one third, the idea fills the other two; captions along the bottom.
(() => {
  const X = FX, P = X.P, F = X.frames(), st = (i) => LINE(i).start, en = (i) => LINE(i).end, FW = X.W, H = X.H;
  const CH1 = LINE(2).start - 1.4;   // chapter 1 card sits in the pause before its first line

  // ── cast ──
  const NIA = { voice: 'Nia', skin: X.SKIN.peach, hair: { style: 'bob', color: '#8a4a22', tails: true }, eyes: { color: '#7a7a3a' },
    top: { style: 'scarf', color: '#f2e2c4', stripes: '#e3c9a0', scarf: '#a8ad7c' }, outer: { style: 'jacket', color: '#c9733f' } };
  const TEAM = '#2f8f9d', TEAM2 = '#ffb23f';
  const DRIVER = { skin: X.SKIN.golden, eyes: { color: '#2a1b12' }, helmet: { color: '#f4f1ea', stripe: TEAM2, visor: '#24304a' }, top: { style: 'suit', color: TEAM, accent: TEAM2 }, legs: { color: TEAM, shoe: '#222' }, blinkOff: 1.3 };
  const BELT = '#e0453a', BELT_S = '#b5322a';

  // ── this story's drawings ──
  const helmetSide = (c = '#f4f1ea') => `<circle r="300" fill="${c}"/><path d="M120 -260 A300 300 0 0 1 300 0 L300 120 L80 120Z" fill="${X.shade(c, .16)}"/><path d="M40 -120 L300 -120 Q320 -40 290 40 L40 40Z" fill="#24304a"/><path d="M-290 -60 Q0 -150 280 -150" stroke="${TEAM2}" stroke-width="50" fill="none"/>`;
  const car = (t, spin = 0, glow = 0) => { const c = TEAM, cs = X.shade(c, .2), cd = X.shade(c, .4), k2 = TEAM2;
    const wheel = (x, r) => `<g transform="translate(${x},${-r})"><circle r="${r}" fill="#1d1f26"/><circle r="${r * .62}" fill="#3a3d48"/>` + (glow > 0 ? X.halo(0, 0, r * .9, '#ff7a2a', .8 * glow) + `<circle r="${r * .42}" fill="#ff8a3d" opacity="${glow}"/>` : '') +
      `<g transform="rotate(${spin})">${[0, 72, 144, 216, 288].map((a) => `<rect x="-6" y="${-r * .58}" width="12" height="${r * .3}" rx="6" fill="#c9cdd8" transform="rotate(${a})"/>`).join('')}</g><circle r="${r * .14}" fill="${k2}"/></g>`;
    return X.shadow(0, 6, 560, .35) + `<path d="M-520 -60 L-380 -150 L-150 -170 L60 -230 L230 -235 L330 -170 L520 -120 L560 -80 L520 -40 L-480 -40Z" fill="${c}"/><path d="M-150 -170 L60 -230 L230 -235 L330 -170 L330 -120 L-150 -110Z" fill="${cs}"/>` +
      `<path d="M560 -80 L700 -70 L720 -50 L540 -42Z" fill="${c}"/><rect x="630" y="-40" width="140" height="16" rx="6" fill="${cd}"/><rect x="740" y="-80" width="22" height="64" rx="8" fill="${k2}"/>` +
      `<rect x="-560" y="-330" width="30" height="300" rx="8" fill="${cd}"/><rect x="-620" y="-350" width="200" height="40" rx="12" fill="${k2}"/><rect x="-620" y="-300" width="200" height="22" rx="10" fill="${cd}"/>` +
      `<path d="M-60 -230 Q40 -330 170 -250" stroke="#2a2d36" stroke-width="22" fill="none" stroke-linecap="round"/>` + X.sc(70, -262, .15, helmetSide()) +
      `<rect x="-470" y="-40" width="1000" height="18" rx="9" fill="#2a2d36"/><text x="-230" y="-80" font-size="70" fill="#fff" opacity=".9">7</text>` + wheel(-380, 120) + wheel(420, 105); };
  const track = (t, scroll = 0) => { let o = X.sky('#bfe3f0', '#f8efd6') + X.cloud(380, 200, 300) + X.cloud(1500, 150, 260) + X.cloud(1000, 260, 180);
    o += `<rect x="0" y="420" width="${FW}" height="160" fill="#8a7fb8"/>` + Array.from({ length: 22 }, (_, i) => `<rect x="${i * 96 - (scroll * .3 % 96)}" y="${440 + (i % 3) * 36}" width="80" height="16" rx="8" fill="#a99fd6"/>`).join('');
    o += `<rect x="0" y="580" width="${FW}" height="50" fill="#d9dde6"/><rect x="0" y="626" width="${FW}" height="10" fill="#b0b5c2"/><rect x="0" y="636" width="${FW}" height="500" fill="#5a5f6e"/>`;
    o += Array.from({ length: 16 }, (_, i) => `<rect x="${i * 160 - (scroll % 160)}" y="900" width="90" height="14" rx="7" fill="#fff" opacity=".6"/>`).join('');
    return o + Array.from({ length: 30 }, (_, i) => `<rect x="${i * 140 - (scroll % 280)}" y="636" width="70" height="34" fill="${i % 2 ? '#fff' : P.red}"/>`).join(''); };
  const wheelF = (x, y, k = 1) => X.sc(x, y, k, `<rect x="-210" y="-60" width="420" height="150" rx="40" fill="#2a2d36"/><rect x="-290" y="-80" width="120" height="190" rx="50" fill="#3a3d48"/><rect x="170" y="-80" width="120" height="190" rx="50" fill="#3a3d48"/><rect x="-110" y="-40" width="220" height="80" rx="12" fill="#1a2a3a"/><text x="0" y="22" font-family="Mono" font-size="48" text-anchor="middle" fill="${P.lime}">5G</text>` +
    [P.red, P.yel, P.cyan, P.lime].map((cc, i) => `<circle cx="${-150 + i * 100}" cy="66" r="16" fill="${cc}"/>`).join(''));
  const tub = () => `<path d="M-40 ${H + 40} L-40 800 Q400 700 700 730 L1220 730 Q1520 700 ${FW + 40} 800 L${FW + 40} ${H + 40}Z" fill="${TEAM}"/><path d="M1220 730 Q1520 700 ${FW + 40} 800 L${FW + 40} ${H + 40} L1400 ${H + 40}Z" fill="${X.shade(TEAM, .2)}"/><path d="M700 730 L1220 730 L1200 770 L720 770Z" fill="#2a2d36"/>`;
  const STRAPS = [[-1, -1.9], [1, -1.9], [-1.4, .2], [1.4, .2], [-.35, 1.5], [.35, 1.5]];
  const buckle = (cx, cy, r, rot = 0) => X.shadow(cx + 10, cy + r + 20, r * .9, .25) + `<circle cx="${cx + 10}" cy="${cy + 12}" r="${r}" fill="#7a808e"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#c9cdd8"/><circle cx="${cx}" cy="${cy}" r="${r * .72}" fill="#e6e9ef"/><g transform="rotate(${rot} ${cx} ${cy})"><rect x="${cx - r * .62}" y="${cy - r * .16}" width="${r * 1.24}" height="${r * .32}" rx="${r * .16}" fill="#9aa1b0"/><circle cx="${cx}" cy="${cy}" r="${r * .2}" fill="${P.red}"/></g>`;
  const strap = (x1, y1, x2, y2, w = 64) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BELT_S}" stroke-width="${w}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BELT}" stroke-width="${w * .78}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" opacity=".5"/>`;
  const worn = (px, py, k, show = [1, 1, 1]) => { const L = (x, y) => [px + x * k, py + y * k], B = L(0, 760), w = 98 * k; let o = '';
    if (show[0]) o += strap(...L(-150, 300), ...B, w) + strap(...L(150, 300), ...B, w);
    if (show[1]) o += strap(...L(-300, 930), ...B, w) + strap(...L(300, 930), ...B, w);
    if (show[2]) o += strap(...L(-70, 1120), ...B, w * .8) + strap(...L(70, 1120), ...B, w * .8);
    return o + (show.some((s) => s) ? buckle(...B, 98 * k) : ''); };
  const weight = (x, y, k) => X.sc(x, y, k, X.shadow(0, 120, 130, .25) + `<path d="M-60 -150 A60 60 0 0 1 60 -150" stroke="#3a3d48" stroke-width="30" fill="none"/>` + X.box(-120, -110, 240, 220, 50, '#4a4f5e', '#33363f', 18, .2) + `<text y="30" font-size="80" text-anchor="middle" fill="#fff">kg</text>`);

  window.FILM = { keywords: [], scenes: [
    // cold open 1: the car brakes hard on track (wide, landscape-native)
    { at: 0, draw: (lt, t) => { const v = Math.max(0, 1 - Math.max(0, lt - .3) / 1.4), x = 960 + 420 * (1 - v * v) - 420 - (lt < .3 ? 0 : 0), sc = lt * 900 * v + 400;
      return track(t, sc) + X.sc(x, 860, 1.08, car(t, -lt * 900 * v, cl((lt - .8) / .4) * (1 - cl((lt - 2.6) / 1)))) +
        Array.from({ length: 6 }, (_, i) => `<rect x="${x - 900 - i * 40}" y="${620 + i * 36}" width="${300 * v}" height="10" rx="5" fill="#fff" opacity=".5"/>`).join('') + X.tag(t, W(0, 'brakes') - .05, 960, 300, 'Braking', P.red, 64, 'none'); } },
    // cold open 2: the driver lurches; five times their weight stacks up on the right
    { at: W(0, 'thrown') - .15, draw: (lt, t) => { const f = W(0, '5times'), lean = Math.sin(cl(lt / .5) * Math.PI / 2) * 40;
      let o = X.backdrop('orange', 1300, 560, 700) + `<g transform="translate(0,${lean})">` + X.personAt(t, F.close[0], F.close[1], F.close[2] + cl((t - W(0, 'forward')) / .4) * .08, DRIVER, { expr: 'shocked', pose: 'palmsUp', legs: false }) + '</g>';
      for (let i = 0; i < 5; i++) if (t >= f + i * .14) o += X.popIn(t, f + i * .14, 1050 + (i % 3) * 250, 700 - Math.floor(i / 3) * 250 + (i >= 3 ? 0 : 0), weight(0, 0, .9));
      return o + X.tag(t, f + .1, 1300, 220, '5 × body weight', P.purple, 64, 'none'); } },
    // cold open 3: the narrator in her chair (left third) and the harness (right two thirds)
    { at: st(1) - .15, draw: (lt, t) => { const cx = 1330, cy = 520, R = 330; let o = X.room(t) + X.armchair(F.close[0], 900, 820) + X.personAt(t, F.close[0], F.close[1], F.close[2], NIA, { expr: [[0, 'curious'], [W(1, 'six') - .1, 'grin']], pose: [[0, 'down'], [W(1, 'six') - .2, 'present']] });
      STRAPS.forEach(([dx, dy], i) => { const a0 = W(1, 'six') + i * .12; if (t < a0) return; const k = eo((t - a0) / .3); o += strap(cx + dx * R * k, cy + dy * R * k * .62, cx, cy, 64); });
      return o + (t >= W(1, 'six') ? buckle(cx, cy, 84, t >= W(1, 'buckle') ? eio((t - W(1, 'buckle')) / .4) * 90 : 0) : '') + X.tag(t, W(1, 'six'), cx, 120, '6 straps', P.purple, 56, 'none') + X.tag(t, W(1, 'buckle') - .05, cx + 330, 620, '1 buckle', P.red, 50, 'left'); } },
    // chapter 1 card
    { at: CH1, draw: (lt, t) => X.backdrop('violet') + X.chapterCard(t, CH1, st(2) - .25, 1, 'Five g') },
    // chapter 1: braking = about 5 g: a small car braking on the left, the g-meter fills the right
    { at: st(2) - .15, draw: (lt, t) => { const g5 = W(2, '5g'), val = 25 + eo((t - W(2, 'braking')) / 1.2) * 70 * (t >= W(2, 'braking')) + (t >= g5 ? 20 * eo((t - g5) / .4) : 0);
      return X.backdrop('teal', 1340, 540, 600) + X.sc(520, 760, .55, car(t, -lt * 300, cl((lt - .4) / .3))) + `<rect x="0" y="770" width="1000" height="16" rx="8" fill="#0f4f63" opacity=".6"/>` +
        X.gauge(t, st(2), 1340, 470, 'g-force', P.orange, Math.min(140, val)) + (t >= g5 ? X.popIn(t, g5, 1340, 860, `<text y="30" font-size="120" text-anchor="middle" fill="#fff">≈ 5 g</text>`) : ''); } },
    // chapter 1: no belt -> into the steering wheel at turn 1
    { at: st(3) - .15, draw: (lt, t) => { const hit = W(3, 'wheel'), k = cl((t - W(3, 'slide') + .1) / (hit - W(3, 'slide') + .1));
      return X.room(t, { a: '#3a4a6a', b: '#141a2a', lamps: false }) + X.personAt(t, 960, 380 + eio(k) * 110, .6 + eio(k) * .18, DRIVER, { expr: t >= hit ? 'shocked' : 'worried', pose: 'palmsUp', legs: false }) +
        tub() + wheelF(960, 800, .85) + (t >= hit ? X.burst(t, 960, 740, 140, 330, 12, P.yel, 16) + X.xMark(t, hit + .1, 1300, 330, 60) : '') + X.tag(t, W(3, 'first') - .1, 1600, 220, 'Turn 1', '#3b4a6b', 56, 'none') + X.tag(t, st(3), 320, 220, 'No belt', P.red, 56, 'none'); } },
    // chapter 1: the six-point harness, worn
    { at: st(4) - .15, draw: (lt, t) => { const a = W(4, '6-point'); return X.room(t, { a: '#5b4b8a', b: '#221a3e', lamps: false }) + X.personAt(t, 700, 300, .56, DRIVER, { expr: 'determined', pose: 'down' }) +
        worn(700, 300, .56, [t >= a - .1, t >= a + .15, t >= a + .4]) + X.tag(t, a - .05, 1100, 420, 'Shoulders', P.orange, 46, 'left') + X.tag(t, a + .2, 1100, 640, 'Hips', P.green, 46, 'left') + X.tag(t, a + .45, 1100, 800, 'Legs', P.pink, 46, 'left') +
        X.title(t, a, '6-point harness', '#fff', 170, 86, 1450); } },
  ] };
})();
