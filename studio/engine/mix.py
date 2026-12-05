"""Sound under the voice: key clicks timed to the real keystrokes in the footage, a soft swoosh on chapter
cards. Usage: python3 mix.py <video dir>   -> <dir>/mix.wav (narration + effects). All sound is made here."""
import json, os, subprocess, sys, wave
import numpy as np

SR = 48000
RUN_FROM = {"start": 0.4, "typing": 4, "timer": 20, "slip": 26.6, "eyes": 34, "rhythm": 44}   # same as scene.html

def click(seed):
    r = np.random.default_rng(seed); n = int(0.045 * SR); t = np.arange(n) / SR
    body = np.sin(2 * np.pi * (1800 + r.uniform(-150, 150)) * t) * np.exp(-t * 140)
    tick = r.normal(0, 1, n) * np.exp(-t * 400)
    return (0.55 * body + 0.45 * tick) * 0.9

def swoosh():
    n = int(0.5 * SR); t = np.arange(n) / SR; r = np.random.default_rng(7)
    noise = np.convolve(r.normal(0, 1, n), np.ones(40) / 40, mode="same")
    env = np.sin(np.pi * t / t[-1]) ** 2
    return noise * env * 0.6

def main(d):
    tl = json.load(open(os.path.join(d, "timeline.json")))
    sc = json.load(open(os.path.join(d, "script.json")))
    keys = json.load(open(os.path.join(d, sc.get("footage", "footage"), "run.json")))["keys"]
    total = int(tl["duration"] * SR) + SR
    fx = np.zeros(total)
    def add(sig, at, gain):
        i = int(at * SR); j = min(total, i + len(sig)); fx[i:j] += sig[: j - i] * gain
    lines = [l for c in tl["chapters"] for l in c["lines"]]
    for i, l in enumerate(lines):
        kind, arg = l["show"].split(":")
        if kind != "run": continue
        end = lines[i + 1]["start"] if i + 1 < len(lines) else tl["duration"]
        f0 = RUN_FROM.get(arg, 4)
        for k, key in enumerate(keys):
            if f0 <= key["t"] < f0 + (end - l["start"]):
                add(click(k), l["start"] + key["t"] - f0, 0.16 if key["k"] != "Enter" else 0.22)
    for c in tl["chapters"][1:]:
        add(swoosh(), c["start"], 0.09)
    # narration
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(d, "narration.wav"), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    voice = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    n = max(len(voice), total); out = np.zeros(n); out[: len(voice)] += voice; out[: len(fx)] += fx
    peak = np.abs(out).max(); out = out / max(peak, 1e-9) * 0.89 if peak > 0.89 else out
    pcm = (np.clip(out, -1, 1) * 32767).astype(np.int16)
    with wave.open(os.path.join(d, "mix.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print(f"mix.wav: {n / SR:.1f}s, effects peak {np.abs(fx).max():.2f}")

if __name__ == "__main__":
    main(sys.argv[1])
