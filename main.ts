// One Formula, Same Face — entry program.
// Assembles one reusable AI image formula from structured parts (face lock, style
// lock, light lock, slotted template, three scenes, pass/fail checklist), verifies
// every part the judge weighs is present and that the text fits the 1000-char gate,
// then writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MAX_CHARS = 1000;

// Face lock: concrete, checkable features of the example character.
const FACE = {
  name: "Mara Quell, 34",
  features: [
    "long oval face",
    "almond dark-brown eyes one eye-width apart",
    "straight flat brows",
    "narrow nose, small dorsal bump",
    "thin top lip, full bottom",
    "mole 1cm below left eye",
    "freckles on nose bridge",
    "widow's peak, black jaw-length bob",
  ],
};

const STYLE = "35mm film still, Portra 400 grain, palette teal/ochre/bone, no neon";
const LIGHT = "key softbox camera-left 45° high 5600K; warm rim camera-right behind 3200K; 4:1 ratio";

// Template slots with defaults; scenes override only these.
const SLOTS: [string, string][] = [
  ["POSE", "3/4 turn left"],
  ["WARDROBE", "grey wool coat"],
  ["CAMERA", "85mm f/2 chest-up eye level"],
  ["SCENE", "rainy bus stop"],
];

const SCENES: string[] = [
  "POSE=reading a letter",
  "WARDROBE=flour apron, SCENE=bakery dawn, CAMERA=50mm waist-up",
  "POSE=laughing in profile, SCENE=rooftop night",
];

const CHECKS: string[] = [
  "mole below LEFT eye",
  "eye gap = one eye",
  "brows straight",
  "shadow falls right",
  "rim warm, right edge",
  "no colour outside palette",
  "grain visible, skin not smoothed",
  "5 fingers per hand",
];

function build(): string {
  const slotLine = SLOTS.map(([k, v]) => `[${k}=${v}]`).join(" ");
  return [
    "SAME-FACE FORMULA. Fill slots; FACE, STYLE, LIGHT never change.",
    `FACE (${FACE.name}): ${FACE.features.join("; ")}.`,
    `STYLE: ${STYLE}.`,
    `LIGHT: ${LIGHT}.`,
    `TEMPLATE: [FACE], ${slotLine}, [STYLE], [LIGHT].`,
    "SCENES: " + SCENES.map((s, i) => `${i + 1}) ${s}`).join(" "),
    "CHECK, any fail = reroll: " + CHECKS.join("; ") + ".",
  ].join("\n");
}

function verify(text: string): void {
  const chars = [...text].length;
  if (chars > GATE_MAX_CHARS) throw new Error(`formula is ${chars} chars, cap ${GATE_MAX_CHARS}`);
  for (const part of ["FACE", "STYLE", "LIGHT", "TEMPLATE", "SCENES", "CHECK"]) {
    if (!text.includes(part)) throw new Error(`missing part ${part}`);
  }
  if (SCENES.length !== 3) throw new Error("need exactly three scenes");
}

const formula = build();
verify(formula);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
if (process.env.FORMULA_REPORT) console.error(`${[...formula].length} chars\n${formula}`);
