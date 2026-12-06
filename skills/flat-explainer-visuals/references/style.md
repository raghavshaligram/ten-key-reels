# The look: rules

## Shapes and shading
- **Flat shapes with no outlines.** Form comes from a second flat shape in a darker shade of the same hue, laid on one side. The light comes from the upper left, so the right side and the underside are shaded.
- **Shade colours** come from `FX.shade(base, .12–.3)`, which darkens the colour and keeps it warm (never grey). Highlights come from `FX.light(base, .1–.4)` or plain white at 5–25% opacity, as a strip along the top edge or a small disc on a curved surface.
- **Gradients belong to backgrounds only:** a radial gradient, light in the centre and dark at the edges, plus a soft halo behind the hero object. Characters and objects stay flat apart from glass and glows.
- **Glow** (x-rays, map coasts, hot spots, screens, bulbs, LEDs) is drawn as the shape over a blurred copy of itself (`FX.neon`), or with a `halo` disc behind it.
- **Corners are round everywhere:** boxes have a radius of about 0.12–0.2 of their short side, and lines have round caps and joins.
- **Detail stays small and functional:** screws, vents, grilles, dial ticks, knobs, warning badges, seams, buttons and drawstrings.

## Colour
- **People and rooms are muted and warm:** rust, sage, cream, brown and peach (`P`, `SKIN`, `HAIR`).
- **Idea shots are saturated:** deep violet, electric blue, ocean blue, teal, hot pink, yellow and green (`THEME`). Glows are neon lime (#c8ff4d), cyan (#4de1ff) or yellow.
- **Labels use one saturated accent** with white text. Use a different accent for each label in the same scene.
- **Captions are always white.**
- Keep a scene to 3–4 hues plus their shades. The halo is a lighter version of the backdrop's hue.

## Light and finish
- A light film grain sits over every frame (0.1 opacity, overlay blend), plus a radial darkening at the edges. The engine does both.
- Rooms have a warm light pooled near the top: hanging lamps, a window, or a halo. Idea shots are lit by the halo behind the hero object.

## Composition (1080x1920): fill the whole frame
- **No empty bands.** The art runs from the top edge to the bottom edge, as in the reference: floors, desks, consoles, bodies and backdrops carry on under the caption, and the caption sits **over** the art at about 78% of the height. Never leave the bottom third as plain background.
- **The subject's centre** sits at about 45–55% of the height, and the subject fills 60–90% of the width:
  - close-up: person scale 1.0–1.22, head centre at y 800–930
  - prop: hero object centred near y 900–1100
  - wide shot: floor line at y 1600–1700, with the characters standing on it
- **Captions** are white Fredoka 600 at 50 px with a soft shadow, at y 1490–1550, 2–3 words at a time. They need nothing behind them; the shadow keeps them readable over the art. Keep faces and key numbers out of the 1440–1580 band so the caption never covers them.
- Labels and titles sit in the upper part of the frame (y 200–700) or beside the subject.
- **Don't over-zoom.** Every character in a shot shows their whole head (and the hand doing the action), and every hero object shows whole. A face or a machine is never cropped by the frame edge. Camera pushes stay gentle (≤ 8%). For a freeze-frame or detail moment, frame the pair (who and what) at medium scale (person 0.6–0.9) and point at the detail with a label, a reticle or a beam, rather than filling the screen with one part of it.
- Leave a margin of about 60 px at the sides for text that must be read. Art can bleed off every edge.

## Composition (1920x1080, long form)
- Thirds: the character holds one third (head at about y 560, scale 0.82) and the idea fills the other two thirds. Two people stand side by side at scale 0.5. Wide and landscape-native shots use the full width.
- Fill the frame to the bottom edge here too.
- Captions are 46 px Fredoka along the bottom. Keep faces and key numbers above y 880, and leave about 90 px of title-safe margin at the sides.

## Type
- Labels are flat rectangles (radius 8) with a triangle pointer, Fredoka 700 at 44–64 px. The big chapter word ("Step one") is white Fredoka 700 at 92 px at the top. A headline is italic Fredoka in an accent colour.
- Numbers on devices use IBM Plex Mono 700.
- Text is short: a label is 1–3 words.

## Checklist for every stills sheet
- [ ] Hands are hands: fingers, a thumb or knuckles visible, and each arm runs shoulder → sleeve → cuff → hand.
- [ ] Every face is clear of captions and labels, and the eyes read (solid, with one highlight).
- [ ] No two scenes in a row share a backdrop theme or a hero object.
- [ ] Labels appear on the word they name, and numbers match the real source.
- [ ] Real screenshots are cropped so they're readable on a phone.
- [ ] The art fills the frame to the bottom edge, with no empty band under the subject, and the caption sits over the art.
- [ ] No face or key number sits in the caption band (y 1440–1580), and nothing that must be read sits within 60 px of the sides.
- [ ] Each character looks the same in every scene (same spec).
