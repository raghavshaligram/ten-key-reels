// Style sheet: every flatkit asset on one page each. Render with
//   node engine/render.cjs gallery stills 0.9,1.9,2.9,3.9,4.9,5.9,6.9,7.9,8.9,9.9,10.9,11.9,12.9
(() => {
  const K = FK, { P, THEME, MOODS, sc, tag, title, numberDiscs, questions, check, xMark, room, nightWindow, deskTop, shadow, halo, backdrop,
    hostAt, botAt, hostClose, botClose, twoShot, propShot, laptop, urlBar, numpad, stopwatch, paperCard, tape, tapeRowY, ring, gauge, counter, barChart, calendar } = K;
  const label = (x, y, s, c = '#fff', fs = 34) => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${c}">${s}</text>`;
  const IMG = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><rect width="1600" height="1000" fill="#14202a"/><rect x="80" y="80" width="1440" height="90" rx="20" fill="#2a3c4a"/><text x="800" y="520" font-size="120" font-family="sans-serif" text-anchor="middle" fill="#fff">your app screenshot</text></svg>')}`;
  window.FILM = { keywords: [], capY: () => 1500, scenes: [
    // 0 palette + themes
    { at: 0, draw: (lt, t) => { let o = `<rect width="1080" height="1920" fill="#2a1d18"/>` + title(t, -1, 'Palette', '#fff', 150, 80);
      Object.entries(P).forEach(([k, v], i) => { const x = 70 + (i % 6) * 160, y = 210 + Math.floor(i / 6) * 128; o += `<rect x="${x}" y="${y}" width="140" height="76" rx="14" fill="${v}"/>` + label(x + 70, y + 106, k, '#e9dccf', 24); });
      Object.entries(THEME).forEach(([k, [a, b]], i) => { const x = 70 + (i % 5) * 190, y = 1380 + Math.floor(i / 5) * 220; const [d, u] = K.rad(a, b, 50, 40, 70); o += d + `<rect x="${x}" y="${y}" width="170" height="160" rx="20" fill="${u}"/>` + label(x + 85, y + 192, k, '#e9dccf', 26); });
      return o + label(540, 1340, 'prop backdrops (THEME)', '#fff', 40); } },
    // 1 host moods (each mood also sets the arms)
    { at: 1, draw: (lt, t) => { let o = room(t) + title(t, 0, 'Host moods', '#fff', 300, 72);
      MOODS.forEach((m, i) => { const x = 120 + (i % 5) * 210, y = 620 + Math.floor(i / 5) * 680; o += hostAt(t, x, y, .26, m) + `<rect x="${x - 100}" y="${y + 320}" width="200" height="56" rx="10" fill="#000" opacity=".45"/>` + label(x, y + 360, m, '#fff', 30); });
      return o; } },
    // 2 bot moods and arms
    { at: 2, draw: (lt, t) => { let o = backdrop('studio') + title(t, 1, 'Bot: mood × arm', '#fff', 260, 72) + deskTop(1500);
      [['neutral', 'rest'], ['happy', 'wave'], ['neutral', 'point']].forEach(([m, a], i) => { o += botAt(t, 200 + i * 340, 900, .36, m, a) + label(200 + i * 340, 1300, m + ' / ' + a, '#fff', 34); });
      return o; } },
    // 3-7 the five shots
    { ...hostClose(3, 'curious'), draw: ((f) => (lt, t) => f(lt, t) + tag(t, 0, 540, 220, 'hostClose', P.purple, 50, 'none'))(hostClose(3, 'curious').draw) },
    { ...botClose(4, 'happy', 'wave'), draw: ((f) => (lt, t) => f(lt, t) + tag(t, 0, 540, 220, 'botClose', P.purple, 50, 'none'))(botClose(4, 'happy', 'wave').draw) },
    { at: 5, draw: (lt, t) => twoShot(5, 'hopeful', 'happy', 'point', (l, tt, layer) => layer === 'front' ? numberDiscs(tt, 0) : '').draw(lt, t) + tag(t, 0, 540, 1180, 'twoShot + numberDiscs', P.purple, 46, 'none') },
    { at: 6, draw: (lt, t) => hostClose(6, 'surprised', { ots: true, look: 1 }).draw(lt, t) + tag(t, 0, 540, 220, 'hostClose { ots: true }', P.purple, 46, 'none') },
    { at: 7, draw: (lt, t) => hostClose(7, 'determined', { night: true }).draw(lt, t) + tag(t, 0, 540, 1080, 'hostClose { night: true }', P.purple, 46, 'none') },
    // 8 numpad + questions + tags
    propShot(8, 'purple', (lt, t) => sc(540, 980, .7, numpad(-300, -490, '943472', { 5: P.lime })) + questions(t, 0) + tag(t, 0, 280, 330, 'tag down', P.pink, 50, 'down') + tag(t, 0, 300, 1540, 'tag none', P.green, 50, 'none') + tag(t, 0, 780, 1540, 'tag left', P.rust, 50, 'left')),
    // 9 laptop + url bar + title
    propShot(9, 'teal', (lt, t) => title(t, 0, 'Step one') + laptop(IMG, 0, 1, urlBar(t, -5, 'yourapp.com'))),
    // 10 stopwatch + paper card
    propShot(10, 'orange', (lt, t) => stopwatch(540, 760, .35, '0:39') + paperCard(t, -1, 'Job listing', [{ w: 420 }, { hi: 'the key line, highlighted' }, { w: 380 }]), [540, 820, 600]),
    // 11 tape + ring + gauges + counter
    propShot(11, 'violet', (lt, t) => tape(t, 5, ['1200', '3400', '560', '98.20', '7781', '4450', '12.75', '3021', '660'], 8, 0) + xMark(t, 0, 560, tapeRowY(8, 5)) + ring(800, 560, 170, .82, '82%') +
      sc(270, 1250, .62, gauge(t, -1, 0, 0, 'gauge', P.orange, 100)) + counter(t, 520, 1150, '1234', 1)),
    // 12 bar chart + calendar
    propShot(12, 'paper', (lt, t) => sc(540, 720, .6, `<g transform="translate(-540,-900)">${barChart(t, 1, .8, '8,000', -1, 'target')}</g>`) + sc(540, 1390, .6, `<g transform="translate(-540,-680)">${calendar(t, 5, 'This week', undefined, 3, .6, -1)}</g>`)),
  ] };
})();
