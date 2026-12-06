# How things are drawn

These are the construction rules behind `style/*.js`. Use them to change a character, or to draw something new in the same hand. Coordinates for a person are local: the origin is the head centre and the head is 570 wide. At scale 1, the feet sit at about y 1500.

## People: `FX.person(t, spec, state)`

### Proportions (chibi, about 1 : 2.6)
| part | shape |
|---|---|
| head | Rounded rectangle 570 × 590 (rx 255). The face is flat skin, with a shade crescent on the right jaw (`shade(skin, .12)` at 50% opacity). |
| ears | Circles of r 56 at x ±282, y 40, each with an inner circle of r 28 in the shade colour. |
| neck | Rounded rectangle 144 × 160 at y 190–350, in the shade colour (the head casts it into shadow). |
| torso | Shoulders at y 330 run out to x ±300 × build, curve down to the hips at y 1010, and are slightly rounded at the base. The right side (from x +0.62 × width) is a shade strip. |
| arms | Thick round strokes (width 128) through shoulder → elbow → wrist. Each segment is about 280 long. |
| legs | Rounded rectangles 190 × 480 from y 980; the right leg is shaded. Shoes are flat ellipses (120 × 58) with a thin light strip. |

### Face
- **Eyes:** solid circles (r 46) at x ±126, y 32. They have **no whites**, just one white highlight disc (r 12) up and to the right. `size` scales them, and wide (surprised) eyes are 1.15×. Eye colour can be brown, dark or olive.
- **Brows:** rounded bars 116 × 30 over each eye, in the hair colour. They carry most of the emotion: `dy` raises or lowers them, and a positive tilt pulls the inner ends down (anger or determination) while a negative tilt lifts them (sadness or worry). Brows are drawn **after** the hair so they sit over a fringe.
- **Nose:** a pill 34 × 78 in `shade(skin, .24)`, centred under the eyes.
- **Cheeks:** ellipses 58 × 36 at x ±180, y 132, in #e9806b at 45% opacity.
- **Mouth (closed):**
  - smile: a D shape with a top row of teeth
  - grin: a wider D with teeth
  - flat or wavy: a line
  - o or O: an oval
  - frown and smirk: curves
  - The mouth colour is #8a2f2a and the tongue #d9605c.
- **Mouth (talking):** a D shape whose height follows the voice (24 + 96 × amp), clipped, with a white top teeth band and a tongue ellipse at the bottom. While talking, the head also nods slightly (up to 6 px).
- **Blink:** for 0.11 s every 3.7 s, the eyes become a downward-curved line. Offset each character's blink with `blinkOff` so two people never blink together.
- **Extras:**
  - Sweat drop (light blue, upper right) for nervous or panicked.
  - Glasses: round or square frames with a 12% white lens tint.
  - Beard: stubble at 50% opacity, or full.
  - Surgical mask: covers y 90–300, with two pleat lines and ear loops.

