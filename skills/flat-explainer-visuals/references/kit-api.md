# flatkit.js reference (`FK`)

Every function returns an SVG string for a 1080x1920 frame and is a pure function of time. `t` is the video time and `lt` is the time inside the scene.

The engine (`flat.html`) also provides these globals:
- `W(line, word, n=0)`: the start time of a spoken word, lowercase, in caption spelling.
- `LINE(i)`: the line, as `{ start, end, who, words }`.
- `AMP(who, t)` and `SPEAKER(t)`: mouth openness for a speaker, and who is speaking at time `t`.
- `ASSET.<name>`: the screenshots in `<video>/assets`.
- Easing helpers: `eo` (ease out), `eio` (ease in-out), `bk` and `pop(t, at, d)` (overshoot), `cl` (clamp) and `rnd(i)` (seeded random).

A film sets `window.FILM = { scenes: [{ at, draw(lt, t) }], keywords: [], capY: () => 1500 }`.

## Cast
`FK.cast = { host: 'Dev', bot: 'Kip' }` holds the `who` names in script.json. Lip sync reads `AMP(cast.host)` and `AMP(cast.bot)`.

## Shots (each returns a scene `{ at, draw }`)
| call | what |
|---|---|
| `hostClose(at, mood, { ots, night, look, extra })` | The host's close-up under the lamps. `ots` puts the back of the bot in the front corner. `night` gives a violet wall with a moonlit window. `look` moves his eyes (-1 to 1). `extra(lt, t)` draws behind him. |
| `botClose(at, mood, arm, { ots, extra })` | The bot on its desk in the violet studio. `ots` puts the back of the host's head in the front. |
| `twoShot(at, hostMood, botMood, botArm, extra(lt, t, layer), night)` | The host behind the desk on the left, the bot on the desk on the right. `extra` runs once for `'back'` and once for `'front'`. |
| `propShot(at, theme, draw(lt, t), [hx, hy, hr])` | A themed backdrop with a halo at (hx, hy, radius hr), plus your drawing. |

Host moods are `FK.MOODS`: neutral, panicked, surprised, skeptical, curious, cocky, shocked, nervous, hopeful, determined. The mood picks the brows, eyes, closed mouth, head tilt, a sweat drop (panicked and nervous) and the arms:
- panicked/shocked: open palms up.
- curious/skeptical/hopeful: fist under the chin.
- determined: raised fist.
- every other mood: arms crossed.

Bot moods are neutral and happy (happy gives arched eyes). Bot arms are rest, wave and point.

## Characters (to place by hand)
| call | what |
|---|---|
| `hostAt(t, x, y, k, mood, look)` | The host with his head centre at (x, y), at scale k. The head is about 570 wide at k=1 and the body runs to local y 1150. |
| `botAt(t, x, y, k, mood, arm)` | The bot with its screen centre at (x, y). It spans local y -460 to 830. |
| `host(t, mood, look)` / `bot(t, mood, arm)` | The same characters, unplaced. |
| `openHand(x, y, rot, sgn)` / `fist(x, y, rot)` | Hands, in host-local coordinates. |
| `hostBack(t)` / `botBack(t)` | The backs of their heads, for over-the-shoulder shots. |

## Rooms and backdrops
| call | what |
|---|---|
| `room(t, night)` | The warm wall with three hanging lamps, or the night wall when `night` is true. |
| `nightWindow(t)` | A window with the moon, twinkling stars, hills and curtains. |
| `deskTop(y, c, e)` | A desk: top, front edge band, shadow and legs. |
| `backdrop(theme, hx, hy, hr)` | A themed radial gradient with a halo. |
| `bgRad(a, b, cx, cy, r)` | Any radial gradient. |
| `halo(x, y, r, colour, o)` | A soft glow disc. |

## Building blocks
| call | what |
|---|---|
| `box(x, y, w, h, r, front, side, d, hl)` | The chunky object. |
| `shadow(x, y, rx, o)` | A floor shadow. |
| `screw(x, y, r, c)` | A screw head. |
| `sc(x, y, k, svg, rot)` | Place, scale and rotate any SVG. |
| `uid()` | A unique id for defs. |

## Type and markers
| call | what |
|---|---|
| `tag(t, at, x, y, text, colour, fs, dir)` | A label with a pointer. `dir` is down, left, right or none. |
| `title(t, at, text, colour, y, fs)` | The chapter word at the top. |
| `numberDiscs(t, at, n, y, gap)` | Numbered discs 1..n that pop in one by one. |
| `questions(t, at, x, y, n)` | Floating "?" bubbles. |
| `check(t, at, x, y, k, colour)` | A tick that pops in. |
| `xMark(t, at, x, y, r)` | A red cross that pops in. |

## Props
| call | what |
|---|---|
| `laptop(img, fx, fw, inner)` | A laptop showing a real screenshot. The crop starts at `fx` of the image width and is `fw` wide. `inner` is SVG drawn on top (e.g. the `urlBar`). |
| `urlBar(t, at, url, y)` | An address bar that types the URL. |
| `numpad(x, y, lcd, lit)` | A number pad with an LCD. `lit = { '5': colour, '⏎': colour }` presses keys. Its origin is the top-left of the 600x980 face; place it with `sc(cx, cy, k, numpad(-300, -490, ...))`. |
| `stopwatch(cx, cy, frac, label)` | A stopwatch with a sweep (`frac` 0 to 1) and a time label. |
| `paperCard(t, at, head, lines, x, y, rot)` | A paper card that slides up, e.g. a listing or a note. `lines` are `[{ w }]` grey lines or `[{ hi: 'text' }]` yellow highlights. |
| `tape(t, lt, entries, bad, badAt)` + `tapeRowY(i, lt)` | An adding-machine tape scrolling up, with the entry at index `bad` turning red at `badAt`. |
| `ring(cx, cy, R, frac, label, col, rest, hole)` | A ring chart. |
| `gauge(t, at, cx, cy, label, colour, val)` | A dial block that pops in and swings its needle by `val` degrees (0 to 140), with a label above. |
| `counter(t, x, y, digits, prog)` | A rolling counter in a rust frame that lands on `digits` when `prog` reaches 1. |
| `barChart(t, rise, frac, barLabel, lineAt, lineLabel, col)` | A graph-paper chart with one bar and a dashed target line. |
| `calendar(t, lt, head, days, ticks, lt0, circleAt, y)` | A week calendar: days tick one by one and the last day is circled. |

## Adding to the kit
New props follow the same recipe: `shadow` + `box` (front plus darker side) + flat detail in `P` colours, with any text in Round or Mono. Add a new prop to `gallery/film.js`, then re-render `references/style-sheet.jpg`:

`node engine/render.cjs gallery stills 0.9,1.9,...`
