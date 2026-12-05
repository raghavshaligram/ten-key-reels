// Short 1: "The 10-key test, before your interview". Every visual beat hangs on a spoken word (W(line, word)).
(() => {
  const K0 = window.__DATA.footage.keys[0].t, KEND = K0 + 60;
  const START = W(0, 'here') + 0.55, FAST0 = 13.6, FAST1 = 17.3;
  const real = K0 + (FAST0 - START);
  const speed = Math.round((KEND + 0.3 - real) / (FAST1 - FAST0));
  window.FILM = {
    chapter: () => '<b>01</b>The 10-key test',
    view: [[0, 'test'], [17.45, 'result']],
    runAt: (t) => (t < START ? null : t < FAST0 ? K0 + (t - START) : t < FAST1 ? real + (t - FAST0) * (KEND + 0.3 - real) / (FAST1 - FAST0) : KEND + 0.3 + (t - FAST1)),
    tag: [[FAST0, FAST1, `▶▶ ${speed}×`]],
    mascot: [
      [0, '#url', 0.82, 'idle', 'right'],
      [START, '#inp', 0.9, 'idle', 'down'],
      [W(1, 'column'), '#queue', 0.12, 'idle', 'down'],
      [W(1, 'timer') - 0.6, '#queue', 0.88, 'idle', 'down', 'walk'],
      [W(1, 'timer'), '#clock', 0.6, 'idle', 'down'],
      [W(1, 'keypad'), '#key-9', 0.5, 'stomp', 'down'],
      [W(2, 'one', 1), '#clock', 0.6, 'idle', 'down'],
      [W(2, 'three'), '#d3', 0.5, 'point', 'down'],
      [14.1, '#clock', 0.6, 'idle', 'down'],
      [17.9, '.yr', 0.2, 'idle', 'down'],
      [W(3, 'two'), '#rnet', 0.12, 'idle', 'down'],
      [W(3, 'pass'), '#racc', 0.92, 'happy', 'down'],
      [W(4, 'channel'), '#again', 0.5, 'idle', 'up'],
      [W(4, 'free'), '#url', 0.55, 'idle', 'down'],
      [28.3, '#url', 0.55, 'sleep', 'down'],
    ],
    props: [[W(2, 'three') + 0.1, 13.4, '!'], [W(3, 'pass') + 0.1, 21.4, 'spark'], [28.5, 40, 'z']],
    spot: [[W(2, 'three') - 0.1, 13.4, '#d3'], [W(3, 'two'), W(3, 'pass') - 0.2, '#rnet'], [W(3, 'pass'), 21.5, '#racc'], [W(4, 'free'), 28.6, '#url']],
    cam: [[0, 0.8], [3.0, 0.8], [3.7, 1.0, '.panel'], [W(1, 'column') - 0.2, 1.0, '.panel'], [W(1, 'column') + 0.3, 1.35, '.pl', -30], [W(1, 'timer') - 0.4, 1.35, '.pl', -30],
      [W(1, 'timer') + 0.1, 1.45, '#clock', 120, -230], [W(1, 'keypad') - 0.4, 1.45, '#clock', 120, -230], [W(1, 'keypad') + 0.1, 1.4, '.pr', 20, -80], [8.9, 1.4, '.pr', 20, -80], [9.7, 1.3, '#clock', 150, -260], [11.0, 1.3, '#clock', 150, -260],
      [11.6, 1.3, '#d3', 260, 140], [13.4, 1.3, '#d3', 260, 140], [14.1, 0.8], [17.3, 0.8], [17.9, 0.95, '.res'], [W(3, 'two') - 0.3, 0.95, '.res'], [W(3, 'two') + 0.2, 1.25, '.big', 40],
      [W(3, 'pass') - 0.4, 1.25, '.big', 40], [W(3, 'pass') + 0.1, 1.25, '.rs', -40], [21.6, 1.25, '.rs', -40], [22.3, 0.95, '.res'], [W(4, 'free') - 0.6, 0.95, '.res'], [W(4, 'free') + 0.1, 0.8], [40, 0.8]],
  };
})();
