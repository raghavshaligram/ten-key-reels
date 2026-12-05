"""An original, code-made music bed + whooshes for dialogue Shorts, ducked under the voices.
Usage: python3 bed.py <dir>  -> <dir>/mix.wav (narration + bed + a whoosh at each chapter start)"""
import json, subprocess, sys, numpy as np
d = sys.argv[1]; SR = 48000
tl = json.load(open(f"{d}/timeline.json")); N = int((tl["duration"] + .3) * SR); t = np.arange(N) / SR
rng = np.random.default_rng(7); bed = np.zeros(N)
BPM = 92; beat = 60 / BPM; bar = 4 * beat
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
CH = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 64]]   # Am7, Fmaj7, Cmaj7, G6
def env(n, a, r): x = np.arange(n) / SR; return np.minimum(1, x / a) * np.exp(-x / r)
def put(at, s, g=1.0):
    i = int(at * SR); s = s[: max(0, N - i)]
    if i >= 0: bed[i:i + len(s)] += s * g
k = 0
while k * bar < tl["duration"] + bar:
    ch = CH[k % 4]; at = k * bar
    for hit in [0, 1.5 * beat, 2.5 * beat]:   # soft keys, a lazy rhythm
        n = int(1.6 * SR); x = np.arange(n) / SR
        tone = sum(np.sin(2 * np.pi * midi(m) * x) * (.6 + .4 * np.sin(2 * np.pi * 4.5 * x)) + .25 * np.sin(2 * np.pi * 2 * midi(m) * x) for m in ch) / len(ch)
        put(at + hit, tone * env(n, .01, .55), .22 if hit == 0 else .13)
    n = int(bar * SR); x = np.arange(n) / SR; put(at, np.sin(2 * np.pi * midi(ch[0] - 24) * x) * env(n, .02, 1.2), .28)   # bass
    for b in range(4):   # kick on 1 and 3, soft hats
        if b % 2 == 0: m = int(.25 * SR); x = np.arange(m) / SR; put(at + b * beat, np.sin(2 * np.pi * (55 + 70 * np.exp(-x * 30)) * x) * env(m, .002, .09), .35)
        for h in [0, .5]: m = int(.05 * SR); put(at + (b + h) * beat, rng.normal(0, 1, m) * env(m, .001, .012), .035 if h else .02)
    k += 1
bed = np.convolve(bed, np.ones(6) / 6, "same")   # take the edge off
for c in tl["chapters"][1:]:   # a whoosh into each step
    m = int(.6 * SR); x = np.arange(m) / SR; nz = rng.normal(0, 1, m); f = np.convolve(nz, np.ones(8) / 8, "same")
    put(c["start"] - .25, f * np.sin(np.pi * x / .6) ** 2 * 1.2, .9)
voice = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{d}/narration.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
# duck the bed while someone talks
e = np.abs(v); e = np.convolve(e, np.ones(int(.12 * SR)) / int(.12 * SR), "same"); duck = 1 - .55 * np.minimum(1, e / (np.percentile(e, 90) + 1e-9))
mix = v + bed / (np.abs(bed).max() + 1e-9) * .16 * duck
fade = np.minimum(1, (N - np.arange(N)) / (1.5 * SR)); mix *= np.where(np.arange(N) > N - 1.5 * SR, fade, 1)
pcm = (np.clip(np.repeat(mix[:, None], 2, 1), -1, 1) * 32767).astype(np.int16).tobytes()
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", f"{d}/mix.wav"], input=pcm, check=True); print("mix", d)
