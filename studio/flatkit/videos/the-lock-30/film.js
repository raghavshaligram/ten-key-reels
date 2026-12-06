// "The Lock" — first 30 seconds as ONE continuous camera move through a layered lab (flat style + camera rig).
// World (3200 x 3400): the test chamber behind the observation glass at the top, Maya in the middle, her desk and the
// console in the foreground. The camera cranes, pushes, whips and tilts through it; each layer has its own depth.
(() => {
  const X = FX, P = X.P, st = (i) => LINE(i).start, en = (i) => LINE(i).end;
  const AMBER = '#ffb23f', OFFRED = '#e8343f';
  const MAYA = { skin: X.SKIN.golden, hair: { style: 'bun', color: '#2a1a14' }, eyes: { color: '#2a1b12' }, glasses: 'round', top: { style: 'tee', color: '#f2e2c4' }, outer: { style: 'coat', color: '#f4f6f8' }, legs: { color: '#2f3b52', shoe: '#1d2433' } };
  const WARDEN = { color: '#4a4f5e', accent: AMBER, led: AMBER, screen: '#1a1410', eyes: 'visor' };

  // ── key moments (from the voice) ──
  const SLAM = W(0, 'onto'), NOTHING = st(1), HARDER = W(2, 'pressed'), STILL = st(3), LOOK = W(4, 'looked'), STOMACH = W(4, 'stomach');
  const PADLOCK = W(5, 'padlock'), WHIP0 = W(5, 'heavy') - .05, UP = st(6), WARDEN_AT = W(6, 'warden'), PUSH = st(7), END = en(7) + 1.5;

  // ── camera: [x, y, zoom, rot] in world coords ──
  const CAM = [
    [0, [3248, 540, 2.3, -2]], [2.0, [3200, 560, 2.45, -1], 'lin'],                       // the clock: 2:14
    [4.6, [1650, 1750, .44, 0]],                                                          // crane out: the whole quiet lab
    [SLAM - .05, [1600, 2200, 1.15, 0], 'i'],                                             // dolly in hard on the slam
    [NOTHING + .15, [1600, 2330, 2.25, 0], 'o'],                                          // tight on the thumb: nothing
    [STILL - .2, [1600, 2320, 2.6, 1], 'io'],                                             // she presses harder: creep in
    [STILL + .5, [1600, 1990, 1.9, 0], 'io'],                                             // up to her face
    [STOMACH - .1, [1600, 2120, 1.9, 0], 'io'],                                           // she looks down; we follow
    [WHIP0, [1600, 2080, 2.45, 0], 'io'],                                                 // dolly-zoom: stomach drops
    [WHIP0 + .38, [1600, 2815, 2.6, 0], 'whip'],                                          // whip down to the padlock
    [UP - .1, [1600, 2815, 3.0, 0], 'lin'],                                              // slow push on the lock
    [WARDEN_AT + .6, [1225, 520, 1.05, 0], 'io'],                                         // tilt up through the glass
    [END, [1225, 330, 2.1, 0], 'io'],                                                     // push into the visor
  ];
  const camAt = (t) => { const c = X.path(CAM, t), s = X.shake(t, 14, SLAM, .35), s2 = X.shake(t, 7, HARDER, .9), s3 = X.shake(t, 9, PADLOCK + .05, .4), h = X.shake(t, 1.5);
    return [c[0] + (s[0] + s2[0] + s3[0] + h[0]) / c[2], c[1] + (s[1] + s2[1] + s3[1] + h[1]) / c[2], c[2], c[3]]; };
  // depth of field: what's out of focus when
  const blurChamber = (t) => X.path([[0, [5]], [4.2, [1.5]], [SLAM, [4]], [STILL, [6]], [UP + .6, [5]], [WARDEN_AT + .4, [0]]], t)[0];
  const blurFront = (t) => X.path([[0, [0]], [UP + .2, [0]], [WARDEN_AT + .4, [7]]], t)[0];
  const dolly = (t) => t < STOMACH - .1 ? 1 : t < WHIP0 ? 1 / (1 + 1.1 * eio((t - STOMACH + .1) / (WHIP0 - STOMACH + .1))) : 1;   // background shrinks while we zoom in

  // ── world layers ──
  const visorOn = (t) => cl((t - WARDEN_AT) / 1.2);
  const chamber = (t) => { const on = visorOn(t); let o = `<rect x="-400" y="-400" width="4000" height="2000" fill="#141826"/>` + X.halo(1600, 600, 1200, '#2a3a6a', .5);
    o += `<rect x="-400" y="1460" width="4000" height="200" fill="#1d2233"/><rect x="-400" y="1460" width="4000" height="10" fill="#2f3a5a"/>`;
    for (let i = 0; i < 7; i++) o += `<rect x="${200 + i * 420}" y="120" width="200" height="16" rx="8" fill="#2f3a5a"/>`;
    o += X.halo(1330, 790, 700, AMBER, .35 * on) + X.robotAt(t, 1330, 760, .9, WARDEN, { mood: on > .05 ? 'neutral' : 'sad' });
    o += `<g transform="translate(2000,1080) scale(.9)">${X.shadow(0, 330, 260, .3)}${X.box(-200, 200, 400, 120, 30, '#3e358a', '#2a2460', 18, .2)}${X.halo(0, 0, 300, '#7fe0ff', .35)}<circle r="150" fill="#3b82f6"/><path d="M-90 -80 Q-20 -120 30 -60 Q60 -10 0 20 Q-60 30 -100 -10Z M40 40 Q110 20 120 70 Q90 120 40 100Z" fill="#58c46a"/><path d="M-200 200 L-200 0 A200 200 0 0 1 200 0 L200 200Z" fill="#e8f6ff" opacity=".16"/><path d="M-200 200 L-200 0 A200 200 0 0 1 200 0 L200 200" stroke="#e8f6ff" stroke-width="10" fill="none" opacity=".5"/></g>`;
    return o; };
  const wall = (t) => { const hole = 'M300 300 L2900 300 L2900 1560 L300 1560Z';
    let o = `<path d="M-800 -800 L4000 -800 L4000 4200 L-800 4200Z ${hole}" fill="#2a2333" fill-rule="evenodd"/>` + `<path d="M-800 1700 L4000 1700 L4000 4200 L-800 4200Z" fill="#231d2b"/>`;
    o += `<rect x="300" y="300" width="2600" height="1260" fill="#7fb8d8" opacity=".1"/><path d="M500 1560 L1300 300 M800 1560 L1600 300 M2200 1560 L2700 700" stroke="#fff" stroke-width="60" opacity=".035"/>`;
    o += `<path d="${hole}" fill="none" stroke="#3a3346" stroke-width="60"/><rect x="1580" y="300" width="40" height="1260" fill="#3a3346"/><rect x="260" y="1540" width="2680" height="60" rx="10" fill="#433b52"/>`;
    // the clock: 2:14, second hand ticking
    const sec = Math.floor(t) * 6, hx = 3050, hy = 700;
    o += X.shadow(hx + 10, hy + 190, 120, .2) + `<circle cx="${hx + 10}" cy="${hy + 12}" r="150" fill="#14111a"/><circle cx="${hx}" cy="${hy}" r="150" fill="#3a3346"/><circle cx="${hx}" cy="${hy}" r="124" fill="#f4efe6"/>` +
      Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${hx + Math.sin(a) * 100}" y1="${hy - Math.cos(a) * 100}" x2="${hx + Math.sin(a) * 114}" y2="${hy - Math.cos(a) * 114}" stroke="#2a1b12" stroke-width="${i % 3 ? 5 : 10}" stroke-linecap="round"/>`; }).join('') +
      `<line x1="${hx}" y1="${hy}" x2="${hx + Math.sin((2 + 14 / 60) * Math.PI / 6) * 60}" y2="${hy - Math.cos((2 + 14 / 60) * Math.PI / 6) * 60}" stroke="#2a1b12" stroke-width="14" stroke-linecap="round"/>` +
      `<line x1="${hx}" y1="${hy}" x2="${hx + Math.sin(14 / 60 * 2 * Math.PI) * 92}" y2="${hy - Math.cos(14 / 60 * 2 * Math.PI) * 92}" stroke="#2a1b12" stroke-width="9" stroke-linecap="round"/>` +
      `<line x1="${hx}" y1="${hy + 16}" x2="${hx + Math.sin(sec * Math.PI / 180) * 104}" y2="${hy - Math.cos(sec * Math.PI / 180) * 104}" stroke="${OFFRED}" stroke-width="4"/><circle cx="${hx}" cy="${hy}" r="10" fill="${OFFRED}"/>`;
    o += X.halo(1600, 1700, 900, '#3a2a55', .4);
    return o; };
  // Maya: slam, press harder, freeze, look down
  const UPP = { L: { pts: [[255, 430], [360, 640], [220, 700]], hand: 'relax' }, R: { pts: [[255, 430], [430, 470], [320, 260]], hand: 'fist', front: true } };
  const DN = { L: UPP.L, R: { pts: [[255, 430], [340, 640], [60, 600]], hand: 'fist', front: true } };
  const press = [[0, DN], [SLAM - .45, UPP], [SLAM - .05, DN]]; for (let k = 0, tt = HARDER; tt < STILL - .1; tt += .2, k++) press.push([tt, k % 2 ? DN : UPP]); press.push([STILL - .1, DN]);
  const maya = (t) => X.personAt(t, 1600, 1910, 1.0, MAYA, { expr: [[0, 'neutral'], [SLAM - .5, 'determined'], [SLAM + .05, 'surprised'], [HARDER - .1, 'angry'], [STILL, 'worried'], [STOMACH, 'shocked']], pose: X.POSES.down, lookY: [[0, 0], [LOOK, 1]], legs: false });
  const desk = (t) => { const sh = t > HARDER && t < STILL - .1 ? Math.sin(t * 60) * 3 : 0;
    let o = `<rect x="-800" y="2500" width="4800" height="120" fill="#4a4157"/><rect x="-800" y="2620" width="4800" height="1600" fill="#352e40"/><rect x="-800" y="2610" width="4800" height="14" fill="#2a2333"/>`;
    // monitors either side (warning), coffee mug
    const mon = (x, y, txt) => `<rect x="${x - 240}" y="${y - 170}" width="480" height="320" rx="24" fill="#14161d"/><rect x="${x - 220}" y="${y - 150}" width="440" height="270" rx="12" fill="#1d1020"/><text x="${x}" y="${y}" font-family="Mono" font-size="54" text-anchor="middle" fill="${OFFRED}" opacity="${.6 + .4 * Math.sin(t * 5)}">${txt}</text><rect x="${x - 30}" y="${y + 150}" width="60" height="120" fill="#14161d"/><rect x="${x - 110}" y="${y + 250}" width="220" height="30" rx="10" fill="#14161d"/>`;
    o += mon(620, 2250, 'WARNING') + mon(2580, 2250, 'OVERRIDE?') + X.halo(620, 2250, 360, OFFRED, .2) + X.halo(2580, 2250, 360, OFFRED, .2);
    o += `<g transform="translate(2150,2470)">${X.shadow(0, 80, 80, .3)}<path d="M60 -30 Q120 -30 120 20 Q120 60 60 60" stroke="#c9733f" stroke-width="22" fill="none"/>${X.box(-70, -80, 140, 160, 26, '#e07a4f', '#b55a34', 10, .3)}<ellipse cx="0" cy="-80" rx="66" ry="14" fill="#5a3020"/></g>`;
    // the console: OFF switch on top inside a steel guard; the guard's hasp hangs down the front, the padlock is shut through it
    o += `<g transform="translate(${1600 + sh},2560)">${X.shadow(0, 360, 560, .35)}${X.box(-460, -70, 920, 400, 50, '#3a3f4e', '#262a35', 26, .15)}${X.vents(-400, 120, 4, 160, 40, '#262a35')}${X.grille(250, 120, 4, 3, 40, 10, '#262a35')}` +
      X.halo(0, -70, 280, OFFRED, .5) + `<ellipse cx="0" cy="-60" rx="190" ry="60" fill="#1d2029"/><ellipse cx="0" cy="-74" rx="160" ry="56" fill="#a8222c"/><ellipse cx="0" cy="-92" rx="160" ry="56" fill="${OFFRED}"/><ellipse cx="-50" cy="-110" rx="55" ry="15" fill="#fff" opacity=".35"/><text x="0" y="-70" font-size="58" text-anchor="middle" fill="#fff">OFF</text>` +
      `<path d="M-230 -40 L-230 -170 Q-230 -200 -200 -200 L200 -200 Q230 -200 230 -170 L230 -40" stroke="#9aa1b0" stroke-width="22" fill="none"/><rect x="-36" y="-40" width="72" height="230" rx="16" fill="#9aa1b0"/><rect x="-18" y="150" width="36" height="22" rx="8" fill="#262a35"/>` +
      `<g transform="translate(0,240)"><path d="M-60 -20 L-60 -100 A60 60 0 0 1 60 -100 L60 -20" stroke="#c9cdd8" stroke-width="30" fill="none" stroke-linecap="round"/>${X.box(-100, -40, 200, 175, 36, '#d9a531', '#a8781c', 14, .35)}<circle cx="0" cy="35" r="20" fill="#5a3f10"/><rect x="-7" y="35" width="14" height="46" rx="7" fill="#5a3f10"/>${X.halo(0, 40, 200, AMBER, t > PADLOCK - .2 && t < UP ? .25 : 0)}</g></g>`;
    // Maya's forearm and fist on the switch (drawn over the console so the press reads): raised before the slam, then mashing
    const k = X.track([[0, 1], [SLAM - .45, 0], [SLAM - .05, 1]], t) , mash = t > HARDER && t < STILL - .1 ? Math.abs(Math.sin((t - HARDER) * 16)) : 0, lift = (1 - k) * 260 + mash * 60;
    const fx = 1680 + sh, fy = 2400 - lift, ex = 2010 + lift * .15, ey = 2470 - lift * .8;
    o += `<path d="M1850 2330 L${ex} ${ey} L${fx + 50} ${fy - 20}" stroke="#d9dde4" stroke-width="130" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1850 2330 L${ex} ${ey} L${fx + 50} ${fy - 20}" stroke="#fff" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".25" transform="translate(-16,-16)"/>` +
      `<line x1="${fx + 80}" y1="${fy - 24}" x2="${fx + 40}" y2="${fy - 18}" stroke="#f2e2c4" stroke-width="140"/>` + X.hand('fist', fx, fy + 10, 100, MAYA.skin, X.shade(MAYA.skin, .12));
    if (t > SLAM && t < SLAM + .3) o += X.burst(t, 1600, 2470, 200, 340, 12, '#fff', 14);
    return o; };
  const front = (t) => `<path d="M-900 3500 Q-300 3000 300 3500 Z" fill="#0d0a12"/><path d="M3000 3500 Q3500 3050 4100 3500 Z" fill="#0d0a12"/>`;

  window.FILM = { keywords: [], scenes: [{ at: 0, push: false, draw: (lt, t) => {
    const cam = camAt(t), vel = X.camVel(camAt, t), dz = dolly(t);
    return X.rig(cam, [
      { depth: .72, svg: chamber(t), blur: blurChamber(t), zmul: dz },
      { depth: .88, svg: wall(t), blur: Math.min(3, blurChamber(t) * .5), zmul: Math.sqrt(dz) },
      { depth: 1, svg: maya(t) },
      { depth: 1.08, svg: desk(t), blur: blurFront(t) },
      { depth: 1.5, svg: front(t), blur: 8 },
    ], vel, [1600, 1900]) + (t > PADLOCK && t < PADLOCK + .25 ? `<rect width="1920" height="1080" fill="${AMBER}" opacity="${.18 * (1 - (t - PADLOCK) / .25)}"/>` : ''); } }] };
})();
