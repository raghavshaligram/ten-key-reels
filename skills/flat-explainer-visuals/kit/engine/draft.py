#!/usr/bin/env python3
"""Draft timing for visual work before any voice exists.

  python3 engine/draft.py <video dir>

Reads <dir>/script.json (chapters[].lines[] with "who" and "say", optional "show" for the caption text)
and writes, ONLY where they don't exist yet (pass --force to overwrite):
  timeline.json  estimated word times (about 2.7 words a second, 0.2 s between lines)
  amp.json       fake mouth movement per speaker while they talk, so lip sync can be previewed
  mix.wav        silence of the right length, so a full render works
When the real voices are made (app-dialogue-shorts: voice.py, timeline.py, amp2.py, bed.py) they replace all three.
"""
import json, math, os, struct, sys, wave

d = sys.argv[1]; force = "--force" in sys.argv
S = json.load(open(os.path.join(d, "script.json")))
chapters = S.get("chapters") or [{"id": "main", "name": "", "lines": S.get("lines", [])}]
t = 0.25; out = []; speakers = set()
for c in chapters:
    cs = t; lines = []
    for l in c["lines"]:
        text = l.get("show") or l.get("say") or l.get("text") or ""
        ws = text.split(); words = []; tt = t
        for w in ws:
            dur = 0.16 + 0.045 * len(w.strip(".,?!")) + (0.18 if w[-1:] in ".,?!" else 0)
            words.append({"w": w, "t0": round(tt, 3), "t1": round(tt + dur, 3)}); tt += dur + 0.04
        lines.append({"who": l.get("who", ""), "say": l.get("say", text), "show": l.get("show", ""), "start": round(t, 3), "end": round(tt, 3), "words": words})
        speakers.add(l.get("who", "")); t = tt + S.get("gap", 0.2)
    out.append({"id": c.get("id", ""), "name": c.get("name", ""), "start": round(cs, 3), "lines": lines, "end": round(t, 3)})
    t += S.get("gap_chapter", 0.3) - S.get("gap", 0.2)
dur = round(t + S.get("tail", 2.0), 3)

def write(name, fn):
    p = os.path.join(d, name)
    if os.path.exists(p) and not force: print("kept", p); return
    fn(p); print("wrote", p)

write("timeline.json", lambda p: json.dump({"duration": dur, "chapters": out}, open(p, "w"), indent=1))
def amp(p):
    n = int(dur * 30) + 1; A = {s: [0.0] * n for s in speakers}
    for c in out:
        for l in c["lines"]:
            for w in l["words"]:
                for f in range(int(w["t0"] * 30), int(w["t1"] * 30) + 1):
                    if f < n: A[l["who"]][f] = round(0.25 + 0.6 * abs(math.sin((f / 30 - w["t0"]) * 11)), 3)
    json.dump(A, open(p, "w"))
write("amp.json", amp)
def silence(p):
    w = wave.open(p, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(48000); w.writeframes(b"\0\0" * int(dur * 48000)); w.close()
write("mix.wav", silence)
print("duration", dur, "s,", sum(len(c["lines"]) for c in out), "lines")
