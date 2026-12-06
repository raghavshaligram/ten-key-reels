# FX reference

Every function returns an SVG string and is a pure function of time. `t` is the video time and `lt` is the time since the scene started.

The engine (`flat.html`) also provides these globals:
- `W(line, word, n=0)`: the start time of a spoken word, lowercase, in caption spelling.
- `LINE(i)`: the line, as `{ start, end, who, words }`.
- `AMP(who, t)` and `SPEAKER(t)`: mouth openness for a speaker, and who is speaking at time `t`.
- `ASSET.<name>`: the images in `<video>/assets`.
- Helpers: `eo` (ease out), `eio` (ease in-out), `bk` and `pop(t, at, d)` (overshoot), `cl` (clamp) and `rnd(i)` (seeded random).

A film sets `window.FILM = { scenes: [{ at, draw(lt, t) }], keywords: [], capY: () => 1500 }`.

## core.js
| | |
|---|---|
| `P`, `SKIN`, `HAIR`, `THEME` | The palette, skin tones, hair colours, and backdrop themes (given as `[centre, edge, halo]`). |
| `shade(c, k)`, `light(c, k)`, `mix(a, b, k)` | Colour helpers: a warm shadow, a warm highlight, and a blend. |
| `sc(x, y, k, svg, rot)`, `flip(svg)`, `uid()`, `lerp`, `wave(t, f, a, ph)` | Placing, mirroring, unique ids and maths. |
| `bgRad(a, b, cx, cy, r)`, `bgLin(a, b)`, `rad(...)`, `lin(...)` | Backgrounds and gradient fills. |
| `backdrop(theme, hx, hy, hr)` | An idea-shot backdrop: a radial gradient plus a halo. |
| `halo(x, y, r, c, o)`, `neon(svg, c, blur, o)` | Glows. |
| `box(x, y, w, h, r, front, side, d, hl)`, `ball(x, y, r, c)`, `glass(x, y, w, h)` | Solid objects. |
| `shadow(x, y, rx, o)`, `screw`, `grille(x, y, cols, rows, gap, r, c)`, `vents(x, y, n, w, gap, c)` | Shadows and functional details. |
| `tag(t, at, x, y, text, colour, fs, dir)` | A label with a pointer; `dir` is down, up, left, right or none. |
| `title(t, at, text, colour, y, fs)`, `headline(t, at, text, colour, y, fs)` | The chapter word and the italic headline. |
| `numberDiscs`, `questions`, `check`, `xMark`, `burst(t, x, y, r0, r1, n, c, w)` | Markers. |
| `blink(t, off)`, `breath(t)`, `track(tr, t)`, `key(tr, t)` | Motion helpers and tracks. |
| `cam(lt, from, to, dur, svg)` | A camera move inside a scene. |
| `popIn`, `slideIn`, `fadeIn` | Entrances. |

## person.js
| | |
|---|---|
| `person(t, spec, state)` / `personAt(t, x, y, k, spec, state)` | Any person. The origin is the head centre; at scale 1 the head is 570 wide and the feet are at about y 1500. |
| spec | `voice`, `skin`, `hair { style, color, tails }`, `eyes { color, size }`, `brows { color, thick }`, `beard`, `glasses`, `mask`, `blush`, `top { style, color, stripes, tie, scarf }`, `outer { style, color }`, `legs { color, shoe }`, `build`, `blinkOff`. |
| state | `expr`, `pose`, `look`, `walk`, `talk`, `legs: false`, `flip`, `holding(t)`. Any of them can be a track. |
| `EXPR`, `POSES` | The lists of expressions and poses (see drawing.md). |
| `hand(type, x, y, rot, skin, skinS)` | A single hand: open, fist, point, relax, grip or palm. |
| `personBack(t, spec, x, y, rot)` | The back of a head, for over-the-shoulder shots. |
| `randomPerson(seed)` | A spec for crowds. |

Standard framings: close-up `personAt(t, 540, 800, 1.22, ...)`, medium `(540, 760, .8)`, two people at a desk `(310, 900, .7)`, full body standing `(x, 860, .42)` with the floor at about 1480.

## robot.js
| | |
|---|---|
| `robot(t, spec, state)` / `robotAt(t, x, y, k, spec, state)` | Any machine character. spec: `voice`, `color`, `accent`, `screen`, `led`, `head` (box or round), `antenna`, `ears`, `body` (gauge, grille, lcd or none), `lcdText`, `arms`, `eyes`. state: `mood` (neutral, happy, sad, surprised or angry), `arm` (rest, wave, point or up), `talk`. |
| `robotBack(t, spec, x, y, rot)` | The back of a box machine, for over-the-shoulder shots. |

Close-up: `robotAt(t, 540, 760, .98)` on `deskTop(1420)`.

