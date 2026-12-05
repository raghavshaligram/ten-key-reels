---
name: app-dialogue-shorts
description: Make 3D two-character dialogue videos about any of the user's apps - Dev asks, Kip the robot shows the real app - as 9:16 Shorts/Reels (three steps) or 16:9 long-form YouTube videos (chapters), with ElevenLabs voices, lip sync, keyword captions and a music bed, all drawn in code. Use for any app promo Short, Reel or long video in this locked style.
---

# App dialogue videos (the locked "Dev & Kip" style): Shorts and long form

A 60-70 s vertical video in a low-poly 3D studio drawn in code (three.js). **Dev**, a young man in a director's chair,
has a problem; **Kip**, an orange robot with a ring, shows him the user's app in **three steps**. A dark step panel at the
top shows the **real app** (screenshots and a screen recording). White captions with gold keywords sit where no face is.
No paid video or image generation: everything is drawn by `kit/engine/dialogue.html` and rendered by Playwright + ffmpeg.

The look was approved on 2026-12-05 (10keytypingtest.com, Short 1). Do not change it unless the user asks:
see `references/look.md` for the exact colours, voices, camera and caption rules.

## What you need

- Node 20+, Python 3 with numpy, ffmpeg. Playwright's Chromium (WebGL runs on SwiftShader, no GPU needed).
- An ElevenLabs key (TTS permission is enough) in `ELEVENLABS_API_KEY`, or a file named by `ELEVENLABS_ENV_FILE`
  containing a line `ELEVENLABS_API_KEY=...`. Never print, commit or copy the key anywhere.
- The app's URL(s). Every number and claim must come from the app itself or its own pages.

## Steps

1. **Set up the kit (once).** Copy `kit/` from this skill into a work folder (e.g. `<repo>/shorts-kit/`), then
   `sh setup.sh` there. One video = one folder under `videos/<name>/`.

