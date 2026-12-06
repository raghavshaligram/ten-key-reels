// core.js — colour, shading, glow, chunky objects, type and motion helpers for the flat explainer style.
// Everything returns SVG strings for the frame FX.W x FX.H (1080x1920 Shorts or 1920x1080 long form) and is a pure function of time.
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
  X.bgRad = (a, b, cx = 50, cy = 42, r = 75, W = X.W || 1080, H = X.H || 1920) => { const [d, u] = X.rad(a, b, cx, cy, r); return d + `<rect width="${W}" height="${H}" fill="${u}"/>`; };
  X.bgLin = (a, b, W = X.W || 1080, H = X.H || 1920) => { const [d, u] = X.lin(a, b); return d + `<rect width="${W}" height="${H}" fill="${u}"/>`; };
  // soft glow disc: the halo behind every hero object
  X.halo = (x, y, r, c, o = .55) => { const id = X.uid(); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".55" stop-color="${c}" stop-opacity="${o * .35}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
  X.backdrop = (theme = 'purple', hx = (X.W || 1080) / 2, hy = (X.H || 1920) * .47, hr = Math.min(X.W || 1080, X.H || 1920) * .58, W = X.W || 1080, H = X.H || 1920) => { const [a, b, h] = X.THEME[theme] || X.THEME.purple; return X.bgRad(a, b, 50, 44, 74, W, H) + X.halo(hx, hy, hr, h, .45); };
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
  X.title = (t, at, txt, col = '#fff', y = X.LAND ? 150 : 330, fs = 92, x = (X.W || 1080) / 2) => { const k = eo((t - at) / .35); return `<text x="${x}" y="${y + (1 - k) * 24}" font-size="${fs}" text-anchor="middle" fill="${col}" opacity="${k}" style="paint-order:stroke" stroke="#000" stroke-opacity=".12" stroke-width="10">${txt}</text>`; };
  // big bold headline in a colour (like "GOOD NEWS!"), slight italic
  X.headline = (t, at, txt, col = X.P.rust, y = 300, fs = 110) => { const k = pop(t, at); return X.sc((X.W || 1080) / 2, y, k, `<text y="0" font-size="${fs}" text-anchor="middle" fill="${col}" font-style="italic">${txt}</text>`); };
  X.check = (t, at, x, y, k = 1, col = X.P.green) => t < at ? '' : X.sc(x, y, pop(t, at) * k, `<path d="M-40 0 L-10 32 L44 -34" stroke="${col}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  X.xMark = (t, at, x, y, r = 46) => t < at ? '' : X.sc(x, y, pop(t, at), `<circle r="${r}" fill="#fff"/><path d="M${-r * .4} ${-r * .4} L${r * .4} ${r * .4} M${r * .4} ${-r * .4} L${-r * .4} ${r * .4}" stroke="${X.P.red}" stroke-width="${r * .26}" stroke-linecap="round"/>`);
  X.numberDiscs = (t, at, n = 3, y = 430, gap = .2, cols = [X.P.yel, X.P.lime, X.P.cyan, X.P.pink]) => Array.from({ length: n }, (_, i) => { const a = at + i * gap; if (t < a) return ''; const x = (X.W || 1080) / 2 + (i - (n - 1) / 2) * 290;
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
  // camera inside a scene: from [cx, cy, zoom] to [cx, cy, zoom] over d seconds (frame = FX.W x FX.H)
  X.cam = (lt, from, to, d, inner, W = X.W || 1080, H = X.H || 1920) => { const k = eio(lt / d), cx = X.lerp(from[0], to[0], k), cy = X.lerp(from[1], to[1], k), z = X.lerp(from[2], to[2], k); return `<g transform="translate(${W / 2},${H / 2}) scale(${z}) translate(${-cx},${-cy})">${inner}</g>`; };
  // pop in / slide in / drop in wrappers
  X.popIn = (t, at, x, y, inner, d = .35) => t < at - .01 ? '' : X.sc(x, y, pop(t, at, d), inner);
  X.slideIn = (t, at, dx, dy, inner, d = .4) => t < at - .01 ? '' : `<g transform="translate(${(1 - eo((t - at) / d)) * dx},${(1 - eo((t - at) / d)) * dy})" opacity="${cl((t - at) / .15)}">${inner}</g>`;
  X.fadeIn = (t, at, inner, d = .3) => t < at - .01 ? '' : `<g opacity="${cl((t - at) / d)}">${inner}</g>`;
})();

// ── orientation: standard framings and long-form chapter cards ─────────────────────────────────
(() => {
  const X = window.FX;
  // person head centre [x, y, scale] / robot screen centre for each kind of shot, for the current orientation.
  // Landscape keeps the character on one third and leaves the other two thirds for the idea (prop, app, map).
  X.frames = () => X.LAND
    ? { close: [560, 560, .82], closeRight: [1360, 560, .82], medium: [520, 470, .55], twoLeft: [600, 600, .5], twoRight: [1320, 600, .5], fullY: 430, fullK: .36, floor: 1000, prop: [1300, 560], robotClose: [560, 520, .62] }
    : { close: [540, 800, 1.22], closeRight: [540, 800, 1.22], medium: [540, 760, .8], twoLeft: [310, 900, .7], twoRight: [770, 1000, .45], fullY: 860, fullK: .42, floor: 1640, prop: [540, 1000], robotClose: [540, 760, .98] };
  // chapter card for long form: dims the frame, "CHAPTER n" + title, in at `at`, out at `out`
  X.chapterCard = (t, at, out, n, title, accent = X.P.orange) => { if (t < at || t > out + .3) return ''; const k = Math.min(eo((t - at) / .3), 1 - eo((t - out) / .3)), W = X.W, H = X.H;
    return `<g opacity="${k}"><rect width="${W}" height="${H}" fill="#0d0a14" opacity=".78"/><g transform="translate(${W / 2},${H / 2}) scale(${1.04 - .04 * k})"><text y="-70" font-size="40" text-anchor="middle" fill="${accent}" letter-spacing="14">CHAPTER ${n}</text><text y="60" font-size="${X.LAND ? 120 : 96}" text-anchor="middle" fill="#fff4e6">${title}</text><rect x="-80" y="110" width="160" height="10" rx="5" fill="${accent}"/></g></g>`; };
})();

// ── camera rig: a continuous camera over a layered world (parallax, depth of field, motion blur, shake) ─────────
(() => {
  const X = window.FX;
  const EASE = { io: (k) => eio(k), o: (k) => eo(k), i: (k) => k * k * k, lin: (k) => k, whip: (k) => { k = cl(k); return k < .5 ? 16 * k ** 5 : 1 - Math.pow(-2 * k + 2, 5) / 2; } };
  // camera path: keys = [[time, [x, y, zoom, rot], ease?], ...]; the move between two keys uses the LATER key's ease and fills the whole gap
  X.path = (keys, t) => { if (t <= keys[0][0]) return keys[0][1].slice(); for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [t0, a] = keys[i - 1], [t1, b, e] = keys[i], k = (EASE[e || 'io'])((t - t0) / (t1 - t0));
      return a.map((v, j) => X.lerp(v, b[j] ?? v, k)); } return keys[keys.length - 1][1].slice(); };
  // handheld / impact shake: amp px, decays from `at` over `d` s (at = null -> constant handheld drift)
  X.shake = (t, amp = 6, at = null, d = .5) => { const k = at == null ? 1 : t < at ? 0 : Math.exp(-(t - at) / d * 3); return [amp * k * (Math.sin(t * 47) + .5 * Math.sin(t * 89)), amp * k * (Math.cos(t * 53) + .5 * Math.sin(t * 71))]; };
  // rig: draw layers [{ depth, svg, blur }] through camera cam = [x, y, zoom, rot] in WORLD coords.
  // L.zmul scales one layer on its own (dolly-zoom: zoom the camera in while the background layer's zmul shrinks).
  // depth 1 = the subject plane; < 1 = further away (moves and scales less); > 1 = closer (moves more). blur = depth-of-field px.
  // ref = the world point where all layers line up (usually the middle of the set).
  // vel = [vx, vy] camera speed in screen px/frame for motion blur (from X.camVel).
  X.rig = (cam, layers, vel = [0, 0], ref = [0, 0]) => { const [cx, cy, z, rot = 0] = cam, W = X.W, H = X.H; let o = '';
    for (const L of layers) { const d = L.depth ?? 1, zz = z * (1 + (d - 1) * .35) * (L.zmul || 1), px = ref[0] + (cx - ref[0]) * d, py = ref[1] + (cy - ref[1]) * d, mb = Math.min(30, Math.hypot(...vel) * d * .2), b = (L.blur || 0) + 0;
      let f = ''; if (b > .3 || mb > 1.5) { const id = X.uid(), a = Math.atan2(vel[1], vel[0]); f = `<defs><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${(b + Math.abs(Math.cos(a)) * mb).toFixed(1)} ${(b + Math.abs(Math.sin(a)) * mb).toFixed(1)}"/></filter></defs>`; f += `<g filter="url(#${id})">`; }
      o += `${f}<g transform="translate(${W / 2},${H / 2}) rotate(${rot}) scale(${zz}) translate(${-px},${-py})">${L.svg}</g>${f ? '</g>' : ''}`; }
    return o; };
  // camera speed in screen px per frame at time t (for motion blur), given a function cam(t)
  X.camVel = (camAt, t) => { const a = camAt(t), b = camAt(t - 1 / 30); return [(a[0] - b[0]) * a[2], (a[1] - b[1]) * a[2]]; };

  // ── depth: crisp grounded shadow + warm rim glow on a prop or character (SVG version of drawWithDepth) ──
  // FX.depth(svg, { shadowBlur: 22, shadowY: 12, rim: 'rgba(251,191,36,0.28)', rimW: 2.5 }) wraps svg in a filter.
  // The filters are emitted by FX.defs(), which the engine puts at the top of every frame.
  const DF = {};
  X.depth = (svg, o = {}) => { const b = o.shadowBlur ?? 22, y = o.shadowY ?? 12, rim = o.rim ?? 'rgba(251,191,36,0.28)', rw = o.rimW ?? 2.5;
    const id = 'fxd' + [b, y, rw, rim].join('_').replace(/[^a-z0-9_]/gi, ''); if (!DF[id]) { const m = rim.match(/rgba?\(([^)]+)\)/), parts = m ? m[1].split(',').map((v) => v.trim()) : null;
      const col = parts ? `rgb(${parts.slice(0, 3).join(',')})` : rim, op = parts && parts[3] != null ? parts[3] : 1;
      DF[id] = `<filter id="${id}" x="-25%" y="-25%" width="150%" height="160%" color-interpolation-filters="sRGB">` +
        `<feGaussianBlur in="SourceAlpha" stdDeviation="${b / 2}"/><feOffset dy="${y}" result="sb"/><feFlood flood-color="rgb(2,6,23)" flood-opacity=".75"/><feComposite in2="sb" operator="in" result="sh"/>` +
        `<feMorphology in="SourceAlpha" operator="dilate" radius="${rw / 2}" result="dil"/><feComposite in="dil" in2="SourceAlpha" operator="out" result="ring"/>` +
        `<feFlood flood-color="${col}" flood-opacity="${op}"/><feComposite in2="ring" operator="in" result="rim"/>` +
        `<feMerge result="body"><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge><feBlend in="rim" in2="body" mode="screen"/></filter>`; }
    return `<g filter="url(#${id})">${svg}</g>`; };
  // emissive glow (canvas shadowBlur equivalent): FX.glow(svg, '#ff2a4b', 18) blurs a copy in that colour under the shape
  X.glow = (svg, color, blur = 18, strength = 1) => { const id = 'fxg' + (color + blur + strength).replace(/[^a-z0-9]/gi, ''); if (!DF[id]) DF[id] =
    `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feFlood flood-color="${color}" flood-opacity="${strength}"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="${blur / 2}" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    return `<g filter="url(#${id})">${svg}</g>`; };
  X.defs = () => { const d = Object.values(DF).join(''); return d ? `<defs>${d}</defs>` : ''; };
})();
