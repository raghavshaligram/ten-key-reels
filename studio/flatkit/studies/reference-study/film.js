// Style study: the kit drawing the kinds of scenes the reference explainer is made of (a narrator in an armchair,
// a lab device, a glowing x-ray, the world map, weather, an atom, a hospital, a crowd, a paper chart, a timer).
// Our own drawings, built only from FX. One scene per line; each shows a different part of the kit.
(() => {
  const X = FX, P = X.P, st = (i) => LINE(i).start;
  // the narrator: bob with low pigtails, olive eyes, sage scarf, rust jacket over a striped tee
  const NIA = { voice: 'Nia', skin: X.SKIN.peach, hair: { style: 'bob', color: '#8a4a22', tails: true }, eyes: { color: '#7a7a3a' },
    top: { style: 'scarf', color: '#f2e2c4', stripes: '#e3c9a0', scarf: '#a8ad7c' }, outer: { style: 'jacket', color: '#c9733f' } };
  const DOC = { skin: X.SKIN.tan, hair: { style: 'short', color: '#5a3fb0' }, mask: '#e9f3fb', eyes: { color: '#2a1b12' }, top: { style: 'shirt', color: '#3d6fb0', tie: '#2a3f7a' }, outer: { style: 'coat', color: '#f4f6f8' }, legs: { color: '#2f3b52', shoe: '#1d2433' } };
  const PAT = { skin: X.SKIN.golden, hair: { style: 'bald', color: '#3d2416' }, top: { style: 'tee', color: '#5fb3a5' } };

  window.FILM = { keywords: [], capY: () => 1500, scenes: [
    // 0 narrator close-up in an armchair under the lamps, talking
    { at: 0, draw: (lt, t) => X.room(t, { a: '#6b3a22', b: '#2e160c' }) + X.armchair(540, 1150, 980, '#d99a63') +
      X.personAt(t, 540, 860, 1.12, NIA, { expr: [[0, 'grin'], [2.2, 'happy'], [3, 'grin']], pose: 'crossed' }) },
    // 1 lab meter on a desk; a sample drops into the bowl and the needle swings
    { at: st(1) - .15, draw: (lt, t) => { const drop = eo((lt - .5) / .5), v = .15 + .55 * eo((lt - 1) / .8);
      return X.backdrop('violet', 540, 700, 700) + X.deskTop(1250, '#f6c27f') + X.meter(170, 640, 680, 560, v + Math.sin(t * 9) * .02 * (lt > 1)) +
        X.glass(310, 470, 420, 190) + `<rect x="${470}" y="${300 + drop * 290}" width="90" height="70" rx="30" fill="#fff" opacity="${lt > .4 ? 1 : 0}"/>` + X.beaker(940, 1300, 300) + X.tag(t, st(1) + .3, 540, 360, 'Sample', P.pink, 50, 'down'); } },
    // 2 x-ray skeleton glows, then flares yellow with burst lines
    { at: st(2) - .15, draw: (lt, t) => { const hot = lt > 1.1, c = hot ? '#d8ff3c' : '#4fd8ff';
      return X.backdrop('blue', 540, 900, 720) + (hot ? X.halo(540, 900, 700, '#d8ff3c', .35) + X.burst(t, 540, 860, 520, 800, 16, '#b6ff2c') : '') + X.sc(540, 420, .82, X.skeleton(t, c, hot ? '#2a8a3a' : '#3b1f9a')); } },
    // 3 world map with glowing hot spots and a rolling year counter
    { at: st(3) - .15, draw: (lt, t) => { const mx = -900, my = 260, mw = 2600; let o = X.backdrop('ocean', 540, 900, 900) + X.cam(lt, [540, 960, 1], [600, 960, 1.08], 3, X.worldMap(mx, my, mw));
      [[-150, 15], [170, 50], [100, 55], [-120, 35]].forEach(([lon, lat], i) => { const [x, y] = X.lonlat(lon, lat, mx, my, mw); o += X.hotspot(t, st(3) + .3 + i * .25, x + 60, y, 44); });
      return o + X.counter(t, 330, 160, lt > 1.2 ? '1962' : '1955', lt > 1.2 ? cl((lt - 1.2) / .6) : 1, '#a4562d'); } },
    // 4 a cloud full of green specks rains onto the pasture
    { at: st(4) - .15, draw: (lt, t) => X.sky('#c6ecef', '#f8f2d0') + [[80, 260, 300], [600, 200, 380], [700, 420, 220]].map(([x, y, w]) => X.streak(x, y, w)).join('') +
      X.rain(t, 300, 820, 760, 1500, '#7fdc4a', 70) + X.cloud(560, 640, 560, '#9aa0d8', '#7f86c4') + X.particles(t, 360, 760, 560, 700, '#c8ff4d', 30, 9) + X.hills(1320, '#6dbb6a') + X.grass(1380, 1900, 60, '#3f8f4f') },
    // 5 atoms with labels
    { at: st(5) - .15, draw: (lt, t) => X.backdrop('night', 540, 900, 900) + X.atom(t, 330, 640, 80) + X.atom(t + 2, 760, 1050, 70) + X.atom(t + 4, 380, 1300, 60, '#ff7a3d', '#ffd34d', false) +
      X.tag(t, st(5) + .3, 330, 420, 'Proton', '#7a3fd0', 46, 'down') + X.tag(t, st(5) + .6, 760, 860, 'Neutron', P.teal, 46, 'down') + X.tag(t, st(5) + .9, 640, 1300, 'Electron', P.orange, 46, 'left') },
    // 6 hospital: window, bed with a patient, doctor in a mask presenting
    { at: st(6) - .15, draw: (lt, t) => X.room(t, { a: '#5b3fa8', b: '#2a1a60', lamps: false }) + X.window(t, 140, 200, 800, 560, { scene: 'day', frame: '#3f2f88', curtain: '#2fa8a0' }) + X.floor(1480, '#4a3a98') +
      X.personAt(t, 300, 980, .42, PAT, { expr: 'worried', pose: 'down', legs: false }) + X.bed(60, 1260, 640, '#58b7e0', '#bfe3f6') +
      X.personAt(t, 820, 860, .42, DOC, { expr: 'neutral', pose: [[0, 'down'], [st(6) + .6, 'present']], look: 1, flip: true }) },
    // 7 a crowd walks in with a sign
    { at: st(7) - .15, draw: (lt, t) => { let o = X.backdrop('purple', 540, 900, 800) + X.floor(1560, '#5a46c8');
      const row = (seeds, y, k, dx) => seeds.map((s, i) => X.personAt(t, 160 + i * 250 + dx + lt * 30, y, k, X.randomPerson(s), { expr: i % 2 ? 'happy' : 'determined', walk: 1.6, pose: s === 4 ? 'hold' : 'down', holding: () => X.sign('WE\nCARE', '#fff', '#4a3aa8', -8) })).join('');
      return o + row([11, 12, 13, 14], 820, .34, 60) + row([3, 4, 5, 6, 7], 960, .4, -60); } },
    // 8 paper: headline and a line chart that draws itself
    { at: st(8) - .15, draw: (lt, t) => X.bgRad('#fbe3cc', '#efc7a2', 50, 40, 80) + X.headline(t, st(8), 'GOOD NEWS!', '#c9875a', 330, 120) +
      X.lineChart(120, 480, 840, 700, [[0, .05], [.1, .1], [.2, .3], [.3, .7], [.35, .85], [.45, .6], [.6, .35], [.75, .2], [.9, .12], [1, .08]], eo((lt - .3) / 1.6), ['1955', '1975', '1995']) },
    // 9 timer pies with coloured labels
    { at: st(9) - .15, draw: (lt, t) => X.backdrop('violet', 540, 900, 800) + X.pieTimer(300, 760, 220, 1 - cl(lt / 2.4), Math.round(30 * (1 - cl(lt / 2.4))) + ' yrs') +
      [['Isotope A', P.orange, .3], ['Isotope B', P.green, .55], ['Isotope C', P.cyan, .8]].map(([n, c, f], i) => X.tag(t, st(9) + .2 + i * .2, 720, 560 + i * 250, n, c, 46, 'none') + X.ring(940, 560 + i * 250, 80, f * (1 - cl(lt / 3)), '', c, '#2b1650', null)).join('') },
  ] };
})();