2. **Pick the topic and get the facts.** One job the app does, told as a problem Dev has ("my interview has a 10-key
   test", "I have to split this bill", ...). Open the app and its help/guide pages (WebFetch or a browser) and write
   down the facts you will use, with the page each came from. If a page doesn't say it, the video doesn't say it.

3. **Capture the real app.** Copy `templates/capture.json` to the video folder and fill it:
   - `shots`: one screenshot per screen you will show (home, the tool, the result). Use `steps` to click/type into
     the app first (click the input before typing). Names become `IMG.<name>` in the film.
   - `record` (optional): a short screen recording of the app being used (keys typed at set times). It becomes
     `book.at(seconds)` in the film; numbers shown on screen then come from a real run.
   - Run `node engine/capture.cjs videos/<name>` and look at `assets/*.jpg` (Read them) before going on.

4. **Write the dialogue** from `templates/script.json`:
   - 18-20 lines, about 150 words, 55-70 s. Structure: hook (Dev's problem, 4 lines) -> Step one / Step two /
     Step three (Kip says "Step one.", "Step two.", "Step three." to open each) -> a calm, falling last line from Kip.
   - Dev: short, emotional, reacts ("Wait, you can DO that?", "That's IT?"). Kip: calm, plain, exact.
   - One stressed word per Dev line in CAPITALS (it is both stressed by the voice and gold in the captions).
   - `tag` = the emotion, an ElevenLabs v3 audio tag without brackets: panicked, surprised, skeptical, curious,
     cocky, shocked, nervous, hopeful, determined (Dev); warm, amused, confident, calm, teasing, proud, gently (Kip).
     The tag also picks Dev's gesture and Kip's happy eyes.
   - Spell for the voice: say "app example dot com", "K P H", numbers in words. Add `captions` pairs to show them
     normally (`["app example dot com", "app.example.com"]`); common numbers are already mapped in `timeline.py`.
   - If the youtube-agent / instagram-agent skills exist, score Dev's first line with their hook scorer and keep the best.
   - Honesty: no invented users, reviews, results or scores. Dev and Kip never claim a personal result; numbers are
     "this run". The user approves the script before the full render.

5. **Voices, timing, lip sync, music.**
   ```
   python3 engine/voice.py videos/<name>      # ElevenLabs v3 with the emotion tags; cached per line, re-runs are free
   python3 engine/timeline.py videos/<name>   # tight dialogue timing, even loudness, captions -> timeline.json + narration.wav
   python3 engine/amp2.py videos/<name>       # mouth movement per speaker, aligned to the trimmed clips
   python3 engine/bed.py videos/<name>        # original music bed in code, ducked under the voices, whoosh per step -> mix.wav
   ```
   After `timeline.py`, print the words with their line numbers (timeline.json) - the film refers to them.

6. **Write the film** from `templates/film.js` (copy to the video folder). Edit only `CFG`:
   - `intro.cards`: 2-3 real screens that pop above the set on Kip's second line.
   - `steps[]`: `from` = index of Kip's "Step ..." line; `title` (3-4 words); `url`; either `asset` + `crop`
     (fx, fy, fw, fh of the image) or `live` (the recording, `from`, `speed`, `crop`); `rings` around the thing being
     named, timed with `[line, word]`; `pills` that slam in on a word (FREE, NO SIGN-UP, 1 MINUTE...); `term` lines
     (the dark box under the screen) for live counts and the comparison at the end.
   - `end`: "Send this to a friend who ..." + the free link + "Follow for the next one".
   - `keywords`: the gold words (numbers, the app's key terms, "free", the deadline).
   Shots, gestures, eyes and caption placement are automatic from who speaks and the tags.

7. **Check stills before the full render.**
   `node engine/render.cjs videos/<name> stills 1,6,14,25,40,58,66` -> Read `sheet.jpg`. Check: captions never on a
   face, panel text readable on a phone, rings on the right thing, numbers match the capture, nothing cut off.

8. **Render.** `node engine/render.cjs videos/<name> full --jobs 2` -> `out_1080x1920.mp4` (about 6 min for 65 s on
   2 CPUs). Pull 3-4 frames with ffmpeg and look at them, and check the duration and that audio is present.

9. **Deliver.** Send `out_1080x1920.mp4` with a title, a description with the app link (UTM-tagged if the app counts
   sources), and 3-5 hashtags. Nothing is posted by you; the user uploads.

## Long form (16:9 YouTube videos)

Same studio, characters, voices, captions and sound, laid out for 1920x1080: Dev and Kip on the left third, the panel
on the right two thirds (the app shows bigger than in a Short), captions along the bottom, and a full-screen chapter
card ("CHAPTER 2 · The columns") in the pause before each chapter. Approved as a 30 s sample on 2026-12-05
(`kit/example/tenkey-long2-sample`).

What changes from the Short steps above:
- **Script** from `templates/script-long.json`: `"format": "long"` (render.cjs then picks 1920x1080), `"gap_chapter": 1.2`
  (room for the chapter card). Structure: a 20-30 s cold open (Dev's problem, as the title promises it; Kip opens the
  loop) -> 5-8 chapters with a short `name` each (these become the YouTube chapters) -> a recap that closes the opening
  loop and names the next video. 6-10 minutes, about 140-150 spoken words a minute. Inside each chapter keep the
  Short's rhythm: Kip shows one idea on the app, Dev reacts with one stressed word, Kip adds the detail, Dev sums up.
- **Retention**: every chapter needs a NEW visual on the panel (a live run, a drawn keypad, a comparison, a ring
  on the result...), never the same screen twice in a row. If the retention-pass skill exists, run it on the script
  before recording the voices. If youtube-agent exists, score the title + thumbnail and the cold open line.
- **Film** from `templates/film-long.js`: `CFG.panels` has one entry per script chapter (cold open first), each
  `kind: 'shot'` (a screenshot + crop), `'live'` (the recording) or `'html'` (your own markup, e.g. a big drawn keypad,
  with an `update(t)` that lights things on spoken words - see the example). Chapter cards, shots, gestures and
  captions are automatic. The camera uses the wider landscape framings (two-shot, close-ups, and a wide every third line).
- **Render**: `node engine/render.cjs videos/<name> full --jobs 2` -> `out_1920x1080.mp4`, about 6 minutes of
  rendering per minute of video. Render one chapter's stills first and check them (faces, panel readable at 1080p).
- **Cost**: about 8,000-10,000 ElevenLabs characters for an 8-minute video (voice.py caches every line, so retakes
  of other lines are free).
- **Deliver**: the video, the thumbnail, a title, a description with chapter timestamps (from timeline.json chapter
  starts, `0:00` first) and the app link, tags, and a pinned comment.
- **Shorts from the long video**: copy one chapter's lines into a Short script (`format` left out) with the same cast
  and `tag`s; `voice.py` reuses the clips from sibling video folders, so no new voice credits are spent. Re-render it
  vertically with `templates/film.js`; its description links to the long video.

## Fixes that came up (don't repeat them)

- Lip sync late: the timeline trims each clip's leading silence; `amp2.py` must trim the same amount (it does).
- One voice quieter: `timeline.py` evens loudness per clip; don't add effects that thin a voice (the robot chorus was rejected).
- Captions over faces: `dialogue.html` projects both heads every frame and moves the caption; keep `subSlots`.
- Too dark / too bright: keep the exposure and light values in `references/look.md`; compare a still side by side with the reference look before changing them.
- `file://` images can't be WebGL textures: real screens go in the HTML panel/cards, never on 3D objects.
