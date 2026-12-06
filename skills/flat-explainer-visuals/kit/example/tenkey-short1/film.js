// Example: 10keytypingtest.com Short 1, a two-character dialogue. The CAST is defined here, in the film (characters
// belong to the story, not to the style); everything is drawn with the style kit FX.
// Numbers come from a real run on the site and the site's score guide.
(() => {
  const X = FX, P = X.P, st = (i) => LINE(i).start;

  // ── cast for this story ──
  const DEV = { voice: 'Dev', skin: '#e0a578', hair: { style: 'spiky', color: '#3d2416' }, eyes: { color: '#3a2a1c' }, build: 1.3,
    top: { style: 'hoodie', color: '#a3b08a' }, outer: { style: 'jacket', color: '#c4683b' } };
  const KIP = { voice: 'Kip', color: '#8fd3a5', accent: '#ff9a52' };
  // Dev's feeling -> face + arms
  const FEEL = { panicked: ['panicked', 'palmsUp'], surprised: ['surprised', 'crossed'], skeptical: ['skeptical', 'chin'], curious: ['curious', 'chin'], smug: ['smug', 'crossed'],
    shocked: ['shocked', 'palmsUp'], nervous: ['nervous', 'crossed'], hopeful: ['hopeful', 'chin'], determined: ['determined', 'fistUp'] };

  // ── this film's shots ──
  const devClose = (at, feel, o = {}) => ({ at, draw: (lt, t) => (o.night ? X.room(t, { night: true }) + X.window(t, 110, 220, 860, 640, { scene: 'night' }) : X.room(t)) +
    X.personAt(t, 540, 800, 1.22, DEV, { expr: FEEL[feel][0], pose: FEEL[feel][1], look: o.look || 0 }) + (o.ots ? X.robotBack(t, KIP) : '') });
  const kipClose = (at, mood, arm) => ({ at, draw: (lt, t) => X.backdrop('studio', 540, 800, 620) + X.deskTop(1420, '#e9b680') + X.shadow(540, 1430, 330, .3) + X.robotAt(t, 540, 760, .98, KIP, { mood, arm }) });
  const twoShot = (at, feel, mood, arm, extra = () => '') => ({ at, draw: (lt, t) => X.room(t) + X.personAt(t, 310, 900, .7, DEV, { expr: FEEL[feel][0], pose: FEEL[feel][1], look: 1 }) +
    X.deskTop(1340) + X.shadow(770, 1350, 190, .3) + X.robotAt(t, 770, 1000, .45, KIP, { mood, arm }) + extra(lt, t) });
  const prop = (at, theme, draw, h = [540, 900, 620]) => ({ at, draw: (lt, t) => X.backdrop(theme, ...h) + draw(lt, t) });
  const NUMS = ['943472', '66111', '3677', '62609', '18576', '96484', '8.59', '81.82', '50552.90', '96648', '495499'];

  window.FILM = { keywords: [], capY: () => 1500, scenes: [
    devClose(0, 'panicked'),
    prop(W(0, '10-key') - 0.2, 'purple', (lt, t) => X.sc(540, 920, .78, X.numpad(-300, -490, ''), Math.sin(t * 1.3) * 2) + X.tag(t, W(0, 'test') - .05, 300, 380, '10-key', P.pink, 54, 'down') + X.questions(t, W(0, 'what'))),
    kipClose(st(1) - .15, 'happy', 'wave'),
    devClose(st(2) - .15, 'surprised', { ots: true, look: 1 }),
    twoShot(st(3) - .15, 'curious', 'happy', 'point', (lt, t) => X.numberDiscs(t, W(3, 'three'))),
    prop(st(4) - .2, 'teal', (lt, t) => X.title(t, st(4) - .1, 'Step one') + X.laptop(ASSET.home, .18, .64, X.urlBar(t, W(4, 'open'), '10keytypingtest.com')) +
      X.tag(t, W(4, 'free'), 300, 1440, 'Free', P.green, 64, 'none') + X.tag(t, W(4, 'sign-up'), 750, 1440, 'No sign-up', P.pink, 64, 'none')),
    devClose(st(5) - .15, 'skeptical'),
    prop(st(6) - .2, 'blue', (lt, t) => { const num = W(6, 'number'), typ = W(6, 'type'), ent = W(6, 'enter'), nx = W(6, 'next'), d = '943472', ki = Math.floor(cl((t - typ) / 1.2) * 6), lit = {};
      if (t >= typ && t < typ + 1.25) lit[d[Math.min(5, ki)]] = P.lime; if (t >= ent && t < ent + .45) lit['⏎'] = P.green;
      let o = X.title(t, st(6) - .1, 'Step two', '#fff', 300) + X.sc(540, 1080, .78, X.numpad(-300, -490, t >= nx ? '' : t >= typ ? d.slice(0, ki + 1) : '', lit));
      if (t >= num - .1) o += `<g opacity="${t >= ent && t < nx ? 1 - eo((t - ent) / .3) : 1}">` + X.tag(t, t >= nx ? nx : num - .1, 540, 470, t >= nx ? '66111' : d, P.orange, 84, 'down') + '</g>';
      return o; }, [540, 1000, 620]),
    devClose(st(7) - .15, 'curious', { ots: true }),
    prop(st(8) - .15, 'orange', (lt, t) => { const secs = Math.max(0, 60 - Math.floor(lt * 2));
      return X.stopwatch(540, 800, (60 - secs) / 60, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`) + X.tag(t, W(8, 'one'), 230, 300, '1 min', P.green, 58, 'right') + X.tag(t, W(8, 'three'), 850, 300, '3 min', P.rust, 58, 'left') +
        X.paperCard(t, W(8, 'listing'), 'Job listing', [{ w: 420 }, { w: 520 }, { hi: '10-key test: 1 or 3 min' }, { w: 380 }]); }, [540, 820, 600]),
    devClose(st(9) - .15, 'smug'),
    prop(st(10) - .15, 'violet', (lt, t) => { const sl = W(10, 'slip'), p4 = W(10, '4%'), frac = 1 - (t >= p4 ? eo((t - p4) / .5) * .043 : 0);
      return X.tape(t, lt, NUMS, 10, sl) + X.xMark(t, sl + .05, 560, X.tapeRowY(10, lt)) + `<g transform="translate(0,${(1 - eo((lt - .5) / .4)) * 600})">${X.ring(760, 1170, 210, frac, (t >= p4 ? 95.7 : 100) + '%')}</g>` +
        X.tag(t, W(10, 'entry'), 760, 880, 'Accuracy', P.pink, 50, 'down') + (t >= p4 ? X.tag(t, p4 + .2, 330, 1150, '−4.3%', P.red, 66, 'right') : ''); }, [340, 820, 520]),
    devClose(st(11) - .15, 'shocked'),
    prop(st(12) - .2, 'pink', (lt, t) => X.title(t, st(12) - .1, 'Step three') + X.gauge(t, W(12, 'net'), 290, 900, 'Net KPH', P.orange, 110) + X.gauge(t, W(12, 'accuracy'), 790, 980, 'Accuracy', P.purple, 125)),
    devClose(st(13) - .15, 'nervous', { ots: true }),
    prop(st(14) - .15, 'green', (lt, t) => { const v = W(14, '9,540'), p = W(14, '95.7%'); let o = X.laptop(ASSET.result, .08, .84);
      if (t >= v - .1) o += `<g transform="translate(0,${(1 - eo((t - v + .1) / .3)) * -300})">${X.counter(t, 330, 330, '9540', cl((t - v) / .7))}</g>`;
      return o + (t >= p - .1 ? X.tag(t, p, 540, 1380, '95.7% accuracy', P.purple, 60, 'none') : ''); }),
    devClose(st(15) - .15, 'hopeful'),
    prop(st(16) - .15, 'paper', (lt, t) => { const close = t >= W(16, 'close');
      return `<text x="540" y="330" font-size="92" text-anchor="middle" fill="${P.rust}" font-style="italic">Pass mark</text>` + X.barChart(t, eio((lt - .3) / 1.3), .954, '9,540', W(16, 'mark'), '10,000 at 95%', close ? P.orange : P.green) + (close ? X.tag(t, W(16, 'close'), 760, 900, '460 to go', P.rust, 52, 'left') : ''); }),
    devClose(st(17) - .15, 'determined', { night: true }),
    { at: st(18) - .15, draw: (lt, t) => X.room(t) + X.halo(540, 800, 560, '#ffd9a0', .25) + X.calendar(t, lt, 'This week', undefined, 4, .6, W(18, 'friday')) + X.tag(t, W(18, 'friday') + .15, 830, 320, 'Interview', P.red, 50, 'down') +
      X.deskTop(1340) + X.robotAt(t, 820, 1110, .36, KIP, { mood: 'happy', arm: lt > 2.5 ? 'wave' : 'rest' }) + X.shadow(820, 1350, 150, .3) + X.tag(t, st(18) + 2.6, 380, 1240, '10keytypingtest.com', P.pink, 50, 'none') },
  ] };
})();
