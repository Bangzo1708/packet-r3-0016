// One Packet, One Genius Upgrade — a single vivid sentence (<=180 chars).
// The upgrade: black garlic oil (mayu), the ramen-shop finishing oil made by
// frying garlic in oil until nearly black. It adds colour, roasted aroma and
// bitter-sweet depth in one spoonful, which is exactly what a thin instant
// broth lacks. Written by hand; deterministic output, no inputs, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Spoon black garlic oil over steaming noodles: ink-dark gloss on each strand, roasted-garlic perfume and bitter-sweet depth that makes thin broth taste long-simmered.";

if (sentence.length < 1 || sentence.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${sentence.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
console.log(`${sentence.length} chars: ${sentence}`);
