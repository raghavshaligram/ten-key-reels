"""Sound kit for the flat explainer videos: sound effects and music made in code (numpy), no samples, no licences.

Use from a video's sound.py:
    import sys; sys.path.insert(0, '<kit>/engine'); from sfx import *
    W = words(video_dir)                       # W(line, 'word') -> seconds, same spelling rules as film.js
    sfx = Track(duration); sfx.add(t, clack(), gain=.5)
    music = Track(duration); music.add(0, beat_act(...))
    mix(video_dir, sfx, music)                 # VO + ducked music + SFX -> <dir>/mix.wav at -14 LUFS, -1 dBTP
"""
import json, os, re, subprocess
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
RNG = np.random.default_rng(11)


# ── helpers ──────────────────────────────────────────────────────────────────────────────────
def T(d): return np.arange(int(d * SR)) / SR
def env(d, a=.005, r=.2, curve=1.0):
    t = T(d); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r) ** curve
def noise(d): return RNG.standard_normal(int(d * SR))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def sweep(f0, f1, d, kind='sine', curve='exp'):
    t = T(d); f = f0 * (f1 / f0) ** (t / d) if curve == 'exp' else f0 + (f1 - f0) * t / d
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) if kind == 'sine' else (2 * (ph / (2 * np.pi) % 1) - 1) if kind == 'saw' else np.sign(np.sin(ph))
def tone(f, d, kind='sine'): return sweep(f, f, d, kind)
def norm(x, p=1.0): m = np.max(np.abs(x)) or 1; return x / m * p
def cat(*xs): return np.concatenate(xs)
def at(n_total, pieces):
    out = np.zeros(n_total)
    for t0, x in pieces:
        i = int(t0 * SR); x = x[: max(0, n_total - i)]; out[i:i + len(x)] += x
    return out
def midi(m): return 440 * 2 ** ((m - 69) / 12)


# ── sound effects (each returns a mono array, peak ≈ 1) ───────────────────────────────────────
def thud(d=.45):        # heavy button / body impact with a sub punch
    return norm(sweep(110, 38, d) * env(d, .002, .12) + .5 * lp(noise(d), 900) * env(d, .001, .02) + .6 * tone(42, d) * env(d, .01, .2))
def clack(d=.22):       # steel padlock / latch: two metallic ticks
    def tick():
        x = sum(tone(f, d) * env(d, .0005, r) for f, r in [(2100, .05), (3370, .035), (5230, .025), (7400, .015)])
        return x + 1.5 * bp(noise(d), 2500, 9000) * env(d, .0003, .006)
    return norm(at(int((d + .04) * SR), [(0, tick()), (.035, .8 * tick())]))
def whoosh(d=.45, up=True):
    n = noise(d); t = T(d); k = t / d; out = np.zeros_like(n)
    for i in range(8):   # moving band
        s, e = int(i * len(n) / 8), int((i + 1) * len(n) / 8); f = 300 * (12 if up else 1 / 12) ** ((i + .5) / 8) if up else 4000 * (1 / 12) ** ((i + .5) / 8)
        out[s:e] = bp(n, max(80, f * .6), min(20000, f * 1.8))[s:e]
    return norm(out * np.sin(np.pi * k) ** 1.5)
def blip(f, d=.28):     # marimba-ish game-show blip
    return norm(tone(f, d) * env(d, .002, .09) + .35 * tone(f * 4, d) * env(d, .001, .03) + .2 * tone(f * 9.9, d) * env(d, .001, .01))
def slap(d=.18):        # paper / cardboard slap
    return norm(lp(noise(d), 3500) * env(d, .0008, .025) + .6 * sweep(180, 70, d) * env(d, .001, .05))
def warn_buzz(d=.45, f=98):
    return norm(lp(tone(f, d, 'square') + .6 * tone(f * 1.01, d, 'saw'), 1800) * env(d, .01, .6) * (T(d) < d - .03))
def buzzer(d=.75):      # game-show elimination buzzer
    x = tone(150, d, 'saw') + tone(157, d, 'saw') + .5 * tone(300, d, 'square')
    return norm(lp(x, 2600) * np.minimum(1, T(d) / .01) * np.minimum(1, (d - T(d)) / .05))
def stamp(d=.3):        # rubber stamp slam
    return norm(thud(d) * .7 + slap(d) * .8)
def chime(d=1.1):       # bright achievement arpeggio
    out = np.zeros(int(d * SR))
    for i, m in enumerate([84, 88, 91, 96]):
        x = tone(midi(m), d - i * .07) * env(d - i * .07, .002, .35) + .3 * tone(midi(m) * 2.76, d - i * .07) * env(d - i * .07, .002, .12)
        out += at(len(out), [(i * .07, x)])
    return norm(out)
