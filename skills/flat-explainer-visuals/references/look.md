# The look: rules and values

## What makes it read as this style
- **Flat shapes and no outlines.** Shading comes from a second, darker flat shape on one side (the right side is the shaded side), never from a gradient on a character.
- **Gradients belong to backgrounds.** Each one is a radial gradient (lighter in the centre, darker at the edges), plus a soft halo behind the hero prop.
- **Props are chunky and solid.** Each is a front face plus a darker side face offset down and right (`box`), with a soft white strip along the top edge and an ellipse shadow underneath. Screws, dials, grilles and LCDs give them detail.
- **Characters are close and big.** In a close-up the head is about 700 px wide (scale 1.22) and fills the upper half. The body is cropped at the bottom of the frame.
- **Faces:** solid dark eyes with one white highlight and no whites, thick rounded brows that carry the emotion, a pill-shaped nose, soft blush, and a wide mouth with teeth and tongue when talking.
- **Labels are small flat rectangles** (rx 8) with a triangle pointer, in a saturated colour with white rounded text. They slide up 30 px and fade in on the spoken word, never tilted or bouncy. The big chapter word ("Step one") sits at the top in white.
- **Grain and a dark fade at the edges** sit over everything: grain at 0.1 opacity in overlay blend, plus a radial darkening at the frame edges.
- **Captions** are Fredoka 600 at 50 px, white with a soft dark shadow, 2–3 words at a time, at y 1490–1550. They are all white, with no coloured keywords.
- **Motion:** every scene pushes in slowly (1.2% a second, up to 6 s). The cut between scenes is a zoom-through: the old scene rushes forward and fades while the new one settles in (0.38 s). Characters breathe and float, and the host nods while talking. Props pop in with a small overshoot.

## Palette (`FK.P`)
| group | keys |
|---|---|
| room | wallA #7a4630 → wallB #3a1d12, lampA #a9643f, lampB #8a4d2e, glowL #fff1cf, desk #f2c487, deskE #dd9d5a, deskL #a95f3a |
| host skin | skin #e0a578, skinS #c98a5f, skinD #b0714a (nose), blush #e9806b @ .45 |
| host hair and eyes | hair #3d2416, hairH #57351f, eye #3a2a1c |
| host clothes | jacket #c4683b, jacketS #a2512b, sleeveB #8a4122 (sleeve over the jacket), sleeveF #d67a4a (sleeve in front), hood #a3b08a, hoodS #86946d, tee #efe3c9 (drawstrings) |
| host mouth | mouth #8a2f2a, tongue #d9605c |
| bot | kip #8fd3a5, kipS #62aa7c, kipD #4e8f66, kipH #b8e9c8, screen #22403a, led #d8ff8c, bulb #ff9a52 |
| paper and ink | paper #fdf1e0, paperLine #e3d3bd, ink #2a1b12, rust #c06a42, cream #f6f1e4, creamS #d1c8b4 |
| accents (labels) | lime #b9f26a, pink #ff5aa0, orange #ff8a3d, red #ef4b4b, yel #ffd34d, cyan #33d1f0, green #58c46a, purple #6a3fb0 |

Prop backdrops (`FK.THEME`, given as centre → edge, then halo):

| theme | centre → edge | halo |
|---|---|---|
| purple | #6d52ff → #21106b | #9b7bff |
| blue | #5b4bff → #1d0f66 | #7f9bff |
| violet | #7a3fd0 → #1e0c4a | #c08bff |
| teal | #3fc4c0 → #0f4f63 | #a9fff4 |
| orange | #ffb85c → #c4541f | #fff1b0 |
| pink | #ff7aa8 → #7b1f55 | #ffd0e4 |
| green | #5fd08a → #145a3c | #d4ffb0 |
| paper | #f6dcc0 → #d9a57c | – |
| studio (the bot's close-up) | #6a3fb0 → #2b1650 | #b07bff |

Use a different theme for each prop shot in a row. Warm rooms (brown, lamps) are for the host. Saturated themes are for ideas and props.

## Layout (1080x1920)
- The top 220 px holds lamps or the chapter word.
- Hero props go between y 300 and 1450.
- Captions sit at y 1490–1550. Labels can sit just above the caption (y ≤ 1440).
- The bottom 380 px holds nothing important, because it sits behind the phone UI. A desk or the host's body can run into it.
- The host close-up is `hostAt(t, 540, 800, 1.22)`. Its local frame bottom is at y ≈ 918, so hands must stay above 800.

## Checklist for every stills sheet
- [ ] Hands have fingers or knuckles, and each arm runs from the shoulder to a cuff to the hand.
- [ ] Faces are clear of captions and labels.
- [ ] Each prop shot uses a different theme from the previous one, and nothing shows the same prop twice in a row.
- [ ] Labels appear on the word they name.
- [ ] Numbers match the real run or the app's own pages.
- [ ] Real screenshots are cropped so their key part is readable on a phone (laptop `fx`/`fw`).
- [ ] The last scene shows the app's address.
