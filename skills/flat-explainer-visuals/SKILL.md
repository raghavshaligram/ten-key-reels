---
name: flat-explainer-visuals
description: Draw the approved flat illustrated explainer look in code - warm lamp-lit rooms, a big-headed host with solid eyes and real hands, a mint box robot, chunky glowing props, pointer labels, grain - for 9:16 videos about any of the user's apps. Use for the visuals, colours, characters and props of a video in this style.
---

# Flat illustrated explainer: the visuals

A vertical (1080x1920) video drawn entirely in code as SVG, frame by frame, in a real browser. It has two characters:
- **the host (Dev):** a young man with a big rounded head, solid dark eyes, rosy cheeks, a pointed fringe and a rust jacket over a sage hoodie.
- **the bot (Kip):** a chunky mint box robot with a screen face, LED eyes, voice bars and a gauge on its body.

The rest of the look:
- A new drawn scene for every line, or every beat of a line.
- Chunky, soft-shaded props sitting in a glow.
- Small flat labels with pointers.
- Light film grain.
- Small white rounded captions.

The user approved this look on 2026-12-06 for 10keytypingtest.com Short 1. It matches a reference explainer's craft, but the characters and drawings are our own. Don't change the look unless the user asks.

This skill covers the **visuals only**: colours, characters, shots, props and how to put scenes together. The script, story structure, voices and music are separate. Until the voices exist, `engine/draft.py` gives estimated timing, so every frame can be built and checked first. Once the voices are recorded, run the voice steps of the `app-dialogue-shorts` skill (`voice.py`, `timeline.py`, `amp2.py`, `bed.py`) in the same video folder. They replace the draft timing, the mouth movement and the silent audio.

`references/style-sheet.jpg` shows every asset; look at it first. `references/look.md` holds the rules and values. `references/kit-api.md` lists every function.

## Setup (once)

Copy `kit/` into a work folder (e.g. `<repo>/flat-kit/`) and run `sh setup.sh` there. It needs Node 20+, Python 3 and ffmpeg. Each video gets its own folder, `videos/<name>/`, containing:
- `script.json`: the lines, with `who` and `say`, and optionally `show` for the caption text.
- `film.js`: the scenes.
- `assets/`: real screenshots of the app. `assets/home.jpg` becomes `ASSET.home`.

## Steps

1. **Start the folder.** Copy `templates/script.json` and `templates/film.js` into `videos/<name>/`, put the app's real screenshots in `assets/`, then run:
   `python3 engine/draft.py videos/<name>`. This writes the draft `timeline.json`, `amp.json` and a silent `mix.wav`. Run it again with `--force` whenever the lines change before the voices exist.

2. **Plan one scene per beat.** Every line gets its own drawing, and long lines get a second scene that cuts on their key word. Alternate shots in this rhythm:
   - **The host speaks:** `hostClose(at, mood, {ots?, night?})`. Use `ots: true` (the back of Kip's head in the foreground) about every third host line.
   - **The bot's first answer:** `botClose(at, mood, arm)`.
   - **Moments with both of them** ("Three steps. Watch."): `twoShot(...)`.
   - **Whatever the bot explains:** a prop shot, `propShot(at, theme, draw)`. Use a different theme colour each time, and never the same prop twice in a row.
   - **The ending:** the room, a final prop, the bot small on the desk, and the app's address as a label.

3. **Draw the scenes in `film.js`** using the kit (`const { ... } = FK;`):
   - Time everything to spoken words with `W(line, 'word')`. Labels slide in on the word they name. Numbers count or roll in on the word that says them.
   - Show the real app with `laptop(ASSET.<name>, fx, fw)`, cropped so the part that matters fills the screen.
   - Pick the host's `mood` to match the line. The mood also sets his arms:
     - `panicked`/`shocked`: open palms up by his face.
     - `curious`/`skeptical`/`hopeful`: fist under his chin.
     - `determined`: raised fist.
     - Any other mood: arms crossed.
   - If you need a new prop, build it the same way the kit's props are built (`box`, `shadow`, `halo`, flat colours from `P`). Add it to `flatkit.js` only if it will be reused.

4. **Check stills before rendering.**
   `node engine/render.cjs videos/<name> stills 1,4,7,...` (one time per scene, late enough that pop-ins have landed), then Read `sheet.jpg`. Check the `look.md` checklist: hands read as hands, the arms are visible, captions sit clear of faces and props, nothing sits in the bottom 380 px except the caption, and the numbers match the real app. Fix and repeat.

5. **Render.** `node engine/render.cjs videos/<name> full --jobs 3` writes `out_1080x1920.mp4`. It takes about 5 to 8 minutes for 60 seconds of video on 3 CPUs. Then pull 3 or 4 frames with ffmpeg and look at them.

6. **Deliver** the mp4. Also send a side-by-side of 3 stills against the user's reference when the look is new or has changed.

## Honesty

Every number on screen must come from a real run of the app or from the app's own pages. Characters never claim a personal result. Don't invent users, reviews or quotes, and don't use real people's likenesses or anyone's logos except the user's own app.

## Fixes that came up (don't repeat them)

- **Shapes that didn't read:** the first version was candy-gradient stickers with white-eyed faces, and the user said it was "nowhere close". The look depends on several things together: muted warm rooms, solid eyes, two-tone shading, soft-shaded props sitting in a glow, small pointer labels, grain and a rounded font. Don't drop any of them.
- **Hands that looked like blobs:** the user asked "are those hands?" Always use `openHand` or `fist`, which have fingers and knuckles. Draw sleeves darker than the jacket behind them (`sleeveB`), or lighter when they're in front of it (`sleeveF`), and end each one in a sage cuff.
- **Arms out of frame:** in `hostClose` the frame bottom is at local y ≈ 918, so any pose must keep the hands above y ≈ 800.
- **Stale video parts:** an old render.cjs reused leftover parts and hid film changes. This kit's render always starts fresh.
- **Blank laptop screen:** the screenshot wasn't loaded yet. `flat.html` preloads every asset before the first frame.
- **Grain too strong:** above 0.1 opacity, the grain looked fuzzy on phones.
