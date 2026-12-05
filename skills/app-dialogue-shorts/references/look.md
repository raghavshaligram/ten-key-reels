# The locked look (approved 2026-12-05)

Everything below lives in `kit/engine/dialogue.html` (set, characters, camera, captions) and `kit/engine/voice.py`,
`timeline.py`, `bed.py` (sound). Change it only when the user asks.

## Frame
- 1080x1920, 30 fps. Step panel: top 96-1026 px, dark `#1a1615` (97%), 40 px corners, "STEP n/3" pill `#e0673d`,
  progress bars (current one outlined gold `#e9b44c`), title in Lora 700 72 px `#f6efe6`.
- Panel body: a browser card (light bar, the real screen as a canvas 944 px wide), pills (FREE green `#2a9d55`,
  neutral `#2b2523`, orange `#e0673d`, red `#d7263d`), and a dark terminal box in IBM Plex Mono 34 px.
- Rings: 7 px gold `#f3c35b` (red `#ff6b5e` for a mistake), spring in.
- Intro: 2-3 real screens as tilted cards with a gold border and a dark label ("THE TEST", "YOUR SCORE").
- End card: dark radial, keypad-style icon, "Send this to a friend who ..." in Lora 70 px, the free link in gold,
  "Follow for the next one".
- Light film grain (overlay, 7%).

## Set and light
- Background/void `#050505`, fog 9-18 m. Wall `#3a2a20` (4.6 m tall), floor `#2a2420`, teal dash strips `#1c6b68`
  on the wall at 0.5 m and `#155955` on the floor front. Two dark film reels on the wall, a projector on a table.
- Tone mapping ACES, exposure 1.1. Hemisphere `#ffd6b5`/`#120c09` 0.55. Key spot `#ffc9a3` 68, angle .42,
  penumbra .55, soft shadows. Warm wall spot `#ffa060` 45 (the glow behind them). Rim `#9fc4ff` 1.0, fill `#ffe9d6` 0.55.

## Characters
- Dev: low-poly, flat shaded. Skin `#8a5040`, hoodie `#24474f` with cream drawstrings, pants `#151417`, white shoes,
  dark hair and beard `#120c0a`, wooden director's chair `#4a2e1c` with dark canvas. Gestures: rest, talk, shrug,
  point, wow, chin, fist (picked from the line's emotion tag). Looks at Kip while Kip talks.
- Kip: orange `#e8643c` icosahedron (dark trim `#b5482c`), black visor face, cream glowing eyes `#ffd88a` that blink
  and turn happy, seven mouth bars that move with his voice, a thin cream ring, an antenna with a gold ball. Floats.
  Faces Dev while Dev talks.
- Camera: two-shot (0, 1.35, 7.4), Dev close (-0.3, 1.35, 5.6), Kip close (0.35, 1.4, 5.8); cuts on line starts,
  a slow push in every shot. The characters' target sits at y 1240 before the panel, 1480 with it.

## Captions
- Lora 700, 62 px, white, strong dark shadow. 2-4 words at a time, each phrase springs in.
- Gold `#f3c35b` for the key words (film `keywords`) and any word said in CAPITALS.
- Placed every frame where no face is (both heads are projected); first choice under the panel, else over the bodies.

## Sound
- ElevenLabs `eleven_v3` with emotion tags. Dev = **Liam** (`TX3LPaxmHKxFdv7VOQHJ`, stability 0.0, expressive).
  Kip = **Laura** (`FGY2WhTYpPnrIDTdsKH5`, stability 0.5, tempo 1.05). No robot effect (rejected).
- Tight dialogue: 0.18 s between lines, each clip's silence trimmed, every clip levelled to the same loudness.
- Music bed made in code (92 bpm soft keys, bass, light kick and hats), ducked under speech, a whoosh into each step.
  Final mix loudness-normalised to -14 LUFS.

## Long form (1920x1080)
- `body.land`: panel at left 820, top 70, 1060 wide, height fits its content (max 880). Captions full width at y 962,
  58 px. Characters' target at screen (400, 610).
- Landscape camera: two-shot (0, 1.3, 6.6) -> (0.05, .95, 0); wide (0, 1.45, 7.6); Dev close (-0.3, 1.3, 4.8);
  Kip close (0.35, 1.35, 4.9).
- Chapter card: dark veil `rgba(10,7,6,.72)` over the whole frame, "CHAPTER n" in Inter 800 34 px orange `#e0673d`,
  the chapter name in Lora 700 130 px `#f6efe6`, eases in and out over the chapter gap.
- Drawn keypad panel (example): white keys 150 px with a dark bottom edge, finger colours Index `#3ccb6e`,
  Middle `#4fa3ff`, Ring `#c77dff`, the bump on 5 glowing gold when named.
