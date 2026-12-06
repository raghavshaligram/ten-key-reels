// core.js — colour, shading, glow, chunky objects, type and motion helpers for the flat explainer style.
// Everything returns SVG strings for a 1080x1920 frame (or 1920x1080) and is a pure function of time.
// The engine provides: AMP(who,t), SPEAKER(t), W(line,word), LINE(i), ASSET, eo, eio, bk, pop, cl, rnd.
window.FX = window.FX || {};
(() => {
  const X = window.FX;

  // ── colour ───────────────────────────────────────────────────────────────────────────────────
  const hex = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
  const toHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  // the style's shading rule: shade = same hue, darker and a little warmer (never grey); light = towards warm white
  X.shade = (h, k = .18) => { const [r, g, b] = hex(h); return toHex(r * (1 - k) + 8 * k, g * (1 - k * 1.08), b * (1 - k * 1.2)); };
  X.light = (h, k = .2) => { const [r, g, b] = hex(h); return toHex(r + (255 - r) * k, g + (250 - g) * k, b + (235 - b) * k); };
  X.mix = (a, b, k) => { const A = hex(a), B = hex(b); return toHex(...A.map((v, i) => v + (B[i] - v) * k)); };

  // palette: muted warm bases for people and rooms, saturated accents for ideas, labels and glows
  X.P = {
    ink: '#2a1b12', paper: '#fdf1e0', paperLine: '#e3d3bd', cream: '#f6f1e4', creamS: '#d1c8b4', rust: '#c06a42', white: '#ffffff',
    // accents
    lime: '#b9f26a', pink: '#ff5aa0', orange: '#ff8a3d', red: '#ef4b4b', yel: '#ffd34d', cyan: '#33d1f0', green: '#58c46a', purple: '#6a3fb0', blue: '#3b82f6', teal: '#2fb5a8',
    neon: '#c8ff4d', neonB: '#4de1ff',
    // rooms
    wallA: '#7a4630', wallB: '#3a1d12', lampA: '#a9643f', lampB: '#8a4d2e', glowL: '#fff1cf', desk: '#f2c487', deskE: '#dd9d5a', deskL: '#a95f3a',
  };
  // skin tones (base); shade() gives the shadow side, shade(.32) the nose/ear inner
  X.SKIN = { porcelain: '#f8d9c0', peach: '#f5c39a', tan: '#e0a578', golden: '#c98b5a', brown: '#9c6440', deep: '#6e4128' };
  X.HAIR = { black: '#2a1a14', darkBrown: '#3d2416', brown: '#7a4a2a', auburn: '#9a4a24', blonde: '#e8c27a', grey: '#b9b2a8', purple: '#6a3fb0', pink: '#e07aa0' };
  // backdrop themes for idea/prop shots: [centre, edge, halo]
  X.THEME = {
    purple: ['#6d52ff', '#21106b', '#9b7bff'], blue: ['#5b4bff', '#1d0f66', '#7f9bff'], violet: ['#7a3fd0', '#1e0c4a', '#c08bff'], night: ['#2a2a8a', '#06062a', '#5a5aff'],
    teal: ['#3fc4c0', '#0f4f63', '#a9fff4'], orange: ['#ffb85c', '#c4541f', '#fff1b0'], pink: ['#ff7aa8', '#7b1f55', '#ffd0e4'], yellow: ['#fff36b', '#f2b51f', '#ffffff'],
    green: ['#5fd08a', '#145a3c', '#d4ffb0'], paper: ['#f6dcc0', '#d9a57c', '#fff4e0'], studio: ['#6a3fb0', '#2b1650', '#b07bff'], ocean: ['#2fb4ff', '#0a5bd0', '#9fe6ff'],
  };

  // ── basics ───────────────────────────────────────────────────────────────────────────────────
  let UID = 0; X.uid = () => 'fx' + (++UID);
  X.sc = (x, y, k, inner, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${Math.max(0.0001, k)})">${inner}</g>`;
  X.flip = (inner) => `<g transform="scale(-1,1)">${inner}</g>`;
  X.lerp = (a, b, k) => a + (b - a) * k;
  X.wave = (t, f = 1, a = 1, ph = 0) => Math.sin(t * f * Math.PI * 2 + ph) * a;
  // radial gradient fill; returns [defs, 'url(#id)']
  X.rad = (a, b, cx = 50, cy = 42, r = 75) => { const id = X.uid(); return [`<defs><radialGradient id="${id}" cx="${cx}%" cy="${cy}%" r="${r}%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>`, `url(#${id})`]; };
  X.lin = (a, b, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => { const id = X.uid(); return [`<defs><linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`, `url(#${id})`]; };
  X.bgRad = (a, b, cx = 50, cy = 42, r = 75, W = 1080, H = 1920) => { const [d, u] = X.rad(a, b, cx, cy, r); return d + `<rect width="${W}" height="${H}" fill="${u}"/>`; };
  X.bgLin = (a, b, W = 1080, H = 1920) => { const [d, u] = X.lin(a, b); return d + `<rect width="${W}" height="${H}" fill="${u}"/>`; };
  // soft glow disc: the halo behind every hero object
  X.halo = (x, y, r, c, o = .55) => { const id = X.uid(); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".55" stop-color="${c}" stop-opacity="${o * .35}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
  X.backdrop = (theme = 'purple', hx = 540, hy = 900, hr = 620, W = 1080, H = 1920) => { const [a, b, h] = X.THEME[theme] || X.THEME.purple; return X.bgRad(a, b, 50, 44, 74, W, H) + X.halo(hx, hy, hr, h, .45); };
  // neon: draw any svg twice, blurred underneath, for glowing figures (x-ray bodies, map coasts, hot spots)
  X.neon = (inner, c, blur = 14, o = .9) => { const id = X.uid(); return `<defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs><g filter="url(#${id})" opacity="${o}" style="color:${c}">${inner}</g>${inner}`; };

  // ── solid objects ────────────────────────────────────────────────────────────────────────────
  // chunky object = darker side face offset down-right + front face + soft top highlight strip
  X.box = (x, y, w, h, r, front, side = X.shade(front, .22), d = 26, hl = .18) => `<rect x="${x + d}" y="${y + d * .7}" width="${w}" height="${h}" rx="${r}" fill="${side}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${front}"/><rect x="${x + r * .5}" y="${y + 10}" width="${Math.max(0, w - r)}" height="${Math.min(26, h * .1)}" rx="12" fill="#fff" opacity="${hl}"/>`;
  // round object (ball, head of a lamp, bulb): base + shade crescent + highlight
  X.ball = (x, y, r, c, sh = X.shade(c, .22)) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x + r * .2} ${y - r * .98} A${r} ${r} 0 0 1 ${x + r * .2} ${y + r * .98} A${r * .8} ${r} 0 0 0 ${x + r * .2} ${y - r * .98}Z" fill="${sh}" opacity=".6"/><circle cx="${x - r * .35}" cy="${y - r * .38}" r="${r * .18}" fill="#fff" opacity=".5"/>`;
  // glass (bowl, beaker, window): translucent fill, rim, two highlight strokes
  X.glass = (x, y, w, h, rim = '#e8f4f6') => `<path d="M${x} ${y} L${x + w} ${y} L${x + w * .88} ${y + h} Q${x + w / 2} ${y + h * 1.08} ${x + w * .12} ${y + h}Z" fill="${rim}" opacity=".45"/><ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${h * .12}" fill="none" stroke="${rim}" stroke-width="12"/><path d="M${x + w * .14} ${y + h * .2} L${x + w * .2} ${y + h * .8}" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".55"/>`;
  X.shadow = (x, y, rx, o = .22) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .12}" fill="#000" opacity="${o}"/>`;
  X.screw = (x, y, r = 16, c = '#4e8f66', hi = '#b8e9c8') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * .55} ${y + r * .3} L${x + r * .55} ${y - r * .3}" stroke="${hi}" stroke-width="${r * .35}" stroke-linecap="round" opacity=".7"/>`;
  X.grille = (x, y, cols, rows, gap, r, c) => { let o = ''; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) o += `<circle cx="${x + j * gap}" cy="${y + i * gap}" r="${r}" fill="${c}"/>`; return o; };
  X.vents = (x, y, n, w, gap, c) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w}" height="${gap * .42}" rx="${gap * .21}" fill="${c}"/>`).join('');

  // ── type ─────────────────────────────────────────────────────────────────────────────────────
  // flat label with a pointer ('down'|'up'|'left'|'right'|'none'); slides 30px and fades in at `at`
  X.tag = (t, at, x, y, txt, col, fs = 50, dir = 'down') => { if (t < at - .02) return ''; const k = eo((t - at) / .28), w = txt.length * fs * .56 + 56, h = fs * 1.55;
    const tri = { down: `<path d="M-18 ${h / 2 - 2} L18 ${h / 2 - 2} L0 ${h / 2 + 22}Z"/>`, up: `<path d="M-18 ${-h / 2 + 2} L18 ${-h / 2 + 2} L0 ${-h / 2 - 22}Z"/>`, left: `<path d="M${-w / 2 + 2} -16 L${-w / 2 + 2} 16 L${-w / 2 - 22} 0Z"/>`, right: `<path d="M${w / 2 - 2} -16 L${w / 2 - 2} 16 L${w / 2 + 22} 0Z"/>` }[dir] || '';
    return `<g transform="translate(${x},${y + (1 - k) * 30})" opacity="${k}" fill="${col}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8"/>${tri}<text y="${fs * .36}" font-size="${fs}" text-anchor="middle" fill="#fff">${txt}</text></g>`; };
  X.title = (t, at, txt, col = '#fff', y = 330, fs = 92, x = 540) => { const k = eo((t - at) / .35); return `<text x="${x}" y="${y + (1 - k) * 24}" font-size="${fs}" text-anchor="middle" fill="${col}" opacity="${k}" style="paint-order:stroke" stroke="#000" stroke-opacity=".12" stroke-width="10">${txt}</text>`; };
  // big bold headline in a colour (like "GOOD NEWS!"), slight italic
  X.headline = (t, at, txt, col = X.P.rust, y = 300, fs = 110) => { const k = pop(t, at); return X.sc(540, y, k, `<text y="0" font-size="${fs}" text-anchor="middle" fill="${col}" font-style="italic">${txt}</text>`); };
  X.check = (t, at, x, y, k = 1, col = X.P.green) => t < at ? '' : X.sc(x, y, pop(t, at) * k, `<path d="M-40 0 L-10 32 L44 -34" stroke="${col}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  X.xMark = (t, at, x, y, r = 46) => t < at ? '' : X.sc(x, y, pop(t, at), `<circle r="${r}" fill="#fff"/><path d="M${-r * .4} ${-r * .4} L${r * .4} ${r * .4} M${r * .4} ${-r * .4} L${-r * .4} ${r * .4}" stroke="${X.P.red}" stroke-width="${r * .26}" stroke-linecap="round"/>`);
  X.numberDiscs = (t, at, n = 3, y = 430, gap = .2, cols = [X.P.yel, X.P.lime, X.P.cyan, X.P.pink]) => Array.from({ length: n }, (_, i) => { const a = at + i * gap; if (t < a) return ''; const x = 540 + (i - (n - 1) / 2) * 290;
    return X.sc(x, y, pop(t, a), `<circle cx="10" cy="12" r="100" fill="#000" opacity=".2"/><circle r="100" fill="${cols[i % cols.length]}"/><circle r="100" fill="none" stroke="#fff" stroke-width="10" opacity=".5"/><text y="44" font-size="128" text-anchor="middle" fill="${X.P.ink}">${i + 1}</text>`); }).join('');
  X.questions = (t, at, x = 720, y = 300, n = 3) => t < at - .1 ? '' : Array.from({ length: n }, (_, i) => X.sc(x + i * 110, y + (i % 2) * 90 + Math.sin(t * 3 + i) * 12, pop(t, at + i * .15), `<circle r="54" fill="${[X.P.yel, X.P.cyan, X.P.lime][i % 3]}"/><text y="27" font-size="76" text-anchor="middle" fill="${X.P.ink}">?</text>`, (i - 1) * 10)).join('');
  // burst lines around a point (alarm, glow, realisation)
  X.burst = (t, x, y, r0, r1, n = 12, c = X.P.neon, w = 12) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + .2, p = .5 + .5 * Math.sin(t * 6 + i); const ra = r0 + (r1 - r0) * .2 * p;
    return `<line x1="${x + Math.cos(a) * ra}" y1="${y + Math.sin(a) * ra}" x2="${x + Math.cos(a) * (ra + (r1 - r0) * .35)}" y2="${y + Math.sin(a) * (ra + (r1 - r0) * .35)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; }).join('');

  // ── motion ───────────────────────────────────────────────────────────────────────────────────
  X.blink = (t, off = 0, every = 3.7) => ((t + off) % every) < 0.11;
  X.breath = (t, a = 5, f = .33) => Math.sin(t * f * Math.PI * 2) * a;
  // value track: [[time, value], ...] -> eased value at t (numbers or arrays), ease over `d` seconds after each key
  X.track = (tr, t, d = .35) => { if (!Array.isArray(tr[0])) return tr; let i = 0; for (let k = 0; k < tr.length; k++) if (t >= tr[k][0]) i = k; const cur = tr[i][1]; if (i === 0) return cur;
    const k = eio((t - tr[i][0]) / d), prev = tr[i - 1][1]; if (k >= 1 || typeof cur === 'string') return cur;
    return Array.isArray(cur) ? cur.map((v, j) => X.lerp(prev[j], v, k)) : X.lerp(prev, cur, k); };
  // which key of a track is active, and how far into it (for switching poses/expressions)
  X.key = (tr, t) => { if (!Array.isArray(tr) || !Array.isArray(tr[0])) return { v: tr, prev: tr, k: 1, at: 0 }; let i = 0; for (let k = 0; k < tr.length; k++) if (t >= tr[k][0]) i = k; return { v: tr[i][1], prev: tr[Math.max(0, i - 1)][1], k: i === 0 ? 1 : cl((t - tr[i][0]) / .3), at: tr[i][0] }; };
  // camera inside a scene: from [cx, cy, zoom] to [cx, cy, zoom] over d seconds (frame is 1080x1920)
  X.cam = (lt, from, to, d, inner, W = 1080, H = 1920) => { const k = eio(lt / d), cx = X.lerp(from[0], to[0], k), cy = X.lerp(from[1], to[1], k), z = X.lerp(from[2], to[2], k); return `<g transform="translate(${W / 2},${H / 2}) scale(${z}) translate(${-cx},${-cy})">${inner}</g>`; };
  // pop in / slide in / drop in wrappers
  X.popIn = (t, at, x, y, inner, d = .35) => t < at - .01 ? '' : X.sc(x, y, pop(t, at, d), inner);
  X.slideIn = (t, at, dx, dy, inner, d = .4) => t < at - .01 ? '' : `<g transform="translate(${(1 - eo((t - at) / d)) * dx},${(1 - eo((t - at) / d)) * dy})" opacity="${cl((t - at) / .15)}">${inner}</g>`;
  X.fadeIn = (t, at, inner, d = .3) => t < at - .01 ? '' : `<g opacity="${cl((t - at) / d)}">${inner}</g>`;
})();
