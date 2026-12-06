"""Sound for the F1 long-form sample: calm bed, a whoosh into the chapter card, skid, impact and buckle clicks."""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', '..', 'engine'))
from sfx import *
W = words(D); L = W.lines; st = lambda i: L[i]['start']; DUR = W.duration
fx = Track(DUR); mu = Track(DUR)
def skid(d=1.1): t = T(d); return norm(bp(noise(d), 1400, 3200) * .6 + sweep(1900, 1300, d) * .4) * np.minimum(1, t / .05) * np.exp(-t / .6)
fx.add(W(0, 'brakes'), skid(), .45).add(W(0, '5times'), thud(.3), .4)
for i in range(5): fx.add(W(0, '5times') + i * .14, clack(.12), .2)
fx.add(W(1, 'six'), whoosh(.4), .3).add(W(1, 'buckle') + .05, clack(), .5)
ch = st(2) - 1.4; fx.add(ch - .1, whoosh(.5), .5).add(ch + .15, blip(midi(79), .5), .35)
fx.add(W(2, '5g'), ding(), .35).add(W(3, 'wheel'), thud(), .7).add(W(4, '6-point'), clack(), .5)
mu.add(0, music_gameshow(ch, bpm=110), 1.0).add(ch + .9, music_gameshow(DUR - ch - .9, bpm=110), 1.0)
mu.silence(ch, ch + .9).silence(DUR - .4, DUR + 1)
mix(D, fx, mu, music_db=-18, sfx_db=-4, duck_db=-6)
