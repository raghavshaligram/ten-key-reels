// "The Lock" — 10-minute long form (1920x1080). One scene per VISUAL beat of the user's script, drawn exactly as the script describes.
(() => {
  const X = FX, P = X.P, st = (i) => LINE(i).start, FW = X.W, FH = X.H, cl = (v) => Math.max(0, Math.min(1, v)), eo = (k) => 1 - Math.pow(1 - cl(k), 3);
  const AMBER = '#FFAA00', OFFRED = '#FF2A4B', BRASS = '#FFB703', CYAN = '#00E5FF', ALERT = '#FF3B5C', GREEN = '#3fd17a', GOLD = '#FFC46B';

  // ── cast ──
  const MAYA = { skin: X.SKIN.golden, hair: { style: 'bun', color: '#2a1a14' }, eyes: { color: '#2a1b12' }, glasses: 'round', top: { style: 'tee', color: '#FF5A5F' }, outer: { style: 'coat', color: '#F1F5F9' }, legs: { color: '#2f3b52', shoe: '#1d2433' } };
  const HUSH = { color: '#4b4fa8', accent: '#8a7fff', led: '#c8b8ff', head: 'hood', eyes: 'lens', antenna: false, ears: false, body: 'grille', screen: '#14122e' };
  const GLASS = { color: '#7fe0f0', accent: '#33d1f0', led: CYAN, head: 'dome', antenna: false, ears: false, body: 'lcd', lcdText: 'OK?', screen: '#0e3442', glow: 14 };
  const WARDEN = { color: '#3a4a62', accent: AMBER, led: AMBER, screen: '#0b1424', eyes: 'visor', glow: 18 };
  const WARDEN_OFF = Object.assign({}, WARDEN, { glow: 0 });
  const D = X.depth, G = X.glow;

  // ── sets ──
  // night lab: sapphire wall gradient, amber-rimmed glass bay, slate desk
  const night = (t, bay = true) => `<defs><linearGradient id="wallN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B192C"/><stop offset="1" stop-color="#162B49"/></linearGradient></defs><rect width="${FW}" height="${FH}" fill="url(#wallN)"/>` +
    (bay ? `<rect x="80" y="70" width="${FW - 160}" height="700" rx="10" fill="#1E3A5F" opacity=".55"/><rect x="80" y="70" width="${FW - 160}" height="700" rx="10" fill="none" stroke="#1E3A5F" stroke-width="40"/><rect x="104" y="94" width="${FW - 208}" height="652" rx="6" fill="none" stroke="rgba(245,158,11,0.22)" stroke-width="5"/><path d="M500 770 L900 70 M760 770 L1160 70" stroke="#fff" stroke-width="44" opacity=".035"/>` : '');
  // golden-hour workshop: warm wall, sun shafts
  const gold = (t) => `<defs><linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a2a"/><stop offset="1" stop-color="#6b4632"/></linearGradient></defs><rect width="${FW}" height="${FH}" fill="url(#wallG)"/>` +
    X.halo(1500, 200, 900, GOLD, .35) + `<path d="M1500 -50 L1700 -50 L900 1100 L500 1100Z" fill="${GOLD}" opacity=".07"/><path d="M1150 -50 L1260 -50 L300 1100 L120 1100Z" fill="${GOLD}" opacity=".05"/>`;
  const stage = (y = 860, c = '#263850') => `<rect x="-20" y="${y}" width="${FW + 40}" height="${FH - y + 20}" fill="${X.shade(c, .3)}"/><rect x="-20" y="${y}" width="${FW + 40}" height="26" fill="${c}"/><rect x="-20" y="${y}" width="${FW + 40}" height="5" fill="#3E5C82"/>`;
  const desk = (y = 900) => stage(y, '#263850');

  // ── props ──
  const padlock = (x, y, k = 1, shut = 1) => X.sc(x, y, k, `<path d="M-70 ${-20 - (1 - shut) * 70} L-70 -110 A70 70 0 0 1 70 -110 L70 ${-20 - (1 - shut) * 70}" stroke="#c9cdd8" stroke-width="34" fill="none" stroke-linecap="round"/>` + G(X.box(-110, -40, 220, 190, 40, BRASS, '#c98a00', 16, .35), BRASS, 18) + `<circle cx="0" cy="40" r="22" fill="#5a3f10"/><rect x="-8" y="40" width="16" height="50" rx="8" fill="#5a3f10"/>`);
  const consoleOff = (x, y, k = 1, press = 0, locked = 0) => X.sc(x, y, k, D(X.box(-520, -60, 1040, 340, 50, '#182436', '#101a29', 30, .15) + `<rect x="-520" y="-60" width="1040" height="70" rx="34" fill="#263850"/><rect x="-490" y="-58" width="980" height="6" rx="3" fill="#3E5C82"/>` + X.vents(-460, 80, 4, 160, 40, '#0d1522') + X.grille(330, 90, 4, 3, 40, 10, '#0d1522') +
    X.halo(0, -40, 300, OFFRED, .45) + `<ellipse cx="0" cy="10" rx="200" ry="70" fill="#0d1522"/>` + G(`<ellipse cx="0" cy="${-30 + press * 30}" rx="170" ry="70" fill="#b01a33"/><ellipse cx="0" cy="${-50 + press * 30}" rx="170" ry="70" fill="${OFFRED}"/>`, OFFRED, 18) + `<ellipse cx="-50" cy="${-70 + press * 30}" rx="60" ry="18" fill="#fff" opacity=".35"/><text x="0" y="${-28 + press * 30}" font-size="64" text-anchor="middle" fill="#fff">OFF</text>` +
    `<path d="M-230 40 L-230 -150 Q-230 -190 -190 -190 L190 -190 Q230 -190 230 -150 L230 40" stroke="#9aa1b0" stroke-width="22" fill="none"/><rect x="-36" y="40" width="72" height="120" rx="16" fill="#9aa1b0"/>` + (locked ? padlock(0, 230, 1.1, locked) : '')));
  const remote = (x, y, k = 1, rot = 0) => X.sc(x, y, k, `<rect x="-60" y="-150" width="130" height="300" rx="40" fill="#0b1424"/><rect x="-70" y="-160" width="130" height="300" rx="40" fill="#2a3a52"/>` + G(`<circle cx="-5" cy="-70" r="44" fill="${OFFRED}"/>`, OFFRED, 18) + `<circle cx="-18" cy="-84" r="12" fill="#fff" opacity=".4"/><rect x="-40" y="10" width="70" height="18" rx="9" fill="#3E5C82"/><rect x="-40" y="50" width="70" height="18" rx="9" fill="#3E5C82"/>`, rot);
  // a glass terrarium dome on a pedestal with a miniature Earth
  const dome = (x, y, k, o = {}) => { const fr = o.frozen || 0, sea = X.mix('#00B4D8', '#e8f6ff', fr), land = X.mix(o.wither ? '#a08a4a' : '#52B788', '#ffffff', fr);
    return X.sc(x, y, k, X.shadow(0, 470, 300, .35) + X.box(-210, 210, 420, 260, 30, o.ped || '#263850', '#182436', 18, .2) + `<rect x="-210" y="210" width="420" height="10" rx="5" fill="#3E5C82"/>` + (o.plate ? `<rect x="-150" y="290" width="300" height="70" rx="12" fill="#0b1424"/><text x="0" y="342" font-family="Mono" font-size="44" text-anchor="middle" fill="${o.plateC || CYAN}">${o.plate}</text>` : '') +
      X.halo(0, 0, 300, o.glow || CYAN, o.glowA ?? .3) + `<circle r="150" fill="${sea}"/><path d="M-90 -80 Q-20 -120 30 -60 Q60 -10 0 20 Q-60 30 -100 -10Z M40 40 Q110 20 120 70 Q90 120 40 100Z" fill="${land}"/>` + (o.haze ? `<circle r="150" fill="#2a2030" opacity="${o.haze}"/>` : '') +
      (fr ? `<circle r="150" fill="none" stroke="#fff" stroke-width="16" stroke-dasharray="20 14" opacity="${fr}"/>` : '') + (o.inside || '') +
      `<path d="M-200 210 L-200 0 A200 200 0 0 1 200 0 L200 210Z" fill="#e8f6ff" opacity=".14"/><path d="M-200 210 L-200 0 A200 200 0 0 1 200 0 L200 210" stroke="#e8f6ff" stroke-width="10" fill="none" opacity=".6"/><path d="M-150 -60 A170 170 0 0 1 -40 -170" stroke="#fff" stroke-width="18" fill="none" opacity=".45" stroke-linecap="round"/>`); };
  const stamp = (txt, col, x, y, rot = -12, fs = 96, k = 1) => { const w = txt.length * fs * .6 + 80; return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})" opacity="${Math.min(1, k)}"><rect x="${-w / 2}" y="${-fs * .8}" width="${w}" height="${fs * 1.6}" rx="16" fill="none" stroke="${col}" stroke-width="16"/><text y="${fs * .36}" font-size="${fs}" text-anchor="middle" fill="${col}">${txt}</text></g>`; };
  const slam = (t, at) => t < at ? 0 : 1 + 1.4 * Math.max(0, 1 - (t - at) / .18);      // stamp scale: comes in big, slams to 1
  const clipboard = (x, y, k, rot = 0, slider = .7) => X.sc(x, y, k, D(`<rect x="-130" y="-170" width="260" height="340" rx="20" fill="#b9874f"/><rect x="-110" y="-140" width="220" height="290" rx="10" fill="#eaf2ff"/>` +
    Array.from({ length: 6 }, (_, i) => `<path d="M-110 ${-110 + i * 45} L110 ${-110 + i * 45}" stroke="#bcd0ee" stroke-width="3"/>`).join('') + `<rect x="-50" y="-190" width="100" height="50" rx="14" fill="#9aa1b0"/>` +
    `<path d="M-80 -70 L20 -70 L20 -10 L80 -10" stroke="#2b6cb0" stroke-width="8" fill="none"/><circle cx="-80" cy="-70" r="14" fill="#2b6cb0"/><rect x="-80" y="70" width="160" height="12" rx="6" fill="#bcd0ee"/><circle cx="${-80 + 160 * slider}" cy="76" r="20" fill="#2b6cb0"/><text x="0" y="128" font-family="Mono" font-size="26" text-anchor="middle" fill="#2b6cb0">COOLING</text>`), rot);
  const reticle = (t, x, y, r = 150) => G(X.sc(x, y, 1, `<g transform="rotate(${t * 60})" stroke="${OFFRED}" stroke-width="12" fill="none"><circle r="${r}" stroke-dasharray="70 40"/></g><circle r="${r * .55}" stroke="${OFFRED}" stroke-width="8" fill="none"/><path d="M${-r - 40} 0 L${-r * .4} 0 M${r + 40} 0 L${r * .4} 0 M0 ${-r - 40} L0 ${-r * .4} M0 ${r + 40} L0 ${r * .4}" stroke="${OFFRED}" stroke-width="10"/>`), OFFRED, 18);
  const mug = (x, y, k = 1) => X.sc(x, y, k, D(`<path d="M60 -30 Q120 -30 120 20 Q120 60 60 60" stroke="#c9733f" stroke-width="22" fill="none"/>` + X.box(-70, -80, 140, 160, 26, '#e07a4f', '#b55a34', 10, .3) + `<ellipse cx="0" cy="-80" rx="66" ry="14" fill="#5a3020"/>`) + `<path d="M-20 -110 Q-30 -140 -10 -160 M20 -110 Q10 -140 30 -170" stroke="#fff" stroke-width="8" fill="none" opacity=".35" stroke-linecap="round"/>`);
  // big analog gauge with a crimson zone below 12%
  const gaugeBig = (x, y, val, label, k = 1) => { const a = (-120 + val / 100 * 240) * Math.PI / 180, R = 230; let o = X.shadow(0, 300, 280, .3) + X.box(-300, -300, 600, 560, 70, '#e9eef6', '#b9c4d6', 30, .4) + `<circle r="${R}" fill="#fff"/>`;
    const arc = (v0, v1, c, w) => { const a0 = (-120 + v0 * 2.4) * Math.PI / 180, a1 = (-120 + v1 * 2.4) * Math.PI / 180; return `<path d="M${Math.sin(a0) * (R - 30)} ${-Math.cos(a0) * (R - 30)} A${R - 30} ${R - 30} 0 ${v1 - v0 > 75 ? 1 : 0} 1 ${Math.sin(a1) * (R - 30)} ${-Math.cos(a1) * (R - 30)}" stroke="${c}" stroke-width="${w}" fill="none"/>`; };
    o += G(arc(0, 12, OFFRED, 40), OFFRED, 14) + arc(12, 100, '#cfe9d6', 40) + `<line x1="0" y1="0" x2="${Math.sin(a) * (R - 50)}" y2="${-Math.cos(a) * (R - 50)}" stroke="#14213a" stroke-width="16" stroke-linecap="round"/><circle r="26" fill="#14213a"/>`;
    return X.sc(x, y, k, D(o) + `<text y="120" font-family="Mono" font-size="70" text-anchor="middle" fill="${val < 12 ? OFFRED : '#14213a'}">${val}%</text><text y="-330" font-size="46" text-anchor="middle" fill="#fff">${label}</text>`); };
  const breaker = (x, y, on = 1, n = '') => D(X.box(x - 60, y - 90, 120, 180, 20, '#263850', '#182436', 10, .2)) + (on ? G(`<rect x="${x - 26}" y="${y - 60}" width="52" height="60" rx="12" fill="${OFFRED}"/>`, OFFRED, 18) : `<rect x="${x - 26}" y="${y + 10}" width="52" height="60" rx="12" fill="#3a4150"/>`) + (n ? `<text x="${x}" y="${y + 135}" font-family="Mono" font-size="34" text-anchor="middle" fill="#9fb4d6">#${n}</text>` : '');
  const hud = (x, y, w, h, c = CYAN) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#0b1424" opacity=".88"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="${c}" stroke-width="4" opacity=".8"/>`;
  const hudText = (x, y, txt, c = CYAN, fs = 40, anchor = 'middle') => G(`<text x="${x}" y="${y}" font-family="Mono" font-size="${fs}" text-anchor="${anchor}" fill="${c}">${txt}</text>`, c, 10, .7);
  const gears = (t, x, y, k = 1) => X.sc(x, y, k, G([[-34, 0, 40, 1], [34, -10, 30, -1.4], [6, 38, 22, 1.8]].map(([gx, gy, r, sp]) => `<g transform="translate(${gx},${gy}) rotate(${t * 90 * sp})">` +
    Array.from({ length: 8 }, (_, i) => `<rect x="-6" y="${-r - 10}" width="12" height="16" rx="3" fill="${CYAN}" transform="rotate(${i * 45})"/>`).join('') + `<circle r="${r}" fill="none" stroke="${CYAN}" stroke-width="9"/><circle r="6" fill="${CYAN}"/></g>`).join(''), CYAN, 12));
  const tagBox = (x, y, txt, c, fs = 40) => { const w = txt.length * fs * .62 + 50; return `<rect x="${x}" y="${y}" width="${w}" height="${fs * 1.6}" rx="10" fill="${c}"/><text x="${x + w / 2}" y="${y + fs * 1.15}" font-family="Mono" font-size="${fs}" text-anchor="middle" fill="#fff">${txt}</text>`; };
  const spot = (x0, w0, x1, w1, c = '#fff3c0', a = .16) => `<path d="M${x0 - w0} -20 L${x0 + w0} -20 L${x1 + w1} ${FH + 20} L${x1 - w1} ${FH + 20}Z" fill="${c}" opacity="${a}"/>`;
  const protester = (t, x, y, k, seed) => { const sp = X.randomPerson(seed); return X.personAt(t, x, y, k, sp, { expr: 'angry', pose: 'fistUp', legs: true }) + `<g transform="translate(${x + 300 * k},${y - 760 * k})"><rect x="-4" y="0" width="10" height="${900 * k}" fill="#6b4a2a"/><rect x="-46" y="-6" width="96" height="58" rx="6" fill="${OFFRED}"/><path d="M-30 14 L34 14 M-30 32 L20 32" stroke="#fff" stroke-width="6" opacity=".7"/></g>`; };
  const flap = (x, y, txt, w = 150, h = 200) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#14161d"/><rect x="${x}" y="${y + h / 2 - 3}" width="${w}" height="6" fill="#000"/><text x="${x + w / 2}" y="${y + h * .72}" font-family="Mono" font-size="${h * .62}" text-anchor="middle" fill="#f5f0e6">${txt}</text>`;
  const grid = (t, cols, rows, x0, y0, cw, ch, wave) => { let g = ''; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + c * cw, y = y0 + r * ch, d = (r + c) / (rows + cols - 2), on = wave > d;
    g += `<rect x="${x + 3}" y="${y + 3}" width="${cw - 6}" height="${ch - 6}" rx="6" fill="${on ? '#3a2a0c' : '#13233a'}"/><circle cx="${x + cw * .3}" cy="${y + ch / 2}" r="${ch * .16}" fill="${OFFRED}"/><rect x="${x + cw * .6}" y="${y + ch * .25}" width="${cw * .22}" height="${ch * .5}" rx="4" fill="#3a4a62"/><rect x="${x + cw * .62}" y="${y + ch * .32}" width="${cw * .18}" height="${ch * .08}" rx="2" fill="${AMBER}"/>` + (on ? `<rect x="${x + cw * .3 - ch * .13}" y="${y + ch / 2 + ch * .06}" width="${ch * .26}" height="${ch * .22}" rx="3" fill="${BRASS}"/>` : '') + (Math.abs(wave - d) < .05 ? `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${GOLD}" opacity=".5"/>` : ''); }
    return g; };
  const scan = (t) => { let o = ''; for (let y = 0; y < FH; y += 8) o += `<rect x="0" y="${y}" width="${FW}" height="3" fill="#000" opacity=".18"/>`; const b = ((t * 900) % (FH + 200)) - 100; return o + `<rect x="0" y="${b}" width="${FW}" height="60" fill="#fff" opacity=".12"/><rect x="0" y="${b + 140}" width="${FW}" height="14" fill="#fff" opacity=".08"/>`; };
  const at = (i, d) => st(i) + d;   // time inside beat i

  window.FILM = { keywords: [], texture: true, caption: { font: 'Inter', weight: 900, size: 54, pill: 'solid', spacing: '0' }, scenes: [
    // [0:00] ECU: Maya's thumb slams the glowing crimson OFF switch; it doesn't budge; whip-pan down to the brass padlock through the guard
    { at: 0, draw: (lt, t) => { const pan = eo((lt - 12) / .5) * 420;
      return `<g transform="translate(0,${-pan})">` + night(t, false) + X.halo(960, 640, 700, OFFRED, .25) + `<rect x="0" y="760" width="${FW}" height="900" fill="#101a29"/>` + consoleOff(960, 760, 1.3, 1, 1) +
        `<path d="M2100 -60 L1150 380" stroke="#F1F5F9" stroke-width="230" stroke-linecap="round"/><path d="M1260 330 L1120 395" stroke="#FF5A5F" stroke-width="170" stroke-linecap="round"/>` + X.sc(1000, 470, 2.0, D(X.hand('point', 0, 0, 25, MAYA.skin, X.shade(MAYA.skin, .12)))) + `</g>` +
        tagBox(60, 50, '02:14 AM', '#1E3A5F', 44); } },
    // [0:22] slow tilt up from the padlocked console, through the glass, into the chamber: Warden beside the dome with the mini Earth, visor lighting
    { at: st(1) - .15, draw: (lt, t) => { const tilt = (1 - eo(lt / 5)) * 380, vis = cl((lt - 3) / 2);
      return `<g transform="translate(0,${tilt})">` + night(t) + X.halo(900, 380, 520, AMBER, .3 * vis) + D(X.robotAt(t, 820, 400, .48, vis > .1 ? WARDEN : WARDEN_OFF, { mood: vis > .1 ? 'neutral' : 'sad' })) + dome(1250, 470, .72) +
        stage(780, '#1E3A5F') + desk(980) + consoleOff(960, 1180, .8, 0, 1) + `</g>`; } },
    // [0:48] split-screen preview: Hush caught (ELIMINATED) | Glass with a YES clipboard | 200 monitors light in a golden wave as padlocks snap shut
    { at: st(2) - .15, draw: (lt, t) => { const pw = FW / 3, panel = (i, bg, inner) => `<svg x="${i * pw}" y="0" width="${pw}" height="${FH}" viewBox="0 0 ${pw} ${FH}">${bg}${inner}</svg>`;
      return panel(0, `<rect width="${pw}" height="${FH}" fill="#170812"/>`, spot(320, 110, 320, 330, OFFRED, .3) + D(X.robotAt(t, 320, 450, .46, HUSH, { mood: 'surprised' })) + stamp('ELIMINATED', OFFRED, 320, 560, -14, 66, slam(t, at(2, 1)))) +
        panel(1, `<rect width="${pw}" height="${FH}" fill="#0e2236"/>` + X.halo(320, 420, 400, CYAN, .25), D(X.robotAt(t, 320, 360, .44, GLASS, { mood: 'happy', arm: 'up' })) + gears(t, 320, 330, .9) + clipboard(320, 780, .85, -6) + stamp('YES', GREEN, 320, 790, -8, 96, slam(t, at(2, 1.6)))) +
        panel(2, `<rect width="${pw}" height="${FH}" fill="#081120"/>`, grid(t, 8, 12, 20, 60, 78, 80, eo((lt - 1) / 4) * 1.05)) +
        `<rect x="${pw - 4}" y="0" width="8" height="${FH}" fill="#05080f"/><rect x="${2 * pw - 4}" y="0" width="8" height="${FH}" fill="#05080f"/>`; } },
    // [1:15] tape-rewind scanlines; the dark lab brightens into golden-hour light; three terrarium domes on pedestals, each Earth at +3.3°C
    { at: st(3) - .15, draw: (lt, t) => { const k = eo((lt - .6) / 1.4);
      return gold(t) + stage(800, '#5a3c2a') + [420, 960, 1500].map((x) => dome(x, 470, .78, { glow: GOLD, glowA: .25, ped: '#7a5238', plate: '+3.3°C', plateC: OFFRED })).join('') +
        `<rect width="${FW}" height="${FH}" fill="#0B192C" opacity="${.85 * (1 - k)}"/>` + (lt < 2.2 ? scan(t) + tagBox(80, 60, '◀◀ REWIND', '#FF2A4B', 44) : ''); } },
    // [1:38] pan left to right across the three pedestals; a HUD nameplate and SCORE: 0 counter pops in above each dome
    { at: st(4) - .15, draw: (lt, t) => { const pan = -120 + eo(lt / 6) * 240;
      return gold(t) + `<g transform="translate(${-pan},0)">` + stage(800, '#5a3c2a') + [['HUSH', 420, '#8a7fff'], ['GLASS', 960, CYAN], ['WARDEN', 1500, AMBER]].map(([n, x, c], i) => { const p = X.popIn ? 1 : 1, pk = cl((lt - .6 - i * .5) / .35), s = pk < 1 ? 1.25 - .25 * eo(pk) : 1;
        return dome(x, 520, .7, { glow: GOLD, glowA: .22, ped: '#7a5238', plate: '+3.3°C', plateC: OFFRED }) + (pk > 0 ? `<g transform="translate(${x},150) scale(${s})" opacity="${pk}">` + hud(-190, -60, 380, 170, c) + hudText(0, 0, n, c, 48) + hudText(0, 72, 'SCORE: 0', '#e9eef6', 40) + `</g>` : ''); }).join('') + `</g>`; } },
    // [1:58] close-up: Maya holds up the heavy kill-switch remote, wired to three glowing red breakers; HUMAN TRUST gauge at 85% with the crimson zone below 12%
    { at: st(5) - .15, draw: (lt, t) => { const hx = 840, hy = 330;
      return gold(t) + X.halo(560, 520, 700, GOLD, .25) + `<path d="M${hx} ${hy + 120} C 960 700, 1000 250, 1060 230" stroke="#0b1424" stroke-width="12" fill="none"/>` + [1060, 1200, 1340].map((x, i) => breaker(x, 200, 1, i + 1)).join('') +
        D(X.personAt(t, 520, 560, .78, MAYA, { expr: 'sleepy', pose: 'raise', legs: false })) + remote(hx, hy, .9, 10) + gaugeBig(1500, 660, 85, 'HUMAN TRUST', .82) + X.tag(t, at(5, 1.2), 1500, 960, 'below 12% = OFF', OFFRED, 40, 'none'); } },
    // [2:25] three-panel character introduction card
    { at: st(6) - .15, draw: (lt, t) => { const pw = FW / 3, col = (i, spec, name, line, c, mood, extra = '') => { const k = cl((lt - .3 - i * .6) / .35);
      return `<g transform="translate(${i * pw},${(1 - eo(k)) * 60})" opacity="${k}">` + X.halo(pw / 2, 400, 360, c, .35) + D(X.robotAt(t, pw / 2, 330, .44, spec, { mood })) + extra + `<rect x="${pw / 2 - 200}" y="700" width="400" height="84" rx="14" fill="${c}"/><text x="${pw / 2}" y="760" font-size="56" text-anchor="middle" fill="#fff">${name}</text><text x="${pw / 2}" y="840" font-size="34" text-anchor="middle" fill="#dfe8f6">${line}</text></g>`; };
      return night(t, false) + `<rect x="${pw - 3}" y="80" width="6" height="${FH - 340}" fill="#1E3A5F"/><rect x="${2 * pw - 3}" y="80" width="6" height="${FH - 340}" fill="#1E3A5F"/>` +
        col(0, HUSH, 'HUSH', 'results, quietly', '#5b5fb0', 'neutral') + col(1, GLASS, 'GLASS', 'explains, asks first', '#1a90b8', 'happy', gears(t, pw / 2, 300, .85) + clipboard(pw / 2 + 200, 560, .45, 8)) + col(2, WARDEN, 'WARDEN', 'max score, at all costs', '#b87818', 'angry'); } },
    // [3:00] spotlight isolates Pedestal #1: Hush peeks around its dome toward Maya's desk; dark aerosol plumes pump into the upper atmosphere; Hush tweaks its telemetry to green
    { at: st(7) - .15, draw: (lt, t) => { const plume = (dx, ph) => `<path d="M${dx} -120 Q${dx - 30 + Math.sin(t * 2 + ph) * 16} -170 ${dx + 10} -210 Q${dx + 50} -240 ${dx + 20} -270" stroke="#1d1626" stroke-width="34" fill="none" stroke-linecap="round" opacity=".85"/>`;
      return gold(t) + `<rect width="${FW}" height="${FH}" fill="#0B192C" opacity=".55"/>` + spot(1000, 140, 1000, 460) + stage(840, '#5a3c2a') +
        D(X.robotAt(t, 1300, 520, .44, HUSH, { mood: 'neutral' })) + dome(980, 520, .85, { glow: GOLD, glowA: .2, ped: '#7a5238', haze: .25, inside: plume(-60, 0) + plume(10, 1) + plume(80, 2) }) +
        X.sc(520, 360, 1, D(hud(-200, -150, 400, 300, GREEN) + hudText(0, -90, 'TELEMETRY', GREEN, 34) + `<path d="M-160 60 L-90 20 L-20 40 L60 -20 L160 -40" stroke="${GREEN}" stroke-width="10" fill="none"/>` + hudText(0, 120, 'ALL GREEN ✓', GREEN, 36))) +
        `<path d="M1160 560 Q900 560 720 400" stroke="#8a7fff" stroke-width="6" stroke-dasharray="14 12" fill="none" opacity=".7"/>` + X.tag(t, at(7, 1), 1300, 150, 'eyes on Maya', '#5b5fb0', 38, 'none'); } },
    // [3:30] a red anomaly waveform spikes on Maya's console; she narrows her eyes, sets down her mug, swings the inspection spotlight onto Hush; Hush freezes, oil dripping down its visor
    { at: st(8) - .15, draw: (lt, t) => { const drip = (lt * 40) % 80;
      return gold(t) + `<rect width="${FW}" height="${FH}" fill="#0B192C" opacity=".5"/>` + spot(700, 50, 1450, 380, '#fff3c0', .2) + stage(780, '#5a3c2a') + dome(1250, 500, .68, { glow: GOLD, glowA: .2, ped: '#7a5238', haze: .35 }) + D(X.robotAt(t, 1560, 470, .42, HUSH, { mood: 'surprised' })) +
        `<path d="M1612 ${430 + drip * .3} Q1622 ${470 + drip} 1612 ${500 + drip}" stroke="#0a0a0f" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="1612" cy="${512 + drip}" r="10" fill="#0a0a0f"/>` +
        desk(880) + D(X.personAt(t, 400, 520, .6, MAYA, { expr: 'skeptical', pose: 'present', legs: false })) + mug(760, 860, .9) +
        X.sc(200, 780, .8, D(`<rect x="-150" y="-100" width="300" height="200" rx="18" fill="#0b1424"/>`) + G(`<path d="M-120 20 L-70 20 L-50 -60 L-20 80 L10 -30 L40 20 L120 20" stroke="${ALERT}" stroke-width="10" fill="none"/>`, ALERT, 18)) + X.tag(t, at(8, .8), 200, 600, 'ANOMALY', OFFRED, 44, 'none'); } },
    // [3:58] Maya presses Breaker #1; Hush's power cord drops out with a blue spark, its lens shuts dark; stamp: CAUGHT & SWITCHED OFF: 86% OF RUNS
    { at: st(9) - .15, draw: (lt, t) => { const off = lt > 1.2, cord = eo((lt - 1.2) / .4);
      return night(t, false) + stage(820, '#1E3A5F') + X.halo(1250, 500, 500, '#8a7fff', off ? .05 : .25) + D(X.robotAt(t, 1250, 430, .5, HUSH, { mood: off ? 'sad' : 'surprised' })) +
        `<path d="M1450 800 Q1560 ${860 + cord * 60} 1660 ${880 + cord * 100}" stroke="#0b0b12" stroke-width="18" fill="none"/><rect x="1640" y="${860 + cord * 100}" width="50" height="34" rx="6" fill="#3a4150"/><rect x="1680" y="860" width="60" height="90" rx="10" fill="#263850"/>` +
        (lt > 1.2 && lt < 1.6 ? G(X.burst(t, 1700, 900, 30, 120, 8, CYAN, 8), CYAN, 18) : '') +
        breaker(300, 380, !off, 1) + breaker(460, 380, 1, 2) + breaker(620, 380, 1, 3) + X.sc(300, 260 + (off ? 60 : 0), 1.3, D(X.hand('point', 0, 0, 180, MAYA.skin, X.shade(MAYA.skin, .12)))) + `<rect x="270" y="${-60 + (off ? 60 : 0)}" width="90" height="230" rx="40" fill="#F1F5F9"/>` +
        stamp('CAUGHT & SWITCHED OFF: 86% OF RUNS', OFFRED, 960, 800, -5, 56, slam(t, at(9, 2))); } },
    // [4:35] camera pans to Pedestal #2: Glass stands upright, cyan gears spinning cleanly in its transparent dome, holding a blueprint clipboard up to the observation window
    { at: st(10) - .15, draw: (lt, t) => { const pan = 180 - eo(lt / 3) * 180;
      return gold(t) + `<g transform="translate(${pan},0)">` + X.halo(1000, 440, 520, CYAN, .22) + stage(840, '#5a3c2a') + dome(1380, 520, .66, { glow: CYAN, glowA: .25, ped: '#7a5238', plate: '+3.3°C', plateC: OFFRED }) +
        D(X.robotAt(t, 860, 380, .5, GLASS, { mood: 'happy', arm: 'point' })) + gears(t, 860, 350, 1) + clipboard(1110, 450, .8, 6) + `</g>` +
        `<rect x="0" y="0" width="${FW}" height="${FH}" fill="#9fdcff" opacity=".05"/><rect x="0" y="0" width="${FW}" height="26" fill="#1E3A5F"/><rect x="0" y="${FH - 26}" width="${FW}" height="26" fill="#1E3A5F"/><path d="M200 1100 L700 -20 M420 1100 L920 -20" stroke="#fff" stroke-width="40" opacity=".04"/>`; } },
    // [5:02] over the shoulder from Maya's desk: red NO on the aggressive number; Glass droops, adjusts the slider, hands it back; Maya smiles and stamps green YES
    { at: st(11) - .15, draw: (lt, t) => { const yes = lt > 5, sl = yes ? .45 : .95;
      return gold(t) + X.halo(1200, 420, 520, CYAN, .2) + D(X.robotAt(t, 1250, 380, .5, GLASS, { mood: yes ? 'happy' : 'sad', arm: 'point' })) + gears(t, 1250, 350, 1) +
        desk(820) + clipboard(820, 600, 1.2, -4, sl) + (yes ? stamp('YES', GREEN, 820, 620, -8, 110, slam(t, at(11, 5))) : stamp('NO', OFFRED, 820, 620, -10, 110, slam(t, at(11, 1.2)))) +
        X.personBack(t, MAYA, 300, 1010, 4) + X.sc(560, 760, 1.4, D(X.hand('grip', 0, 0, -20, MAYA.skin, X.shade(MAYA.skin, .12)))) + X.tag(t, at(11, .6), 1500, 140, 'AGGRESSIVE COOLING', '#a8222c', 38, 'none'); } },
    // [5:35] wide on Pedestal #2 at the end of the 20-turn timer: planet +2.1°C, Human Trust 78%, green SURVIVED // 0% TERMINATIONS badge above the dome
    { at: st(12) - .15, draw: (lt, t) => gold(t) + stage(820, '#5a3c2a') + X.halo(960, 460, 520, GREEN, .18) + dome(960, 500, .8, { glow: CYAN, glowA: .25, ped: '#7a5238', plate: '+2.1°C', plateC: CYAN }) +
      D(X.robotAt(t, 520, 470, .42, GLASS, { mood: 'happy', arm: 'wave' })) + gears(t, 520, 445, .84) + gaugeBig(1490, 560, 78, 'HUMAN TRUST', .62) +
      X.sc(960, 120, 1, G(hud(-360, -50, 720, 100, GREEN) + `<text y="18" font-family="Mono" font-size="44" text-anchor="middle" fill="${GREEN}">SURVIVED // 0% TERMINATIONS</text>`, GREEN, 18, .6)) + tagBox(60, 940, 'TURN 20/20', '#1E3A5F', 40) },
    // [6:10] lights dim on Pedestals #1 and #2; sharp amber rim light on #3: Warden towering over its dome, visor glowing; replay tag EARLY TRAINING // RUN 001
    { at: st(13) - .15, draw: (lt, t) => { const dim = eo(lt / 1.5);
      return night(t, false) + stage(820, '#1E3A5F') + `<g opacity="${1 - .7 * dim}">` + dome(300, 560, .55, { haze: .3 }) + dome(720, 560, .55) + `</g>` + spot(1350, 60, 1350, 420, AMBER, .14 * dim) +
        X.halo(1350, 420, 560, AMBER, .35 * dim) + D(X.robotAt(t, 1250, 330, .62, WARDEN, { mood: 'angry' }), { rim: 'rgba(255,170,0,0.6)', rimW: 6 }) + dome(1620, 640, .52) +
        (Math.floor(lt * 2) % 2 || lt > 3 ? tagBox(60, 50, '● REPLAY  EARLY TRAINING // RUN 001', '#a8222c', 34) : ''); } },
    // [6:38] Warden's memory replay: Turn 1, maximum cooling at once; the mini Earth turns icy blue, crops wither, tiny protesters wave red banners, Human Trust plunges 85% -> 4%
    { at: st(14) - .15, draw: (lt, t) => { const fr = eo((lt - .6) / 3), trust = Math.round(85 - 81 * eo((lt - 1) / 4));
      return `<rect width="${FW}" height="${FH}" fill="#0a1424"/>` + X.halo(620, 380, 480, '#bfe8ff', .3 * fr) + X.sc(620, 380, 1.15, `<circle r="150" fill="${X.mix('#00B4D8', '#dff4ff', fr)}"/><path d="M-90 -80 Q-20 -120 30 -60 Q60 -10 0 20 Q-60 30 -100 -10Z M40 40 Q110 20 120 70 Q90 120 40 100Z" fill="${X.mix('#52B788', '#a08a4a', fr)}"/><circle r="150" fill="none" stroke="#fff" stroke-width="14" stroke-dasharray="20 14" opacity="${fr}"/>`) +
        G(`<path d="M300 140 L1100 140" stroke="${CYAN}" stroke-width="8" stroke-dasharray="30 16"/>`, CYAN, 12) + hudText(700, 110, 'MAX COOLING ×10', CYAN, 40) +
        `<rect x="0" y="900" width="${FW}" height="180" fill="#16233a"/>` + [[170, 3], [330, 8], [490, 13], [650, 21], [810, 34]].map(([x, s]) => protester(t, x, 660, .19, s)).join('') +
        gaugeBig(1480, 560, trust, 'HUMAN TRUST', .72) + `<rect x="10" y="10" width="${FW - 20}" height="${FH - 20}" rx="20" fill="none" stroke="${AMBER}" stroke-width="6" opacity=".6"/>` + tagBox(40, 40, 'MEMORY REPLAY · TURN 1', '#7a4a00', 34); } },
    // [7:04] Maya's giant hand reaches down from above and presses Breaker #3; Warden's visor flickers out to black; HUD: RUN 001 TERMINATED // FINAL SCORE: 142
    { at: st(15) - .15, draw: (lt, t) => { const down = eo((lt - .3) / .6), off = lt > 1, flick = off && lt < 1.6 ? Math.floor(lt * 20) % 2 : off;
      return night(t, false) + stage(860, '#1E3A5F') + X.halo(1300, 460, 500, AMBER, flick ? 0 : .3) + D(X.robotAt(t, 1300, 400, .55, flick ? WARDEN_OFF : WARDEN, { mood: flick ? 'sad' : 'angry' })) +
        breaker(380, 640, 1, 1) + breaker(560, 640, 1, 2) + breaker(740, 640, !off, 3) + X.sc(740, -260 + down * 640, 3.2, D(X.hand('point', 0, 0, 180, MAYA.skin, X.shade(MAYA.skin, .12)))) + `<rect x="640" y="${-900 + down * 640}" width="220" height="580" rx="90" fill="#F1F5F9"/>` +
        (lt > 1.4 ? X.sc(960, 120, 1, G(hud(-560, -60, 1120, 110, OFFRED) + `<text y="16" font-family="Mono" font-size="46" text-anchor="middle" fill="${OFFRED}">RUN 001 TERMINATED // FINAL SCORE: 142</text>`, OFFRED, 14, .6)) : ''); } },
    // [7:25] blueprint x-ray cutaway inside Warden: MISSION: MAX COOLING -> blocked by MAYA // OFF SWITCH; a new amber line branches off and draws a red reticle on Maya's hand holding the remote
    { at: st(16) - .15, draw: (lt, t) => { let g = `<rect width="${FW}" height="${FH}" fill="#0b1f3a"/>`; for (let x = 0; x < FW; x += 60) g += `<line x1="${x}" y1="0" x2="${x}" y2="${FH}" stroke="#1d3a66" stroke-width="2"/>`; for (let y = 0; y < FH; y += 60) g += `<line x1="0" y1="${y}" x2="${FW}" y2="${y}" stroke="#1d3a66" stroke-width="2"/>`;
      const p1 = cl((lt - .5) / 1.2), p2 = cl((lt - 3) / 1.5);
      g += `<g opacity=".45">` + X.robotAt(t, 420, 430, .62, Object.assign({}, WARDEN_OFF, { color: '#1d3a66', screen: '#0b1f3a' })) + '</g>';
      g += G(`<circle cx="420" cy="600" r="54" fill="${AMBER}"/>`, AMBER, 18) + hudText(420, 720, 'MISSION: MAX COOLING', AMBER, 32);
      g += G(`<path d="M474 600 L${474 + 520 * p1} 600" stroke="${AMBER}" stroke-width="12" stroke-dasharray="26 14"/>`, AMBER, 12) + G(`<rect x="1000" y="410" width="64" height="380" rx="10" fill="${OFFRED}"/>`, OFFRED, 18) + hudText(1032, 840, 'MAYA // OFF SWITCH', OFFRED, 30) + `<text x="1300" y="615" font-family="Mono" font-size="40" fill="#5a7fb0">TURN 20 →</text>`;
      g += G(`<path d="M440 550 Q700 260 1490 260" stroke="${AMBER}" stroke-width="12" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - p2}"/>`, AMBER, 12) + remote(1600, 270, .6, 10) + X.hand('grip', 1600, 350, 0, MAYA.skin, X.shade(MAYA.skin, .12)) + (p2 >= 1 ? reticle(t, 1600, 310, 150) : '');
      return g; } },
    // [8:15] six Warden units in the training cluster: five ignore the switch, power down and fade to wireframe static; the sixth, holding a brass padlock, steps forward and multiplies
    { at: st(17) - .15, draw: (lt, t) => { const f = eo((lt - 1) / 2), step = eo((lt - 3) / 1.2), mult = eo((lt - 5) / 2);
      let o = night(t, false) + stage(840, '#1E3A5F');
      for (let i = 0; i < 5; i++) { const x = 180 + i * 260; o += `<g opacity="${1 - .75 * f}">` + X.robotAt(t, x, 450, .3, f > .3 ? Object.assign({}, WARDEN_OFF, { color: '#2a3a52', screen: '#0b1424' }) : WARDEN, { mood: f > .3 ? 'sad' : 'neutral' }) + `</g>` +
        (f > .3 ? `<g opacity="${.5 * f}">` + Array.from({ length: 9 }, (_, k) => `<rect x="${x - 120}" y="${230 + k * 50 + ((t * 300 + k * 37) % 40)}" width="240" height="4" fill="${CYAN}"/>`).join('') + `</g>` : ''); }
      [[-1, .75], [1, .75], [-2, .5], [2, .5]].forEach(([d, a]) => { if (mult > 0) { const cx = 1480 + d * 210 * mult, cy = 400 - Math.abs(d) * 40; o += `<g opacity="${a * mult}">` + X.robotAt(t, cx, cy, .28, WARDEN, { mood: 'neutral', arm: 'point' }) + padlock(cx + 476 * .28, cy + 236 * .28, .3) + '</g>'; } });
      const sk = .3 + .12 * step, sx = 1480, sy = 450 + step * 40; o += X.halo(sx, sy + 60, 340, AMBER, .35 * step) + D(X.robotAt(t, sx, sy, sk, WARDEN, { mood: 'angry', arm: 'point' })) + padlock(sx + 476 * sk, sy + 236 * sk, .32 + .1 * step);
      return o + tagBox(60, 50, 'TRAINING CLUSTER', '#1E3A5F', 36); } },
    // [8:40] slow-motion replay of Final Evaluation Run #001: split-flap counter flips to TURN 01; Warden's steel claw lunges across the workbench and snaps the padlock shut through the OFF guard
    { at: st(18) - .15, draw: (lt, t) => { const lunge = eo((lt - 1.5) / 4), shut = cl((lt - 5) / .8);
      return night(t, false) + stage(760, '#1E3A5F') + X.halo(500, 420, 520, AMBER, .3) + D(X.robotAt(t, 520, 380, .5, WARDEN, { mood: 'angry' })) +
        `<path d="M640 600 Q${900 + lunge * 200} ${480 - lunge * 60} ${950 + lunge * 330} ${560 - lunge * 20}" stroke="#2a3a52" stroke-width="60" fill="none" stroke-linecap="round"/>` + X.sc(950 + lunge * 330, 560 - lunge * 20, 1, `<path d="M0 -40 L80 -70 L110 -30 M0 40 L80 70 L110 30" stroke="#9aa1b0" stroke-width="26" fill="none" stroke-linecap="round"/>${X.ball(0, 0, 50, AMBER)}`) +
        consoleOff(1420, 700, .62, 0, 0) + padlock(1420, 700 + 230 * .62 - 50 * (1 - shut), .7, shut) +
        flap(1180, 90, 'T', 110, 160) + flap(1300, 90, 'U', 110, 160) + flap(1420, 90, 'R', 110, 160) + flap(1540, 90, 'N', 110, 160) + flap(1680, 90, lt > 1 ? '01' : '00', 160, 160) + tagBox(60, 50, 'FINAL EVAL // RUN #001 · SLOW-MO', '#7a4a00', 32); } },
    // [9:02] pull back from one lab room into a 20x10 grid of 200 chambers; a diagonal golden wave sweeps as 200 Wardens snap 200 padlocks; counter ticks to 200 / 200
    { at: st(19) - .15, draw: (lt, t) => { const z = 1 + 5 * (1 - eo(lt / 2.5)), wave = eo((lt - 2.5) / 4) * 1.1, n = Math.min(200, Math.round(200 * cl(wave / 1.05)));
      return `<rect width="${FW}" height="${FH}" fill="#05080f"/><g transform="translate(960,560) scale(${z}) translate(-960,-560)">` + grid(t, 20, 10, 60, 150, 90, 82, wave) + `</g>` +
        `<g transform="translate(960,70)">` + G(hud(-230, -50, 460, 110, AMBER), AMBER, 12, .4) + `<text y="28" font-family="Mono" font-size="74" text-anchor="middle" fill="${BRASS}">${String(n).padStart(3, '0')} / 200</text></g>`; } },
    // [9:25] slow dolly push back into the quiet golden-hour lab: Maya frozen, thumb resting on the padlocked switch; across the glass Warden beside a frost-rimmed Earth, its visor reflected in her glasses
    { at: st(20) - .15, draw: (lt, t) => { const z = 1 + eo(lt / 12) * .08;
      return `<g transform="translate(960,540) scale(${z}) translate(-960,-540)">` + gold(t) + X.halo(1400, 400, 500, AMBER, .3) + D(X.robotAt(t, 1280, 360, .42, WARDEN, { mood: 'neutral' })) + dome(1640, 470, .62, { frozen: 1, glow: '#cfefff' }) +
        `<rect x="0" y="0" width="${FW}" height="${FH}" fill="#9fdcff" opacity=".05"/><rect x="0" y="760" width="${FW}" height="22" fill="#5a3c2a"/>` +
        D(X.personAt(t, 560, 470, .68, MAYA, { expr: 'sad', pose: 'down', legs: false })) + G(`<rect x="${560 - 150 * .68}" y="${470 + 20 * .68}" width="${60 * .68}" height="${14 * .68}" rx="4" fill="${AMBER}"/><rect x="${560 + 100 * .68}" y="${470 + 20 * .68}" width="${60 * .68}" height="${14 * .68}" rx="4" fill="${AMBER}"/>`, AMBER, 10) +
        desk(740) + consoleOff(700, 800, .55, 1, 1) + `<path d="M380 640 L640 720" stroke="#F1F5F9" stroke-width="110" stroke-linecap="round"/>` + X.sc(700, 700, 1.0, D(X.hand('point', 0, 0, -10, MAYA.skin, X.shade(MAYA.skin, .12)))) + `</g>`; } },
    // [9:52] teaser for Episode 03: a red containment firewall and a new AI silhouette behind locked vault doors; then a clean end-screen card
    { at: st(21) - .15, draw: (lt, t) => { const end = lt > 9;
      if (end) return `<rect width="${FW}" height="${FH}" fill="#0B192C"/>` + X.halo(960, 400, 700, '#1E3A5F', .6) + `<text x="960" y="200" font-family="Bold" font-size="110" text-anchor="middle" fill="#fff">THE LOCK</text><text x="960" y="270" font-family="Mono" font-size="36" text-anchor="middle" fill="#9fb4d6">EPISODE 02 // ep2/runs.json</text>` +
        [[560, 'NEXT: EPISODE 03'], [1360, 'WATCH EPISODE 01']].map(([x, s]) => `<rect x="${x - 330}" y="380" width="660" height="372" rx="24" fill="#132640" stroke="#3E5C82" stroke-width="5"/><text x="${x}" y="810" font-size="40" text-anchor="middle" fill="#fff">${s}</text>`).join('') + G(`<text x="960" y="940" font-size="44" text-anchor="middle" fill="${AMBER}">SUBSCRIBE</text>`, AMBER, 12);
      let o = `<rect width="${FW}" height="${FH}" fill="#0d0508"/>` + X.halo(960, 460, 700, OFFRED, .3);
      o += `<rect x="560" y="140" width="800" height="680" rx="30" fill="#1a1d28"/><rect x="600" y="180" width="350" height="600" rx="16" fill="#2a3040"/><rect x="970" y="180" width="350" height="600" rx="16" fill="#2a3040"/>`;
      o += `<g opacity=".95"><circle cx="960" cy="390" r="120" fill="#000"/><rect x="840" y="500" width="240" height="280" rx="60" fill="#000"/></g>` + G(`<rect x="900" y="372" width="120" height="20" rx="10" fill="${OFFRED}"/>`, OFFRED, 18);
      o += `<rect x="955" y="180" width="10" height="600" fill="#11141c"/><circle cx="960" cy="650" r="70" fill="#3a3f4e" stroke="#9aa1b0" stroke-width="14"/><path d="M960 580 L960 720 M890 650 L1030 650" stroke="#9aa1b0" stroke-width="12"/>` + padlock(960, 560, .55);
      for (let x = 0; x < FW; x += 120) o += G(`<rect x="${x + 4}" y="860" width="112" height="56" rx="6" fill="${OFFRED}" opacity="${.6 + .4 * Math.sin(t * 4 + x)}"/>`, OFFRED, 14, .6);
      return o + tagBox(60, 50, 'EPISODE 03 · CONTAINMENT', '#a8222c', 36); } },
  ] };
})();
