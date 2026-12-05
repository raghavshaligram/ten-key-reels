"""Voice loudness per frame (0..1) for the presenter's lip sync. Usage: python3 amp.py <video dir> -> <dir>/amp.json"""
import json, subprocess, sys, numpy as np
d = sys.argv[1]; FPS = 30
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{d}/narration.wav", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.float32); hop = 48000 // FPS
v = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a), hop)])
v = v / (np.percentile(v[v > 0], 95) if (v > 0).any() else 1); v = np.convolve(v, [.25, .5, .25], "same")
json.dump([round(float(min(1, x)), 2) for x in v], open(f"{d}/amp.json", "w")); print("amp", len(v))
