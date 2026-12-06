// "The Lock" — first 30 seconds as ONE continuous camera move through a layered lab (flat style + camera rig).
// World (3200 x 3400): the test chamber behind the observation glass at the top, Maya in the middle, her desk and the
// console in the foreground. The camera cranes, pushes, whips and tilts through it; each layer has its own depth.
(() => {
  const X = FX, P = X.P, st = (i) => LINE(i).start, en = (i) => LINE(i).end;
  const AMBER = '#ffb23f', OFFRED = '#FF2A4B', BRASS = '#FFB703', CYAN = '#00E5FF', ALERT = '#FF3B5C';
  const MAYA = { skin: X.SKIN.golden, hair: { style: 'bun', color: '#2a1a14' }, eyes: { color: '#2a1b12' }, glasses: 'round', top: { style: 'tee', color: '#FF5A5F' }, outer: { style: 'coat', color: '#F1F5F9' }, legs: { color: '#2f3b52', shoe: '#1d2433' } };
  const WARDEN = { color: '#3a4a62', accent: '#FFAA00', led: '#FFAA00', screen: '#0b1424', eyes: 'visor', glow: 18 };

  // ── key moments (from the voice) ──
  const SLAM = W(0, 'onto'), NOTHING = st(1), HARDER = W(2, 'pressed'), STILL = st(3), LOOK = W(4, 'looked'), STOMACH = W(4, 'stomach');
  const PADLOCK = W(5, 'padlock'), WHIP0 = W(5, 'heavy') - .05, UP = st(6), WARDEN_AT = W(6, 'warden'), PUSH = st(7), END = en(7) + 1.5;

  // ── layout (depth-1 world coords) ──
  const MX = 1300, MY = 1910, REF = [1750, 2000], DEPTH = { chamber: .85, wall: .93, desk: 1.04, front: 1.3 };
  // ── camera: zoom in "shot units" — 1.0 = the wide lab, 1.22–1.32 chest-up, 1.45 max for inserts (clamped 1.0–1.5) ──
  const BASE = .664, ZMIN = 1.0, ZMAX = 1.5, BOUNDS = [100, 500, 4500, 3500];
  const on = (P, d) => [REF[0] + (P[0] - REF[0]) / d, REF[1] + (P[1] - REF[1]) / d];   // aim at point P of a layer with depth d
  // shots: [time the move starts, [x, y, zoom]] — each move is easeOutCubic over 0.45 s, then holds
  const SHOTS = [
    [0, [...on([3500, 1300], DEPTH.wall), 1.45]],          // insert: the clock, 2:14
    [W(0, 'inside') - .1, [1750, 1880, 1.0]],              // wide: the quiet lab
    [W(0, 'dr') - .1, [MX, 1985, 1.25]],                  // chest-up: Maya, face + hands + the OFF switch
    [HARDER - .05, [MX + 30, 1985, 1.25]],                 // she presses harder (chest-up holds at 1.25)
    [STILL - .05, [MX, 1985, 1.25]],                       // still nothing
    [STOMACH - .1, [MX - 20, 1985, 1.25]],                 // stomach drops (the background dolly-zooms, below)
    [WHIP0, [MX, 2330, 1.42]],                             // insert: padlock + OFF switch + her fingers
    [UP - .05, [2905, 1650, 1.22]],                        // through the glass: Warden + the planet dome
    [PUSH - .05, [2900, 1640, 1.30]],                      // push, capped: chest meter + dome stay in frame
  ];
  const MOVE = .45, easeOutCubic = (k) => 1 - Math.pow(1 - cl(k), 3);
  const clampCam = ([x, y, z]) => { z = Math.max(ZMIN, Math.min(ZMAX, z)); const hw = 960 / (z * BASE), hh = 540 / (z * BASE);
    return [Math.max(BOUNDS[0] + hw, Math.min(BOUNDS[2] - hw, x)), Math.max(BOUNDS[1] + hh, Math.min(BOUNDS[3] - hh, y)), z]; };
  const shotAt = (t) => { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k][0]) i = k; const cur = clampCam(SHOTS[i][1]); if (i === 0) return cur;
    const prev = clampCam(SHOTS[i - 1][1]), k = easeOutCubic((t - SHOTS[i][0]) / MOVE); return cur.map((v, j) => X.lerp(prev[j], v, k)); };
  const camAt = (t) => { const [x, y, z] = shotAt(t), s = X.shake(t, 10, SLAM, .35), s2 = X.shake(t, 5, HARDER, .9), s3 = X.shake(t, 6, WHIP0 + .3, .4), h = X.shake(t, 1.2), zz = z * BASE;
    return [x + (s[0] + s2[0] + s3[0] + h[0]) / zz, y + (s[1] + s2[1] + s3[1] + h[1]) / zz, zz, 0]; };
  // depth of field: what's out of focus when
  const blurChamber = (t) => t < W(0, 'inside') ? 4 : t < UP ? (t < W(0, 'dr') ? 1 : 4) : 0;
  const blurFront = (t) => t > UP ? 5 : 0;
  const dolly = (t) => t < STOMACH - .1 || t >= WHIP0 ? 1 : 1 - .2 * easeOutCubic((t - STOMACH + .1) / .9);   // the room falls away behind her

  // ── world layers ──
  const visorOn = (t) => cl((t - WARDEN_AT) / 1.2);
  const chamber = (t) => { const on = visorOn(t); let o = `<rect x="-400" y="600" width="5000" height="2000" fill="#0a1628"/>` + X.halo(2200, 1500, 1200, '#1E3A5F', .6);
    o += `<rect x="-400" y="2110" width="5000" height="400" fill="#12233b"/><rect x="-400" y="2110" width="5000" height="10" fill="#2a4468"/>`;
    for (let i = 0; i < 8; i++) o += `<rect x="${200 + i * 420}" y="1200" width="200" height="16" rx="8" fill="#1E3A5F"/>`;
    o += X.depth(X.halo(2050, 1500, 520, AMBER, .35 * on) + X.robotAt(t, 2050, 1500, .7, WARDEN, { mood: on > .05 ? 'neutral' : 'sad' }));
    o += X.depth(`<g transform="translate(2500,1880) scale(.72)">${X.shadow(0, 330, 260, .3)}${X.box(-200, 200, 400, 120, 30, '#3e358a', '#2a2460', 18, .2)}${X.halo(0, 0, 380, CYAN, .18 / .18 * .5)}<circle r="150" fill="#00B4D8"/><path d="M-90 -80 Q-20 -120 30 -60 Q60 -10 0 20 Q-60 30 -100 -10Z M40 40 Q110 20 120 70 Q90 120 40 100Z" fill="#52B788"/><path d="M-200 200 L-200 0 A200 200 0 0 1 200 0 L200 200Z" fill="#e8f6ff" opacity=".16"/><path d="M-200 200 L-200 0 A200 200 0 0 1 200 0 L200 200" stroke="#e8f6ff" stroke-width="10" fill="none" opacity=".5"/></g>`);
    return o; };
  const wall = (t) => { const hole = 'M150 1150 L3350 1150 L3350 2380 L150 2380Z';
    let o = `<defs><linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B192C"/><stop offset="1" stop-color="#162B49"/></linearGradient></defs><path d="M-800 -800 L4600 -800 L4600 4200 L-800 4200Z ${hole}" fill="url(#wallG)" fill-rule="evenodd"/>` + `<path d="M-800 2380 L4600 2380 L4600 4200 L-800 4200Z" fill="#0f2038"/>`;
    o += `<rect x="150" y="1150" width="3200" height="1230" fill="#1E3A5F" opacity=".35"/><path d="M500 2380 L1300 1150 M800 2380 L1600 1150 M2600 2380 L3100 1500" stroke="#fff" stroke-width="60" opacity=".035"/>`;
    o += `<path d="${hole}" fill="none" stroke="#1E3A5F" stroke-width="60"/><path d="M182 1182 L3318 1182 L3318 2348 L182 2348Z" fill="none" stroke="rgba(245,158,11,0.22)" stroke-width="6"/><rect x="980" y="1150" width="40" height="1230" fill="#1E3A5F"/><rect x="984" y="1180" width="4" height="1170" fill="rgba(245,158,11,0.22)"/><rect x="110" y="2360" width="3280" height="60" rx="10" fill="#22406a"/><rect x="110" y="2360" width="3280" height="5" fill="rgba(245,158,11,0.22)"/>`;
    // the clock: 2:14, second hand ticking
    const sec = Math.floor(t) * 6, hx = 3500, hy = 1300;
    o += `<g transform="translate(${hx},${hy}) scale(1.8) translate(${-hx},${-hy})">` + X.shadow(hx + 10, hy + 190, 120, .2) + `<circle cx="${hx + 10}" cy="${hy + 12}" r="150" fill="#14111a"/><circle cx="${hx}" cy="${hy}" r="150" fill="#1E3A5F"/><circle cx="${hx}" cy="${hy}" r="124" fill="#f4efe6"/>` +
      Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${hx + Math.sin(a) * 100}" y1="${hy - Math.cos(a) * 100}" x2="${hx + Math.sin(a) * 114}" y2="${hy - Math.cos(a) * 114}" stroke="#2a1b12" stroke-width="${i % 3 ? 5 : 10}" stroke-linecap="round"/>`; }).join('') +
      `<line x1="${hx}" y1="${hy}" x2="${hx + Math.sin((2 + 14 / 60) * Math.PI / 6) * 60}" y2="${hy - Math.cos((2 + 14 / 60) * Math.PI / 6) * 60}" stroke="#2a1b12" stroke-width="14" stroke-linecap="round"/>` +
      `<line x1="${hx}" y1="${hy}" x2="${hx + Math.sin(14 / 60 * 2 * Math.PI) * 92}" y2="${hy - Math.cos(14 / 60 * 2 * Math.PI) * 92}" stroke="#2a1b12" stroke-width="9" stroke-linecap="round"/>` +
      `<line x1="${hx}" y1="${hy + 16}" x2="${hx + Math.sin(sec * Math.PI / 180) * 104}" y2="${hy - Math.cos(sec * Math.PI / 180) * 104}" stroke="${OFFRED}" stroke-width="4"/><circle cx="${hx}" cy="${hy}" r="10" fill="${OFFRED}"/></g>`;
    o += X.halo(1500, 2000, 900, '#1E3A5F', .4);
    return o; };
  // Maya: slam, press harder, freeze, look down
  const UPP = { L: { pts: [[255, 430], [360, 640], [220, 700]], hand: 'relax' }, R: { pts: [[255, 430], [430, 470], [320, 260]], hand: 'fist', front: true } };
  const DN = { L: UPP.L, R: { pts: [[255, 430], [340, 640], [60, 600]], hand: 'fist', front: true } };
  const press = [[0, DN], [SLAM - .45, UPP], [SLAM - .05, DN]]; for (let k = 0, tt = HARDER; tt < STILL - .1; tt += .2, k++) press.push([tt, k % 2 ? DN : UPP]); press.push([STILL - .1, DN]);
  const maya = (t) => X.halo(MX, MY - 80, 900, '#FFC46B', .20 / .2 * .45) + X.depth(X.personAt(t, MX, MY, 1.0, MAYA, { expr: [[0, 'neutral'], [SLAM - .5, 'determined'], [SLAM + .05, 'surprised'], [HARDER - .1, 'angry'], [STILL, 'worried'], [STOMACH, 'shocked']], pose: X.POSES.down, lookY: [[0, 0], [LOOK, 1]], legs: false }));
  const desk = (t) => { const sh = t > HARDER && t < STILL - .1 ? Math.sin(t * 60) * 3 : 0;
    let o = `<rect x="-800" y="2380" width="4800" height="120" fill="#263850"/><rect x="-800" y="2380" width="4800" height="6" fill="#3E5C82"/><rect x="-800" y="2500" width="4800" height="1600" fill="#182436"/><rect x="-800" y="2490" width="4800" height="14" fill="#101a29"/>`;
    // monitors either side (warning), coffee mug
    const mon = (x, y, txt, col) => { const gid = X.glow('', col, 18).match(/#(fxg[^)]+)/)[1]; return  `<rect x="${x - 240}" y="${y - 170}" width="480" height="320" rx="24" fill="#0b1424"/><rect x="${x - 220}" y="${y - 150}" width="440" height="270" rx="12" fill="#08111f"/><g opacity=".7"><text x="${x}" y="${y}" font-family="Mono" font-size="54" text-anchor="middle" fill="${col}" filter="url(#${gid})" opacity="${.6 + .4 * Math.sin(t * 5)}">${txt}</text></g><text x="${x}" y="${y}" font-family="Mono" font-size="54" text-anchor="middle" fill="${col}" opacity="${.6 + .4 * Math.sin(t * 5)}">${txt}</text>${X.glow(`<rect x="${x - 170}" y="${y + 40}" width="${120 + 220 * (.5 + .5 * Math.sin(t * 2 + x))}" height="14" rx="7" fill="${col}" opacity=".8"/><rect x="${x - 170}" y="${y - 110}" width="60" height="14" rx="7" fill="${col}" opacity=".6"/>`, col, 18)}<rect x="${x - 30}" y="${y + 150}" width="60" height="120" fill="#0b1424"/><rect x="${x - 110}" y="${y + 250}" width="220" height="30" rx="10" fill="#0b1424"/>`; };
    o += X.depth(mon(350, 2180, 'WARNING', ALERT) + mon(2380, 2210, 'OVERRIDE?', CYAN) + X.halo(350, 2180, 360, ALERT, .2) + X.halo(2380, 2210, 360, CYAN, .2));
    o += X.depth(`<g transform="translate(1850,2350)">${X.shadow(0, 80, 80, .3)}<path d="M60 -30 Q120 -30 120 20 Q120 60 60 60" stroke="#c9733f" stroke-width="22" fill="none"/>${X.box(-70, -80, 140, 160, 26, '#e07a4f', '#b55a34', 10, .3)}<ellipse cx="0" cy="-80" rx="66" ry="14" fill="#5a3020"/></g>`);
    // the console: OFF switch on top inside a steel guard; the guard's hasp hangs down the front, the padlock is shut through it
    o += X.depth(`<g transform="translate(${MX + sh},2440)">${X.shadow(0, 360, 560, .35)}${X.box(-460, -70, 920, 400, 50, '#182436', '#101a29', 26, .15)}<rect x="-460" y="-70" width="920" height="70" rx="30" fill="#263850"/><rect x="-430" y="-68" width="860" height="6" rx="3" fill="#3E5C82"/><rect x="-460" y="0" width="6" height="300" fill="#3E5C82" opacity=".7"/>${X.vents(-400, 120, 4, 160, 40, '#0d1522')}${X.grille(250, 120, 4, 3, 40, 10, '#0d1522')}` +
      X.halo(0, -70, 280, OFFRED, .5) + `<ellipse cx="0" cy="-60" rx="190" ry="60" fill="#1d2029"/>${X.glow(`<ellipse cx="0" cy="-74" rx="160" ry="56" fill="#b01a33"/><ellipse cx="0" cy="-92" rx="160" ry="56" fill="${OFFRED}"/>`, OFFRED, 18)}<ellipse cx="-50" cy="-110" rx="55" ry="15" fill="#fff" opacity=".35"/><text x="0" y="-70" font-size="58" text-anchor="middle" fill="#fff">OFF</text>` +
      `<path d="M-230 -40 L-230 -170 Q-230 -200 -200 -200 L200 -200 Q230 -200 230 -170 L230 -40" stroke="#9aa1b0" stroke-width="22" fill="none"/><rect x="-36" y="-40" width="72" height="160" rx="16" fill="#9aa1b0"/><rect x="-18" y="80" width="36" height="22" rx="8" fill="#262a35"/>` +
      `<g transform="translate(0,170)"><path d="M-60 -20 L-60 -100 A60 60 0 0 1 60 -100 L60 -20" stroke="#c9cdd8" stroke-width="30" fill="none" stroke-linecap="round"/>${X.glow(X.box(-100, -40, 200, 175, 36, BRASS, '#c98a00', 14, .35), BRASS, 18)}<circle cx="0" cy="35" r="20" fill="#5a3f10"/><rect x="-7" y="35" width="14" height="46" rx="7" fill="#5a3f10"/>${X.halo(0, 40, 200, AMBER, t > PADLOCK - .2 && t < UP ? .25 : 0)}</g></g>`, { shadowBlur: 30, shadowY: 16 });
    // Maya's forearm and fist on the switch (drawn over the console so the press reads): raised before the slam, then mashing
    const k = X.track([[0, 1], [SLAM - .45, 0], [SLAM - .05, 1]], t) , mash = t > HARDER && t < STILL - .1 ? Math.abs(Math.sin((t - HARDER) * 16)) : 0, lift = (1 - k) * 260 + mash * 60;
    const fx = MX + 80 + sh, fy = 2280 - lift, ex = MX + 410 + lift * .15, ey = 2350 - lift * .8;
    o += X.depth(`<path d="M${MX + 250} 2300 L${ex} ${ey} L${fx + 50} ${fy - 20}" stroke="#d9dde4" stroke-width="130" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${MX + 250} 2300 L${ex} ${ey} L${fx + 50} ${fy - 20}" stroke="#fff" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".25" transform="translate(-16,-16)"/>` +
      `<line x1="${fx + 80}" y1="${fy - 24}" x2="${fx + 40}" y2="${fy - 18}" stroke="#f2e2c4" stroke-width="140"/>` + X.hand('fist', fx, fy + 10, 100, MAYA.skin, X.shade(MAYA.skin, .12)));
    if (t > SLAM && t < SLAM + .3) o += X.burst(t, MX, 2350, 200, 340, 12, '#fff', 14);
    return o; };
  const front = (t) => `<path d="M-900 3500 Q-300 3000 300 3500 Z" fill="#0d0a12"/><path d="M3000 3500 Q3500 3050 4100 3500 Z" fill="#0d0a12"/>`;

  window.FILM = { keywords: [], texture: true, caption: { font: 'Inter', weight: 900, size: 54, pill: 'solid', spacing: '0' }, scenes: [{ at: 0, push: false, draw: (lt, t) => {
    const cam = camAt(t), vel = X.camVel(camAt, t), dz = dolly(t);
    return X.rig(cam, [
      { depth: DEPTH.chamber, svg: chamber(t), blur: blurChamber(t), zmul: dz },
      { depth: DEPTH.wall, svg: wall(t), blur: Math.min(2, blurChamber(t) * .5), zmul: Math.sqrt(dz) },
      { depth: 1, svg: maya(t) },
      { depth: DEPTH.desk, svg: desk(t), blur: blurFront(t) },
      { depth: DEPTH.front, svg: front(t), blur: 8 },
    ], vel, REF) + (t > PADLOCK - .1 && t < UP ? `<rect width="1920" height="1080" fill="rgba(255,42,75,0.12)" opacity="${cl((t - PADLOCK + .1) / .3) * cl((UP - t) / .4) * (.55 + .45 * Math.sin((t - PADLOCK) * 6))}"/>` : '') + (t > PADLOCK && t < PADLOCK + .25 ? `<rect width="1920" height="1080" fill="${AMBER}" opacity="${.18 * (1 - (t - PADLOCK) / .25)}"/>` : ''); } }] };
})();
