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

## Composition (1080x1920)
- **Close-ups:** the head is about 700 px wide (person scale 1.22, head centre at 540, 800) and the body is cropped at the bottom of the frame. Lamps or a window sit above the head.
- **Wider shots:** characters at scale 0.35–0.7, standing on a floor or behind a desk. In a crowd, the back row is smaller and higher.
- **Idea shots:** one hero object, centred between y 300 and 1450, filling 60–80% of the width, plus 1–3 labels.
- **Captions** sit at y 1490–1550 in Fredoka 600 at 50 px, white with a soft shadow, 2–3 words at a time. Labels can sit just above them (y ≤ 1440).
- **The bottom 380 px** holds nothing important (the phone's UI covers it). Floors, desks and bodies can run into it.
- Leave a margin of about 60 px at the sides for anything that must be read.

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
- [ ] Nothing important sits in the bottom 380 px or within 60 px of the sides.
- [ ] Each character looks the same in every scene (same spec).
