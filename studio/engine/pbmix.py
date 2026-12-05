"""Mix for a playbook Short: narration + real key clicks while the live test is on screen + a pop on each accent word.
Usage: python3 pbmix.py <dir> <start_word> <fast_line> <fast_word> word1,word2,...  -> <dir>/mix.wav"""
import json, subprocess, sys, numpy as np
d, sw, fl, fw, words = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4], sys.argv[5].split(",")
SR = 48000; tl = json.load(open(f"{d}/timeline.json")); N = int((tl["duration"] + 0.5) * SR)
lines = [l for c in tl["chapters"] for l in c["lines"]]
norm = lambda w: w.lower().strip(".,:?!")
def W(word, li=None):
    for i, l in enumerate(lines):
        if li is not None and i != li: continue
        for w in l["words"]:
            if norm(w["w"]) == word: return w["t0"]
sc = json.load(open(f"{d}/script.json")); keys = json.load(open(f"{d}/{sc.get('footage','footage')}/run.json"))["keys"]
out = np.zeros(N); rng = np.random.default_rng(1)
def env(n, a, r): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / r)
def add(t, s): i = int(t * SR); s = s[: max(0, N - i)]; out[i:i + len(s)] += s
start = W(sw) + 0.55; fast = W(fw, fl) - 0.1
for k in keys:
    t = start + k["t"] - keys[0]["t"]
    if t < fast: n = int(.04 * SR); add(t, (rng.normal(0, 1, n) * env(n, .0005, .005) + np.sin(2 * np.pi * 190 * np.arange(n) / SR) * env(n, .001, .015) * .5) * .35)
for w in words:
    t = W(w)
    if t is None: continue
    n = int(.12 * SR); f = np.linspace(500, 1100, n); add(t - .02, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .03) * .22)
voice = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{d}/narration.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
mix = out.copy(); mix[: len(voice)] += voice[:N]
pcm = (np.clip(np.repeat(mix[:, None], 2, 1), -1, 1) * 32767).astype(np.int16).tobytes()
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", f"{d}/mix.wav"], input=pcm, check=True); print("mix", d)
