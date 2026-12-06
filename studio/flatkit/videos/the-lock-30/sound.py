"""Sound for The Lock (first 30 s): clock ticks, room tone, slams, a heartbeat, the whip and the padlock, Warden waking."""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', '..', 'engine'))
from sfx import *
W = words(D); L = W.lines; st = lambda i: L[i]['start']; en = lambda i: L[i]['end']; DUR = W.duration
fx = Track(DUR); mu = Track(DUR)
SLAM = W(0, 'onto'); HARDER = W(2, 'pressed'); STILL = st(3); STOM = W(4, 'stomach'); WHIP0 = W(5, 'heavy') - .05; UP = st(6); WA = W(6, 'warden')
t = 0.0
while t < 4.6: fx.add(t, tick(.04), .35); t += 1.0                          # the wall clock
fx.add(SLAM, thud(), .9).add(SLAM, clack(.15), .3)                           # the slam
t = HARDER
while t < STILL - .1: fx.add(t + .1, thud(.25), .45); t += .4                # pressing harder
fx.add(STOM - .1, heartbeat(), .9).add(STOM + .75, heartbeat(), .6)          # stomach drops
fx.add(WHIP0, whoosh(.38), .6).add(WHIP0 + .38, clack(), .9).add(WHIP0 + .38, sub_pulse(36, 1.2), .8)
fx.add(UP + .1, servo_hum(2.2), .4).add(WA + .2, visor_blip(), .5)
# music: room tone + slow dark pulse, drops out for "Nothing happened", riser into Warden
n = int(DUR * SR); room = lp(noise(DUR), 300) * .25
mu.add(0, room, 1.0).add(.8, music_dark(SLAM - .8, bpm=70), .9).add(STILL, music_dark(UP - STILL, bpm=80), 1.0).add(UP, riser(DUR - UP), .9)
mu.silence(SLAM + .2, STILL - .3)
mix(D, fx, mu, music_db=-17, sfx_db=-3, duck_db=-5)
