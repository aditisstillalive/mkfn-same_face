# One Formula, Same Face — entry

[![bounty](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/aditisstillalive/mkfn-same_face/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/aditisstillalive/mkfn-same_face/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

`main.ts` assembles one reusable image formula (face lock, style lock, light lock,
slotted template with defaults, one character in three scenes, pass/fail checklist),
checks every part is present and the text is within 1000 characters, and writes it
to `/output/entry.txt`.

    node main.ts                                     # writes /output/entry.txt
    OUTPUT_DIR=out FORMULA_REPORT=1 node main.ts     # local run, prints the formula

MIT licensed.
