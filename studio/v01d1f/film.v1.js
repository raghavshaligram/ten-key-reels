// Short 1 (Dev & Kip) drawn in the flat illustrated style: the same script and voices, a drawn scene per line,
// Dev and Kip as flat 2D characters with expressions and lip sync. Numbers from the real run / the site's score guide.
(() => {
  const C = { navy: '#1b1450', indigo: '#2d1b8f', purple: '#5a2be0', violet: '#7b3ff2', teal: '#19c2b8', green: '#2bd46a', lime: '#b6f03c',
    yellow: '#ffd23f', orange: '#ff8a3d', pink: '#ff4fa3', red: '#ff4757', white: '#ffffff', cream: '#fff4df', ink: '#140c36',
    skin: '#b97a52', skinS: '#9a5f3c', hair: '#2a1a14', hood: '#1f8f93', hoodS: '#16706f', kip: '#ff7a45', kipS: '#d9542a' };
  const st = (i) => LINE(i).start, en = (i) => LINE(i).end;
  const BLUR = `<defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter></defs>`;
  const bg = (id, a, b) => `<defs><radialGradient id="${id}" cx="50%" cy="40%" r="78%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#${id})"/>`;
  const glow = (x, y, r, c, o = .5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}" filter="url(#blur)"/>`;
  const sc = (x, y, k, inner, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${Math.max(0.0001, k)})">${inner}</g>`;
  const blink = (t, off = 0) => ((t + off) % 3.4) < 0.12;
  const NUMS = ['943472', '66111', '3677', '62609', '18576', '96484', '8.59', '81.82', '50552.90', '96648', '22382.68', '495499'];

  // ── Dev, flat: big head, expressive brows, mouth driven by his voice ──
  // mood: neutral | panicked | surprised | skeptical | curious | cocky | shocked | nervous | hopeful | determined
  function dev(t, mood = 'neutral', look = 0) {
    const a = AMP('Dev', t), tk = SPEAKER(t) === 'Dev', bob = Math.sin(t * 2.2) * 6 + (tk ? Math.sin(t * 9) * a * 6 : 0);
    const brow = { panicked: [-14, 16], surprised: [-26, 0], skeptical: [-4, -14], curious: [-12, 6], cocky: [4, -10], shocked: [-30, 0], nervous: [-8, 14], hopeful: [-16, 10], determined: [10, -16], neutral: [0, 0] }[mood] || [0, 0];
    const eyeH = mood === 'surprised' || mood === 'shocked' ? 70 : mood === 'cocky' ? 34 : mood === 'determined' ? 44 : 56;
    const bl = blink(t, .7) ? 6 : eyeH;
    let o = `<g transform="translate(0,${bob})">`;
    // body: hoodie and shoulders
    o += `<path d="M120 1500 Q140 1180 380 1120 L700 1120 Q940 1180 960 1500 Z" fill="${C.hood}"/><path d="M380 1120 Q540 1250 700 1120 L660 1110 Q540 1190 420 1110 Z" fill="${C.hoodS}"/>
      <path d="M470 1190 L462 1320 M610 1190 L618 1320" stroke="#f3ead8" stroke-width="12" stroke-linecap="round"/><path d="M300 1500 L320 1300 M780 1500 L760 1300" stroke="${C.hoodS}" stroke-width="10" opacity=".7"/>`;
    o += `<rect x="470" y="1040" width="140" height="110" rx="30" fill="${C.skinS}"/>`;
    // head
    o += `<circle cx="345" cy="800" r="46" fill="${C.skin}"/><circle cx="735" cy="800" r="46" fill="${C.skin}"/>
      <rect x="350" y="560" width="380" height="520" rx="190" fill="${C.skin}"/><rect x="350" y="560" width="190" height="520" rx="150" fill="#fff" opacity=".05"/>`;
    // short beard around the jaw (mouth stays visible above it)
    o += `<path d="M362 860 Q372 1040 540 1086 Q708 1040 718 860 Q700 990 620 1010 Q540 1028 460 1010 Q380 990 362 860Z" fill="${C.hair}" opacity=".88"/>`;
    // hair
    o += `<path d="M344 760 Q330 560 520 532 Q700 520 740 640 Q752 700 736 770 Q700 650 600 640 Q560 610 520 650 Q440 610 380 690 Q360 720 344 760Z" fill="${C.hair}"/><path d="M500 540 Q560 470 640 520 Q580 520 560 560Z" fill="${C.hair}"/>`;
    // brows, eyes, nose, cheeks
    o += `<rect x="408" y="${700 + brow[0]}" width="90" height="22" rx="11" fill="${C.hair}" transform="rotate(${brow[1]} 453 ${711 + brow[0]})"/><rect x="582" y="${700 + brow[0]}" width="90" height="22" rx="11" fill="${C.hair}" transform="rotate(${-brow[1]} 627 ${711 + brow[0]})"/>`;
    for (const x of [453, 627]) o += `<ellipse cx="${x}" cy="790" rx="34" ry="${bl / 2 + 4}" fill="#fff"/>` + (bl > 10 ? `<circle cx="${x + look * 10}" cy="${794}" r="${mood === 'shocked' ? 13 : 18}" fill="${C.ink}"/><circle cx="${x + look * 10 + 6}" cy="788" r="5" fill="#fff"/>` : '');
    o += `<path d="M528 820 Q540 870 520 888 Q540 900 560 888" fill="none" stroke="${C.skinS}" stroke-width="10" stroke-linecap="round"/>`;
    o += `<ellipse cx="410" cy="890" rx="36" ry="20" fill="#e06a5a" opacity=".35"/><ellipse cx="670" cy="890" rx="36" ry="20" fill="#e06a5a" opacity=".35"/>`;
    // mouth: a line when quiet, an open mouth with teeth and tongue when talking
    const open = tk ? Math.min(1, a * 1.25) : 0, mw = 70 - open * 14, mh = 6 + open * 62;
    if (open < .08) o += mood === 'nervous' || mood === 'shocked' ? `<ellipse cx="540" cy="955" rx="26" ry="${mood === 'shocked' ? 26 : 10}" fill="#4a1616"/>` : `<path d="M${540 - 44} 950 Q540 ${mood === 'skeptical' ? 950 : 982} ${540 + 44} ${mood === 'skeptical' ? 938 : 950}" fill="none" stroke="#4a1616" stroke-width="10" stroke-linecap="round"/>`;
    else o += `<path d="M${540 - mw} 945 Q540 ${945 + mh * 1.6} ${540 + mw} 945 Z" fill="#4a1616"/><path d="M${540 - mw + 10} 947 L${540 + mw - 10} 947 L${540 + mw - 18} 962 L${540 - mw + 18} 962Z" fill="#fff"/><ellipse cx="540" cy="${945 + mh * .9}" rx="${mw * .55}" ry="${mh * .32}" fill="#e2626a"/>`;
    // hands for some moods
    const hand = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-55" y="-75" width="110" height="150" rx="50" fill="${C.skin}"/><rect x="-55" y="-75" width="110" height="150" rx="50" fill="none" stroke="${C.skinS}" stroke-width="6" opacity=".5"/></g>`;
    if (mood === 'panicked' || mood === 'shocked') o += hand(330, 930 + Math.sin(t * 7) * 8, -12) + hand(750, 930 + Math.cos(t * 7) * 8, 12);
    if (mood === 'skeptical' || mood === 'curious') o += hand(640, 1080, -20);
    if (mood === 'determined') o += hand(820, 900 + Math.sin(t * 4) * 10, 10);
    if (mood === 'cocky') o += `<path d="M180 1420 Q540 1300 900 1420 L900 1500 L180 1500Z" fill="${C.hoodS}"/>` + hand(330, 1360, 80) + hand(750, 1360, -80);
    return o + '</g>';
  }
  // ── Kip, flat: orange round robot, visor face, eyes, mouth bars driven by his voice, a ring ──
  function kip(t, mood = 'neutral') {
    const a = AMP('Kip', t), tk = SPEAKER(t) === 'Kip', fl = Math.sin(t * 1.8) * 14, tilt = Math.sin(t * 1.1) * 4;
    const happy = mood === 'happy' || mood === 'warm';
    let o = `<g transform="translate(0,${fl}) rotate(${tilt} 540 820)">`;
    o += `<ellipse cx="540" cy="820" rx="420" ry="110" fill="none" stroke="${C.cream}" stroke-width="12" transform="rotate(-14 540 820)" stroke-dasharray="1200 3000" stroke-dashoffset="${-t * 40}" opacity=".9"/>`;
    o += `<rect x="532" y="440" width="16" height="110" rx="8" fill="${C.kipS}"/><circle cx="540" cy="430" r="30" fill="${C.yellow}"/>`;
    o += `<circle cx="215" cy="820" r="55" fill="${C.kipS}"/><circle cx="865" cy="820" r="55" fill="${C.kipS}"/>`;
    o += `<circle cx="540" cy="820" r="320" fill="${C.kip}"/><circle cx="540" cy="820" r="320" fill="none" stroke="${C.kipS}" stroke-width="18"/><path d="M290 700 A300 300 0 0 1 560 510" stroke="#fff" stroke-width="26" fill="none" opacity=".25" stroke-linecap="round"/>`;
    o += `<rect x="330" y="680" width="420" height="300" rx="140" fill="#17121f"/><rect x="330" y="680" width="420" height="300" rx="140" fill="none" stroke="${C.kipS}" stroke-width="14"/>`;
    for (const x of [450, 630]) o += happy ? `<path d="M${x - 34} 800 Q${x} 750 ${x + 34} 800" stroke="#ffe0a3" stroke-width="20" fill="none" stroke-linecap="round"/>` : `<rect x="${x - 26}" y="${blink(t, 1.9) ? 790 : 752}" width="52" height="${blink(t, 1.9) ? 10 : 86}" rx="18" fill="#ffe0a3"/>`;
    for (let i = 0; i < 7; i++) { const h = tk ? 10 + (0.35 + Math.abs(Math.sin(t * 17 + i * 1.9))) * a * 70 : 8; o += `<rect x="${492 + i * 14}" y="${915 - h / 2}" width="9" height="${h}" rx="4" fill="#ffe0a3"/>`; }
    o += `<ellipse cx="540" cy="820" rx="420" ry="110" fill="none" stroke="${C.cream}" stroke-width="12" transform="rotate(-14 540 820)" stroke-dasharray="0 1300 1500 3000" opacity=".9"/>`;
    return o + '</g>';
  }
  const kipSmall = (t, x = 860, y = 1260, k = .32, mood) => sc(x - 540 * k, y - 820 * k, k, kip(t, mood));
  const badge = (t, at, txt, col = C.pink) => sc(200, 300, pop(t, at), `<rect x="-130" y="-46" width="260" height="92" rx="46" fill="${col}"/><text y="18" font-size="48" text-anchor="middle" fill="#fff">${txt}</text>`, -4);
  const sticker = (x, y, t, at, txt, col, rot = -6, fs = 64) => t < at - .02 ? '' : sc(x, y, pop(t, at, .3), `<rect x="${-txt.length * fs * .34 - 30}" y="-${fs * .85}" width="${txt.length * fs * .68 + 60}" height="${fs * 1.7}" rx="22" fill="#000" opacity=".2" transform="translate(8,10)"/><rect x="${-txt.length * fs * .34 - 30}" y="-${fs * .85}" width="${txt.length * fs * .68 + 60}" height="${fs * 1.7}" rx="22" fill="${col}"/><text y="${fs * .35}" font-size="${fs}" text-anchor="middle" fill="#fff">${txt}</text>`, rot);
  const laptop = (img, inner = '', fx = .18, fw = .64) => `<g><path d="M170 1150 L910 1150 L990 1250 L90 1250Z" fill="#b9bfd1"/><rect x="90" y="1240" width="900" height="26" rx="13" fill="#8d93a8"/>
    <rect x="200" y="590" width="680" height="570" rx="30" fill="#232338"/><rect x="226" y="616" width="628" height="518" rx="8" fill="#fff"/>
    <svg x="226" y="616" width="628" height="518" viewBox="0 0 1000 825" preserveAspectRatio="xMidYMin slice"><image href="${img}" x="${-fx * 1000 / fw}" y="0" width="${1000 / fw}" preserveAspectRatio="xMinYMin meet"/></svg>${inner}</g>`;
  const slip = (x, y, w, h, num, fill = C.cream, ink = C.ink) => `<g transform="translate(${x},${y})"><rect x="6" y="8" width="${w}" height="${h}" rx="14" fill="#000" opacity=".22"/><rect width="${w}" height="${h}" rx="14" fill="${fill}"/><rect width="${w}" height="${h * .28}" rx="14" fill="#fff" opacity=".35"/><text x="${w / 2}" y="${h * .66}" font-family="Mono" font-size="${h * .4}" text-anchor="middle" fill="${ink}">${num}</text></g>`;
  const keypad = (t, lit = {}) => { let o = `<rect x="200" y="560" width="680" height="900" rx="60" fill="#2c2f45"/><rect x="200" y="560" width="680" height="900" rx="60" fill="none" stroke="#1d1f30" stroke-width="16"/>`;
    [['7', 0, 0], ['8', 1, 0], ['9', 2, 0], ['4', 0, 1], ['5', 1, 1], ['6', 2, 1], ['1', 0, 2], ['2', 1, 2], ['3', 2, 2], ['0', 0, 3], ['.', 1, 3], ['⏎', 2, 3]].forEach(([k, c, r]) => {
      const on = lit[k], x = 250 + c * 200, y = 610 + r * 205; o += `<rect x="${x}" y="${y + 14}" width="180" height="180" rx="32" fill="#14152a"/><rect x="${x}" y="${y + (on ? 12 : 0)}" width="180" height="180" rx="32" fill="${on || (k === '⏎' ? C.yellow : '#f3efe6')}"/><text x="${x + 90}" y="${y + 120 + (on ? 12 : 0)}" font-size="96" text-anchor="middle" fill="${C.ink}">${k}</text>`; });
    return o; };
  const devScene = (at, mood, b1, b2, extra = () => '') => ({ at, draw: (lt, t) => BLUR + bg('d' + Math.round(at * 10), b1, b2) + glow(540, 760, 380, '#fff', .12) + extra(lt, t) + dev(t, mood) });
  const kipScene = (at, mood, b1, b2) => ({ at, draw: (lt, t) => BLUR + bg('k' + Math.round(at * 10), b1, b2) + glow(540, 820, 400, C.orange, .25) + kip(t, mood) });

  window.FILM = {
    keywords: ['10-key', 'free', 'sign-up', 'enter', 'slip', '4%', 'net', 'kph', 'accuracy', '9,540', '95.7%', 'pass', '10,000', '95%', 'close', 'tonight', 'friday', '10keytypingtest.com'],
    capY: () => 1520,
    scenes: [
      devScene(0, 'panicked', '#a3593a', '#4a2414'),
      // "a 10-key test. What even IS that?" a keypad with question marks
      { at: W(0, '10-key') - 0.2, draw: (lt, t) => { let o = BLUR + bg('q', '#6b4bff', '#24106e') + glow(540, 1000, 400, C.pink, .3) + sc(540, 1010, .82, `<g transform="translate(-540,-1010)">${keypad(t)}</g>`, -6);
        for (let i = 0; i < 5; i++) { const k = pop(lt, .15 + i * .18); o += sc(170 + i * 185, 440 + (i % 2) * 120 + Math.sin(t * 3 + i) * 14, k, `<circle r="70" fill="${[C.yellow, C.pink, C.lime, C.teal, C.orange][i]}"/><text y="34" font-size="96" text-anchor="middle" fill="${C.ink}">?</text>`, (i - 2) * 8); } return o; } },
      kipScene(st(1) - .15, 'happy', '#ffb070', '#c4471c'),
      devScene(st(2) - .15, 'surprised', '#2fb3c9', '#0c4a6e'),
      // "Three steps. Watch." both of them, three numbers pop
      { at: st(3) - .15, draw: (lt, t) => { let o = BLUR + bg('three', '#ff9ec7', '#a3246a') + glow(540, 700, 420, '#fff', .2);
        o += sc(300, 1250, .6, `<g transform="translate(-540,-900)">${dev(t, 'curious', 1)}</g>`) + sc(790, 1020, .55, `<g transform="translate(-540,-820)">${kip(t, 'happy')}</g>`);
        [1, 2, 3].forEach((n, i) => { o += sc(250 + i * 290, 420, pop(t, W(3, 'three') + i * .22), `<circle r="105" fill="${[C.yellow, C.lime, C.teal][i]}"/><circle r="105" fill="none" stroke="${C.ink}" stroke-width="10"/><text y="48" font-size="136" text-anchor="middle" fill="${C.ink}">${n}</text>`); });
        return o; } },
      // Step one: the site on a laptop, FREE, NO SIGN-UP
      { at: st(4) - .2, draw: (lt, t) => { const u = '10keytypingtest.com', n = Math.round(cl((t - W(4, 'open')) / .8) * u.length);
        let o = BLUR + bg('s1', '#7b5cff', '#2a157a') + glow(540, 860, 420, C.teal, .3) + badge(t, st(4) - .1, 'STEP 1');
        o += laptop(ASSET.home, `<rect x="250" y="520" width="580" height="60" rx="30" fill="#fff"/><text x="540" y="562" font-family="Mono" font-size="34" text-anchor="middle" fill="${C.ink}">${u.slice(0, n)}${Math.sin(t * 8) > 0 ? '|' : ''}</text>`);
        o += sticker(780, 1350, t, W(4, 'free'), 'FREE', C.green, -8) + sticker(330, 1390, t, W(4, 'sign-up'), 'NO SIGN-UP', C.pink, 5, 54);
        return o + kipSmall(t, 900, 470, .22, 'neutral'); } },
      devScene(st(5) - .15, 'skeptical', '#3fd08a', '#0d6b45'),
      // Step two: a number comes up, keys press, Enter, the next one
      { at: st(6) - .2, draw: (lt, t) => { const typ = W(6, 'type'), ent = W(6, 'enter'), nx = W(6, 'next');
        const digits = '943472', ki = Math.floor(cl((t - typ) / 1.1) * 6), lit = {};
        if (t >= typ && t < typ + 1.2) lit[digits[Math.min(5, ki)]] = C.lime; if (t >= ent && t < ent + .5) lit['⏎'] = C.green;
        let o = BLUR + bg('s2', '#ffe66b', '#ffae2e') + glow(540, 900, 400, '#fff', .4) + badge(t, st(6) - .1, 'STEP 2', C.purple);
        o += sc(540, 1150, .72, `<g transform="translate(-540,-1010)">${keypad(t, lit)}</g>`);
        const num = t >= nx ? '66111' : '943472', k = pop(t, t >= nx ? nx : W(6, 'number') - .1), slide = t >= nx ? 0 : (t >= ent + .2 ? -eo((t - ent - .2) / .3) * 900 : 0);
        o += sc(540 + slide, 470, k, `<rect x="-300" y="-90" width="600" height="180" rx="34" fill="${C.ink}"/><text y="42" font-family="Mono" font-size="120" text-anchor="middle" fill="#fff">${num}</text>`);
        o += `<rect x="290" y="600" width="500" height="80" rx="20" fill="#fff" opacity="${t >= typ ? 1 : 0}"/><text x="540" y="656" font-family="Mono" font-size="56" text-anchor="middle" fill="${C.ink}" opacity="${t >= typ ? 1 : 0}">${t >= nx ? '' : digits.slice(0, t >= typ ? ki + 1 : 0)}</text>`;
        return o + kipSmall(t, 920, 1680, .2, 'neutral'); } },
      devScene(st(7) - .15, 'curious', '#ff9a8b', '#b23b5a'),
      // "One minute. Some employers use three. The listing will say."
      { at: st(8) - .15, draw: (lt, t) => { const secs = Math.max(0, 60 - Math.floor(lt * 1.5)), a = (60 - secs) / 60 * Math.PI * 2;
        let o = BLUR + bg('tm', '#1fd0c9', '#0b5a78') + glow(540, 760, 380, '#fff', .25);
        o += `<rect x="500" y="330" width="80" height="70" rx="16" fill="${C.red}"/><circle cx="552" cy="790" r="360" fill="#000" opacity=".2"/><circle cx="540" cy="770" r="360" fill="${C.cream}" stroke="${C.ink}" stroke-width="20"/>`;
        if (a > 0) o += `<path d="M540 770 L540 440 A330 330 0 ${a > Math.PI ? 1 : 0} 1 ${540 + 330 * Math.sin(a)} ${770 - 330 * Math.cos(a)}Z" fill="${C.yellow}"/>`;
        o += `<text x="540" y="820" font-family="Mono" font-size="150" text-anchor="middle" fill="${C.ink}">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</text>`;
        if (t >= W(8, 'three')) { o += sticker(330, 1250, t, W(8, 'three') - .1, '1 MIN', C.green, -5, 70) + sticker(750, 1250, t, W(8, 'three'), '3 MIN', C.red, 5, 70); }
        if (t >= W(8, 'listing')) o += sc(540, 980, pop(t, W(8, 'listing')), `<rect x="-260" y="-150" width="520" height="300" rx="20" fill="#fff"/><rect x="-220" y="-110" width="300" height="30" rx="10" fill="${C.ink}"/><rect x="-220" y="-56" width="440" height="20" rx="10" fill="#d8d3ea"/><rect x="-220" y="-20" width="400" height="20" rx="10" fill="#d8d3ea"/><rect x="-230" y="22" width="460" height="64" rx="14" fill="${C.yellow}"/><text x="0" y="68" font-size="40" text-anchor="middle" fill="${C.ink}">10-key test: ? min</text>`, 4);
        return o; } },
      devScene(st(9) - .15, 'cocky', '#9b7bff', '#3a1f9a'),
      // "Watch this slip. One wrong entry cost this run more than 4%."
      { at: st(10) - .15, draw: (lt, t) => { const sl = W(10, 'slip'), p4 = W(10, '4%');
        let o = BLUR + bg('sl', '#3a2a8f', '#0f0a33') + glow(540, 780, 420, C.violet, .4);
        NUMS.forEach((n, i) => { const c = i % 3, r = Math.floor(i / 3), red = i === 11 && t >= sl; o += `<g opacity="${eo((lt - i * .04) / .3)}">${slip(110 + c * 290, 380 + r * 150, 270, 118, n, red ? C.red : C.cream, red ? '#fff' : C.ink)}</g>`;
          if (red) o += sc(400 + c * 290 - 20, 380 + r * 150, pop(t, sl + .1), `<circle r="40" fill="#fff"/><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="${C.red}" stroke-width="10" stroke-linecap="round"/>`); });
        const acc = t >= p4 ? '95.7%' : '100%';
        o += sc(540, 1130, pop(t, sl + .3), `<rect x="-300" y="-100" width="600" height="200" rx="40" fill="#fff"/><text y="-28" font-size="40" text-anchor="middle" fill="#7a72a8">ACCURACY</text><text y="70" font-size="110" text-anchor="middle" fill="${t >= p4 ? C.red : C.ink}">${acc}</text>`);
        if (t >= p4) o += sticker(800, 1290, t, p4 + .1, '−4.3%', C.red, 8, 60);
        return o + kipSmall(t, 160, 1700, .2, 'neutral'); } },
      devScene(st(11) - .15, 'shocked', '#ff6b6b', '#8a1f3a'),
      // Step three: two numbers decide it
      { at: st(12) - .2, draw: (lt, t) => { let o = BLUR + bg('s3', '#5a2be0', '#1b0f5a') + glow(540, 860, 420, C.pink, .3) + badge(t, st(12) - .1, 'STEP 3', C.orange);
        o += sc(540, 700, pop(t, W(12, 'net')), `<rect x="-380" y="-140" width="760" height="280" rx="50" fill="${C.yellow}"/><text y="-30" font-size="52" text-anchor="middle" fill="${C.ink}">NET KPH</text><text y="90" font-size="120" text-anchor="middle" fill="${C.ink}">speed</text>`, -3);
        o += sc(540, 1080, pop(t, W(12, 'accuracy')), `<rect x="-380" y="-140" width="760" height="280" rx="50" fill="${C.lime}"/><text y="-30" font-size="52" text-anchor="middle" fill="${C.ink}">ACCURACY</text><text y="90" font-size="120" text-anchor="middle" fill="${C.ink}">right</text>`, 3);
        return o + kipSmall(t, 900, 1700, .2, 'neutral'); } },
      devScene(st(13) - .15, 'nervous', '#ffb86b', '#b24a1c'),
      // "9,540. 95.7%." the real result on the laptop, the two numbers pop
      { at: st(14) - .15, draw: (lt, t) => { let o = BLUR + bg('rs', '#2bd46a', '#0b6b3a') + glow(540, 860, 420, '#fff', .25);
        o += laptop(ASSET.result, '', .08, .84);
        o += sticker(320, 1360, t, W(14, '9,540'), '9,540', C.yellow, -6, 88) + sticker(770, 1400, t, W(14, '95.7%'), '95.7%', C.purple, 6, 88);
        return o; } },
      devScene(st(15) - .15, 'hopeful', '#7fd4ff', '#2a5bd0'),
      // "A common pass mark is 10,000 at 95%. So, close."
      { at: st(16) - .15, draw: (lt, t) => { const rise = eio((lt - .3) / 1.4), y0 = 1340, H = 700 * .954 * rise, close = t >= W(16, 'close');
        let o = BLUR + bg('pm', '#1fb7c9', '#0b3f73') + glow(540, 760, 320, '#7ff0ff', .3) + `<rect y="${y0}" width="1080" height="600" fill="#0a2f57"/>`;
        o += `<line x1="110" y1="${y0 - 700}" x2="970" y2="${y0 - 700}" stroke="${C.yellow}" stroke-width="12" stroke-dasharray="36 22"/>` + sc(760, y0 - 770, pop(t, W(16, 'mark')), `<rect x="-230" y="-40" width="460" height="80" rx="40" fill="${C.yellow}"/><text y="18" font-size="46" text-anchor="middle" fill="${C.ink}">PASS 10,000 · 95%</text>`);
        o += `<rect x="330" y="${y0 - H}" width="240" height="${H}" rx="26" fill="${close ? C.orange : C.lime}"/><rect x="330" y="${y0 - H}" width="80" height="${H}" rx="26" fill="#fff" opacity=".22"/>`;
        if (rise > .97) o += `<text x="450" y="${y0 - H + 90}" font-size="64" text-anchor="middle" fill="#fff">9,540</text>`;
        if (close) o += sticker(720, y0 - 560, t, W(16, 'close'), '460 TO GO', C.pink, 6, 58);
        return o + kipSmall(t, 860, 1080, .3, 'neutral'); } },
      // "Then I'm practising TONIGHT." night window behind Dev
      devScene(st(17) - .15, 'determined', '#3b2a8f', '#0d0830', (lt, t) => { let o = `<rect x="140" y="250" width="800" height="560" rx="30" fill="#1a1450" stroke="#6a5acd" stroke-width="18"/><circle cx="760" cy="380" r="70" fill="#fff4c2"/><circle cx="790" cy="360" r="62" fill="#1a1450"/>`;
        for (let i = 0; i < 14; i++) o += `<circle cx="${180 + rnd(i) * 720}" cy="${290 + rnd(i + 5) * 480}" r="${3 + rnd(i + 2) * 4}" fill="#fff" opacity="${.4 + .5 * Math.abs(Math.sin(t * 2 + i))}"/>`; return o; }),
      // "Take one timed test a day. Your interview's on Friday."
      { at: st(18) - .15, draw: (lt, t) => { let o = BLUR + bg('wk', '#ff9ec7', '#7b2a8f') + glow(540, 800, 420, '#fff', .2);
        const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
        days.forEach((d, i) => { const x = 110 + i * 176, k = pop(lt, .1 + i * .12), done = lt > .9 + i * .3 && i < 4, fri = i === 4;
          o += sc(x + 75, 720, k, `<rect x="-75" y="-140" width="150" height="280" rx="26" fill="${fri ? C.yellow : '#fff'}"/><rect x="-75" y="-140" width="150" height="70" rx="26" fill="${fri ? C.orange : C.purple}"/><text y="-90" font-size="40" text-anchor="middle" fill="#fff">${d}</text>` +
            (done ? `<path d="M-38 20 L-10 50 L42 -14" stroke="${C.green}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : '') +
            (fri && t >= W(18, 'friday') ? `<text y="40" font-size="70" text-anchor="middle" fill="${C.ink}">★</text>` : '')); });
        if (t >= W(18, 'friday')) o += sticker(540, 1020, t, W(18, 'friday'), 'INTERVIEW', C.orange, -4, 60);
        if (lt > 3.6) o += sc(540, 1300, pop(lt, 3.6), `<rect x="-330" y="-60" width="660" height="120" rx="60" fill="${C.ink}"/><text y="18" font-family="Mono" font-size="46" text-anchor="middle" fill="${C.yellow}">10keytypingtest.com</text>`);
        return o + kipSmall(t, 860, 1720, .26, 'happy'); } },
    ],
  };
})();
