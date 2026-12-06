// robot.js — machine characters in the style: a chunky device with a screen face, built from a spec.
//
//   FX.robot(t, spec, state) -> SVG, origin = centre of the screen face. Spans about y -460..830 at scale 1.
//
// spec: { voice, color: '#8fd3a5', accent: '#ff9a52', screen: '#22403a', led: '#d8ff8c',
//         head: 'box'|'round', antenna: true, ears: true, body: 'gauge'|'grille'|'lcd'|'none', arms: true, eyes: 'pill'|'round' }
// state: { mood: neutral|happy|sad|surprised|angry, arm: rest|wave|point|up, talk } (tracks allowed)
// Lip sync: voice bars in the mouth and the gauge needle follow AMP(spec.voice).
(() => {
  const X = window.FX;
  X.robot = function (t, spec = {}, state = {}) {
    const c = spec.color || '#8fd3a5', cS = X.shade(c, .2), cD = X.shade(c, .34), cH = X.light(c, .4), acc = spec.accent || '#ff9a52', scr = spec.screen || '#22403a', led = spec.led || '#d8ff8c';
    const voice = spec.voice, talking = voice && SPEAKER(t) === voice, a = state.talk != null ? X.track(state.talk, t) : talking ? AMP(voice, t) : 0;
    const mood = X.key(state.mood || 'neutral', t).v, arm = X.key(state.arm || 'rest', t).v;
    const fl = Math.sin(t * 1.7) * 10, tilt = Math.sin(t * 1.1) * 2.5 + (talking ? Math.sin(t * 6) * a * 3 : 0);
    let o = `<g transform="translate(0,${fl})">`;
    if (spec.arms !== false) {
      const L = arm === 'wave' ? ['M-250 470 Q-420 400 -430 200', -430, 170 + Math.sin(t * 8) * 18] : arm === 'up' ? ['M-250 470 Q-420 380 -400 150', -400, 120] : ['M-250 470 Q-400 560 -360 720', -360, 740];
      const R = arm === 'point' ? ['M250 470 Q420 420 470 260', 476, 236] : arm === 'up' ? ['M250 470 Q420 380 400 150', 400, 120] : ['M250 470 Q400 560 360 720', 360, 740];
      for (const [d, hx, hy] of [L, R]) o += `<path d="${d}" stroke="${cD}" stroke-width="56" fill="none" stroke-linecap="round"/>${X.ball(hx, hy, 58, acc)}`;
    }
    // body
    if (spec.body !== 'none') {
      o += X.box(-250, 360, 500, 470, 70, c, cS, 30) + `<rect x="-90" y="300" width="180" height="80" rx="20" fill="${cD}"/>`;
      if ((spec.body || 'gauge') === 'gauge') { const jit = X.track(state.jitter || 0, t), ang = -60 + (talking ? a * 120 : 8 + Math.sin(t * 2) * 6) + jit * (Math.sin(t * 97) * 22 + Math.sin(t * 61) * 14);   // jitter: a shaking needle (alarm)
        o += `<rect x="-190" y="420" width="380" height="200" rx="26" fill="${cD}"/><rect x="-176" y="432" width="352" height="176" rx="20" fill="#f6f1e4"/>`;
        for (let i = 0; i <= 6; i++) { const q = (-60 + i * 20) * Math.PI / 180; o += `<line x1="${Math.sin(q) * 120}" y1="${590 - Math.cos(q) * 120}" x2="${Math.sin(q) * 140}" y2="${590 - Math.cos(q) * 140}" stroke="#c9c2b0" stroke-width="8" stroke-linecap="round"/>`; }
        o += `<line x1="0" y1="590" x2="${Math.sin(ang * Math.PI / 180) * 118}" y2="${590 - Math.cos(ang * Math.PI / 180) * 118}" stroke="#ef4b4b" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="592" r="26" fill="${cS}"/>`;
        o += X.grille(-60, 680, 3, 3, 52, 15, cD) + `<circle cx="150" cy="720" r="30" fill="#ffd34d"/><circle cx="-150" cy="720" r="22" fill="${cD}"/>`; }
      else if (spec.body === 'grille') o += X.vents(-170, 450, 6, 340, 50, cD) + X.screw(-200, 400, 14, cD, cH) + X.screw(200, 400, 14, cD, cH);
      else if (spec.body === 'lcd') o += `<rect x="-190" y="440" width="380" height="150" rx="20" fill="${scr}"/><text x="0" y="540" font-family="Mono" font-size="70" text-anchor="middle" fill="${led}">${spec.lcdText || 'OK'}</text>` + X.grille(-60, 680, 3, 2, 52, 15, cD);
    }
    // head
    o += `<g transform="rotate(${tilt} 0 200)">`;
    if (spec.antenna !== false) o += `<rect x="-10" y="-410" width="20" height="130" rx="10" fill="${cD}"/>` + X.halo(0, -420, 110, acc, .6) + `<circle cx="0" cy="-420" r="38" fill="${acc}"/><circle cx="-11" cy="-432" r="11" fill="#fff" opacity=".7"/>`;
    if (spec.ears !== false) o += `<rect x="-372" y="-60" width="70" height="140" rx="30" fill="${acc}"/><rect x="302" y="-60" width="90" height="140" rx="30" fill="${cD}"/>`;
    const hd = spec.head || 'box';
    if (hd === 'hood') { const hc = X.shade(c, .45);   // stealthy: a hood around a round head, narrow visor
      o += `<path d="M-420 300 Q-470 -480 0 -500 Q470 -480 420 300 Q300 200 260 40 Q240 -280 0 -290 Q-240 -280 -260 40 Q-300 200 -420 300Z" fill="${hc}"/><path d="M200 -470 Q470 -400 420 300 Q330 220 290 120Z" fill="${X.shade(hc, .2)}"/>`;
      o += `<circle cx="0" cy="-10" r="270" fill="${c}"/><path d="M-200 -170 A260 260 0 0 1 40 -270" stroke="#fff" stroke-width="22" fill="none" opacity=".25" stroke-linecap="round"/>`;
      o += `<rect x="-215" y="-130" width="430" height="230" rx="110" fill="${cD}"/><rect x="-200" y="-118" width="400" height="206" rx="100" fill="${scr}"/>`; }
    else if (hd === 'dome') { const id = X.uid();   // honest: a see-through dome showing its gears
      o += `<rect x="-300" y="120" width="600" height="110" rx="40" fill="${cS}"/><rect x="-300" y="120" width="600" height="40" rx="20" fill="${cH}"/>`;
      o += `<clipPath id="${id}"><path d="M-290 150 L-290 -20 A290 290 0 0 1 290 -20 L290 150Z"/></clipPath><g clip-path="url(#${id})"><rect x="-300" y="-320" width="600" height="480" fill="${X.light(c, .5)}" opacity=".35"/>` +
        [[-110, -150, 110, 1], [110, -40, 90, -1.4], [-60, 70, 70, 1.8]].map(([gx, gy, gr, sp]) => `<g transform="translate(${gx},${gy}) rotate(${t * 60 * sp})"><circle r="${gr}" fill="${X.shade(c, .3)}" opacity=".8"/>${Array.from({ length: 8 }, (_, k) => `<rect x="-14" y="${-gr - 20}" width="28" height="34" rx="6" fill="${X.shade(c, .3)}" opacity=".8" transform="rotate(${k * 45})"/>`).join('')}<circle r="${gr * .35}" fill="${cH}"/></g>`).join('') + `</g>`;
      o += `<path d="M-290 150 L-290 -20 A290 290 0 0 1 290 -20 L290 150" fill="none" stroke="${cH}" stroke-width="16"/><path d="M-220 -120 A250 250 0 0 1 -60 -260" stroke="#fff" stroke-width="26" fill="none" opacity=".6" stroke-linecap="round"/>`; }
    else { if (hd === 'round') o += `<circle cx="34" cy="10" r="330" fill="${cS}"/><circle cx="0" cy="-10" r="330" fill="${c}"/><path d="M-250 -180 A300 300 0 0 1 20 -320" stroke="#fff" stroke-width="26" fill="none" opacity=".25" stroke-linecap="round"/>`;
    else o += X.box(-320, -300, 640, 560, 96, c, cS, 34, .25) + X.screw(-262, -242, 16, cD, cH) + X.screw(262, -242, 16, cD, cH) + X.screw(-262, 202, 16, cD, cH) + X.screw(262, 202, 16, cD, cH);
    o += `<rect x="-250" y="-200" width="500" height="370" rx="70" fill="${cD}"/><rect x="-236" y="-188" width="472" height="346" rx="60" fill="${scr}"/><path d="M-200 -188 L-20 -188 L-180 158 L-236 158 L-236 -150Z" fill="#fff" opacity=".05"/>`; }
    // single-eye faces: 'visor' = one glowing slit, 'lens' = a camera lens with a shutter (closes when sad/off)
    if (spec.eyes === 'visor') { const on = mood !== 'sad'; o += (on ? X.halo(0, -50, 260, led, .45) : '') + (on && spec.glow ? X.glow(`<rect x="-200" y="-78" width="400" height="56" rx="28" fill="${on ? led : '#2a2d36'}"/>`, led, spec.glow) : `<rect x="-200" y="-78" width="400" height="56" rx="28" fill="${on ? led : '#2a2d36'}"/>`) + (on ? `<rect x="-160" y="-70" width="120" height="14" rx="7" fill="#fff" opacity=".5"/>` : '') + (mood === 'angry' && on ? `<path d="M-210 -120 L-40 -80 M210 -120 L40 -80" stroke="${scr}" stroke-width="26" stroke-linecap="round"/>` : ''); }
    else if (spec.eyes === 'lens') { const sh = mood === 'sad' ? 1 : mood === 'angry' ? .55 : X.blink(t, 2.3) ? 1 : .2 + .08 * Math.sin(t * 3), hr = Math.max(.1, 100 * (1 - sh));
      o += `<circle cx="0" cy="-40" r="122" fill="#14161d"/>` + (sh < 1 ? X.halo(0, -40, 170, led, .4) : '') + `<circle cx="0" cy="-40" r="100" fill="${led}"/><circle cx="0" cy="-40" r="40" fill="#14161d"/><circle cx="18" cy="-60" r="13" fill="#fff" opacity=".7"/>` +
        `<path d="M-100 -40 A100 100 0 1 0 100 -40 A100 100 0 1 0 -100 -40Z M${-hr} -40 A${hr} ${hr} 0 1 1 ${hr} -40 A${hr} ${hr} 0 1 1 ${-hr} -40Z" fill="${X.shade(c, .5)}" fill-rule="evenodd"/>` +
        Array.from({ length: 6 }, (_, k) => { const a = k * Math.PI / 3 + sh; return `<line x1="${Math.cos(a) * hr}" y1="${-40 + Math.sin(a) * hr}" x2="${Math.cos(a + .9) * 100}" y2="${-40 + Math.sin(a + .9) * 100}" stroke="${X.shade(c, .65)}" stroke-width="5"/>`; }).join(''); }
    else for (const x of [-110, 110]) {
      o += X.halo(x, -50, 110, led, .35);
      if (mood === 'happy') o += `<path d="M${x - 48} -20 Q${x} -100 ${x + 48} -20" stroke="${led}" stroke-width="30" fill="none" stroke-linecap="round"/>`;
      else if (mood === 'sad') o += `<path d="M${x - 48} -70 Q${x} -10 ${x + 48} -70" stroke="${led}" stroke-width="26" fill="none" stroke-linecap="round" transform="rotate(${x < 0 ? -8 : 8} ${x} -50)"/>`;
      else if (mood === 'angry') o += `<path d="M${x - 46} ${x < 0 ? -100 : -70} L${x + 46} ${x < 0 ? -70 : -100} L${x + 40} -10 L${x - 40} -10Z" fill="${led}"/>`;
      else if (spec.eyes === 'squint') o += `<rect x="${x - 58}" y="-40" width="116" height="30" rx="15" fill="${led}" transform="rotate(${x < 0 ? 8 : -8} ${x} -25)"/>`;
      else if (X.blink(t, 1.8)) o += `<rect x="${x - 46}" y="-50" width="92" height="18" rx="9" fill="${led}"/>`;
      else if (mood === 'surprised' || spec.eyes === 'round') o += `<circle cx="${x}" cy="-50" r="${mood === 'surprised' ? 62 : 50}" fill="${led}"/><circle cx="${x + 14}" cy="-70" r="13" fill="#fff" opacity=".7"/>`;
      else o += `<rect x="${x - 38}" y="-110" width="76" height="120" rx="38" fill="${led}"/><circle cx="${x + 12}" cy="-82" r="12" fill="#fff" opacity=".7"/>`;
    }
    for (let i = 0; i < 9; i++) { const h = talking || state.talk != null ? 12 + (0.35 + Math.abs(Math.sin(t * 19 + i * 1.7))) * a * 90 : mood === 'happy' && i > 1 && i < 7 ? 12 : 10; o += `<rect x="${-88 + i * 22 - 6}" y="${95 - h / 2}" width="13" height="${h}" rx="6" fill="${led}"/>`; }
    return o + '</g></g>';
  };
  X.robotAt = (t, x, y, k, spec, state) => X.sc(x, y, k, X.robot(t, spec, state));
  // the back of a box robot, for over-the-shoulder shots
  X.robotBack = (t, spec = {}, x = 900, y = 1640, rot = -6) => { const c = spec.color || '#8fd3a5', cS = X.shade(c, .2), cD = X.shade(c, .34), acc = spec.accent || '#ff9a52';
    return `<g transform="translate(${x + Math.sin(t * 1.7) * 6},${y}) rotate(${rot})"><rect x="-330" y="-130" width="90" height="150" rx="34" fill="${acc}"/>${X.box(-300, -300, 620, 560, 100, c, cS, 0, .25)}<rect x="-210" y="-200" width="420" height="300" rx="50" fill="${cS}"/>${X.vents(-150, -150, 4, 300, 56, cD)}${X.screw(-250, -250, 16, cD)}${X.screw(250, -250, 16, cD)}<rect x="-10" y="-430" width="22" height="140" rx="11" fill="${cD}"/>${X.halo(1, -440, 100, acc, .55)}<circle cx="1" cy="-440" r="36" fill="${acc}"/></g>`; };
})();
