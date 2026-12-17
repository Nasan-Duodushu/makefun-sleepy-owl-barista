// Brewed to Perfection: A Sleepy Owl Barista's First Latte Art.
// One eye shut, one eye alarmed, and a heart that leaned while nobody
// was watching. The picture (asset.jpg, 1024x1024, made in-session)
// is served to /output/entry.png for judging.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

class SleepyBarista {
  private readonly counter = dirname(fileURLToPath(import.meta.url));

  pour(): void {
    const picture = readFileSync(join(this.counter, "asset.jpg"));
    const isJpeg = picture.subarray(0, 2).equals(Buffer.from([0xff, 0xd8]));
    if (!isJpeg) throw new Error("the mug holds something that is not a JPEG");
    if (picture.length > 1_048_576) throw new Error(`mug overflows: ${picture.length} bytes`);
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.png", picture);
    console.log(`one crooked heart, served sleepy: ${picture.length} bytes -> /output/entry.png`);
  }
}

new SleepyBarista().pour();
