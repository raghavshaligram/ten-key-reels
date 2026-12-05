"""python3 sfx.py <style>: writes <style>/sfx.wav (10.5 s) from the real keystrokes + style events."""
import json, sys, numpy as np, subprocess
SR = 48000; N = int(10.5 * SR); st = sys.argv[1]
d = json.load(open("data.json")); K = d["keys"]; W = lambda li, w: next(x["t0"] for x in d["lines"][li]["words"] if x["w"].lower().strip(".,") == w)
out = np.zeros(N); rng = np.random.default_rng(3)
def add(t, s, g=1.0):
    i = int(t * SR); s = s[: max(0, N - i)]
    if i >= 0: out[i:i + len(s)] += s * g
def env(n, a=0.002, r=0.05): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / r)
def click(g=0.5): n = int(0.05 * SR); return (rng.normal(0, 1, n) * env(n, 0.0005, 0.006) + np.sin(2 * np.pi * 180 * np.arange(n) / SR) * env(n, 0.001, 0.02) * 0.6) * g
def tone(f, dur, wave="sine", r=0.08, g=0.3):
    n = int(dur * SR); t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(np.full(n, f) if np.isscalar(f) else f) / SR
    w = np.sin(ph) if wave == "sine" else np.sign(np.sin(ph)) * 0.5 if wave == "square" else 2 * (ph / (2 * np.pi) % 1) - 1
    return w * env(n, 0.002, r) * g
def sweep(f0, f1, dur, wave="square", g=0.2): n = int(dur * SR); return tone(np.linspace(f0, f1, n), dur, wave, dur / 2, g)
def noise(dur, g=0.2, r=0.1): n = int(dur * SR); return rng.normal(0, 1, n) * env(n, 0.01, r) * g
start = W(0, "here") + 0.55
for k in K:
    t = k["t"] - K[0]["t"] + start
    if t < 10.5: add(t + rng.normal(0, 0.004), click(0.55 if k["k"] == "Enter" else 0.4))
beats = {"column": W(1, "column"), "timer": W(1, "timer"), "keypad": W(1, "keypad"), "here": W(0, "here")}
if st == "screencast":   # 8-bit mascot: jump up-sweep, landing blip; soft UI whooshes on pushes
    for w in ["here", "column", "timer", "keypad"]:
        tj = beats[w] - (0.6 if w != "column" else 0.45); add(tj, sweep(300, 900, 0.12, g=0.12)); add(beats[w] + (0.5 if w == "here" else -0.05), sweep(500, 200, 0.08, g=0.12))
        add(beats[w] - 0.2, noise(0.35, 0.05, 0.12))
    for i, f in enumerate([523, 659, 784]): add(1.0 + i * 0.12, tone(f, 0.15, "square", 0.05, 0.05))
elif st == "gameshow":
    bpm = 120; b = 60 / bpm
    for i in range(int(10.5 / b)):
        t = beats["here"] % b + i * b; add(t, tone(np.linspace(120, 45, int(0.15 * SR)), 0.15, "sine", 0.1, 0.5))
        if i % 2: add(t, noise(0.1, 0.15, 0.04))
        add(t + b / 2, noise(0.03, 0.05, 0.01))
    for w in ["here", "column", "timer", "keypad"]: add(beats[w] - 0.03, sweep(900, 300, 0.18, "saw", 0.12)); add(beats[w] + 0.05, tone(1046, 0.25, "square", 0.1, 0.06))
    add(9.0, np.concatenate([tone(784, 0.12, "square", 0.08, 0.08), tone(1046, 0.3, "square", 0.15, 0.08)]))
elif st == "popart":
    for w in ["here", "column", "timer", "keypad"]: add(beats[w] - 0.02, tone(np.linspace(90, 40, int(0.2 * SR)), 0.2, "sine", 0.12, 0.6) + 0); add(beats[w], noise(0.12, 0.12, 0.03))
    for t in [0.2, 1.1, 2.0]: add(t, noise(0.4, 0.06, 0.15))
    for i, f in enumerate([392, 440, 523, 587]): add(beats[["here", "column", "timer", "keypad"][i]] + 0.05, tone(f, 0.6, "sine", 0.25, 0.12))
out = out / max(1, np.abs(out).max() / 0.6)
pcm = (np.repeat(out[:, None], 2, 1) * 32767).astype(np.int16).tobytes()
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", f"{st}/sfx.wav"], input=pcm, check=True); print("sfx", st)