def servo_hum(d=1.1):   # heavy machine powering up
    t = T(d); f = 70 + 30 * t / d + 3 * np.sin(2 * np.pi * 6 * t)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .5 * (2 * (np.cumsum(f * 2) / SR % 1) - 1)
    return norm(lp(x, 900) * np.minimum(1, t / .25) * np.minimum(1, (d - t) / .2))
def visor_blip(d=.22): return norm(sweep(700, 1900, d) * env(d, .002, .08))
def ice(d=1.2):         # freezing crackle
    out = np.zeros(int(d * SR))
    for k in range(70):
        t0 = RNG.uniform(0, d - .02); c = bp(noise(.015), 3000, 12000) * env(.015, .0002, .003) * RNG.uniform(.3, 1)
        out += at(len(out), [(t0, c)])
    return norm(out + .2 * hp(noise(d), 6000) * np.sin(np.pi * T(d) / d))
def breaker(d=.6):      # industrial breaker CHUNK
    return norm(thud(d) + .6 * at(int(d * SR), [(0, clack(.25))]) + .4 * lp(noise(d), 400) * env(d, .001, .08))
def power_down(d=1.0):  # whine falling
    t = T(d); return norm(sweep(900, 50, d) * (1 - t / d) ** .6 + .3 * sweep(1800, 100, d, 'saw') * (1 - t / d) ** 1.2)
def ping(d=.35, f=1560): return norm(tone(f, d) * env(d, .001, .07) + .3 * tone(f * 2, d) * env(d, .001, .03))
def riser(d=3.0):       # tension swell
    t = T(d); x = sweep(120, 900, d, 'saw') * .4 + hp(noise(d), 1500) * (t / d) ** 2 * .6
    return norm(lp(x, 6000) * (t / d) ** 1.6)
def zip_servo(d=.35):   # pneumatic servo zip
    return norm(sweep(260, 1400, d, 'saw') * env(d, .005, .25) * .6 + bp(noise(d), 1500, 6000) * env(d, .005, .12))
def zap(d=.3):          # high-voltage spark
    t = T(d); x = np.sign(np.sin(2 * np.pi * (1800 + 800 * np.sin(2 * np.pi * 37 * t)) * t)) * (RNG.random(len(t)) > .55)
    return norm(hp(x + noise(d) * .5, 1200) * env(d, .001, .09))
def ratchet(n=38, d=2.4):   # cascade of lock clicks over d seconds (accelerating)
    out = np.zeros(int((d + .2) * SR))
    for k in range(n):
        t0 = d * (k / n) ** .85; c = clack(.08) * (.5 + .5 * RNG.random())
        out += at(len(out), [(t0, c * .7)])
    return norm(out)
def ding(d=1.2): return norm(tone(1568, d) * env(d, .001, .5) + .4 * tone(1568 * 2.76, d) * env(d, .001, .15) + .2 * tone(3136, d) * env(d, .001, .3))
def heartbeat(d=.8):
    def thump(): return sweep(70, 40, .18) * env(.18, .004, .05)
    return norm(at(int(d * SR), [(0, thump()), (.24, .7 * thump())]))


# ── music building blocks ─────────────────────────────────────────────────────────────────────
def kick(d=.35): return sweep(140, 42, d) * env(d, .001, .09)
def hat(d=.05, open_=False): return hp(noise(d), 7000) * env(d, .0005, .03 if open_ else .012)
def clap(d=.2): return bp(noise(d), 900, 4000) * (env(d, .001, .015) + .6 * at(int(d * SR), [(.012, env(d - .012, .001, .05))]))
def pluck(f, d=.22): return lp(tone(f, d, 'saw'), 900) * env(d, .002, .07)
def tick(d=.03): return bp(noise(d), 3000, 8000) * env(d, .0003, .004)
def sub_pulse(f=41, d=.5): return tone(f, d) * env(d, .03, .2)
def stab(fs, d=.25): return lp(sum(tone(f, d, 'saw') for f in fs), 2500) * env(d, .002, .09) / len(fs)

def music_gameshow(d, bpm=128):
    """Act 1: ticking game-show tension: muted pluck bass on 8ths, hats, a clock tick, soft kick."""
    n = int(d * SR); b = 60 / bpm; out = np.zeros(n); prog = [45, 45, 48, 48, 43, 43, 44, 47]   # A, C, G, G# (tension)
    k = 0; t = 0
    while t < d:
        bar = int(k / 8) % len(prog); root = midi(prog[bar] - 12)
        out += at(n, [(t, .55 * pluck(root if k % 2 == 0 else root * 2))])
        out += at(n, [(t, .25 * hat())])
        if k % 2 == 0: out += at(n, [(t, .35 * tick())])
        if k % 4 == 0: out += at(n, [(t, .7 * kick())])
        k += 1; t = k * b / 2
    return out
