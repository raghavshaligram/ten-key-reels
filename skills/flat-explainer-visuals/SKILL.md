---
name: flat-explainer-visuals
description: The flat illustrated explainer style, drawn and animated in code for 9:16 Shorts and 16:9 long-form videos - how to draw any person (faces, hands, hair, clothes, poses, expressions, lip sync), machines, objects, rooms, skies, maps and glowing science visuals, with the colours, light, grain and motion of the approved look. Use for the visuals of any video in this style; the characters come from each story.
---

# Flat illustrated explainer: the style

This skill is a **style**, not a cast. It tells you how to draw and animate anything in the approved flat illustrated look. That covers people of any kind, machines, objects, rooms, the outdoors, maps and glowing science visuals. Each story brings its own characters: describe them in a few lines in that video's `film.js`, and the kit draws them in the style.

The look was approved on 2026-12-06. It matches the reference flat explainer: muted, warm rooms, big close-ups, solid eyes, two-tone shading, chunky props sitting in a soft glow, small pointer labels, light grain and small white rounded captions. The study in `references/reference-study.jpg` shows the kit drawing the kinds of scenes the reference is made of: a narrator in an armchair, a lab meter, a glowing x-ray, the world map, rain, atoms, a hospital, a crowd, a paper chart and timers. All of it is our own drawing.

Scripts, story structure, voices and music are handled elsewhere. Until the voices exist, `engine/draft.py` estimates the timing so the visuals can be built first. Once the voices are recorded, the voice steps of `app-dialogue-shorts` (`voice.py`, `timeline.py`, `amp2.py` and `bed.py`) replace the draft files.

## Read first
- `references/style-sheet.jpg` shows everything the kit draws. Look at it before planning scenes.
- `references/style.md` is the rules of the look: colour, light, shading, composition, type and the checklist.
- `references/drawing.md` explains how each thing is built: faces, hands, bodies, hair, clothes, machines, objects and places. Use it to draw things the kit doesn't have yet.
- `references/animation.md` covers how things move: talking, blinking, breathing, expression and pose changes, walking, pop-ins, camera moves and cuts, with timings.
- `references/api.md` lists every function in `FX`.

## Setup (once)
Copy `kit/` into a work folder and run `sh setup.sh` there. It needs Node 20+, Python 3 and ffmpeg. The kit holds:
- `engine/`: `flat.html` (the frame, grain, captions and cuts), `style/*.js` (the drawing kit, `FX`), `render.cjs` and `draft.py`.
- `gallery/`: the film that renders the style sheet.
- `studies/reference-study/`: the reference-style scenes.
- `example/tenkey-short1/`: a finished two-character Short with its cast defined in its `film.js`.
- `templates/`: `script.json` and `film.js` to start a new video.

## Steps
1. **Start a video folder**, e.g. `videos/<name>/`. Copy in `templates/script.json` and `templates/film.js`, and put any real screenshots in `assets/`; `assets/home.jpg` becomes `ASSET.home`. Then run `python3 engine/draft.py videos/<name>` to write the draft `timeline.json`, `amp.json` and silent `mix.wav`. Run it with `--force` after editing the lines.
2. **Define the cast** at the top of `film.js`.
   - People: `FX.person` specs, with skin, hair style and colour, eyes, top, outer layer, glasses, beard or mask. Set `voice` to the speaker's name in the script so their mouth follows the voice.
   - Machines: `FX.robot` specs.
   - Crowds: `FX.randomPerson(seed)`.
   - Keep each character the same for the whole video.
3. **Plan one scene per beat.** Each line gets its own drawing; a long line gets a second scene that cuts on its key word. Mix three kinds of scene:
   - **Character close-ups** in a warm room or by a window. A person's head centre sits at (540, 800–930), scale 1.0–1.22, and the body runs off the bottom of the frame.
   - **Wider shots** of two or more characters, a place, or a crowd.
   - **Idea shots:** a themed glowing backdrop with one hero object and labels.

   Never put the same backdrop theme or the same object in two scenes in a row.
4. **Animate to the words.** Use `W(line, 'word')` to get when a word is spoken, then:
   - Drive expressions and poses with tracks, e.g. `expr: [[t0, 'curious'], [t1, 'worried']]`.
   - Labels slide in on the word they name, and numbers roll in as they're said.
   - Add camera moves with `X.cam`.
   - The engine handles talking, blinking, breathing, the slow push-in and the zoom-through cuts between scenes.
