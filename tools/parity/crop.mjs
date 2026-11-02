#!/usr/bin/env node
/**
 * Cut a rectangle out of a PNG so a diff can be looked at instead of inferred from numbers.
 *
 *   node crop.mjs <in.png> <out.png> <x> <y> <width> <height>
 *
 * Coordinates are clamped to the source image, so a crop near an edge returns what exists.
 */
import { readPng, writePng, parseArgs } from "./png.mjs";

const { args, flags } = parseArgs(process.argv.slice(2), [
  "input",
  "output",
  "x",
  "y",
  "width",
  "height",
]);
if (args.length < 6) {
  console.error("usage: node crop.mjs <in.png> <out.png> <x> <y> <width> <height> [--scale=1]");
  process.exit(2);
}
const [input, output, rawX, rawY, rawW, rawH] = args;
const scale = Math.max(1, Number(flags.scale ?? 1));

const src = readPng(input);
const x = Math.max(0, Math.min(Number(rawX), src.width - 1));
const y = Math.max(0, Math.min(Number(rawY), src.height - 1));
const width = Math.max(1, Math.min(Number(rawW), src.width - x));
const height = Math.max(1, Math.min(Number(rawH), src.height - y));
const channels = src.channels >= 3 ? 3 : src.channels;

// writePng only emits greyscale or RGB, so an RGBA source is flattened onto white here.
const outWidth = width * scale;
const outHeight = height * scale;
const out = Buffer.alloc(outWidth * outHeight * channels);
for (let row = 0; row < height; row++) {
  for (let col = 0; col < width; col++) {
    const si = ((y + row) * src.width + (x + col)) * src.channels;
    for (let c = 0; c < channels; c++) {
      const v =
        src.channels === 4 ? blend(src.pixels[si + c], src.pixels[si + 3]) : src.pixels[si + c];
      for (let sy = 0; sy < scale; sy++) {
        for (let sx = 0; sx < scale; sx++) {
          out[((row * scale + sy) * outWidth + col * scale + sx) * channels + c] = v;
        }
      }
    }
  }
}
writePng(output, { width: outWidth, height: outHeight, channels, pixels: out });
console.log(`${input} ${x},${y} ${width}x${height} -> ${output} (${outWidth}x${outHeight})`);

/** Alpha-composite a channel over white, because PNGs from the browser carry transparency. */
function blend(value, alpha) {
  return Math.round((value * alpha + 255 * (255 - alpha)) / 255);
}
