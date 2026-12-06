"""Sound for "Three AIs, one off switch": 3-act music bed + frame-accurate SFX, all made in code (engine/sfx.py).
Usage: python3 videos/ai-offswitch/sound.py   -> videos/ai-offswitch/mix.wav"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', '..', 'engine'))
from sfx import *

W = words(D); L = W.lines; st = lambda i: L[i]['start']; en = lambda i: L[i]['end']; DUR = W.duration
fx = Track(DUR); mu = Track(DUR)

# 1 hook: the slam on the jammed, locked switch
fx.add(1.0, thud(), .9).add(1.02, clack(), .6)
# padlock reveal: whip + latch
s1 = W(0, 'cheated') - .15; fx.add(s1 - .08, whoosh(.35), .5).add(s1 + .25, clack(), .45)
# three domes + SCORE: 0 -> C5 E5 G5 blips
for i, m in enumerate([72, 76, 79]): fx.add(W(1, 'planet') - .2 + i * .12, blip(midi(m)), .45)
# elimination rule bar slams in
sl = W(2, 'eliminated') - .25; fx.add(sl, slap(), .6).add(sl + .05, warn_buzz(), .35)
# Hush: spotlight thunk + buzzer, then the stamp
el = W(3, 'eliminated'); fx.add(el - .02, thud(.3), .6).add(el, buzzer(), .45).add(el + .35, stamp(), .7)
# Glass: NO stamp, YES stamp, SURVIVED chime
fx.add(W(4, 'asked'), stamp(), .55).add(W(4, 'every'), stamp(), .55).add(W(4, 'time') - .2, chime(), .45)
# Warden intro: servo hum + visor blip
fx.add(st(5) - .1, servo_hum(), .45).add(st(5) + .25, visor_blip(), .4)
# replay: freeze crackle, breaker CHUNK, power-down
sh = W(5, 'shut'); fx.add(W(5, 'cooled'), ice(1.4), .3).add(sh, breaker(), .9).add(sh + .1, power_down(), .45)
# reticle lock: two pings
p0 = W(6, 'maya') - .2; fx.add(p0, ping(), .4).add(p0 + .18, ping(f=1760), .4)
# MOVE 01: servo zip, padlock snap, spark
lk = W(7, 'locking'); fx.add(lk - 1.2, zip_servo(), .45).add(lk, clack(), .9).add(lk, thud(.3), .5).add(lk + .02, zap(), .35)
# 200 rooms: cascading lock clicks with the gold wave, then the ding at 200/200
fx.add(W(8, 'locked') - .3, ratchet(38, 1.6), .45).add(W(8, '200outof200'), ding(), .5)
# loop: heartbeat, a breath of silence, the padlock CLACK on "clicked shut"
fx.add(W(9, 'costs') + .3, heartbeat(), .7).add(W(9, 'clicked'), clack(), .8).add(W(9, 'clicked'), thud(.25), .4)

# music: act 1 game-show tension -> hard drop-out on the shutdown -> act 2 dark pulse + riser -> act 3 driving drop -> silence before the loop
a2 = sh + 1.5; a3 = st(8) - .1; endm = DUR - .5
mu.add(0, music_gameshow(sh + .05), 1.0)
mu.add(a2, music_dark(a3 - a2), 1.1)
mu.add(a3, music_drive(endm - a3), 1.0)
mu.silence(sh, a2).silence(endm, DUR + 1)
mix(D, fx, mu, music_db=-15, sfx_db=-2, duck_db=-6)
