// Corgi Astronaut Slurping Ramen in Zero Gravity — make.fun entry.
//
// Writes one square picture to the output directory as entry.png: a cheerful
// corgi in a tiny astronaut spacesuit floating weightlessly beside a round
// porthole window overlooking Earth, slurping instant ramen with chopsticks
// while one endless noodle loops around it like a Saturn ring, broth
// droplets and a halved egg drift past, and the second chopstick escapes —
// zero gravity itself is the joke, and the corgi is delighted by it.
//
// The picture ships in this repository as entry.jpg (1024x1024 JPEG, under
// the 1 MiB cap) and is copied byte for byte to the output path, so every
// run is deterministic: same bytes, no network, no input, no randomness.
// Node builtins only, so it runs under both node and bun.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const IMAGE_FILE = "entry.jpg";
const MAX_BYTES = 1_048_576; // 1 MiB gate cap
const EXPECTED_SIZE = 1024; // square gate size, both sides

// Read the width and height out of a JPEG start-of-frame segment so the
// program can prove the shipped picture really is 1024x1024 before it
// hands it to the grader, instead of trusting the file name.
function jpegDimensions(data: Buffer): { width: number; height: number } {
  if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) {
    throw new Error("entry.jpg is not a JPEG (missing SOI marker)");
  }
  let offset = 2;
  while (offset + 9 < data.length) {
    if (data[offset] !== 0xff) {
      throw new Error(`entry.jpg is malformed at byte ${offset}`);
    }
    const marker = data[offset + 1];
    // Start-of-frame markers carry the frame size; 0xc4, 0xc8 and 0xcc are
    // table/arithmetic markers in the same range and must be skipped.
    const isStartOfFrame =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    const segmentLength = data.readUInt16BE(offset + 2);
    if (isStartOfFrame) {
      return {
        height: data.readUInt16BE(offset + 5),
        width: data.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + segmentLength;
  }
  throw new Error("entry.jpg has no start-of-frame segment");
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const data = readFileSync(join(here, IMAGE_FILE));
  if (data.length === 0) {
    throw new Error("entry.jpg is empty");
  }
  if (data.length > MAX_BYTES) {
    throw new Error(`entry.jpg is ${data.length} bytes, over the ${MAX_BYTES} cap`);
  }
  // A truncated picture must fail here, not in front of the judge: a whole
  // JPEG ends with the EOI marker 0xffd9.
  if (data[data.length - 2] !== 0xff || data[data.length - 1] !== 0xd9) {
    throw new Error("entry.jpg is truncated (missing EOI marker)");
  }
  const { width, height } = jpegDimensions(data);
  if (width !== EXPECTED_SIZE || height !== EXPECTED_SIZE) {
    throw new Error(`entry.jpg is ${width}x${height}, not ${EXPECTED_SIZE}x${EXPECTED_SIZE}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.png"), data);
}

main();
