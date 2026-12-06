// Flat explainer sample: Short 2 ("the pass mark"), first four lines. Numbers from the site's score guide.
(() => {
  const C = { navy: '#1b1450', indigo: '#2d1b8f', purple: '#5a2be0', violet: '#7b3ff2', teal: '#19c2b8', green: '#2bd46a', lime: '#b6f03c',
    yellow: '#ffd23f', orange: '#ff8a3d', pink: '#ff4fa3', red: '#ff4757', white: '#ffffff', cream: '#fff4df', ink: '#140c36' };
  const bg = (id, a, b) => `<defs><radialGradient id="${id}" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#${id})"/>`;
  const glow = (x, y, r, c, o = .5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}" filter="url(#blur)"/>`;
  const BLUR = `<defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter></defs>`;
  const sc = (x, y, k, inner) => `<g transform="translate(${x},${y}) scale(${Math.max(0.0001, k)})">${inner}</g>`;
  // a little original person: round head, rounded body, no face details beyond eyes
  const person = (x, y, k, col, mood = 'ok', lt = 0) => sc(x, y, k, `<ellipse cx="0" cy="8" rx="60" ry="14" fill="#000" opacity=".25"/>
    <rect x="-22" y="-70" width="16" height="78" rx="8" fill="#2a2350"/><rect x="6" y="-70" width="16" height="78" rx="8" fill="#2a2350"/>
    <rect x="-46" y="-190" width="92" height="130" rx="40" fill="${col}"/><rect x="-46" y="-190" width="46" height="130" rx="40" fill="#fff" opacity=".12"/>
    <circle cx="0" cy="-240" r="52" fill="#ffc9a0"/><path d="M-54 -250 Q-50 -305 0 -300 Q50 -305 54 -250 Q40 -275 0 -272 Q-40 -275 -54 -250Z" fill="#3a2418"/>
    <circle cx="-18" cy="-238" r="7" fill="${C.ink}"/><circle cx="18" cy="-238" r="7" fill="${C.ink}"/>
    ${mood === 'sad' ? `<path d="M-16 -208 Q0 -220 16 -208" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<path d="M-16 -214 Q0 -200 16 -214" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`}`);
  const slip = (x, y, w, h, num, fill = C.cream, ink = C.ink) => `<g transform="translate(${x},${y})"><rect x="6" y="8" width="${w}" height="${h}" rx="14" fill="#000" opacity=".22"/><rect width="${w}" height="${h}" rx="14" fill="${fill}"/>
    <rect width="${w}" height="${h * .28}" rx="14" fill="#fff" opacity=".35"/><text x="${w / 2}" y="${h * .66}" font-family="Mono" font-size="${h * .42}" text-anchor="middle" fill="${ink}">${num}</text></g>`;
  const NUMS = ['943472', '6611190', '3677012', '6260918', '1857640', '9648421', '8590237', '5049920', '2238168', '7126726', '4873301', '6061174', '1952283', '3305776', '8817402', '2740659', '5513098', '9028447', '6639015', '1184562', '7402891'];

  window.FILM = { scenes: [
    // 1. "Most employer 10-key tests want 10,000 KPH." an office on a floating island, a counter rolls up to 10,000
    { at: 0, draw(lt) {
      const tw = W(0, 'want'), n = Math.round(10000 * eio((lt - tw) / 0.9)); const s = n.toLocaleString('en-US');
      let o = BLUR + bg('g1', '#4b2fd0', '#1b1450') + glow(540, 1000, 380, C.violet, .55);
      for (let i = 0; i < 26; i++) o += `<circle cx="${rnd(i) * 1080}" cy="${rnd(i + 40) * 1300}" r="${2 + rnd(i + 9) * 4}" fill="#fff" opacity="${.25 + .4 * Math.abs(Math.sin(lt * 1.5 + i))}"/>`;
      const fl = Math.sin(lt * 1.2) * 10;
      o += `<g transform="translate(540,1150) scale(1.35) translate(-540,-1130) translate(0,${fl})"><path d="M190 1130 L540 980 L890 1130 L540 1280Z" fill="${C.green}"/><path d="M190 1130 L540 1280 L540 1340 L190 1190Z" fill="#169c4c"/><path d="M890 1130 L540 1280 L540 1340 L890 1190Z" fill="#0f7a3a"/>`;
      // two towers (isometric boxes) with lit windows
      const tower = (x, y, w, h, top, l, r) => { let g = `<path d="M${x} ${y} L${x + w} ${y - w * .43} L${x + 2 * w} ${y} L${x + w} ${y + w * .43}Z" fill="${top}"/><path d="M${x} ${y} L${x + w} ${y + w * .43} L${x + w} ${y + w * .43 + h} L${x} ${y + h}Z" fill="${l}"/><path d="M${x + 2 * w} ${y} L${x + w} ${y + w * .43} L${x + w} ${y + w * .43 + h} L${x + 2 * w} ${y + h}Z" fill="${r}"/>`;
        for (let r2 = 0; r2 < h / 60 - 1; r2++) for (let c2 = 0; c2 < 2; c2++) { const lit = rnd(r2 * 7 + c2 + x) > .35; g += `<path d="M${x + 18 + c2 * w * .45} ${y + 40 + r2 * 60 + c2 * w * .2} l${w * .3} ${w * .13} v26 l${-w * .3} ${-w * .13}Z" fill="${lit ? C.yellow : '#3b2a7a'}" opacity="${lit ? .95 : .7}"/>`; }
        return g; };
      o += tower(380, 860, 110, 300, '#ff7ac0', C.pink, '#c92a7e') + tower(560, 940, 90, 220, '#a98bff', C.violet, '#5520c9') + '</g>';
      const k = pop(lt, tw - 0.15);
      o += sc(540, 470, k, `<rect x="-330" y="-110" width="660" height="220" rx="40" fill="#8a3a1c"/><rect x="-310" y="-92" width="620" height="184" rx="30" fill="${C.cream}"/>
        ${[...s.padStart(6, ' ')].map((ch, i) => `<rect x="${-290 + i * 98}" y="-74" width="86" height="148" rx="14" fill="#fff" stroke="#c9b89a" stroke-width="4"/><text x="${-247 + i * 98}" y="40" font-size="104" text-anchor="middle" fill="#8a3a1c">${ch === ' ' ? '' : ch}</text>`).join('')}`);
      const kk = pop(lt, W(0, 'kph') - 0.1); o += sc(540, 640, kk, `<rect x="-120" y="-44" width="240" height="88" rx="44" fill="${C.yellow}"/><text y="22" font-size="58" text-anchor="middle" fill="${C.ink}">KPH</text>`);
      return o; } },
    // 2. "Miss the pass mark and you fail." a bar climbs, stops under the 10,000 line, a red X
    { at: W(0, 'miss') - 0.25, draw(lt, t) {
      const base = W(0, 'miss') - 0.25, rise = eio((lt - 0.2) / 1.2), fail = t >= W(0, 'fail');
      let o = BLUR + bg('g2', '#1fb7c9', '#0b3f73') + glow(540, 760, 300, '#7ff0ff', .3);
      o += `<rect x="0" y="1300" width="1080" height="620" fill="#0a2f57"/>`;
      const H = 640 * 0.954 * rise, y0 = 1300;   // 9,540 of 10,000, the real run
      o += `<line x1="120" y1="${y0 - 640}" x2="960" y2="${y0 - 640}" stroke="${C.yellow}" stroke-width="10" stroke-dasharray="34 20"/><rect x="640" y="${y0 - 712}" width="320" height="56" rx="28" fill="${C.yellow}"/><text x="800" y="${y0 - 672}" font-size="34" text-anchor="middle" fill="${C.ink}">PASS MARK 10,000</text>`;
      o += `<rect x="380" y="${y0 - H}" width="200" height="${H}" rx="22" fill="${fail ? C.red : C.lime}"/><rect x="380" y="${y0 - H}" width="70" height="${H}" rx="22" fill="#fff" opacity=".22"/>`;
      if (rise > .98) o += `<text x="480" y="${y0 - H + 80}" font-size="52" text-anchor="middle" fill="#fff">9,540</text>`;
      o += person(720, 1300, 1, C.orange, fail ? 'sad' : 'ok');
      if (fail) o += sc(480, y0 - 820, pop(t, W(0, 'fail')), `<circle r="96" fill="${C.red}"/><path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke="#fff" stroke-width="26" stroke-linecap="round"/>`);
      return o; } },
    // 3. "10,000 an hour is about 167 keystrokes a minute." a clock, keys raining in, the count
    { at: LINE(1).start - 0.15, draw(lt, t) {
      let o = BLUR + bg('g3', '#ffe66b', '#ffb52e') + glow(540, 760, 320, '#fff', .45);
      const a = lt * 2.2; o += `<circle cx="546" cy="776" r="300" fill="#000" opacity=".12"/><circle cx="540" cy="760" r="300" fill="${C.cream}" stroke="${C.ink}" stroke-width="16"/>`;
      for (let i = 0; i < 12; i++) o += `<rect x="532" y="490" width="16" height="${i % 3 ? 26 : 44}" rx="8" fill="${C.ink}" transform="rotate(${i * 30} 540 760)"/>`;
      o += `<path d="M540 760 L540 500 A260 260 0 ${(a % (Math.PI * 2)) > Math.PI ? 1 : 0} 1 ${540 + 260 * Math.sin(a % (Math.PI * 2))} ${760 - 260 * Math.cos(a % (Math.PI * 2))}Z" fill="${C.orange}" opacity=".35"/>`;
      o += `<line x1="540" y1="760" x2="${540 + 230 * Math.sin(a)}" y2="${760 - 230 * Math.cos(a)}" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/><circle cx="540" cy="760" r="20" fill="${C.ink}"/>`;
      // keycaps falling
      const n = Math.min(40, Math.floor(lt * 9));
      for (let i = 0; i < n; i++) { const t0 = i / 9, d = lt - t0, x = 120 + rnd(i) * 840, y = Math.min(1290 - rnd(i + 3) * 60, 200 + d * d * 900), r = (rnd(i + 5) - .5) * 60;
        o += `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-34" y="-30" width="68" height="64" rx="12" fill="#6a4a00" opacity=".35"/><rect x="-34" y="-36" width="68" height="62" rx="12" fill="#fff"/><text y="10" font-size="34" text-anchor="middle" fill="${C.ink}">${Math.floor(rnd(i + 7) * 10)}</text></g>`; }
      const k = pop(t, W(1, '167') - 0.1); const c = Math.round(167 * eio((t - W(1, '167')) / 0.8));
      o += sc(540, 1130, k, `<rect x="-250" y="-80" width="500" height="160" rx="40" fill="${C.ink}"/><text y="34" font-size="100" text-anchor="middle" fill="${C.yellow}">${c}<tspan font-size="46" fill="#fff"> / min</tspan></text>`);
      return o; } },
    // 4. "Roughly 21 seven-digit entries." 21 slips drop into a grid
    { at: W(1, 'roughly') - 0.2, draw(lt, t) {
      let o = BLUR + bg('g4', '#38d97a', '#0c7a3e') + glow(540, 900, 380, '#c9ffd9', .3);
      const t0 = W(1, 'roughly') - 0.2;
      for (let i = 0; i < 21; i++) { const c = i % 3, r = Math.floor(i / 3), at = 0.15 + i * 0.07, k = eo((lt - at) / 0.35); if (k <= 0) continue;
        const x = 130 + c * 280, y = 330 + r * 140 - (1 - k) * 300; o += `<g opacity="${k}">${slip(x, y, 250, 110, NUMS[i])}</g>`; }
      const k = pop(t, W(1, '21')); o += sc(880, 280, k, `<circle r="92" fill="${C.yellow}"/><circle r="92" fill="none" stroke="${C.ink}" stroke-width="8"/><text y="32" font-size="96" text-anchor="middle" fill="${C.ink}">21</text>`);
      return o; } },
    // 5. "Most employers set a minimum accuracy, often 95%." a ring fills to 95%
    { at: LINE(2).start - 0.15, draw(lt, t) {
      let o = BLUR + bg('g5', '#8b4bff', '#2a0f7a') + glow(540, 820, 360, C.pink, .35);
      const f = 0.95 * eio((t - W(2, 'accuracy')) / 1.1), R = 260, a = f * Math.PI * 2;
      o += `<circle cx="540" cy="820" r="${R}" fill="none" stroke="#3a1a8f" stroke-width="90"/>`;
      if (f > 0) o += `<path d="M540 ${820 - R} A${R} ${R} 0 ${f > .5 ? 1 : 0} 1 ${540 + R * Math.sin(a)} ${820 - R * Math.cos(a)}" fill="none" stroke="${C.lime}" stroke-width="90" stroke-linecap="round"/>`;
      o += `<text x="540" y="860" font-size="${t >= W(2, '95%') ? 150 : 120}" text-anchor="middle" fill="#fff">${Math.round(f * 100)}%</text><text x="540" y="930" font-size="40" text-anchor="middle" fill="#cbb8ff">ACCURACY</text>`;
      o += sc(540, 1250, pop(t, W(2, 'minimum')), `<rect x="-210" y="-48" width="420" height="96" rx="48" fill="${C.pink}"/><text y="18" font-size="50" text-anchor="middle" fill="#fff">MINIMUM</text>`);
      return o; } },
    // 6. "That's no more than 1 wrong entry in 20." 20 slips, one turns red
    { at: LINE(3).start - 0.15, draw(lt, t) {
      let o = BLUR + bg('g6', '#2a1f6b', '#0c0826') + glow(540, 860, 360, '#5a3bff', .35);
      const bad = W(3, 'than') + 0.25;
      for (let i = 0; i < 20; i++) { const c = i % 4, r = Math.floor(i / 4), k = eo((lt - i * 0.03) / 0.3), x = 95 + c * 230, y = 420 + r * 170;
        const red = i === 13 && t >= bad; o += `<g opacity="${k}" transform="translate(${x + 100},${y + 50}) scale(${red ? 1 + .08 * Math.sin((t - bad) * 10) * Math.exp(-(t - bad) * 3) : 1}) translate(${-(x + 100)},${-(y + 50)})">${slip(x, y, 200, 100, NUMS[i].slice(0, 5), red ? C.red : C.cream, red ? '#fff' : C.ink)}</g>`;
        if (red) o += sc(x + 190, y, pop(t, bad), `<circle r="34" fill="#fff"/><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="${C.red}" stroke-width="9" stroke-linecap="round"/>`); }
      o += sc(540, 1340, pop(t, W(3, '1wrongentryin20') + 0.2), `<rect x="-200" y="-54" width="400" height="108" rx="54" fill="${C.yellow}"/><text y="22" font-size="62" text-anchor="middle" fill="${C.ink}">1 in 20</text>`);
      return o; } },
  ] };
})();
