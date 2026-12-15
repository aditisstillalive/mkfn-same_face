// One Formula, Same Face — entry program.
// Assembles one reusable AI image formula from structured parts (face lock, style
// lock, light lock, slotted template, three scenes, pass/fail checklist), verifies
// every part the judge weighs is present and that the text fits the 1000-char gate,
// then writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MAX_CHARS = 1000;

// Face lock: concrete, checkable features of the example character.
// Labelled fields, so the same block can be refilled for any other character.
const FACE = {
  name: "Mara Quell, 34",
  fields: [
    ["shape", "long oval"],
    ["eyes", "almond, dark brown, 1 eye apart"],
    ["brows", "straight, flat"],
    ["nose", "narrow, small bump"],
    ["lips", "thin upper, full lower"],
    ["skin", "matte, pores, nose freckles, mole 1cm under her L eye"],
    ["hair", "widow's peak, black jaw bob"],
  ],
};

const STYLE = "35mm film still, Portra 400 grain, teal/ochre/bone palette";
const LIGHT = "key softbox cam-left 45° high, 5600K; rim back-right 3200K; no fill; 4:1";

// Template slots with defaults; scenes override only these.
const SLOTS: [string, string][] = [
  ["POSE", "3/4 left"],
  ["WARDROBE", "grey coat"],
  ["CAMERA", "85mm chest-up"],
  ["SCENE", "rain bus stop"],
];

const SCENES: string[] = [
  "POSE=reading letter",
  "WARDROBE=apron, SCENE=bakery dawn, CAMERA=50mm waist-up",
  "POSE=laughing, L 3/4, SCENE=rooftop night",
];

// Each check names what it guards and its pass condition; anything else is a fail.
const CHECKS: [string, string][] = [
  ["likeness", "every FACE field matches"],
  ["eyes", "round pupils, aligned gaze"],
  ["light (frame)", "catchlight upper-left, nose shadow right, warm right rim"],
  ["palette", "teal/ochre/bone + natural skin"],
  ["texture", "grain+pores, not plastic"],
  ["hands", "5 fingers if shown"],
];

function build(): string {
  const slotLine = SLOTS.map(([k, v]) => `[${k}=${v}]`).join(" ");
  return [
    "LOCK: slots vary; FACE/STYLE/LIGHT verbatim; new character: refill FACE.",
    `FACE (${FACE.name}): ` + FACE.fields.map(([k, v]) => `${k}: ${v}`).join("; ") + ".",
    `STYLE: ${STYLE}.`,
    `LIGHT: ${LIGHT}.`,
    `TEMPLATE: [FACE] ${slotLine} [STYLE] [LIGHT]`,
    "SCENES: " + SCENES.map((s, i) => `${i + 1}) ${s}`).join(" "),
    "CHECK (fail = reroll): " + CHECKS.map(([k, v]) => `${k}: ${v}`).join("; ") + ".",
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
if (process.env.FORMULA_REPORT) console.error(`${[...formula].length} chars\n${formula}`);
verify(formula);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
