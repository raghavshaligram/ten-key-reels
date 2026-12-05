// 30 s landscape sample of long video 2 ("10 Key Typing Tutorial: Learn the Number Pad by Touch"): cold open + chapter 1.
// Facts: /blog/how-to-10-key (home row 4-5-6, the bump on 5, eyes on the numbers, same fingers up and down).
(() => {
  const st = (i) => LINE(i).start;
  const CH1 = LINE(1).end + 0.05, C1 = st(2) - 0.15, NEXT = st(6) - 0.1;
  const FING = { Index: '#3ccb6e', Middle: '#4fa3ff', Ring: '#c77dff' };
  const keyHTML = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '⏎'].map((k) => `<div class="kk${k === '0' ? ' z' : ''}" id="kk${k === '.' ? 'd' : k === '⏎' ? 'e' : k}">${k}<small></small></div>`).join('');
  window.FILM = {
    cx: () => 400, cy: () => 610,
    shots: [[0, 'two'], [W(0, 'how') - 0.1, 'dev'], [st(1), 'kip'], [C1, 'two'], [st(3), 'dev'], [st(4), 'kip'], [st(5), 'dev'], [st(6), 'two']],
    dev: [[0, 'chin'], [W(0, 'how') - 0.2, 'shrug'], [st(1), 'rest'], [st(3), 'wow'], [st(4), 'rest'], [st(5), 'fist'], [st(6), 'rest']],
    brow: [[st(3), LINE(3).end]], kipEyes: [[st(4) + 0.5, LINE(4).end + 0.6, 'happy']],
    keywords: ['every', 'looking', 'home', 'bump', 'up', 'four', 'five', 'six'],
    subSlots: () => [962],
    setup() {
      const css = document.createElement('style'); css.textContent = `
        .pad3{display:grid;grid-template-columns:repeat(3,150px);gap:18px;padding:26px;background:#232c26;border-radius:30px;border:3px solid #34413a;width:max-content;margin:6px auto 0}
        .kk{height:118px;border-radius:20px;background:#f3efe6;color:#141414;font:800 64px/110px Inter;text-align:center;position:relative;box-shadow:0 8px 0 #9c968b}
        .kk.z{grid-column:span 1}.kk small{position:absolute;left:0;right:0;bottom:6px;font:800 18px Inter;letter-spacing:.08em;color:#fff}
        #kk5 i{position:absolute;left:58px;bottom:22px;width:34px;height:7px;border-radius:4px;background:#9c968b}
        #chapcard{left:0;top:0;width:1920px;height:1080px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(10,7,6,.72)}
        #chapcard small{font:800 34px Inter;letter-spacing:.3em;color:#e0673d}#chapcard b{font:700 130px Lora;color:#f6efe6;margin-top:10px}`;
      document.head.appendChild(css);
      const cc = document.createElement('div'); cc.className = 'el'; cc.id = 'chapcard'; cc.innerHTML = '<small>CHAPTER 1</small><b>The home row</b>'; document.body.insertBefore(cc, $('sub'));
      $('strip').style.opacity = 0; $('cards').innerHTML = ''; $('end').style.opacity = 0;
    },
    async update(t) {
      $('end').style.opacity = 0;
      // chapter card between the cold open and chapter 1
      const ck = t >= CH1 && t < C1 + 0.2 ? Math.min(easeOut((t - CH1) / 0.25), 1 - easeOut((t - (C1 - 0.1)) / 0.3)) : 0;
      $('chapcard').style.opacity = ck; $('chapcard').style.transform = `scale(${1.04 - 0.04 * ck})`;
      $('panel').style.opacity = 1; $('panel').style.transform = 'none';
      const B = $('pbody'), cold = t < C1;
      $('pstep').textContent = cold ? '10-KEY TUTORIAL' : t < NEXT ? 'CHAPTER 1' : 'UP NEXT';
      $('pbars').innerHTML = ''; $('ptitle').textContent = cold ? 'Typing without looking' : t < NEXT ? 'The home row' : 'Up and down';
      if (cold) {
        if (B.dataset.s !== 'cold') { B.dataset.s = 'cold'; B.innerHTML = `<div class="brw"><div class="bar"><i style="background:#ff6058"></i><i style="background:#ffbd2e"></i><i style="background:#28c840"></i><span>10keytypingtest.com</span></div>
            <div style="position:relative;background:#0f1512"><canvas id="lv" width="996" height="408"></canvas><div class="ring" id="rk" style="left:742px;top:84px;width:262px;height:300px"></div></div></div>
          <div class="term" id="tm" style="display:none"><div class="k">THE HABIT TO BREAK</div>Eyes on the numbers, <span class="y">not your hands</span></div>`; }
        await crop('lv', book.at(K0 + 4 + t), 0.2, 0, 0.8, 0.62);
        ring('rk', t, W(0, 'keypad'), st(1) + 0.2);
        $('tm').style.display = t >= W(0, 'looking') ? '' : 'none';
      } else {
        if (B.dataset.s !== 'pad') { B.dataset.s = 'pad'; B.innerHTML = `<div class="pad3">${keyHTML}</div><div class="pills" id="pp" style="justify-content:center"><span class="pill o" id="eu">EYES UP</span></div>`; $('kk5').insertAdjacentHTML('beforeend', '<i></i>'); }
        const light = (k, finger, at0) => { const e = $('kk' + k); const on = t >= at0; e.style.background = on ? FING[finger] : '#f3efe6'; e.style.color = on ? '#fff' : '#141414'; e.querySelector('small').textContent = on ? finger.toUpperCase() : '';
          const p = on ? spring((t - at0) / 0.4) : 1; e.style.transform = `scale(${on ? 1.12 - 0.12 * p : 1})`; };
        if (t < NEXT) { light('4', 'Index', W(2, 'four')); light('5', 'Middle', W(2, 'five')); light('6', 'Ring', W(2, 'six')); for (const k of ['7', '8', '9', '1', '2', '3']) light(k, 'Index', 1e9); }
        else { for (const [k, f, w] of [['7', 'Index', 'seven'], ['8', 'Middle', 'eight'], ['9', 'Ring', 'nine'], ['1', 'Index', 'one'], ['2', 'Middle', 'two'], ['3', 'Ring', 'three']]) light(k, f, W(6, w)); for (const [k, f] of [['4', 'Index'], ['5', 'Middle'], ['6', 'Ring']]) light(k, f, 0); }
        const bump = t >= W(3, 'bump') && t < NEXT; $('kk5').style.boxShadow = bump ? `0 8px 0 #9c968b, 0 0 0 ${8 + 4 * Math.sin(t * 8)}px #f3c35b` : '0 8px 0 #9c968b';
        hide('eu'); if (t >= W(5, 'up') - 0.05) slam('eu', t, W(5, 'up'));
      }
    },
  };
})();
