// Short 1 (Dev & Kip) in the flat illustrated look, built from flatkit.js (FK).
// Numbers come from the real run (v01 footage) and the site's score guide.
(() => {
  const { P, sc, tag, title, numberDiscs, questions, xMark, room, deskTop, shadow, halo, hostClose, botClose, twoShot, propShot,
    botAt, laptop, urlBar, numpad, stopwatch, paperCard, tape, tapeRowY, ring, gauge, counter, barChart, calendar } = FK;
  const st = (i) => LINE(i).start;
  const NUMS = ['943472', '66111', '3677', '62609', '18576', '96484', '8.59', '81.82', '50552.90', '96648', '495499'];

  window.FILM = {
    keywords: [],
    capY: () => 1500,
    scenes: [
      // 0 "Kip! My data entry interview has a 10-key test. What even IS that?"
      hostClose(0, 'panicked'),
      propShot(W(0, '10-key') - 0.2, 'purple', (lt, t) => sc(540, 920, .78, numpad(-300, -490, ''), Math.sin(t * 1.3) * 2) +
        tag(t, W(0, 'test') - .05, 300, 380, '10-key', P.pink, 54, 'down') + questions(t, W(0, 'what'))),
      // 1 "Want to see it before they show you?"
      botClose(st(1) - .15, 'happy', 'wave'),
      // 2 "Wait, you can DO that?"
      hostClose(st(2) - .15, 'surprised', { ots: true, look: 1 }),
      // 3 "Three steps. Watch."
      twoShot(st(3) - .15, 'curious', 'happy', 'point', (lt, t, layer) => layer === 'front' ? numberDiscs(t, W(3, 'three')) : ''),
      // 4 Step one: the real site on a laptop
      propShot(st(4) - .2, 'teal', (lt, t) => title(t, st(4) - .1, 'Step one') + laptop(ASSET.home, .18, .64, urlBar(t, W(4, 'open'), '10keytypingtest.com')) +
        tag(t, W(4, 'free'), 300, 1440, 'Free', P.green, 64, 'none') + tag(t, W(4, 'sign-up'), 750, 1440, 'No sign-up', P.pink, 64, 'none')),
      // 5 "That's IT?"
      hostClose(st(5) - .15, 'skeptical'),
      // 6 Step two: a number comes up, typed on the pad, Enter, the next one
      propShot(st(6) - .2, 'blue', (lt, t) => { const num = W(6, 'number'), typ = W(6, 'type'), ent = W(6, 'enter'), nx = W(6, 'next');
        const d = '943472', ki = Math.floor(cl((t - typ) / 1.2) * 6), lit = {};
        if (t >= typ && t < typ + 1.25) lit[d[Math.min(5, ki)]] = P.lime; if (t >= ent && t < ent + .45) lit['⏎'] = P.green;
        let o = title(t, st(6) - .1, 'Step two', '#fff', 300) + sc(540, 1080, .78, numpad(-300, -490, t >= nx ? '' : t >= typ ? d.slice(0, ki + 1) : '', lit));
        if (t >= num - .1) o += `<g opacity="${t >= ent && t < nx ? 1 - eo((t - ent) / .3) : 1}">` + tag(t, t >= nx ? nx : num - .1, 540, 470, t >= nx ? '66111' : d, P.orange, 84, 'down') + '</g>';
        return o; }, [540, 1000, 620]),
      // 7 "For how long?"
      hostClose(st(7) - .15, 'curious', { ots: true }),
      // 8 "One minute. Some employers use three. The listing will say."
      propShot(st(8) - .15, 'orange', (lt, t) => { const secs = Math.max(0, 60 - Math.floor(lt * 2));
        return stopwatch(540, 800, (60 - secs) / 60, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`) +
          tag(t, W(8, 'one'), 230, 300, '1 min', P.green, 58, 'right') + tag(t, W(8, 'three'), 850, 300, '3 min', P.rust, 58, 'left') +
          paperCard(t, W(8, 'listing'), 'Job listing', [{ w: 420 }, { w: 520 }, { hi: '10-key test: 1 or 3 min' }, { w: 380 }]); }, [540, 820, 600]),
      // 9 "ONE minute? Easy."
      hostClose(st(9) - .15, 'cocky'),
      // 10 "Watch this slip. One wrong entry cost this run more than 4%."
      propShot(st(10) - .15, 'violet', (lt, t) => { const sl = W(10, 'slip'), p4 = W(10, '4%');
        let o = tape(t, lt, NUMS, 10, sl) + xMark(t, sl + .05, 560, tapeRowY(10, lt));
        const frac = 1 - (t >= p4 ? eo((t - p4) / .5) * .043 : 0);
        o += `<g transform="translate(0,${(1 - eo((lt - .5) / .4)) * 600})">${ring(760, 1170, 210, frac, (t >= p4 ? 95.7 : 100) + '%')}</g>`;
        o += tag(t, W(10, 'entry'), 760, 880, 'Accuracy', P.pink, 50, 'down');
        if (t >= p4) o += tag(t, p4 + .2, 330, 1150, '−4.3%', P.red, 66, 'right');
        return o; }, [340, 820, 520]),
      // 11 "4%? For ONE mistake?"
      hostClose(st(11) - .15, 'shocked'),
      // 12 Step three: Net KPH and accuracy
      propShot(st(12) - .2, 'pink', (lt, t) => title(t, st(12) - .1, 'Step three') + gauge(t, W(12, 'net'), 290, 900, 'Net KPH', P.orange, 110) + gauge(t, W(12, 'accuracy'), 790, 980, 'Accuracy', P.purple, 125)),
      // 13 "And this run?"
      hostClose(st(13) - .15, 'nervous', { ots: true }),
      // 14 "9,540. 95.7%." the real result + a rolling counter
      propShot(st(14) - .15, 'green', (lt, t) => { const v = W(14, '9,540'), p = W(14, '95.7%'); let o = laptop(ASSET.result, .08, .84);
        if (t >= v - .1) o += `<g transform="translate(0,${(1 - eo((t - v + .1) / .3)) * -300})">${counter(t, 330, 330, '9540', cl((t - v) / .7))}</g>`;
        if (t >= p - .1) o += tag(t, p, 540, 1380, '95.7% accuracy', P.purple, 60, 'none');
        return o; }),
      // 15 "Is that a pass?"
      hostClose(st(15) - .15, 'hopeful'),
      // 16 "A common pass mark is 10,000 at 95%. So, close."
      propShot(st(16) - .15, 'paper', (lt, t) => { const close = t >= W(16, 'close');
        return `<text x="540" y="330" font-size="92" text-anchor="middle" fill="${P.rust}" font-style="italic">Pass mark</text>` +
          barChart(t, eio((lt - .3) / 1.3), .954, '9,540', W(16, 'mark'), '10,000 at 95%', close ? P.orange : P.green) + (close ? tag(t, W(16, 'close'), 760, 900, '460 to go', P.rust, 52, 'left') : ''); }),
      // 17 "Then I'm practising TONIGHT."
      hostClose(st(17) - .15, 'determined', { night: true }),
      // 18 "Take one timed test a day. Your interview's on Friday."  calendar, then the site
      { at: st(18) - .15, draw: (lt, t) => room(t) + halo(540, 800, 560, '#ffd9a0', .25) + calendar(t, lt, 'This week', undefined, 4, .6, W(18, 'friday')) +
        tag(t, W(18, 'friday') + .15, 830, 320, 'Interview', P.red, 50, 'down') + deskTop(1340) + botAt(t, 820, 1110, .36, 'happy', lt > 2.5 ? 'wave' : 'rest') + shadow(820, 1350, 150, .3) +
        tag(t, st(18) + 2.6, 380, 1240, '10keytypingtest.com', P.pink, 50, 'none') },
    ],
  };
})();
