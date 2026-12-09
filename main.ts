// Scene-Locked: The Milo Animation Formula — program/v1 entry.
// Writes one formula text (1-1000 UTF-8 chars) to /output/entry.txt.
// The judge compares entries pairwise on: scene-by-scene prompt formula,
// character lock, sound lock, concrete workflow/toolchain, visual quality.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const FORMULA = `CHARACTER LOCK — paste verbatim into every scene prompt: Milo, a small orange tabby kitten, round face, big amber eyes, white chest patch, pink nose, short tail with dark tip; same build and palette every shot (#E8823A fur, #F5C98A belly).
PROMPT TEMPLATE: "[LOCK] + [scene action], rainy night street, paper lantern glowing warm gold, wet cobblestones, 35mm, shallow focus, soft fog, teal-amber grade, 24fps, 16:9."
SOUND LOCK: rain loop -18dB throughout; lantern hum 220Hz sine -30dB; piano motif, C major 72bpm, every scene; one warm narrator voice.
WORKFLOW: 1) Lock character sheet + 3 style frames. 2) Image-to-video per scene, fixed seed, motion 5, CFG 7. 3) Upscale, denoise, one shared LUT. 4) Mix sound to the lock. 5) Check each cut vs the sheet first.
SCENES: 1) Milo shelters under an awning as rain begins. 2) He follows the lantern glow down the street. 3) The lantern lights his path; he shelters a mouse. 4) Dawn: lantern dims; Milo sleeps beside it.`;

mkdirSync("/output", { recursive: true });
try {
  chmodSync("/output", 0o755);
} catch {
  // /output may belong to the grader; the file chmod below is what matters.
}
writeFileSync("/output/entry.txt", FORMULA, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote /output/entry.txt (${[...FORMULA].length} chars)`);