## world.js
| | |
|---|---|
| `room(t, { a, b, lamps, night, panels, lamp })`, `lamps(t, xs, y, c)` | A wall with optional hanging lamps. |
| `window(t, x, y, w, h, { scene: night, day or dusk, frame, curtains, curtain })` | A window. |
| `deskTop(y, c)`, `floor(y, c)`, `armchair(x, y, w, c)`, `bed(x, y, w, c, blanket)` | Furniture. |
| `sky(a, b)`, `cloud(x, y, w, c, under)`, `streak(x, y, w)`, `sun(x, y, r)` | Sky. |
| `hills(y, c)`, `grass(y0, y1, n, c)`, `rain(t, x0, x1, y0, y1, c, n, speed)`, `particles(t, x0, x1, y0, y1, c, n, r)` | Ground and weather. |
| `worldMap(x, y, w, { land, coast, glow })`, `lonlat(lon, lat, x, y, w)`, `hotspot(t, at, x, y, r, c)` | The world map. |

## props.js
| | |
|---|---|
| `laptop(img, fx, fw, inner)`, `phone(x, y, h, img, fy)`, `urlBar(t, at, url, y)` | Screens showing real screenshots. |
| `numpad(x, y, lcd, lit)`, `meter(x, y, w, h, value, { color, badge })`, `beaker(x, y, h, liquid, stand)`, `stopwatch(cx, cy, frac, label)` | Devices. |
| `paperCard(t, at, head, lines, x, y, rot)`, `tape(t, lt, entries, bad, badAt)` + `tapeRowY(i, lt)`, `sign(text, c, ink, rot, w, h)` | Paper. |
| `ring(cx, cy, R, frac, label, col, rest, hole)`, `pieTimer(cx, cy, R, frac, label)`, `gauge(t, at, cx, cy, label, col, val)`, `counter(t, x, y, digits, prog, frame)` | Values. |
| `barChart(t, rise, frac, barLabel, lineAt, lineLabel, col)`, `lineChart(x, y, w, h, pts, prog, labels, col)`, `calendar(t, lt, head, days, ticks, lt0, circleAt, y)` | Charts. |
| `atom(t, x, y, r, a, b, orbit)`, `skeleton(t, c, body)` | Science. |

## Orientation, captions, scenes, sound
| | |
|---|---|
| `FX.W`, `FX.H`, `FX.LAND` | The frame size and orientation (from `"format"` in `script.json`). Kit backgrounds use them by default. |
| `FX.frames()` | Standard framings for the current orientation: `close`, `closeRight`, `medium`, `twoLeft`, `twoRight`, `fullY`, `fullK`, `floor`, `prop` and `robotClose`. |
| `FX.chapterCard(t, at, out, n, title, accent)` | A long-form chapter card. |
| `FILM.caption = { size, font: 'Bold' (Anton) or 'Round' (Fredoka) or 'Inter' (Inter Tight, up to 900), weight, upper, stroke, strokeW, pill, y }` | An optional caption style; the default is small, white, rounded and shadowed. |
| `FILM.caption = { font: 'Inter', weight: 900, size: 54, pill: 'solid' }` | The high-contrast pill: an 84 px dark box (rgba(6,9,19,.86)) with a 3 px amber border, radius 18, padding 36. `boxH` and `padX` change its size. |
| `FILM.texture = true` | A fixed 64 px micro-grain surface texture (alpha 14/255) over the whole frame, on top of the moving grain. |
| `FX.depth(svg, { shadowBlur: 22, shadowY: 12, rim: 'rgba(251,191,36,0.28)', rimW: 2.5 })` | Wraps a prop or character in a grounded drop shadow (rgba(2,6,23,.75)) and a warm screen-blended rim glow round its outline. Use it on characters and hero props, not on whole layers or backgrounds. |
| scene `{ at, draw, push: false }` | Turns off the slow push-in for that scene (needed for a seamless loop's last scene). |
| robot spec `head: 'box', 'round', 'hood' (stealthy) or 'dome' (see-through, gears)`, `eyes: 'pill', 'round' or 'squint'` | Gives each machine a distinct silhouette. |
| robot state `jitter: 0..1` (or a track) | Makes the chest needle shake (alarm). |
| `engine/sfx.py` | The sound kit: `thud`, `clack`, `whoosh`, `blip`, `slap`, `warn_buzz`, `buzzer`, `stamp`, `chime`, `servo_hum`, `visor_blip`, `ice`, `breaker`, `power_down`, `ping`, `riser`, `zip_servo`, `zap`, `ratchet`, `ding`, `heartbeat`, plus music beds `music_gameshow`, `music_dark` and `music_drive`. Use `Track(dur).add(t, sound, gain)` and `.silence(t0, t1)`; `words(dir)` gives `W()`; `mix(dir, sfx, music)` produces the voice, ducked music and SFX at -14 LUFS / -1 dBTP. Each video's `sound.py` places the events (see the examples). |
