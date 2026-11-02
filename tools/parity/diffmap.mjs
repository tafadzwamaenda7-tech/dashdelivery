import { readPng, writePng, channelDelta, parseArgs } from "./png.mjs";

/**
 * Write an amplified difference map of one region, for looking at a diff with your eyes instead of
 * reading numbers. White is a channel that changed, black is identical.
 *
 *   node diffmap.mjs <live.png> <local.png> <x0> <y0> <x1> <y1> [--scale=4] [--out=diff.png]
 *
 * Deltas are multiplied by four because a 12-level glyph-edge difference is invisible at 1:1.
 */

const { args, flags } = parseArgs(process.argv.slice(2), [
  "live.png",
  "local.png",
  "x0",
  "y0",
  "x1",
  "y1",
]);
const [aFile, bFile, x0, y0, x1, y1] = [args[0], args[1], ...args.slice(2).map(Number)];
const scale = Number(flags.scale ?? 4);
const out = flags.out ?? "diffmap.png";

const a = readPng(aFile);
const b = readPng(bFile);
const width = (x1 - x0 + 1) * scale;
const height = (y1 - y0 + 1) * scale;
const gray = Buffer.alloc(width * height);

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const sx = x0 + Math.floor(x / scale);
    const sy = y0 + Math.floor(y / scale);
    const ia = (sy * a.width + sx) * a.channels;
    const ib = (sy * b.width + sx) * b.channels;
    gray[y * width + x] = Math.min(255, channelDelta(a, b, ia, ib) * 4);
  }
}

console.log(writePng(out, { width, height, channels: 1, pixels: gray }), `${width}x${height}`);
