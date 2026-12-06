# How things move

Every frame is `render(t)`, a pure function of time, so animation means computing a value from `t`, never keeping state between frames. `lt` is the time since the scene started.

## Always on (the kit does these)
| motion | rule |
|---|---|
| breathing | The body moves up and down 5 px at 0.33 Hz (`FX.breath`). |
| blink | The eyes close for 0.11 s every 3.7 s; offset each character with `blinkOff`. |
| talking | While `SPEAKER(t)` is the character's `voice`: mouth height = 24 + 96 × amp, the head nods ±6 × amp, and a machine's voice bars and gauge needle follow amp. |
| machine idle | The machine floats ±10 px at 1.7 rad/s and tilts ±2.5°. |
| lamps | Each lamp sways ±2° at 0.8 rad/s. |
| stars and hot spots | Stars twinkle at 1.6 rad/s; hot spots pulse at 5 rad/s. |
| scene push | Every scene zooms in 1.2% per second, for up to 6 s (engine). |
| cut | Zoom-through, 0.38 s: the old scene scales up to 1.9× and fades while the new one grows from 0.86× (engine). |
| grain | Re-seeded at 15 fps (engine). |

## Tracks: changing expression, pose and more over a line
Any `state` field can be a track: `[[time, value], ...]`.
- **Expressions and poses switch on a word:** `expr: [[0, 'curious'], [W(3, 'what') - .1, 'shocked']]`.
- **Poses ease** from the previous pose to the new one over 0.3 s (eased in and out). The hand shape switches halfway through.
- **Numbers ease** too: `look: [[0, -1], [2, 1]]` moves the eyes from left to right.
- **Timing:** start the change about 0.1 s **before** the word it reacts to, since a reaction that lands late looks wrong. Hold each expression for at least 0.6 s.
- **One gesture per line.** Speakers gesture on their key word; listeners react with their face and small poses, not big arm moves.

## Entrances
| helper | use | timing |
|---|---|---|
| `pop(t, at, .35)` / `FX.popIn` | Objects, discs, badges, cross marks | 0.35 s with a small overshoot |
| `FX.tag` | Labels | Slide up 30 px and fade in, 0.28 s |
| `FX.slideIn(t, at, dx, dy, svg)` | Cards and panels entering from an edge | 0.4 s, eased out |
| `FX.fadeIn` | Glows and overlays | 0.3 s |
| `FX.title` | The chapter word at the top | Rise 24 px and fade, 0.35 s |
| `FX.headline` | Big italic headline | Pops in |
| `FX.urlBar` | Typing an address | 0.8 s for the whole URL, with a blinking caret |
| `FX.counter` | Numbers and years | Digits spin, then land at prog = 1; give it about 0.7 s |
| drawn lines | Chart lines, circling, underlines | Animate `stroke-dasharray`, or the number of points, over 0.5–1.6 s |

Stagger a group of items by 0.15–0.25 s (discs, checks, labels). Time each label to the word that names it.

## Camera inside a scene
`FX.cam(lt, [cx, cy, zoom], [cx, cy, zoom], dur, svg)` pans and zooms over the drawing:
- a slow drift across a map: 3 s, zoom 1 → 1.08
- a push into a detail: 1.5 s, zoom 1 → 1.4
- a pull-back reveal: zoom 1.5 → 1

Keep camera moves slow and eased. Rely on the cut, not the camera, for fast energy.

## Walking and crowds
`walk: steps per second` (about 1.6) swings the legs ±16° and bobs the body. Move the person across the frame by changing x with `lt` (about 30 px per second for a crowd marching in). Give crowd members different seeds, expressions and blink offsets so they never move in sync.

## Machines
`mood` (neutral, happy, sad, surprised, angry) and `arm` (rest, wave, point, up) also accept tracks. A wave swings the hand ±18 px at 8 rad/s.

## Pacing (vertical video)
- Change the scene every 2–4 s, and at least once per line. Cut on the key word, about 0.15 s before the line starts or before the word.
- Alternate between a close-up, an idea shot, and a wider or two-character shot. Never put two idea shots with the same backdrop theme back to back.
- Inside a long scene, add a second beat at about 60% of the way through: a label, a number landing, or a change of expression.

## Camera rig: one continuous camera through a layered world
This is how a long-form opening feels like film rather than slides (example: `kit/example/longform-camera-the-lock`).
- **Build the set as a world** bigger than the frame, in layers with a depth each:
  - background beyond the glass: 0.7
  - walls: 0.9
  - the subject: 1
  - desk and props: 1.08
  - dark foreground silhouettes: 1.5
- **Draw through `FX.rig(cam, layers, vel, ref)`.** `ref` is the point where the layers line up, usually the middle of the set; to frame a point P on a layer of depth d, aim the camera at ref + (P − ref)/d.
- **Drive the camera with `FX.path(keys, t)`.** Keys are `[time, [x, y, zoom, rot], ease]`, and each move fills the whole gap to its key. Eases:
  - `io`: a smooth dolly
  - `o`: snap in, settle
  - `i`: accelerate into an impact
  - `lin`: a constant drift
  - `whip`: fast in the middle, for whip-pans
- **Toolkit:**
  - push-in, pull-back (crane), pan, tilt (between layers)
  - whip-pan: a `whip` ease plus automatic motion blur from `FX.camVel`
  - impact shake: `FX.shake(t, amp, at, decay)`, plus a constant 1–2 px handheld drift
  - rack focus: animate a layer's `blur`
  - dolly zoom (vertigo): zoom the camera in while the background layer's `zmul` shrinks
- **Story rules:**
  - Every move has a reason: follow the eye, reveal, or hit the beat.
  - Cut or whip on the key word. Hold still on the silent beats ("Nothing happened.").
  - Push in slowly on dread and pull back for scale.
  - Move to the next subject along the set (tilt from the lock up to the AI) instead of cutting, so the viewer keeps their bearings.
- Use one scene with `push: false` for the continuous shot, so the engine's own slow push stays out of the way.
- **Rendering:** a blurred layer costs more, so keep blur on two layers at most.
