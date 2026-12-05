"""Upload pack for a long video: captions.srt (for YouTube's caption upload), chapters, description, tags,
pinned comment. Usage: python3 package.py <video dir>  (reads script.json, timeline.json, package.json)"""
import json, os, sys

def ts(t, srt=True):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f"{h:02}:{m:02}:{int(s):02},{int(round((s % 1) * 1000)):03}" if srt else (f"{h}:{m:02}:{int(s):02}" if h else f"{m}:{int(s):02}")

def phrases(words):
    out, cur, n = [], [], 0
    for i, w in enumerate(words):
        cur.append(w); n += len(w["w"]) + 1
        if (w["w"][-1] in ".,:?!" and n > 22) or n > 56 or i == len(words) - 1:
            out.append(cur); cur, n = [], 0
    return out

def main(d):
    tl = json.load(open(os.path.join(d, "timeline.json")))
    pk = json.load(open(os.path.join(d, "package.json")))
    cues = [p for c in tl["chapters"] for l in c["lines"] for p in phrases(l["words"])]
    with open(os.path.join(d, "captions.srt"), "w") as f:
        for i, p in enumerate(cues, 1):
            f.write(f"{i}\n{ts(p[0]['t0'])} --> {ts(p[-1]['t1'] + 0.15)}\n{' '.join(w['w'] for w in p)}\n\n")
    chapters = "\n".join(f"{ts(0 if i == 0 else c['start'], False)} {pk['chapter_titles'].get(c['id'], c['name'])}" for i, c in enumerate(tl["chapters"]))
    desc = "\n".join(pk["top"]) + "\n\nChapters\n" + chapters + "\n\n" + "\n".join(pk["body"])
    open(os.path.join(d, "description.txt"), "w").write(desc)
    open(os.path.join(d, "tags.txt"), "w").write(", ".join(pk["tags"]))
    open(os.path.join(d, "pinned-comment.txt"), "w").write(pk["pinned"])
    print(desc); print("\nTAGS:", ", ".join(pk["tags"]), f"({len(', '.join(pk['tags']))} chars)"); print("\nPINNED:", pk["pinned"])

if __name__ == "__main__":
    main(sys.argv[1])
