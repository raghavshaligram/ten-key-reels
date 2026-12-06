// world.js — places in the style: rooms, lamps, windows, furniture, sky, clouds, weather, land, the world map.
// All take frame coordinates (FX.W x FX.H unless W/H given) and return SVG.
(() => {
  const X = window.FX, P = X.P;

  // ── interiors ──
  X.lamps = (t, xs = [-40, 420, 880], y = -60, c = P.lampA) => xs.map((x, i) => { const sw = Math.sin(t * .8 + i) * 2, cs = X.shade(c, .16); return `<g transform="rotate(${sw} ${x + 100} -200)"><path d="M${x - 20} ${y} L${x + 220} ${y} L${x + 260} ${y + 150} L${x - 60} ${y + 150}Z" fill="${c}"/><path d="M${x + 150} ${y} L${x + 220} ${y} L${x + 260} ${y + 150} L${x + 190} ${y + 150}Z" fill="${cs}"/>
      <ellipse cx="${x + 100}" cy="${y + 150}" rx="164" ry="62" fill="#e9b98a"/><ellipse cx="${x + 100}" cy="${y + 154}" rx="138" ry="46" fill="${P.glowL}"/><ellipse cx="${x + 100}" cy="${y + 158}" rx="104" ry="30" fill="#fff"/></g>`; }).join('');
  // a wall: warm by default; opts { a, b (gradient), lamps: true, night: false, panels: true }
  X.room = (t, opts = {}) => { const night = opts.night, a = opts.a || (night ? '#43306e' : P.wallA), b = opts.b || (night ? '#160d2c' : P.wallB);
    return X.bgRad(a, b, 50, 30, 80) + (opts.panels !== false ? `<rect x="60" y="0" width="14" height="${X.H}" fill="#000" opacity=".06"/><rect x="${X.W - 80}" y="0" width="14" height="${X.H}" fill="#000" opacity=".06"/>` : '') +
      (!night && opts.lamps !== false ? X.halo(X.W / 2, 140, 700, '#ffcf8a', .25) + X.lamps(t, X.LAND ? [-40, 560, 1160, 1760] : undefined, undefined, opts.lamp || P.lampA) : ''); };
  // window with frame and sash; scene: 'night' (moon, stars, hills) | 'day' (sky, clouds) | 'dusk'; curtains on/off
  X.window = (t, x = 110, y = 220, w = 860, h = 640, opts = {}) => { const sc = opts.scene || 'night', fr = opts.frame || '#2c2258', glass = { night: '#4b3c9a', day: '#9fdcff', dusk: '#ff9f7a' }[sc];
    let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${fr}"/><rect x="${x + 30}" y="${y + 30}" width="${w - 60}" height="${h - 60}" rx="10" fill="${glass}"/>`;
    const id = X.uid(); o += `<clipPath id="${id}"><rect x="${x + 30}" y="${y + 30}" width="${w - 60}" height="${h - 60}" rx="10"/></clipPath><g clip-path="url(#${id})">`;
    if (sc === 'night') { o += X.halo(x + w * .68, y + h * .3, h * .6, '#9d8cff', .45) + `<circle cx="${x + w * .7}" cy="${y + h * .28}" r="${h * .125}" fill="#fff3c8"/><circle cx="${x + w * .7 + h * .05}" cy="${y + h * .25}" r="${h * .11}" fill="${glass}"/>`;
      for (let i = 0; i < 16; i++) o += `<circle cx="${x + 60 + rnd(i) * (w - 120)}" cy="${y + 60 + rnd(i + 9) * (h * .8)}" r="${3 + rnd(i + 3) * 5}" fill="#fff" opacity="${.35 + .55 * Math.abs(Math.sin(t * 1.6 + i))}"/>`; }
    else { o += X.cloud(x + w * .3 + Math.sin(t * .2) * 20, y + h * .35, w * .28, '#fff') + X.cloud(x + w * .75, y + h * .55, w * .2, '#fff'); }
    o += `<path d="M${x} ${y + h} L${x + w * .1} ${y + h * .75} L${x + w * .2} ${y + h * .85} L${x + w * .33} ${y + h * .65} L${x + w * .45} ${y + h * .8} L${x + w * .58} ${y + h * .7} L${x + w * .72} ${y + h * .82} L${x + w * .85} ${y + h * .68} L${x + w} ${y + h * .78} L${x + w} ${y + h}Z" fill="${sc === 'night' ? '#2d2466' : '#5fbf7a'}"/></g>`;
    o += `<rect x="${x + w / 2 - 10}" y="${y + 30}" width="20" height="${h - 60}" fill="${fr}"/><rect x="${x + 30}" y="${y + h * .48}" width="${w - 60}" height="18" fill="${fr}"/>`;
    if (opts.curtains !== false) { const cc = opts.curtain || '#7a3f6a'; o += `<path d="M${x - 20} ${y - 20} Q${x + 50} ${y + h * .45} ${x + 10} ${y + h + 40} L${x - 70} ${y + h + 40} L${x - 70} ${y - 20}Z" fill="${cc}"/><path d="M${x + w + 20} ${y - 20} Q${x + w - 50} ${y + h * .45} ${x + w - 10} ${y + h + 40} L${x + w + 70} ${y + h + 40} L${x + w + 70} ${y - 20}Z" fill="${cc}"/><rect x="${x - 50}" y="${y - 30}" width="${w + 100}" height="30" rx="15" fill="${X.shade(cc, .25)}"/>`; }
    return o; };
  X.deskTop = (y = 1380, c = P.desk, W = X.W || 1080) => `<rect x="-20" y="${y}" width="${W + 40}" height="200" fill="${c}"/><rect x="-20" y="${y + 200}" width="${W + 40}" height="60" fill="${X.shade(c, .12)}"/><rect x="-20" y="${y + 260}" width="${W + 40}" height="500" fill="#000" opacity=".25"/><rect x="${W * .11}" y="${y + 260}" width="60" height="500" fill="${X.shade(c, .35)}"/><rect x="${W * .83}" y="${y + 260}" width="60" height="500" fill="${X.shade(c, .35)}"/>`;
  X.floor = (y = 1500, c = '#c98a5f', W = X.W || 1080) => `<rect x="-20" y="${y}" width="${W + 40}" height="${(X.H || 1920) + 40 - y}" fill="${c}"/><rect x="-20" y="${y}" width="${W + 40}" height="16" fill="#000" opacity=".12"/>`;
  // big armchair behind a seated person (draw it before the person): back + two side cushions
  X.armchair = (x = 540, y = 1100, w = 900, c = '#d99a63') => { const cs = X.shade(c, .14), cd = X.shade(c, .28);
    return `<path d="M${x - w * .36} ${y + 900} L${x - w * .4} ${y - 380} Q${x - w * .36} ${y - 560} ${x} ${y - 560} Q${x + w * .36} ${y - 560} ${x + w * .4} ${y - 380} L${x + w * .36} ${y + 900}Z" fill="${c}"/><path d="M${x + w * .18} ${y - 545} Q${x + w * .36} ${y - 540} ${x + w * .4} ${y - 380} L${x + w * .36} ${y + 900} L${x + w * .22} ${y + 900}Z" fill="${cs}"/>
      <rect x="${x - w * .56}" y="${y + 60}" width="${w * .26}" height="${700}" rx="${w * .1}" fill="${cs}"/><rect x="${x + w * .3}" y="${y + 60}" width="${w * .26}" height="${700}" rx="${w * .1}" fill="${cd}"/>`; };
  // hospital / home bed seen from the side: frame, mattress, blanket, pillow; x,y = top-left of the mattress
  X.bed = (x = 0, y = 1200, w = 900, c = '#58b7e0', blanket = '#a9d8f0') => `<rect x="${x - 20}" y="${y - 220}" width="40" height="560" rx="20" fill="${X.shade(c, .2)}"/><rect x="${x + w - 20}" y="${y - 120}" width="40" height="460" rx="20" fill="${X.shade(c, .2)}"/>
    <rect x="${x}" y="${y}" width="${w}" height="110" rx="30" fill="#f6f8fb"/><rect x="${x}" y="${y + 110}" width="${w}" height="70" rx="20" fill="${c}"/><circle cx="${x + 80}" cy="${y + 260}" r="40" fill="${X.shade(c, .35)}"/><circle cx="${x + w - 80}" cy="${y + 260}" r="40" fill="${X.shade(c, .35)}"/>
    <rect x="${x + 30}" y="${y - 70}" width="220" height="90" rx="40" fill="#fff"/><path d="M${x + 240} ${y - 30} Q${x + w * .6} ${y - 90} ${x + w - 10} ${y - 20} L${x + w - 10} ${y + 120} L${x + 240} ${y + 120}Z" fill="${blanket}"/><path d="M${x + 240} ${y + 60} L${x + w - 10} ${y + 60}" stroke="${X.shade(blanket, .15)}" stroke-width="14"/>`;

  // ── outdoors ──
  X.sky = (a = '#bfe9f0', b = '#f6f1d6', W = X.W || 1080, H = X.H || 1920) => X.bgLin(a, b, W, H);
  // flat cloud: a row of circles on a flat base, with a darker underside band; w = width
  X.cloud = (x, y, w, c = '#ffffff', under = X.shade(c, .1)) => { const r = w / 4; return `<g><circle cx="${x - r * 1.1}" cy="${y}" r="${r * .9}" fill="${c}"/><circle cx="${x}" cy="${y - r * .45}" r="${r * 1.25}" fill="${c}"/><circle cx="${x + r * 1.15}" cy="${y - r * .05}" r="${r}" fill="${c}"/><rect x="${x - r * 2}" y="${y}" width="${r * 4.1}" height="${r * .8}" rx="${r * .4}" fill="${c}"/><rect x="${x - r * 1.9}" y="${y + r * .42}" width="${r * 3.9}" height="${r * .38}" rx="${r * .19}" fill="${under}"/></g>`; };
  // thin flat cloud streaks (high sky)
  X.streak = (x, y, w, c = '#8f95c9', o = .7) => `<rect x="${x}" y="${y}" width="${w}" height="${w * .07}" rx="${w * .035}" fill="${c}" opacity="${o}"/>`;
  X.sun = (x, y, r = 120, c = '#ffe27a') => X.halo(x, y, r * 2.4, c, .5) + `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  X.hills = (y = 1250, c = '#5fae6a', W = X.W || 1080, H = X.H || 1920) => `<path d="M-20 ${y + 80} Q${W * .3} ${y - 60} ${W * .62} ${y + 10} Q${W * .85} ${y + 60} ${W + 20} ${y - 10} L${W + 20} ${H + 20} L-20 ${H + 20}Z" fill="${c}"/><path d="M-20 ${y + 200} Q${W * .4} ${y + 90} ${W + 20} ${y + 180} L${W + 20} ${H + 20} L-20 ${H + 20}Z" fill="${X.shade(c, .1)}"/>`;
  X.grass = (y0, y1, n = 40, c = '#3f8f4f', W = X.W || 1080) => Array.from({ length: n }, (_, i) => { const x = rnd(i * 3 + 1) * W, y = y0 + rnd(i * 3 + 2) * (y1 - y0); return `<path d="M${x - 14} ${y} L${x - 6} ${y - 26} L${x} ${y - 6} L${x + 8} ${y - 30} L${x + 14} ${y}Z" fill="${c}" opacity=".8"/>`; }).join('');
  // falling rain streaks inside a box; colour can be anything (green for fallout, blue for rain)
  X.rain = (t, x0, x1, y0, y1, c = '#7fc3ff', n = 60, speed = 900) => Array.from({ length: n }, (_, i) => { const x = x0 + rnd(i + 11) * (x1 - x0), len = 30 + rnd(i + 5) * 40, y = y0 + ((rnd(i + 7) * (y1 - y0) + t * speed) % (y1 - y0));
    return `<rect x="${x}" y="${y}" width="8" height="${len}" rx="4" fill="${c}" opacity="${.5 + rnd(i) * .5}"/>`; }).join('');
  // particles drifting (dust, fallout, sparkles)
  X.particles = (t, x0, x1, y0, y1, c = '#c8ff4d', n = 40, r = 8) => Array.from({ length: n }, (_, i) => `<circle cx="${x0 + rnd(i + 3) * (x1 - x0) + Math.sin(t * .9 + i) * 14}" cy="${y0 + rnd(i + 8) * (y1 - y0) + Math.cos(t * .7 + i) * 10}" r="${r * (.5 + rnd(i + 1))}" fill="${c}" opacity="${.5 + .4 * Math.sin(t * 2 + i)}"/>`).join('');

  // ── the world ──
  // world map (land in one colour, a glowing coast), w wide at (x,y) = top-left; opts { land, coast, glow, sea }
  X.worldMap = (x, y, w, opts = {}) => { const s = w / WORLD.w, land = opts.land || '#18a83a', coast = opts.coast || '#b6ff3c';
    const g = `<path d="${WORLD.d}" fill="${land}" stroke="${coast}" stroke-width="${2.2 / s * 1.6}" stroke-linejoin="round"/>`;
    return `<g transform="translate(${x},${y}) scale(${s})">` + (opts.glow !== false ? X.neon(`<path d="${WORLD.d}" fill="none" stroke="${opts.sea || '#5fd0ff'}" stroke-width="${10 / s}"/>`, '#5fd0ff', 10, .7) : '') + g + '</g>'; };
  // where (lon, lat) lands on a worldMap drawn at (x,y,w)
  X.lonlat = (lon, lat, x, y, w) => [x + (lon + 180) / 360 * w, y + (90 - lat) / 180 * w / 2];
  // glowing hot spot that pulses
  X.hotspot = (t, at, x, y, r = 46, c = '#e8ff5a') => t < at ? '' : X.sc(x, y, pop(t, at), X.halo(0, 0, r * 2.2, c, .6) + `<ellipse rx="${r * 1.3}" ry="${r}" fill="${c}"/><ellipse rx="${r * .7}" ry="${r * .5}" fill="#fff" opacity="${.6 + .3 * Math.sin(t * 5)}"/>`);
})();
