// Character test sheet for the "tenkey" cast: no panel, every expression held for 3 s, a streak celebration at 26.5 s
(() => {
  window.FILM = {
    shots: [[0, 'two'], [4.5, 'dev'], [16.5, 'kip'], [25.5, 'two']],
    dev: [[0, 'type'], [7.5, 'chin'], [10.5, 'wow'], [13.5, 'fist'], [16.5, 'type']],
    devFace: [[0, 'focus'], [7.5, 'frustrated'], [10.5, 'surprised'], [13.5, 'achieved'], [16.5, null]],
    kipFace: [[16.5, 19.5, 'encourage'], [19.5, 22.5, 'excited'], [22.5, 25.5, 'disappointed']],
    celebrate: [[26.5, '5 IN A ROW']],
    keywords: [],
    cy: () => 1200,
    setup() { for (const id of ['panel', 'strip', 'cards', 'end', 'sub']) $(id).style.display = 'none'; },
    async update(t) {},
  };
})();
