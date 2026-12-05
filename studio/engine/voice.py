"""Narration with ElevenLabs: one clip per script line, with character timings.

Usage: python3 voice.py <video dir>
Reads <dir>/script.json, writes <dir>/voice/<n>.mp3 and <dir>/voice/timing.json.
Lines already generated with the same text are reused (no characters spent twice).
The key comes from ELEVENLABS_API_KEY or the env file named in ELEVENLABS_ENV_FILE.
"""
import base64, glob, hashlib, json, os, re, shutil, subprocess, sys, urllib.request

VOICE = {"Will": "bIHbv24MWmeRgasZH58o", "Jessica": "cgSgspJ2msm6clMCkdW9"}
# a light robot colour for a cast member with "fx": "robot" (pitch up a touch, short chorus; length unchanged)
FX = {"robot": "asetrate=44100*1.07,aresample=44100,atempo=0.9346,chorus=0.6:0.8:22:0.35:0.25:2,aecho=0.8:0.6:18:0.18"}


def line_key(l, s):
    """Clips are keyed by text; a line said by someone other than the main voice also keys by who says it."""
    who = l.get("who"); cast = s.get("cast", {})
    if not who or cast.get(who, {}).get("voice", s.get("voice", "Will")) == s.get("voice", "Will") and not cast.get(who, {}).get("fx"):
        return hashlib.sha1(l["say"].encode()).hexdigest()[:12]
    return hashlib.sha1((who + "|" + l["say"]).encode()).hexdigest()[:12]
SETTINGS = {"stability": 0.5, "similarity_boost": 0.75, "style": 0.0, "use_speaker_boost": True}
MODEL = "eleven_multilingual_v2"


def key():
    k = os.environ.get("ELEVENLABS_API_KEY", "")
    if not k and os.environ.get("ELEVENLABS_ENV_FILE"):
        for line in open(os.environ["ELEVENLABS_ENV_FILE"]):
            if "eleven" in line.lower() and "=" in line:
                k = re.sub(r'["\s]', "", line.split("=", 1)[1])
    if not k:
        sys.exit("No ElevenLabs key: set ELEVENLABS_API_KEY or ELEVENLABS_ENV_FILE")
    return k


def tts(text, prev, nxt, voice_id, api_key):
    body = json.dumps({"text": text, "model_id": MODEL, "voice_settings": SETTINGS,
                       "previous_text": prev, "next_text": nxt}).encode()
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128",
        data=body, headers={"xi-api-key": api_key, "content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read())


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                         capture_output=True, text=True).stdout
    return float(out.strip())


def main(d):
    s = json.load(open(os.path.join(d, "script.json")))
    os.makedirs(os.path.join(d, "voice"), exist_ok=True)
    tpath = os.path.join(d, "voice", "timing.json")
    old = json.load(open(tpath)) if os.path.exists(tpath) else {}
    L = [l for c in s["chapters"] for l in c["lines"]]; lines = [l["say"] for l in L]
    api_key = None
    out, spent = {}, 0
    for i, text in enumerate(lines):
        h = line_key(L[i], s); who = s.get("cast", {}).get(L[i].get("who"), {})
        vid = VOICE[who.get("voice", s.get("voice", "Will"))]
        mp3 = os.path.join(d, "voice", f"{h}.mp3")
        if h in old and os.path.exists(mp3):
            out[h] = old[h]
            continue
        found = None   # reuse a clip another video already paid for
        for tj in glob.glob(os.path.join(d, "..", "*", "voice", "timing.json")):
            other = json.load(open(tj))
            if h in other and os.path.exists(os.path.join(os.path.dirname(tj), other[h]["file"])):
                shutil.copy(os.path.join(os.path.dirname(tj), other[h]["file"]), mp3); found = other[h]; break
        if found:
            out[h] = found; continue
        api_key = api_key or key()
        r = tts(text, " ".join(lines[max(0, i - 2):i]), " ".join(lines[i + 1:i + 3]), vid, api_key)
        open(mp3, "wb").write(base64.b64decode(r["audio_base64"]))
        if who.get("fx"):
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", mp3, "-af", FX[who["fx"]], "-b:a", "128k", mp3 + ".fx.mp3"], check=True); os.replace(mp3 + ".fx.mp3", mp3)
        a = r.get("normalized_alignment") or r["alignment"]
        # word timings from character timings
        words, cur, start = [], "", None
        for ch, t0, t1 in zip(a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"]):
            if ch.isspace():
                if cur: words.append({"w": cur, "t0": start, "t1": last}); cur = ""
                continue
            if not cur: start = t0
            cur += ch; last = t1
        if cur: words.append({"w": cur, "t0": start, "t1": last})
        out[h] = {"text": text, "file": f"{h}.mp3", "dur": duration(mp3), "words": words}
        spent += len(text)
        print(f"  {i+1:>2}/{len(lines)}  {out[h]['dur']:.2f}s  {text[:60]}", flush=True)
    json.dump(out, open(tpath, "w"), indent=1)
    total = sum(v["dur"] for v in out.values() if v["text"] in lines)
    print(f"{len(lines)} lines, {total:.1f}s of speech, {spent} characters spent this run")


if __name__ == "__main__":
    main(sys.argv[1])