5. **Check stills.** Run `node engine/render.cjs videos/<name> stills 1,4,7,...` (one late moment per scene) and Read `sheet.jpg`. Go through the checklist in `style.md`, fix, and repeat.
6. **Render.** `node engine/render.cjs videos/<name> full --jobs 3` writes `out_1080x1920.mp4`. Pull 3 or 4 frames with ffmpeg and look at them.
7. **Grow the style.** If something isn't in the kit, draw it with the recipes in `drawing.md`. If it will be reused, add it to `style/*.js` and to `gallery/film.js`, then re-render `references/style-sheet.jpg`.

## Long form (16:9)
The same kit draws 1920×1080 videos. Put `"format": "long"` in `script.json`; `render.cjs` then renders 1920×1080, and the engine, backgrounds, rooms, sky, cuts, grain and captions follow the frame size (`FX.W`, `FX.H`, `FX.LAND`). The approved sample is `kit/example/longform-f1` (a cold open plus chapter 1).
- **Script:** one chapter per section, each with a short `name` (these become the YouTube chapters), and `"gap_chapter": 1.4` to leave room for the chapter card. Open with a 15–30 s cold open that states the promise, then 5–8 chapters, then a recap. Keep the rhythm of a Short inside each chapter: a new visual every 4–8 s.
- **Composition (landscape):** the character holds one third and the idea (prop, app, map, chart) fills the other two. Use the framings from `FX.frames()`:
  - close-up: `close`, head at (560, 560), scale 0.82, or `closeRight`
  - two people: `twoLeft` and `twoRight`
  - prop shot: the prop centred near (1300, 560)
  - wide shot: floor line at y ≈ 1000
  - Landscape-native shots (a car on a track, a map, a crowd, a lab bench) use the full width.
- **Chapter cards:** `FX.chapterCard(t, at, out, n, title)` in the pause before each chapter.
- **Captions:** smaller (46 px) along the bottom (around y 930–980). Keep faces and key numbers above y 880. Long form has no phone-UI zones; leave about 90 px of title-safe margin at the sides.
- **Sound:** `engine/sfx.py` makes the music bed and sound effects in code. For long form, give each chapter its own music bed, put a whoosh and a soft blip on each chapter card, and use fewer, smaller sound effects than a Short.
- **Render:** `node engine/render.cjs videos/<name> full --jobs 3` writes `out_1920x1080.mp4`, at about 6–8 minutes of rendering per minute of video. Check one chapter's stills before the full render. Video parts are split by chapter, so the YouTube chapter timestamps come from the chapter starts in `timeline.json`.

## Honesty
- Numbers on screen come from a real run of the app or from the app's own pages.
- Characters never claim personal results, and the video never invents users, reviews or quotes.
- No real people's likenesses and no other brands' logos.
- When matching a reference video, match its craft with our own drawings. Never trace or copy its frames or characters.

## Fixes that came up (don't repeat them)
- **The first attempt was "nowhere close".** It used candy gradients, stickers and faces with white eyes. The look depends on all of these together: muted warm rooms, solid eyes, two-tone shading, chunky props in a glow, small pointer labels, grain and a rounded font.
- **"Are those hands?"** Hands are built from fingers, a palm, a thumb and knuckle lines (`drawing.md`). Sleeves are drawn darker than the clothes behind them, or lighter when they cross in front, and end in a cuff. Hands are drawn after all sleeves so they're never hidden.
- **Arms out of the frame:** in a close-up (scale 1.22 at y 800) the frame bottom is at local y ≈ 918, so poses meant to be seen keep the hands above local y 800.
- **Characters baked into the style:** stories change, so the cast lives in each film, never in the kit.
- **Brows that read the wrong way:** a positive tilt pulls the inner ends down (angry, determined), and a negative tilt lifts them (sad, worried).
- **Stale video parts hid film changes:** `render.cjs` now always renders fresh.
- **A blank screen in a prop:** assets are preloaded before the first frame.
- **Grain too strong:** keep it at 0.1 overlay.
- **"Why empty space at the bottom?"** Scenes were laid out above a blank bottom third, as if for the phone's UI. The reference fills the frame: put the floor line at y 1600–1700, centre subjects at 45–55% of the height, and let the caption sit over the art.
- **"Too much zoomed in":** a freeze-frame scaled the robot to 1.4 and the camera pushed 18%, which cut off faces. Keep heads and hero objects whole, and keep pushes at 8% or less.
