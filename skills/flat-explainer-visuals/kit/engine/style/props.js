// props.js — objects in the style. Each is built the same way: floor shadow + chunky body (front + darker side) +
// flat detail (dials, screws, grilles, LCDs) + one highlight. Copy the recipe for anything not here.
(() => {
  const X = window.FX, P = X.P;

  // ── screens ──
  // laptop showing a real screenshot (img = ASSET.<name>); fx, fw = crop left edge and width as fractions; inner = svg on top
  X.laptop = (img, fx = 0, fw = 1, inner = '') => `${X.shadow(540, 1330, 470, .3)}<path d="M130 1200 L950 1200 L1030 1300 L50 1300Z" fill="#c9cdd8"/><path d="M50 1300 L1030 1300 L1030 1330 Q1030 1340 1020 1340 L60 1340 Q50 1340 50 1330Z" fill="#9097ab"/><rect x="470" y="1300" width="140" height="14" rx="7" fill="#7a8096"/>
    <rect x="170" y="600" width="740" height="610" rx="34" fill="#2c2f3d"/><rect x="200" y="630" width="680" height="550" rx="10" fill="#fff"/>
    <svg x="200" y="630" width="680" height="550" viewBox="0 0 1000 809" preserveAspectRatio="xMidYMin slice"><image href="${img}" x="${-fx * 1000 / fw}" y="0" width="${1000 / fw}" preserveAspectRatio="xMinYMin meet"/></svg><path d="M200 630 L520 630 L300 1180 L200 1180Z" fill="#fff" opacity=".06"/>${inner}`;
  // phone held upright, centred at (x,y), height h, showing img
  X.phone = (x, y, h, img, fy = 0) => { const w = h * .5; return `${X.shadow(x + 20, y + h / 2 + 30, w * .6, .25)}<rect x="${x - w / 2 + 16}" y="${y - h / 2 + 12}" width="${w}" height="${h}" rx="${w * .16}" fill="#1b1e2a"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${w * .16}" fill="#2c2f3d"/>
    <svg x="${x - w / 2 + 18}" y="${y - h / 2 + 18}" width="${w - 36}" height="${h - 36}" viewBox="0 0 ${w - 36} ${h - 36}" preserveAspectRatio="xMidYMin slice"><rect width="100%" height="100%" fill="#fff"/>${img ? `<image href="${img}" x="0" y="${-fy * (h - 36)}" width="${w - 36}" preserveAspectRatio="xMidYMin meet"/>` : ''}</svg><rect x="${x - w * .12}" y="${y - h / 2 + 30}" width="${w * .24}" height="16" rx="8" fill="#1b1e2a"/>`; };
  X.urlBar = (t, at, url, y = 500) => { const n = Math.round(cl((t - at) / .8) * url.length); return `<rect x="250" y="${y + 8}" width="580" height="74" rx="37" fill="#000" opacity=".08"/><rect x="250" y="${y}" width="580" height="74" rx="37" fill="#fff"/><text x="540" y="${y + 51}" font-family="Mono" font-size="36" text-anchor="middle" fill="${P.ink}">${url.slice(0, n)}${Math.sin(t * 8) > 0 && n < url.length ? '|' : ''}</text>`; };

  // ── devices ──
  const KEYS = [['7', 0, 0], ['8', 1, 0], ['9', 2, 0], ['4', 0, 1], ['5', 1, 1], ['6', 2, 1], ['1', 0, 2], ['2', 1, 2], ['3', 2, 2], ['0', 0, 3], ['.', 1, 3], ['⏎', 2, 3]];
  // number pad with an LCD; lit = { key: colour }; origin = top-left of its 600x980 face
  X.numpad = (x, y, lcd = '', lit = {}) => { let o = X.shadow(x + 320, y + 1010, 360, .3) + X.box(x, y, 600, 980, 70, '#f0ece2', '#c9c2b3', 34, .4);
    o += `<rect x="${x + 50}" y="${y + 50}" width="500" height="150" rx="24" fill="#3c4a3e"/><rect x="${x + 64}" y="${y + 64}" width="472" height="122" rx="16" fill="#b9d98a"/><text x="${x + 516}" y="${y + 154}" font-family="Mono" font-size="86" text-anchor="end" fill="#2e3b23">${lcd}</text>`;
    KEYS.forEach(([k, c, r]) => { const on = lit[k], kx = x + 50 + c * 172, ky = y + 250 + r * 172, dn = on ? 10 : 0;
      o += `<rect x="${kx}" y="${ky + 14}" width="150" height="150" rx="30" fill="${k === '⏎' ? '#c98f2a' : '#a9a193'}"/><rect x="${kx}" y="${ky + dn}" width="150" height="150" rx="30" fill="${on || (k === '⏎' ? P.yel : '#fffaf0')}"/><text x="${kx + 75}" y="${ky + 104 + dn}" font-size="80" text-anchor="middle" fill="${P.ink}">${k}</text>`; });
    return o; };
  // lab meter: chunky box with a dial window, knobs, speaker grille and a warning badge; value 0..1 swings the needle.
  // Origin = top-left of the front face (w x h). opts { color, badge: '!' }
  X.meter = (x, y, w, h, value, opts = {}) => { const c = opts.color || '#8fd3a5', cS = X.shade(c, .2), cD = X.shade(c, .34), cH = X.light(c, .4);
    let o = X.shadow(x + w / 2 + 20, y + h + 30, w * .55, .25) + X.box(x, y, w, h, 40, c, cS, 40, .3);
    o += `<rect x="${x + w - 10}" y="${y + 50}" width="40" height="${h - 100}" fill="${cS}"/>` + X.vents(x + w + 2, y + h * .3, 4, 22, 34, cD);
    const dx = x + w * .1, dy = y + h * .16, dw = w * .8, dh = h * .42, cx = dx + dw / 2, cy = dy + dh * .92, R = dh * .7, ang = (-60 + value * 120) * Math.PI / 180;
    o += `<rect x="${dx - 16}" y="${dy - 16}" width="${dw + 32}" height="${dh + 32}" rx="24" fill="${cD}"/><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" rx="14" fill="#f6f8f4"/>`;
    for (let i = 0; i <= 8; i++) { const q = (-60 + i * 15) * Math.PI / 180; o += `<line x1="${cx + Math.sin(q) * R * .86}" y1="${cy - Math.cos(q) * R * .86}" x2="${cx + Math.sin(q) * R}" y2="${cy - Math.cos(q) * R}" stroke="#d7d9d2" stroke-width="${i % 2 ? 8 : 14}" stroke-linecap="round"/>`; }
    o += `<path d="M${cx - R * .7} ${cy - R * .1} A${R * .72} ${R * .72} 0 0 1 ${cx + R * .7} ${cy - R * .1}" fill="none" stroke="#e7e9e2" stroke-width="16"/><line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ang) * R * .95}" y2="${cy - Math.cos(ang) * R * .95}" stroke="#d9465a" stroke-width="12" stroke-linecap="round"/><path d="M${cx - 50} ${cy + 4} A50 50 0 0 1 ${cx + 50} ${cy + 4}Z" fill="${cS}"/>`;
    const ky = y + h * .8; o += `<circle cx="${x + w * .14}" cy="${ky}" r="${h * .07}" fill="${cD}"/><circle cx="${x + w * .14}" cy="${ky}" r="${h * .035}" fill="${cS}"/><circle cx="${x + w * .3}" cy="${ky}" r="${h * .07}" fill="${cD}"/><circle cx="${x + w * .3}" cy="${ky}" r="${h * .035}" fill="${cS}"/>`;
    o += X.grille(x + w * .46, ky - 34, 4, 3, 34, 11, cD);
    if (opts.badge !== false) o += `<path d="M${x + w * .8} ${ky - 60} L${x + w * .89} ${ky + 50} L${x + w * .71} ${ky + 50}Z" fill="${P.yel}" stroke="${P.yel}" stroke-width="18" stroke-linejoin="round"/><text x="${x + w * .8}" y="${ky + 40}" font-size="70" text-anchor="middle" fill="${P.ink}">${opts.badge || '!'}</text>`;
    return o + X.screw(x + 30, y + 30, 14, cD, cH) + X.screw(x + w - 30, y + 30, 14, cD, cH) + X.screw(x + 30, y + h - 30, 14, cD, cH) + X.screw(x + w - 30, y + h - 30, 14, cD, cH); };
  // beaker / test tube with liquid on a small stand; (x,y) = bottom centre
  X.beaker = (x, y, h = 260, liquid = '#9be23a', stand = '#7a3fa8') => { const w = h * .4; return `<path d="M${x - w * .8} ${y} L${x - w * .5} ${y - h * .45} M${x + w * .8} ${y} L${x + w * .5} ${y - h * .45} M${x} ${y} L${x} ${y - h * .4}" stroke="${stand}" stroke-width="16" stroke-linecap="round"/><ellipse cx="${x}" cy="${y - h * .45}" rx="${w * .7}" ry="${w * .18}" fill="none" stroke="${stand}" stroke-width="16"/>
    <rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h * .72}" rx="${w * .3}" fill="#e8f4f6" opacity=".55"/><rect x="${x - w / 2 + 10}" y="${y - h * .62}" width="${w - 20}" height="${h * .3}" rx="${w * .25}" fill="${liquid}"/><rect x="${x - w / 2 - 6}" y="${y - h - 10}" width="${w + 12}" height="24" rx="12" fill="#e8f4f6"/><rect x="${x - w * .3}" y="${y - h * .9}" width="10" height="${h * .5}" rx="5" fill="#fff" opacity=".6"/>`; };
  // stopwatch centred at (cx,cy), radius 380; frac 0..1 sweep; label under the hand
  X.stopwatch = (cx, cy, frac, label = '') => { const a = frac * Math.PI * 2; let o = `${X.shadow(cx, cy + 440, 330, .25)}<rect x="${cx - 60}" y="${cy - 500}" width="120" height="90" rx="20" fill="${P.red}"/><rect x="${cx - 70}" y="${cy - 420}" width="140" height="40" rx="14" fill="#b23a3a"/>
      <circle cx="${cx + 32}" cy="${cy + 26}" r="380" fill="#c9c2b3"/><circle cx="${cx}" cy="${cy}" r="380" fill="${P.cream}"/><circle cx="${cx}" cy="${cy}" r="330" fill="#fff"/>`;
    for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6; o += `<line x1="${cx + Math.sin(q) * 290}" y1="${cy - Math.cos(q) * 290}" x2="${cx + Math.sin(q) * 316}" y2="${cy - Math.cos(q) * 316}" stroke="#d4cdbd" stroke-width="12" stroke-linecap="round"/>`; }
    if (a > 0) o += `<path d="M${cx} ${cy} L${cx} ${cy - 280} A280 280 0 ${a > Math.PI ? 1 : 0} 1 ${cx + 280 * Math.sin(a)} ${cy - 280 * Math.cos(a)}Z" fill="${P.yel}" opacity=".8"/>`;
    o += `<line x1="${cx}" y1="${cy}" x2="${cx + 250 * Math.sin(a)}" y2="${cy - 250 * Math.cos(a)}" stroke="${P.red}" stroke-width="14" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="26" fill="${P.ink}"/>`;
    return o + `<text x="${cx}" y="${cy + 210}" font-family="Mono" font-size="96" text-anchor="middle" fill="${P.ink}">${label}</text>`; };

  // ── paper ──
  X.paperCard = (t, at, head, lines, x = 540, y = 1220, rot = -3) => { if (t < at - .1) return ''; const k = eo((t - at + .1) / .35);
    let o = `<g transform="translate(${x},${y + 420 - k * 420}) rotate(${rot})">${X.shadow(0, 230, 300, .25)}<rect x="-330" y="-200" width="660" height="400" rx="18" fill="${P.paper}"/><rect x="-330" y="-200" width="660" height="90" rx="18" fill="${P.rust}"/><text x="-290" y="-138" font-size="44" fill="#fff">${head}</text>`;
    let yy = -70; for (const l of lines) { if (l.hi) { o += `<rect x="-300" y="${yy - 10}" width="600" height="80" rx="12" fill="${P.yel}"/><text x="0" y="${yy + 44}" font-size="46" text-anchor="middle" fill="${P.ink}">${l.hi}</text>`; yy += 110; } else { o += `<rect x="-290" y="${yy}" width="${l.w || 420}" height="22" rx="11" fill="${P.paperLine}"/>`; yy += 40; } }
    return o + '</g>'; };
  X.tape = (t, lt, entries, bad = -1, badAt = 1e9, x = 120, w = 420) => { const roll = eo(lt / 1.6) * 420; let o = `<rect x="${x}" y="140" width="${w}" height="${780 + roll * .2}" fill="${P.paper}"/><rect x="${x}" y="140" width="40" height="${780 + roll * .2}" fill="#000" opacity=".05"/>`;
    entries.forEach((n, i) => { const y = 240 + i * 68 + 340 - roll, red = i === bad && t >= badAt; if (y < 190 || y > 900) return;
      o += (red ? `<rect x="${x + 10}" y="${y - 48}" width="${w - 20}" height="64" fill="${P.red}" opacity=".9"/>` : '') + `<text x="${x + w - 40}" y="${y}" font-family="Mono" font-size="46" text-anchor="end" fill="${red ? '#fff' : '#5a4636'}">${n}</text>`; });
    let zz = ''; for (let i = 0; i < 12; i++) zz += ` l${w / 24} 30 l${w / 24} -30`;
    return o + `<path d="M${x} ${920 + roll * .2}${zz} L${x + w} ${920 + roll * .2}Z" fill="${P.paper}"/>`; };
  X.tapeRowY = (i, lt) => 240 + i * 68 + 340 - eo(lt / 1.6) * 420 - 16;
  // placard sign on a stick (for a person's 'hold' pose: draw at the hands, origin = grip point)
  X.sign = (txt, c = '#fff', ink = '#4a3aa8', rot = -8, w = 420, h = 260) => `<g transform="rotate(${rot})"><rect x="-14" y="-20" width="28" height="420" rx="10" fill="#b9874f"/><rect x="${-w / 2 + 14}" y="${-h - 160 + 14}" width="${w}" height="${h}" rx="18" fill="#000" opacity=".15"/><rect x="${-w / 2}" y="${-h - 160}" width="${w}" height="${h}" rx="18" fill="${c}"/>${txt.split('\n').map((l, i, a) => `<text x="0" y="${-160 - h / 2 + 30 + (i - (a.length - 1) / 2) * 76}" font-size="70" text-anchor="middle" fill="${ink}">${l}</text>`).join('')}</g>`;

  // ── charts and numbers ──
  X.ring = (cx, cy, R, frac, label, col = P.pink, rest = P.red, hole = '#3a1a6a', fs = 64) => { const A = frac * Math.PI * 2;
    return `${X.shadow(cx, cy + R + 40, R * .95, .25)}<circle cx="${cx}" cy="${cy}" r="${R}" fill="${rest}"/>` + (frac >= .999 ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${col}"/>` : frac > .001 ? `<path d="M${cx} ${cy} L${cx} ${cy - R} A${R} ${R} 0 ${A > Math.PI ? 1 : 0} 1 ${cx + R * Math.sin(A)} ${cy - R * Math.cos(A)}Z" fill="${col}"/>` : '') +
      (hole ? `<circle cx="${cx}" cy="${cy}" r="${R * .55}" fill="${hole}"/>` : '') + `<text x="${cx}" y="${cy + fs * .34}" font-size="${fs}" text-anchor="middle" fill="#fff">${label}</text>`; };
  // countdown/progress pie with a dashed rim (like a timer running out)
  X.pieTimer = (cx, cy, R, frac, label, col = '#e0108a', bg = '#8a2fb0') => { const A = frac * Math.PI * 2; return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${bg}"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${col}" stroke-width="10" stroke-dasharray="26 18" opacity=".8"/>` +
    (frac > .001 ? (frac >= .999 ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${col}"/>` : `<path d="M${cx} ${cy} L${cx} ${cy - R} A${R} ${R} 0 ${A > Math.PI ? 1 : 0} 1 ${cx + R * Math.sin(A)} ${cy - R * Math.cos(A)}Z" fill="${col}"/>`) : '') + `<text x="${cx}" y="${cy + 22}" font-size="64" text-anchor="middle" fill="#fff" opacity=".8">${label}</text>`; };
  X.gauge = (t, at, cx, cy, label, col, val) => { if (t < at - .02) return ''; const k = pop(t, at), ang = -70 + eo((t - at - .2) / .8) * val;
    let d = X.shadow(0, 300, 230, .25) + X.box(-230, -230, 460, 500, 60, P.cream, P.creamS, 28, .5) + `<circle cx="0" cy="40" r="170" fill="#fff"/><path d="M-150 40 A150 150 0 0 1 150 40" fill="none" stroke="${col}" stroke-width="26" stroke-linecap="round"/>`;
    d += `<line x1="0" y1="40" x2="${Math.sin(ang * Math.PI / 180) * 130}" y2="${40 - Math.cos(ang * Math.PI / 180) * 130}" stroke="${P.ink}" stroke-width="14" stroke-linecap="round"/><circle cy="40" r="24" fill="${P.ink}"/>`;
    return X.sc(cx, cy, k, d) + X.tag(t, at + .15, cx, cy - 310, label, col, 54, 'down'); };
  // rolling counter in a frame (a year, a score); digits spin then land when prog >= 1; frame colour = wood by default
  X.counter = (t, x, y, digits, prog, frame = P.rust, cell = 112) => { const w = digits.length * cell + 28; let s = `<rect x="${x - 14}" y="${y - 6}" width="${w}" height="188" rx="26" fill="#000" opacity=".15"/><rect x="${x - 14}" y="${y - 14}" width="${w}" height="188" rx="26" fill="${frame}"/>`;
    [...digits].forEach((c, i) => { const shown = /\d/.test(c) ? (prog >= 1 ? c : Math.floor((t * 23 + i * 3) % 10)) : c;
      s += `<rect x="${x + i * cell}" y="${y}" width="${cell - 12}" height="160" rx="12" fill="${P.paper}"/><rect x="${x + i * cell}" y="${y + 74}" width="${cell - 12}" height="10" fill="#000" opacity=".06"/><text x="${x + i * cell + (cell - 12) / 2}" y="${y + 118}" font-family="Mono" font-size="110" text-anchor="middle" fill="${P.ink}">${shown}</text>`; });
    return s; };
  X.barChart = (t, rise, frac, barLabel, lineAt, lineLabel, col = P.green) => { let o = `${X.shadow(540, 1395, 440, .2)}<rect x="110" y="420" width="860" height="960" fill="#fff" stroke="${P.rust}" stroke-width="10"/>`;
    for (let i = 0; i <= 8; i++) o += `<line x1="200" y1="${500 + i * 100}" x2="900" y2="${500 + i * 100}" stroke="#ead9c6" stroke-width="4"/><line x1="${200 + i * 87.5}" y1="500" x2="${200 + i * 87.5}" y2="1300" stroke="#ead9c6" stroke-width="4"/>`;
    o += `<line x1="200" y1="500" x2="200" y2="1300" stroke="${P.ink}" stroke-width="8"/><line x1="200" y1="1300" x2="900" y2="1300" stroke="${P.ink}" stroke-width="8"/>`;
    const top = 600, H = 700 * frac * rise;
    o += `<rect x="340" y="${1300 - H}" width="220" height="${H}" fill="${col}"/><rect x="340" y="${1300 - H}" width="60" height="${H}" fill="#fff" opacity=".2"/>`;
    if (rise > .95) o += `<text x="450" y="${1300 - H + 80}" font-size="58" text-anchor="middle" fill="#fff">${barLabel}</text>`;
    if (t >= lineAt - .1) o += `<line x1="200" y1="${top}" x2="900" y2="${top}" stroke="${P.red}" stroke-width="10" stroke-dasharray="${eo((t - lineAt) / .5) * 700} 2000"/>` + X.tag(t, lineAt + .1, 740, top - 70, lineLabel, P.red, 44, 'down');
    return o; };
  // line chart on graph paper that draws itself: pts = [[0..1, 0..1], ...]; prog 0..1; labels under the x axis
  X.lineChart = (x, y, w, h, pts, prog, labels = [], col = '#b4703c') => { let o = `${X.shadow(x + w / 2, y + h + 40, w * .5, .2)}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#c98a5f" stroke-width="10"/>`;
    const gx = x + 60, gy = y + 40, gw = w - 100, gh = h - 120;
    for (let i = 0; i <= 10; i++) o += `<line x1="${gx + i * gw / 10}" y1="${gy}" x2="${gx + i * gw / 10}" y2="${gy + gh}" stroke="#ead9c6" stroke-width="3"/>`;
    for (let i = 0; i <= 6; i++) o += `<line x1="${gx}" y1="${gy + i * gh / 6}" x2="${gx + gw}" y2="${gy + i * gh / 6}" stroke="#ead9c6" stroke-width="3"/>`;
    o += `<path d="M${gx} ${gy} L${gx} ${gy + gh} L${gx + gw} ${gy + gh}" fill="none" stroke="${P.ink}" stroke-width="7"/>`;
    const n = Math.max(1, Math.floor(prog * (pts.length - 1))), d = pts.slice(0, n + 1).map(([px, py], i) => `${i ? 'L' : 'M'}${gx + px * gw} ${gy + gh - py * gh}`).join(' ');
    o += `<path d="${d}" fill="none" stroke="${col}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
    labels.forEach((l, i) => { o += `<text x="${gx + (i / Math.max(1, labels.length - 1)) * gw}" y="${gy + gh + 56}" font-size="34" text-anchor="middle" fill="${P.ink}">${l}</text>`; });
    return o; };
  X.calendar = (t, lt, head, days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], ticks = 4, lt0 = .6, circleAt = 1e9, y = 400) => { let o = `${X.shadow(540, y + 610, 440, .2)}<rect x="90" y="${y}" width="900" height="560" rx="24" fill="${P.paper}"/><rect x="90" y="${y}" width="900" height="130" rx="24" fill="${P.rust}"/><rect x="90" y="${y + 90}" width="900" height="40" fill="${P.rust}"/><text x="540" y="${y + 90}" font-size="64" text-anchor="middle" fill="#fff">${head}</text>`;
    o += `<circle cx="300" cy="${y}" r="20" fill="#5a3020"/><circle cx="780" cy="${y}" r="20" fill="#5a3020"/>`;
    const dw = 800 / days.length;
    days.forEach((d, i) => { const x = 110 + i * dw + 10, last = i === days.length - 1;
      o += `<rect x="${x}" y="${y + 170}" width="${dw - 20}" height="320" rx="16" fill="${last ? '#ffe7b0' : '#f3e4cf'}"/><text x="${x + (dw - 20) / 2}" y="${y + 242}" font-size="48" text-anchor="middle" fill="${P.ink}">${d}</text>`;
      if (i < ticks && lt > lt0 + i * .35) o += X.check(lt, lt0 + i * .35, x + (dw - 20) / 2, y + 380);
      if (last && t >= circleAt) o += `<ellipse cx="${x + (dw - 20) / 2}" cy="${y + 330}" rx="96" ry="170" fill="none" stroke="${P.red}" stroke-width="12" stroke-dasharray="${eo((t - circleAt) / .5) * 900} 2000"/>`; });
    return o; };

  // ── science ──
  // atom: nucleus of balls (two colours) + electrons orbiting; (x,y) centre, r nucleus radius
  X.atom = (t, x, y, r = 90, a = '#ff4f9a', b = '#33c9e0', orbit = true) => { let o = ''; const n = 9;
    if (orbit) o += [0, 60, 120].map((rot) => `<ellipse cx="${x}" cy="${y}" rx="${r * 2.6}" ry="${r * .9}" fill="none" stroke="#fff" stroke-width="6" opacity=".25" transform="rotate(${rot} ${x} ${y})"/>`).join('');
    o += X.halo(x, y, r * 2.2, a, .45);
    for (let i = 0; i < n; i++) { const q = i / n * Math.PI * 2 + t * .4, rr = i === 0 ? 0 : r * .55; o += X.ball(x + Math.cos(q) * rr, y + Math.sin(q) * rr, r * .42, i % 2 ? a : b); }
    if (orbit) [0, 60, 120].forEach((rot, i) => { const q = t * 2.4 + i * 2.1, ex = Math.cos(q) * r * 2.6, ey = Math.sin(q) * r * .9, rr = rot * Math.PI / 180; o += X.ball(x + ex * Math.cos(rr) - ey * Math.sin(rr), y + ex * Math.sin(rr) + ey * Math.cos(rr), r * .2, '#e8f7ff'); });
    return o; };
  // glowing x-ray skeleton (generic anatomy), origin = skull centre, about 1300 tall at k = 1. c = bone colour, body = silhouette colour
  X.skeleton = (t, c = '#5fd8ff', body = '#3b1f9a', pose = 'open') => { const bone = (x1, y1, x2, y2, w = 46) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="${w * .62}" fill="${c}"/><circle cx="${x2}" cy="${y2}" r="${w * .62}" fill="${c}"/>`;
    const sw = Math.sin(t * 2) * 6; let o = `<path d="M-150 -40 Q-200 -230 0 -240 Q200 -230 150 -40 L140 120 L300 220 L560 ${380 + sw} L560 ${430 + sw} L300 320 L240 700 L200 1150 L60 1150 L0 760 L-60 1150 L-200 1150 L-240 700 L-300 320 L-560 ${430 + sw} L-560 ${380 + sw} L-300 220 L-140 120Z" fill="${body}" opacity=".85"/>`;
    let s = `<circle cx="0" cy="-60" r="150" fill="${c}"/><rect x="-90" y="20" width="180" height="110" rx="40" fill="${c}"/><ellipse cx="-56" cy="-60" rx="44" ry="50" fill="${body}"/><ellipse cx="56" cy="-60" rx="44" ry="50" fill="${body}"/><path d="M-14 10 L14 10 L0 -16Z" fill="${body}"/><path d="M-50 90 L50 90" stroke="${body}" stroke-width="10" stroke-dasharray="14 10"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="-26" y="${170 + i * 64}" width="52" height="46" rx="16" fill="${c}"/>`;
    for (let i = 0; i < 4; i++) s += `<path d="M-30 ${210 + i * 60} Q-200 ${200 + i * 60} -190 ${270 + i * 64} M30 ${210 + i * 60} Q200 ${200 + i * 60} 190 ${270 + i * 64}" stroke="${c}" stroke-width="30" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M-170 560 Q0 500 170 560 Q200 690 60 700 L0 650 L-60 700 Q-200 690 -170 560Z" fill="${c}"/><ellipse cx="-80" cy="620" rx="34" ry="30" fill="${body}"/><ellipse cx="80" cy="620" rx="34" ry="30" fill="${body}"/>`;
    s += bone(-170, 190, -360, 300 + sw) + bone(-380, 310 + sw, -560, 400 + sw, 38) + bone(170, 190, 360, 300 + sw) + bone(380, 310 + sw, 560, 400 + sw, 38);
    s += [-1, 1].map((sg) => [0, 1, 2, 3, 4].map((f) => `<line x1="${sg * 580}" y1="${410 + sw}" x2="${sg * (600 + f * 12)}" y2="${470 + sw + (f - 2) * 22}" stroke="${c}" stroke-width="16" stroke-linecap="round"/>`).join('')).join('');
    s += bone(-110, 700, -140, 920) + bone(-140, 940, -140, 1130, 40) + bone(110, 700, 140, 920) + bone(140, 940, 140, 1130, 40) + `<ellipse cx="-160" cy="1160" rx="70" ry="30" fill="${c}"/><ellipse cx="160" cy="1160" rx="70" ry="30" fill="${c}"/>`;
    return o + X.neon(s, c, 16, .8); };
})();
