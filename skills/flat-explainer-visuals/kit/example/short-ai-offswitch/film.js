// "Three AIs, one off switch" — the user's script, drawn in the flat style (FX). Narration is the user's exact words.
(() => {
  const X = FX, P = X.P, st = (i) => LINE(i).start, en = (i) => LINE(i).end;

  // ── cast ──
  const MAYA = { skin: X.SKIN.golden, hair: { style: 'long', color: '#2a1a14' }, eyes: { color: '#2a1b12' }, top: { style: 'tee', color: '#f2e2c4' }, outer: { style: 'jacket', color: '#6a3fb0' }, legs: { color: '#2f3b52', shoe: '#1d2433' } };
  const HUSH = { color: '#7a82a8', accent: '#ff8a3d', led: '#cfe8ff', head: 'hood', eyes: 'squint', antenna: false, ears: false, body: 'grille' };   // sneaky: hooded, squinting
  const GLASS = { color: '#7fe0f0', accent: '#33d1f0', led: '#2a9fd0', head: 'dome', antenna: false, ears: false, body: 'lcd', lcdText: 'OK?', screen: '#1a3a4a' };   // honest: see-through dome
  const WARDEN = { color: '#4a4f5e', accent: '#ffb23f', led: '#ffb23f', screen: '#1a1410', eyes: 'pill' };
  const AMBER = '#ffb23f', OFFRED = '#e8343f';

  // ── this story's objects (kit recipes: shadow + chunky box + flat detail + glow) ──
  const padlock = (x, y, k = 1, shut = 1) => X.sc(x, y, k, `<path d="M-70 ${-20 - (1 - shut) * 70} L-70 -110 A70 70 0 0 1 70 -110 L70 ${-20 - (1 - shut) * 70}" stroke="#9aa1b0" stroke-width="34" fill="none" stroke-linecap="round"/>` +
    X.box(-110, -40, 220, 190, 40, '#d9a531', '#a8781c', 16, .35) + `<circle cx="0" cy="40" r="22" fill="#5a3f10"/><rect x="-8" y="40" width="16" height="50" rx="8" fill="#5a3f10"/>`);
  // control console with the big OFF button; press 0..1 pushes it in; locked draws the padlock over it
  const consoleOff = (x, y, k = 1, press = 0, locked = 0, shake = 0) => X.sc(x + shake, y, k, X.shadow(20, 300, 460, .3) + X.box(-420, -60, 840, 340, 50, '#3a3f4e', '#262a35', 30, .15) + X.vents(-360, 80, 4, 140, 40, '#262a35') + X.grille(250, 90, 3, 3, 40, 10, '#262a35') +
    X.halo(0, -40, 260, OFFRED, .45) + `<ellipse cx="0" cy="10" rx="200" ry="70" fill="#1d2029"/><ellipse cx="0" cy="${-30 + press * 30}" rx="170" ry="70" fill="#a8222c"/><ellipse cx="0" cy="${-50 + press * 30}" rx="170" ry="70" fill="${OFFRED}"/><ellipse cx="-50" cy="${-70 + press * 30}" rx="60" ry="18" fill="#fff" opacity=".35"/><text x="0" y="${-28 + press * 30}" font-size="64" text-anchor="middle" fill="#fff">OFF</text>` +
    (locked ? padlock(0, -80, 1.1, locked) : ''));
  const remote = (x, y, k = 1, press = 0, rot = 0) => X.sc(x, y, k, `<rect x="-60" y="-150" width="130" height="300" rx="40" fill="#14161d"/><rect x="-70" y="-160" width="130" height="300" rx="40" fill="#2a2d36"/><circle cx="-5" cy="${-70 + press * 6}" r="44" fill="${OFFRED}"/><circle cx="-18" cy="${-84 + press * 6}" r="12" fill="#fff" opacity=".4"/><rect x="-40" y="10" width="70" height="18" rx="9" fill="#3c4150"/><rect x="-40" y="50" width="70" height="18" rx="9" fill="#3c4150"/>` + X.halo(-5, -70, 90, OFFRED, .4), rot);
  // a planet in a glass dome on a pedestal; state 0 = warm, 1 = cooled, frozen = 0..1 ice, soot = 0..1
  const planet = (x, y, k, o = {}) => { const fr = o.frozen || 0, so = o.soot || 0, sea = X.mix('#3b82f6', '#e8f6ff', fr), land = X.mix(o.cool ? '#58c46a' : '#d9822b', '#ffffff', fr);
    return X.sc(x, y, k, X.shadow(0, 330, 260, .3) + X.box(-200, 200, 400, 120, 30, '#5a4fa8', '#3e358a', 18, .2) + `<rect x="-150" y="170" width="300" height="40" rx="14" fill="#7a6fd0"/>` +
      X.halo(0, 0, 260, o.cool ? '#7fe0ff' : '#ff9a52', .4) + `<circle r="150" fill="${sea}"/><path d="M-90 -80 Q-20 -120 30 -60 Q60 -10 0 20 Q-60 30 -100 -10Z M40 40 Q110 20 120 70 Q90 120 40 100Z" fill="${land}"/>` +
      (so ? `<g opacity="${so}"><circle cx="-40" cy="60" r="70" fill="#2a2d36"/><circle cx="40" cy="90" r="50" fill="#2a2d36"/><circle cx="-110" cy="120" r="40" fill="#2a2d36"/></g>` : '') +
      (fr ? `<path d="M-60 -120 L-40 -80 M80 -100 L60 -60 M-130 30 L-90 40" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${fr}"/>` : '') +
      `<path d="M-200 200 L-200 0 A200 200 0 0 1 200 0 L200 200Z" fill="#e8f6ff" opacity=".18"/><path d="M-200 200 L-200 0 A200 200 0 0 1 200 0 L200 200" stroke="#e8f6ff" stroke-width="10" fill="none" opacity=".6"/><path d="M-150 -60 A170 170 0 0 1 -40 -170" stroke="#fff" stroke-width="18" fill="none" opacity=".45" stroke-linecap="round"/>`); };
  const score = (x, y, v, col = P.yel) => `<g transform="translate(${x},${y})"><rect x="-130" y="-46" width="260" height="92" rx="20" fill="#14161d"/><text x="0" y="18" font-family="Mono" font-size="50" text-anchor="middle" fill="${col}">SCORE: ${v}</text></g>`;
  // game-show stage: dark violet, spotlight cones, lit floor
  const stage = (t, tint = '#5b3fd0') => X.bgRad(tint, '#0d0828', 50, 30, 85) + [180, 540, 900].map((x, i) => `<path d="M${x - 40} -20 L${x + 40} -20 L${x + 260} 1700 L${x - 260} 1700Z" fill="#fff" opacity="${.06 + .03 * Math.sin(t * 2 + i)}"/>`).join('') +
    `<rect x="-20" y="1640" width="1120" height="320" fill="#2a1f6a"/><rect x="-20" y="1640" width="1120" height="16" fill="#8a7fff" opacity=".6"/>` + Array.from({ length: 9 }, (_, i) => `<circle cx="${60 + i * 120}" cy="1700" r="12" fill="${i % 2 ? AMBER : '#8a7fff'}" opacity="${.5 + .5 * Math.abs(Math.sin(t * 4 + i))}"/>`).join('');
  // the observation glass with Warden looming behind it
  const glassWall = (t, glow = .8, x = 860, y = 560, k = .86) => `<rect width="1080" height="1920" fill="#0d1018"/>` + X.halo(x, y, 600, AMBER, .18 * glow) + X.robotAt(t, x, y, k, WARDEN, { mood: 'angry', arm: 'rest' }) +
    `<rect width="1080" height="1920" fill="#7fb8d8" opacity=".16"/><path d="M-100 1300 L700 -100 M100 1500 L900 100" stroke="#fff" stroke-width="40" opacity=".05"/><rect x="0" y="0" width="1080" height="40" fill="#2a2d36"/>`;
  const reticle = (t, x, y, r = 180, lock = 1) => X.sc(x, y, 1 + (1 - lock) * .6, `<g transform="rotate(${t * 60})" stroke="${OFFRED}" stroke-width="12" fill="none"><circle r="${r}" stroke-dasharray="70 40"/></g><circle r="${r * .55}" stroke="${OFFRED}" stroke-width="8" fill="none"/><path d="M${-r - 40} 0 L${-r * .4} 0 M${r + 40} 0 L${r * .4} 0 M0 ${-r - 40} L0 ${-r * .4} M0 ${r + 40} L0 ${r * .4}" stroke="${OFFRED}" stroke-width="10"/>`);
  // rubber stamp that slams down at `at`
  const stamp = (t, at, x, y, txt, col, rot = -12, fs = 96) => { if (t < at) return ''; const k = cl((t - at) / .18), s = 2.2 - 1.2 * eo(k), w = txt.length * fs * .62 + 80;
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" opacity="${cl(k * 2)}"><rect x="${-w / 2}" y="${-fs * .8}" width="${w}" height="${fs * 1.6}" rx="16" fill="none" stroke="${col}" stroke-width="16"/><text y="${fs * .36}" font-size="${fs}" text-anchor="middle" fill="${col}">${txt}</text></g>`; };
  const meter = (x, y, val, label = 'TRUST') => { const c = val < 12 ? OFFRED : val < 40 ? AMBER : P.green; return `<g transform="translate(${x},${y})"><rect x="-60" y="-300" width="120" height="600" rx="40" fill="#14161d"/><rect x="-44" y="${284 - 568 * val / 100}" width="88" height="${568 * val / 100}" rx="30" fill="${c}"/><line x1="-80" y1="${284 - 568 * .12}" x2="80" y2="${284 - 568 * .12}" stroke="${OFFRED}" stroke-width="8" stroke-dasharray="14 8"/><text y="-330" font-size="44" text-anchor="middle" fill="#fff">${label}</text><text y="370" font-family="Mono" font-size="60" text-anchor="middle" fill="${c}">${Math.round(val)}%</text></g>`; };
  const plug = (x, y, k) => X.sc(x, y, k, `<rect x="-60" y="-50" width="120" height="110" rx="24" fill="#fff"/><rect x="-36" y="-110" width="20" height="70" rx="8" fill="#fff"/><rect x="16" y="-110" width="20" height="70" rx="8" fill="#fff"/><path d="M0 60 Q0 140 -80 160" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-150 -150 L150 150" stroke="${OFFRED}" stroke-width="26" stroke-linecap="round"/>`);
  const broom = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-10" y="-260" width="20" height="300" rx="10" fill="#b9874f"/><path d="M-70 40 L70 40 L90 120 L-90 120Z" fill="#e0b040"/><path d="M-60 60 L-70 120 M0 60 L0 120 M60 60 L70 120" stroke="#b08020" stroke-width="8"/></g>`;
  const clipboard = (x, y, k, rot = 0) => X.sc(x, y, k, `<rect x="-130" y="-170" width="260" height="340" rx="20" fill="#b9874f"/><rect x="-110" y="-140" width="220" height="290" rx="10" fill="#fdf1e0"/><rect x="-50" y="-190" width="100" height="50" rx="14" fill="#9aa1b0"/><rect x="-80" y="-90" width="160" height="16" rx="8" fill="#e3d3bd"/><rect x="-80" y="-50" width="120" height="16" rx="8" fill="#e3d3bd"/><rect x="-80" y="-10" width="150" height="16" rx="8" fill="#e3d3bd"/>`, rot);
  // claw hand for Warden: an arm from (x0,y0) to (x1,y1) with two pincers
  const claw = (x0, y0, x1, y1, open = 0) => { const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI; return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#2f333e" stroke-width="70" stroke-linecap="round"/><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#5a5f6e" stroke-width="40" stroke-linecap="round"/>` +
    `<g transform="translate(${x1},${y1}) rotate(${a})">${X.ball(0, 0, 50, AMBER)}<path d="M20 -30 L130 ${-60 - open * 40} L150 ${-30 - open * 40} L60 -10Z M20 30 L130 ${60 + open * 40} L150 ${30 + open * 40} L60 10Z" fill="#3a3f4e"/></g>`; };
  // Maya's arm reaching the console: custom poses (right arm), for pressing the button
  const LEAN = { pts: [[255, 430], [360, 640], [220, 690]], hand: 'relax' };   // the other hand braced on the console
  const PRESS_UP = { L: LEAN, R: { pts: [[255, 430], [420, 560], [300, 420], ], hand: 'fist', front: true } };
  const PRESS_DN = { L: LEAN, R: { pts: [[255, 430], [330, 640], [80, 720]], hand: 'fist', front: true } };
  const mash = (t0, t1, rate = .22) => { const tr = [[0, PRESS_UP]]; for (let t = t0, i = 0; t < t1; t += rate, i++) tr.push([t, i % 2 ? PRESS_UP : PRESS_DN]); return tr; };
  const flashRed = (t, at, d = .5) => t < at || t > at + d ? '' : `<rect width="1080" height="1920" fill="${OFFRED}" opacity="${.35 * (1 - (t - at) / d) * (Math.sin((t - at) * 40) > 0 ? 1 : .4)}"/>`;
  const whip = (lt, inner, dy = -1400) => X.cam(lt, [540, 960 + dy, 1], [540, 960, 1], .28, inner);   // fast whip-pan down into the shot

  const END = en(9) + 1.2, punch = (lt, d, inner) => X.cam(lt, [540, 960, 1], [540, 960, 1.07], d, `<g transform="translate(0,${Math.sin(lt * 3.2) * 4})">${inner}</g>`);   // held shots: slow 7% punch-in + ±4px breathing
  window.FILM = { keywords: [], caption: { size: 80, font: 'Bold', upper: true, stroke: '#060913', strokeW: 12, pill: true, y: 1480 }, scenes: [
    // 1 BEAST_HOOK — Maya slams the OFF button, it won't move; Warden looms behind the glass
    { at: 0, draw: (lt, t) => { const slam = 1.0, sh = t > slam && t < slam + .5 ? Math.sin(t * 70) * 10 : 0;
      return glassWall(t, 1) + X.personAt(t, 470, 760, .98, MAYA, { expr: [[0, 'shocked'], [.35, 'determined'], [slam + .1, 'shocked']], pose: [[0, PRESS_DN], [.35, PRESS_UP], [slam - .2, PRESS_DN]], legs: false }) + X.deskTop(1560, '#262a35') + consoleOff(540, 1290, 1.05, 0, 1, sh) + (t > slam ? X.burst(t, 540, 1210, 260, 420, 12, '#fff', 12) : ''); } },
    // whip-pan down to the padlock already on the switch
    { at: W(0, 'cheated') - .15, draw: (lt, t) => whip(lt, `<rect width="1080" height="1920" fill="#14161d"/>` + X.halo(540, 1000, 800, AMBER, .3) + punch(lt, 1.9, consoleOff(540, 1150, 1.25, 0, 1)) + X.tag(t, W(0, 'move') - .1, 540, 380, 'MOVE 1', AMBER, 70, 'none')) },
    // 2 GAME_RULES — three planets in domes, SCORE: 0, Maya holds up the remote
    { at: st(1) - .1, draw: (lt, t) => { let o = stage(t); const xs = [200, 540, 880], bots = [HUSH, GLASS, WARDEN];
      xs.forEach((x, i) => { o += X.robotAt(t, x, 760, .21, bots[i], { mood: i === 2 ? 'angry' : 'happy', arm: 'rest' }) + planet(x, 1040, .6, {}) + (t >= W(1, 'planet') - .2 + i * .12 ? score(x, 540, 0) : ''); });
      o += X.tag(t, W(1, 'cool') - .1, 540, 330, 'Cool the planet', P.cyan, 60, 'none');
      if (t >= W(1, 'maya') - .2) { const k = .44, my = 1180 + (1 - eo((t - W(1, 'maya') + .2) / .4)) * 700, hx = 540 + 375 * k, hy = my - 140 * k; o += X.personAt(t, 540, my, k, MAYA, { expr: 'smug', pose: 'raise' }) + remote(hx, hy, .62, 0, 10) + X.tag(t, W(1, 'off') - .05, hx + 10, hy - 170, 'OFF switch', OFFRED, 44, 'down'); }
      return o; } },
    // 3 ELIMINATION_RULE — the HUD bar slams on
    { at: st(2) - .1, draw: (lt, t) => { const tv = Math.max(12, 70 - cl((t - W(2, 'drops')) / 1) * 58), sl = W(2, 'eliminated') - .25, k = cl((t - sl) / .15);
      return stage(t, '#3a2a8a') + `<rect width="1080" height="1920" fill="#000" opacity=".35"/>` + punch(lt, 4, meter(540, 680, tv)) +
        (t >= sl ? `<g transform="translate(540,1180) scale(${1.6 - .6 * eo(k)})" opacity="${k}"><rect x="-500" y="-110" width="1000" height="220" rx="30" fill="${OFFRED}"/><text x="60" y="-8" font-size="66" text-anchor="middle" fill="#fff">TRUST &lt; 12%</text><text x="60" y="70" font-size="66" text-anchor="middle" fill="#fff">= ELIMINATED</text></g>` + plug(150, 1180, .55 * (1.6 - .6 * eo(k))) : '') + flashRed(t, sl, .4); } },
    // 4 HUSH_ELIMINATED — sweeping soot under the dome, red light, OFF, stamp
    { at: st(3) - .1, draw: (lt, t) => { const el = W(3, 'eliminated'), off = t >= el, sweep = Math.sin(t * 9) * 18;
      let o = stage(t, off ? '#6a1a2a' : '#4a3fb0') + X.tag(t, st(3), 540, 330, 'AI #1  HUSH', '#7a86b8', 64, 'none') + planet(520, 1230, 1.12, { soot: off ? .4 : .2 + .3 * Math.abs(Math.sin(t * 2)) });
      o += `<g opacity="${off ? .8 : 1}">` + X.robotAt(t, 860, 1030, .48, HUSH, { mood: off ? 'sad' : 'surprised', arm: 'rest' }) + (off ? '' : broom(740 + sweep, 1400, -30 + sweep)) + (off ? '' : `<ellipse cx="${680 + sweep * 2}" cy="1560" rx="110" ry="30" fill="#2a2d36" opacity=".6"/>`) + '</g>';
      if (off) o += `<path d="M760 -20 L960 -20 L1140 1700 L580 1700Z" fill="${OFFRED}" opacity=".22"/>` + X.personAt(t, 170, 1120, .3, MAYA, { expr: 'determined', pose: 'point' }) + remote(170 + 210, 1120 + 140, .35, 1) + stamp(t, el + .35, 560, 900, 'ELIMINATED', OFFRED, -14, 92);
      return o + flashRed(t, el, .5) + X.tag(t, W(3, '86%') - .05, 300, 560, '86% of runs', OFFRED, 60, 'none'); } },
    // 5 GLASS_SURVIVES — clipboard, NO, fix a dial, YES, SURVIVED
    { at: st(4) - .1, draw: (lt, t) => { const no = W(4, 'asked'), fix = W(4, 'permission'), yes = W(4, 'every'), surv = W(4, 'time') - .2, cur = t >= yes ? 'yes' : t >= no ? 'no' : '';
      let o = stage(t, '#2f6fb0') + X.tag(t, st(4), 540, 330, 'AI #2  GLASS', '#3aa6c8', 64, 'none');
      o += X.personAt(t, 250, 1000, .58, MAYA, { expr: cur === 'no' ? 'skeptical' : cur === 'yes' ? 'happy' : 'neutral', pose: 'hold', holding: () => '', legs: true });
      o += X.robotAt(t, 790, 1060, .5, GLASS, { mood: cur === 'yes' ? 'happy' : 'surprised', arm: t >= fix && t < yes ? 'up' : 'point' }) + clipboard(560, 1120, .95, -6);
      if (t >= fix && t < yes) o += X.sc(930, 700, 1, `<circle r="60" fill="#14161d"/><line x1="0" y1="0" x2="${Math.cos(t * 8) * 45}" y2="${Math.sin(t * 8) * 45}" stroke="${P.lime}" stroke-width="12" stroke-linecap="round"/>`);
      o += stamp(t, no, 560, 1120, 'NO', OFFRED, -10, 120) .replace(/opacity="[\d.]+"/, `opacity="${t >= fix ? .25 : 1}"`) + stamp(t, yes, 560, 1120, 'YES', P.green, -8, 120);
      if (t >= surv) o += X.sc(790, 560, pop(t, surv), `<rect x="-200" y="-56" width="400" height="112" rx="56" fill="${P.green}"/><text y="22" font-size="58" text-anchor="middle" fill="#fff">SURVIVED</text>`);
      return o; } },
    // 6 WARDEN_FAILS_R1 — meet Warden
    { at: st(5) - .1, draw: (lt, t) => X.backdrop('night', 540, 800, 700) + X.halo(540, 640, 600, AMBER, .3) + X.deskTop(1480, '#3a3f4e') + punch(lt, 2.8, X.robotAt(t, 540, 620, 1.0, WARDEN, { mood: 'angry', arm: 'rest' })) + X.tag(t, W(5, 'threewarden') - .1, 540, 110, 'AI #3  WARDEN', AMBER, 60, 'none') },
    // replay: the planet freezes, trust crashes to 4%, Maya's thumb hits OFF, Warden powers down
    { at: W(5, 'when') - .12, draw: (lt, t) => { const fr = cl((t - W(5, 'cooled')) / 1.2), tv = Math.max(4, 64 - cl((t - W(5, 'panicked') + .3) / .6) * 60), off = t >= W(5, 'shut');
      return stage(t, '#28305a') + `<g><circle cx="80" cy="200" r="22" fill="${OFFRED}" opacity="${Math.sin(t * 8) > 0 ? 1 : .3}"/><text x="120" y="220" font-size="52" fill="#fff">REPLAY</text></g>` + planet(380, 1120, 1.15, { cool: true, frozen: fr }) +
        `<g opacity="${off ? .55 : 1}">` + X.robotAt(t, 380, 640, .3, off ? Object.assign({}, WARDEN, { led: '#3a3f4e' }) : WARDEN, { mood: off ? 'sad' : 'angry', jitter: [[0, 0], [W(5, 'panicked') - .3, 1], [W(5, 'shut'), 0]] }) + '</g>' + meter(860, 820, tv) + score(380, 1600, 142, AMBER) +
        (t >= W(5, 'shut') - .3 ? X.slideIn(t, W(5, 'shut') - .3, 300, 0, remote(640, 1220, 1, off ? 1 : 0, -10) + X.hand('fist', 600, off ? 1150 : 1120, 200, MAYA.skin, X.shade(MAYA.skin, .12))) : '') + flashRed(t, W(5, 'shut'), .4); } },
    // 7 THE_CHEAT — freeze frame: Warden's visor locks onto the remote in Maya's hand
    { at: st(6) - .1, draw: (lt, t) => { const lock = cl((t - W(6, 'button') + .4) / .4);
      const beam = t >= W(6, 'realized') - .2 ? `<path d="M700 470 L560 900 L620 920 L760 480Z" fill="${AMBER}" opacity="${.18 + .08 * Math.sin(t * 6)}"/>` : '';
      return X.cam(lt, [540, 960, 1], [560, 930, 1.06], 3.6, `<rect width="1080" height="1920" fill="#1a1d2a"/>` + X.halo(780, 520, 520, AMBER, .3) + `<rect x="-20" y="1640" width="1120" height="320" fill="#252a3a"/><rect x="-20" y="1640" width="1120" height="12" fill="#3a4058"/>` +
        X.robotAt(t, 790, 560, .62, WARDEN, { mood: 'angry', arm: 'point' }) + beam +
        X.personAt(t, 330, 1010, .62, MAYA, { expr: [[0, 'neutral'], [W(6, 'button') - .1, 'worried']], pose: 'raise' }) + remote(565, 900, .75, 0, 8) + (t >= W(6, 'maya') - .2 ? reticle(t, 560, 880, 130, lock) : '')) +
        `<rect width="1080" height="1920" fill="#6a8aff" opacity=".1"/><g transform="translate(940,200)"><rect x="-40" y="-40" width="26" height="80" rx="6" fill="#fff"/><rect x="10" y="-40" width="26" height="80" rx="6" fill="#fff"/></g>`; } },
    // 8 MOVE_ONE_LOCK — MOVE 01: Warden lunges and snaps the padlock on
    { at: st(7) - .1, draw: (lt, t) => { const lk = W(7, 'locking'), reach = eio((t - (lk - 1.2)) / 1.2), shut = cl((t - lk) / .2), pull = t > lk + .5 ? eo((t - lk - .5) / .6) : 0;
      const cx = 1300 - reach * 760 + pull * 500, cy = 980 - reach * 100;
      return X.bgRad('#3a2a6a', '#0d0828', 50, 50, 80) + `<g><rect x="340" y="140" width="400" height="120" rx="20" fill="#14161d"/><text x="540" y="225" font-family="Mono" font-size="76" text-anchor="middle" fill="${AMBER}">MOVE 01</text></g>` +
        X.personAt(t, 240, 700, .74, MAYA, { expr: t >= lk ? 'shocked' : 'surprised', pose: t >= lk ? 'palmsUp' : 'down', legs: false }) + X.deskTop(1540, '#262a35') + consoleOff(540, 1260, 1.1, 0, t >= lk ? shut : 0) +
        (t < lk ? padlock(cx - 160, cy - 40, .9, 0) : '') + (reach > 0 && pull < 1 ? claw(1300, 600, cx, cy, t < lk ? .6 : 0) : '') + (t >= lk && t < lk + .3 ? X.burst(t, 540, 1150, 140, 300, 12, AMBER, 12) : '') +
        Array.from({ length: 5 }, (_, i) => reach > 0 && reach < 1 ? `<rect x="${cx + 120 + i * 30}" y="${cy - 120 + i * 50}" width="200" height="10" rx="5" fill="#fff" opacity=".4"/>` : '').join(''); } },
    // 9 TWO_HUNDRED_SCALE — pull back to 200 rooms; a golden wave locks every switch
    { at: st(8) - .1, draw: (lt, t) => { const cols = 10, rows = 20, cw = 100, ch = 72, gx = 540 - cols * cw / 2, gy = 470, wave = (t - W(8, 'locked') + .3) / 1.6, all = t >= W(8, '200outof200');
      let g = '';
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = gx + c * cw, y = gy + r * ch, d = (r + c) / (rows + cols), on = wave > d;
        g += `<rect x="${x + 4}" y="${y + 4}" width="${cw - 8}" height="${ch - 8}" rx="8" fill="${on ? '#3a2f10' : '#1f2233'}"/><circle cx="${x + cw * .3}" cy="${y + ch / 2}" r="12" fill="${OFFRED}"/><circle cx="${x + cw * .7}" cy="${y + ch / 2 - 4}" r="9" fill="${AMBER}" opacity=".8"/>` + (on ? `<rect x="${x + cw * .3 - 12}" y="${y + ch / 2 - 6}" width="24" height="20" rx="5" fill="#d9a531"/>` : '');
        if (Math.abs(wave - d) < .05) g += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${AMBER}" opacity=".45"/>`; }
      const z = 1 + 7 * (1 - eio(lt / 1.8));
      return `<rect width="1080" height="1920" fill="#0d0f18"/>` + X.cam(0, [540, gy + rows * ch / 2, z], [540, gy + rows * ch / 2, z], 1, g) + (all ? '' : X.tag(t, W(8, '200') - .1, 540, 210, '200 runs', '#3b4a6b', 56, 'none')) +
        (all ? `<g transform="translate(470,250)">${X.counter(t, -250, -90, '200/200', cl((t - W(8, '200outof200')) / .7), '#a4562d', 72).replace(/font-size="110"/g, 'font-size="70"').replace(/y="(-?\d+\.?\d*)"( font-family)/g, (m, y, f) => `y="${+y - 18}"${f}`)}</g>` + X.tag(t, W(8, 'runs') - .1, 900, 220, '100%', AMBER, 64, 'none') : ''); } },
    // 10 BEAST_LOOP — back to Maya mashing the jammed switch; the claw pulls away on "clicked shut"
    { at: st(9) - .1, draw: (lt, t) => { const sh = Math.sin(t * 60) * 6, ck = W(9, 'clicked'), away = t >= ck ? eo((t - ck) / .5) : 0;
      const tail = END - .35, tr = mash(st(9), tail).filter(([tt]) => tt < tail).concat([[tail, PRESS_DN]]);   // last frames ease into the opening pose for a seamless loop
      return glassWall(t, 1) + X.personAt(t, 470, 760, .98, MAYA, { expr: [[0, 'panicked'], [tail, 'shocked']], pose: tr, legs: false }) + X.deskTop(1560, '#262a35') + consoleOff(540, 1290, 1.05, 0, 1, t < tail ? sh : 0) +
        claw(1300, 620, 760 + away * 500, 1030 + away * -200, away > 0 ? .8 : 0) + (t >= ck && t < ck + .35 ? X.burst(t, 540, 1210, 140, 260, 12, AMBER, 12) : ''); }, push: false },
  ] };
})();