### Hair
Hair is two layers. The **back layer** is drawn before the head (a bob's volume, long hair, a bun, curls, pigtails). The **front layer** is drawn after the face (the dome and fringe). Every style has a lighter highlight shape on the upper left (`light(hair, .14)`).
| style | front | back |
|---|---|---|
| spiky | dome with a zig-zag pointed fringe | – |
| bob | dome with a blunt straight fringe at y -66, a small parting notch, and thin sides that follow the face | rounded block to the jaw |
| short | dome with a soft wavy fringe | – |
| side | dome with a diagonal swept fringe | – |
| long | side-swept dome | long block falling to the chest |
| bun | short dome | ball on top |
| curly | ring of overlapping circles | larger ring behind |
| bald | side patches only, plus a shine stroke | – |

`tails: true` adds two low bunches behind the head at the jaw, each with a lighter hair tie.

### Clothes
| top style | details |
|---|---|
| tee | crew-neck line |
| hoodie | thick hood collar around the neck, a shade fold line, and two drawstrings with round tips |
| shirt | two collar points in `light(top, .5)` and a button line, or a tie (knot + blade) |
| sweater | ribbed neckband |
| scarf | a bib scarf from the neck to y 700, with a fold line and a shade panel |

`top.stripes` adds horizontal stripes to the inner layer. An `outer` layer is an open jacket, coat or cardigan:
- It covers the sides and leaves a centre panel of about ±140 showing the top.
- A jacket gets lapel triangles in the shade colour.
- A coat runs to y 1280 and has a pocket and buttons.
- A cardigan has no lapels.

### Arms and hands
- **Sleeve colour:**
  - Arms over the body use the clothes' shade colour (darker than the jacket behind them).
  - The arm that crosses **in front** (`front: true`) uses a lighter colour.
  - A **cuff** band (the inner top's colour) closes each sleeve at the wrist.
- **Hands** are drawn after all the sleeves, at the wrist plus 60 along the forearm, rotated so the fingers follow the forearm. The left hand is drawn mirrored, so the thumb always sits on the inside. The palm's shade strip is on the outer edge.

| hand | how it's built |
|---|---|
| open | Palm 124 × 116 (rx 48), four fingers (30 wide, 70–84 long, the middle two longest), a thumb angled 34° outwards, and three short crease lines. |
| fist | Rounded block 132 × 120 with three knuckle lines and a darker curled-thumb pad. |
| point | Fist plus one finger 120 long. |
| relax | Smaller palm with three short fingers, resting on the other arm or hanging at the side. |
| grip | Block with three finger lines, for holding a sign, a cup or a phone (draw the object first, then the grip over it). |
| palm | Open hand turned palm-up and pointing outwards, for shrugging or presenting. |

### Poses (wrist targets in head-local coordinates; one-arm poses use the right arm, and `flip` mirrors the whole person)
| pose | arms |
|---|---|
| down | Both relaxed at the sides; hands at y 1010. |
| crossed | Forearms across the chest at y 610 and 720; hands rest on the opposite arms; the right arm is in front. |
| palmsUp | Both elbows out, open palms up beside the face (panic, "whoa"). |
| chin | Right fist under the chin (thinking, doubt). |
| fistUp | Right fist raised beside the head (determination). |
| point | Right arm out sideways, finger pointing. |
| pointUp | Index finger raised. |
| wave | Right open hand up, swinging ±14° at 9 rad/s. |
| raise | Right hand high above the head (asking). |
| shrug | Both palms up and out to the sides. |
| hips | Fists on the hips, elbows out. |
| hold | Both hands meet in front at y 720 and grip `state.holding` (e.g. `FX.sign`). |
| present | Right palm up and out towards something beside the character. |

Custom poses can be passed as `{ L: { pts: [[sx,sy],[ex,ey],[wx,wy]], hand, front }, R: {...} }`, with points given as for the right arm.

## Machines: `FX.robot(t, spec, state)`
- A chunky head box (640 × 560, radius 96), or a round head, with screws in the corners.
- A dark screen face (500 × 370, radius 70) with a faint glare.
- LED eyes: pills, round dots, happy arcs, sad arcs, or angry wedges, each with a halo.
- A mouth of 9 voice bars that follow the voice.
- An antenna with a glowing bulb, and side "ears" (one in the accent colour, one in the dark shade).
- A body box (500 × 470) holding a gauge whose needle follows the voice, a vent grille, or an LCD, plus a dot grille and a yellow button.
- Tube arms ending in accent-coloured balls.

Every shade is derived from `spec.color`. The whole machine floats (±10 px) and tilts slightly.

## Objects: the recipe
1. A floor shadow: a flat ellipse at 22–30% opacity, about 1.1× the object's width.
2. A body made with `FX.box`: the front face, plus a darker side face offset (+d, +0.7d) with d = 26–40, plus a white highlight strip along the top at 18–40%.
3. A recessed panel: a darker rounded rectangle with a lighter inset (screens, dials, LCDs).
4. Function details: dial ticks and a red needle, knobs (two circles), a dot grille, vents, screws, a warning triangle.
5. If it's the hero of the shot, a halo behind it in the backdrop's lighter hue.
- **Glass:** a 45% white-teal fill, a rim ellipse, and one or two white highlight strokes. Liquids are saturated (lime, pink) with a lighter top line.
- **Paper:** cream (#fdf1e0) with grey line bars, a rust header band, a slight rotation (-3° to 4°), and a soft shadow.
- **Charts:** graph paper (light rules) with a dark axis. Bars and lines use one accent, and the target or limit line is red and dashed.

## Places
- **Room:** a radial wall gradient (warm brown, or violet at night) with two faint vertical panel lines. Optionally add three hanging lamp shades at the top (a cone in two tones, a cream rim and a white bulb disc) with a warm halo.
- **Window:** a frame, sash bars, a glass colour by time of day (night #4b3c9a, day #9fdcff, dusk #ff9f7a), a moon with stars or clouds, a hill line, and curtains as bezier panels with a rail.
- **Furniture:**
  - Desk: top, a darker front band, a shadow underneath, and two legs.
  - Armchair: a tall rounded back plus two side cushions, in two tones.
  - Bed: a side view with a frame, mattress, blanket wave, pillow and wheels.
- **Outdoors:**
  - Sky: a vertical gradient (teal → cream).
  - Clouds: three overlapping circles on a flat rounded base, with a darker underside band.
  - High clouds: thin streaks.
  - Hills: two layered curves in two greens, with grass tufts as small three-point spikes.
  - Rain or fallout: rounded streaks falling in a box.
  - Particles: drifting dots.
- **World:** the land outline (Natural Earth, public domain) in one green with a neon coast stroke over a blurred cyan coastline on an ocean-blue backdrop. Hot spots are pulsing yellow-green ellipses with halos, and a rolling counter in a wooden frame shows the year.
- **Science:**
  - Atom: a nucleus of balls in two colours, three faint orbit ellipses, and electrons.
  - X-ray: a purple body silhouette with glowing bones (skull, spine blocks, ribs as arcs, pelvis, limb bones with round ends) via `neon`. It switches colour (cyan → lime) for "contaminated", with burst lines.
