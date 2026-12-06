// <video name>: one scene per line (or per beat inside a long line), built from flatkit.js.
// W(line, 'word') = the time that word is spoken (lowercase, caption spelling: '10-key', '9,540', '95%').
// LINE(i).start / .end = a line's times. Scenes cut on { at }. Draw functions get (lt = time in scene, t = video time).
(() => {
  const { P, sc, tag, title, numberDiscs, questions, check, xMark, room, deskTop, shadow, halo, hostClose, botClose, twoShot, propShot,
    hostAt, botAt, laptop, urlBar, numpad, stopwatch, paperCard, tape, tapeRowY, ring, gauge, counter, barChart, calendar } = FK;
  FK.cast.host = 'Dev'; FK.cast.bot = 'Kip';   // the "who" names in script.json
  const st = (i) => LINE(i).start;

  window.FILM = {
    keywords: [],            // leave empty: captions stay all white, like the reference
    capY: () => 1500,        // caption baseline area; keep props' key content above ~1450
    scenes: [
      // 0 host's problem: close-up, the mood carries the emotion (and picks the arms)
      hostClose(0, 'panicked'),
      // a prop cut on the key noun of the same line
      propShot(W(0, 'thing') - 0.2, 'purple', (lt, t) => sc(540, 920, .78, numpad(-300, -490, '')) + questions(t, W(0, 'what'))),
      // 1 the bot answers on its desk
      botClose(st(1) - .15, 'happy', 'wave'),
      // 2 the host reacts, over the bot's shoulder
      hostClose(st(2) - .15, 'surprised', { ots: true, look: 1 }),
      // 3 a step: chapter word on top, the real app on a laptop, labels on the spoken words
      propShot(st(3) - .2, 'teal', (lt, t) => title(t, st(3) - .1, 'Step one') +
        laptop(ASSET.home, 0, 1, urlBar(t, W(3, 'open'), 'yourapp.com')) + tag(t, W(3, 'free'), 540, 1440, 'Free', P.green, 64, 'none')),
    ],
  };
})();