def music_dark(d, bpm=100):
    """Act 2: low pulsing sub + rising tension."""
    n = int(d * SR); b = 60 / bpm; out = np.zeros(n); k = 0
    while k * b < d: out += at(n, [(k * b, .9 * sub_pulse(41 + (k % 4 == 3) * 2, .6))]); k += 1
    return out + .45 * at(n, [(0, riser(d))])
def music_drive(d, bpm=135):
    """Act 3: driving hybrid-trailer drop: four-on-the-floor, claps, 16th hats, octave bass, stabs."""
    n = int(d * SR); s = 60 / bpm / 4; out = np.zeros(n); prog = [45, 45, 41, 43]; k = 0
    while k * s < d:
        t = k * s; bar = int(k / 16) % 4; root = midi(prog[bar] - 12)
        if k % 4 == 0: out += at(n, [(t, .9 * kick())])
        if k % 8 == 4: out += at(n, [(t, .5 * clap())])
        out += at(n, [(t, (.22 if k % 2 else .14) * hat())])
        if k % 2 == 0: out += at(n, [(t, .5 * pluck(root * (2 if k % 4 == 2 else 1), .16))])
        if k % 16 == 0: out += at(n, [(t, .35 * stab([midi(prog[bar] + 12), midi(prog[bar] + 15), midi(prog[bar] + 19)], .5))])
        k += 1
    return out


# ── tracks and mixing ─────────────────────────────────────────────────────────────────────────
class Track:
    def __init__(self, dur): self.x = np.zeros(int(dur * SR) + SR)
    def add(self, t0, sig, gain=1.0):
        i = int(max(0, t0) * SR); sig = np.asarray(sig)[: max(0, len(self.x) - i)]; self.x[i:i + len(sig)] += sig * gain; return self
    def silence(self, t0, t1, fade=.03):
        a, b = int(t0 * SR), int(t1 * SR); f = int(fade * SR)
        g = np.ones(len(self.x)); g[a:b] = 0; g[max(0, a - f):a] = np.linspace(1, 0, min(f, a)); g[b:b + f] = np.linspace(0, 1, len(g[b:b + f])); self.x *= g; return self


def words(d):
    """W(line, word, n=0) -> start time, with the same spelling rule as the film engine."""
    tl = json.load(open(os.path.join(d, 'timeline.json'))); L = [l for c in tl['chapters'] for l in c['lines']]
    nrm = lambda w: re.sub(r"[,.?!]$", "", re.sub(r"[^a-z0-9%,.'-]", "", w.lower()))
    def W(li, word, n=0): return [w['t0'] for w in L[li]['words'] if nrm(w['w']) == word.lower()][n]
    W.lines = L; W.duration = tl['duration']; return W


def load_wav(path, n):
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
    out = np.zeros(n); out[: min(n, len(a))] = a[:n]; return out


def mix(d, sfx, music, music_db=-16, sfx_db=-3, duck_db=-6, out='mix.wav'):
    """VO (narration.wav) + music ducked under the voice + SFX. Music sits music_db below the voice, SFX peaks sfx_db below
    the voice peak; then loudness-normalised to -14 LUFS, -1 dBTP."""
    n = len(sfx.x); vo = load_wav(os.path.join(d, 'narration.wav'), n)
    # voice envelope (attack 40 ms, release 250 ms) -> duck gain
    e = np.abs(vo); win = int(.02 * SR); e = np.convolve(e, np.ones(win) / win, 'same'); on = (e > np.max(e) * .06).astype(float)
    g = np.zeros(n); a, r = 1 - np.exp(-1 / (.04 * SR)), 1 - np.exp(-1 / (.25 * SR)); v = 0
    for i in range(0, n, 64):   # block-wise smoothing (fast enough)
        tgt = on[i]; k = a if tgt > v else r; v += (tgt - v) * (1 - (1 - k) ** 64); g[i:i + 64] = v
    duck = 10 ** (duck_db / 20 * g)
    rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
    m = music.x / (rms(music.x) or 1) * rms(vo) * 10 ** (music_db / 20) * duck
    s = sfx.x / (np.max(np.abs(sfx.x)) or 1) * np.max(np.abs(vo)) * 10 ** (sfx_db / 20)
    total = vo + m + s
    raw = os.path.join(d, '_mix_raw.wav')
    pcm = np.clip(total / (np.max(np.abs(total)) or 1) * .9, -1, 1)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=pcm.astype(np.float64).tobytes(), check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.0:LRA=7', '-ar', '48000', '-ac', '2', os.path.join(d, out)], check=True)
    os.remove(raw); print('mix ->', os.path.join(d, out))
