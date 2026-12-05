"""Per-speaker mouth loudness per frame for dialogue videos. Usage: python3 amp2.py <dir> -> <dir>/amp.json {who: [..]}"""
import json, subprocess, sys, numpy as np, os
sys.path.insert(0, os.path.dirname(__file__)); from voice import line_key
d = sys.argv[1]; FPS = 30; SR = 48000
s = json.load(open(f"{d}/script.json")); tl = json.load(open(f"{d}/timeline.json")); tm = json.load(open(f"{d}/voice/timing.json"))
N = int(tl["duration"] * FPS) + 2; out = {}
src = {(l["say"], l.get("who")): l for c in s["chapters"] for l in c["lines"]}
for c in tl["chapters"]:
    for l in c["lines"]:
        v = tm[line_key(src[(l["say"], l["who"])], s)]
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{d}/voice/{v['file']}", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
        hop = SR // FPS; e = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a) - hop, hop)])
        lead = max(0.0, v["words"][0]["t0"] - 0.06) if s.get("tight") else 0.0   # timeline.py skips this much of the clip
        e = e[int(round(lead * FPS)):]
        arr = out.setdefault(l["who"], np.zeros(N)); f0 = int(round(l["start"] * FPS))
        n = min(len(e), int((l["end"] - l["start"]) * FPS) + 2, N - f0); arr[f0:f0 + n] = np.maximum(arr[f0:f0 + n], e[:n])
for k, v in out.items():
    v /= np.percentile(v[v > 0], 92); out[k] = [round(float(min(1, x)), 2) for x in np.convolve(v, [.25, .5, .25], "same")]
json.dump(out, open(f"{d}/amp.json", "w")); print("amp", {k: len(v) for k, v in out.items()})
