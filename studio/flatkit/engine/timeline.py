"""Lay the voice clips on one timeline. Usage: python3 timeline.py <video dir>
Writes <dir>/timeline.json (chapters, lines with start/end and word times) and <dir>/narration.wav."""
import hashlib, json, os, re, subprocess, sys

# Captions use normal spelling (10-key, 95%, 10,000) while the voice reads the spelled-out script.
CAPTION = [
    ("nine thousand five hundred forty", "9,540"), ("ninety-five point seven percent", "95.7%"),
    ("ten key typing test dot com", "10keytypingtest.com"), ("eight to ten thousand", "8,000 to 10,000"),
    ("nine and a half thousand", "9,500"), ("a hundred and sixty-seven", "167"), ("a hundred and fifty", "150"),
    ("twelve eighty-four fifty", "1,284.50"), ("ninety-five percent", "95%"), ("ninety-nine percent", "99%"),
    ("ninety percent", "90%"), ("four percent", "4%"), ("three percent", "3%"), ("ten thousand", "10,000"),
    ("eleven thousand", "11,000"), ("twelve thousand", "12,000"), ("nine thousand", "9,000"), ("five thousand", "5,000"),
    ("twenty-three", "23"), ("twenty-one", "21"), ("seven-digit", "7-digit"), ("ninety degrees", "90 degrees"),
    ("K P H", "KPH"), ("ten-key", "10-key"), ("one-minute", "1-minute"), ("zero to nine", "0 to 9"),
    ("eight keystrokes", "8 keystrokes"), ("one wrong entry in twenty", "1 wrong entry in 20"),
]

def caption_words(words, extra=()):
    """Merge spoken words into display words, keeping the first word's start and the last word's end."""
    out, i = [], 0
    norm = lambda w: re.sub(r"[^\w'-]", "", w.lower())
    while i < len(words):
        for spoken, shown in list(extra) + CAPTION:
            sp = spoken.lower().split()
            seg = words[i:i + len(sp)]
            if len(seg) == len(sp) and [norm(w["w"]) for w in seg] == [norm(x) for x in sp]:
                tail = re.sub(r"^.*?([^\w%']*)$", r"\1", seg[-1]["w"])
                head = re.match(r"^\W*", seg[0]["w"]).group(0)
                out.append({"w": head + shown + tail, "t0": seg[0]["t0"], "t1": seg[-1]["t1"]}); i += len(sp); break
        else:
            out.append(words[i]); i += 1
    return out

GAP_LINE = 0.35      # pause between lines
GAP_CHAPTER = 1.1    # pause when a chapter starts (the chapter card plays here)
LEAD_IN = 0.25       # narration starts almost at once: something must land in the first half-second
TAIL = 3.0           # end card holds after the last word

from voice import line_key


def main(d):
    s = json.load(open(os.path.join(d, "script.json")))
    timing = json.load(open(os.path.join(d, "voice", "timing.json")))
    t, chapters, inputs = LEAD_IN, [], []
    for ci, c in enumerate(s["chapters"]):
        if ci: t += s.get("gap_chapter", GAP_CHAPTER)
        ch = {"id": c["id"], "name": c["name"], "start": round(t - (s.get("gap_chapter", GAP_CHAPTER) if ci else LEAD_IN), 3), "lines": []}
        for li, l in enumerate(c["lines"]):
            if li: t += l.get("gap", s.get("gap", GAP_LINE))
            v = timing[line_key(l, s)]
            tight = s.get("tight")
            lead = max(0.0, v["words"][0]["t0"] - 0.06) if tight else 0.0      # dialogue: skip the clip's silence before the first word
            st = t - lead; end = st + (min(v["dur"], v["words"][-1]["t1"] + 0.12) if tight else v["dur"])
            ch["lines"].append({"say": l["say"], "show": l.get("show", ""), "who": l.get("who", ""), "tag": l.get("tag", ""), "start": round(t, 3), "end": round(end, 3),
                                "words": caption_words([{"w": w["w"], "t0": round(st + w["t0"], 3), "t1": round(st + w["t1"], 3)} for w in v["words"]], s.get("captions", []))})
            inputs.append((os.path.join(d, "voice", v["file"]), st, lead))
            t = end
        chapters.append(ch)
    total = round(t + s.get("tail", TAIL), 3)
    for i, ch in enumerate(chapters):
        ch["end"] = chapters[i + 1]["start"] if i + 1 < len(chapters) else total
    json.dump({"duration": total, "chapters": chapters}, open(os.path.join(d, "timeline.json"), "w"), indent=1)
    # one narration track: each clip delayed to its start
    args = ["ffmpeg", "-y", "-v", "error"]
    for f, _, _ in inputs: args += ["-i", f]
    def gain(f):   # every clip at the same loudness, so neither speaker sounds quieter
        import numpy as np
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
        a = a[np.abs(a) > 0.02]; rms = float(np.sqrt(np.mean(a ** 2))) if len(a) else 0.1
        return min(4.0, 0.16 / max(rms, 1e-4))
    parts = [f"[{i}:a]aresample=48000,atrim=start={ld:.3f},asetpts=PTS-STARTPTS,volume={gain(f):.3f},adelay={int((st+ld)*1000)}|{int((st+ld)*1000)}[a{i}]" for i, (f, st, ld) in enumerate(inputs)]
    mix = "".join(f"[a{i}]" for i in range(len(inputs))) + f"amix=inputs={len(inputs)}:normalize=0,apad=whole_dur={total}[out]"
    args += ["-filter_complex", ";".join(parts) + ";" + mix, "-map", "[out]", "-ac", "2", "-ar", "48000", os.path.join(d, "narration.wav")]
    subprocess.run(args, check=True)
    print(f"{len(chapters)} chapters, {sum(len(c['lines']) for c in chapters)} lines, {total:.1f}s")
    for c in chapters: print(f"  {c['start']:7.2f}  {c['name']}")

if __name__ == "__main__":
    main(sys.argv[1])
