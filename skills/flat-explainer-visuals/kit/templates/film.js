// <video name>. The CAST lives here (characters belong to the story); the look comes from the style kit FX.
// W(line, 'word') = when that word is spoken; LINE(i).start/.end; scenes cut on { at }; draw(lt = time in scene, t = video time).
(() => {
  const X = FX, P = X.P, st = (i) => LINE(i).start;

  // ── cast: describe each character once (see references/drawing.md for every option) ──
  const ANA = { voice: 'Ana', skin: X.SKIN.peach, hair: { style: 'bob', color: X.HAIR.auburn, tails: true }, eyes: { color: '#7a7a3a' },
    top: { style: 'sweater', color: '#e9a23b' }, outer: null };
  const BOLT = { voice: 'Bolt', color: '#7aa0e8', accent: '#ff5aa0', head: 'round', body: 'grille' };

  window.FILM = {
    keywords: [],          // captions stay all white
    capY: () => 1500,
    scenes: [
      // close-up: room behind, character at the close-up framing (head centre 540,800, scale 1.22)
      { at: 0, draw: (lt, t) => X.room(t) + X.personAt(t, 540, 800, 1.22, ANA, { expr: [[0, 'curious'], [1.4, 'worried']], pose: [[0, 'down'], [.8, 'chin']] }) },
      // the other character, on a desk in a glow
      { at: st(1) - .15, draw: (lt, t) => X.backdrop('studio', 540, 800, 620) + X.deskTop(1420) + X.shadow(540, 1430, 330, .3) + X.robotAt(t, 540, 760, .98, BOLT, { mood: 'happy', arm: 'wave' }) },
      // an idea shot: themed backdrop + a prop + a label on the spoken word
      { at: st(2) - .15, draw: (lt, t) => X.backdrop('teal') + X.sc(540, 950, .8, X.numpad(-300, -490, '42')) + X.tag(t, W(2, 'simple') - .1, 540, 380, 'Simple', P.pink, 56, 'down') },
    ],
  };
})();
