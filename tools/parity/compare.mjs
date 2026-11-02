import { readPng, channelDelta, hex, parseArgs } from "./png.mjs";

/**
 * Pixel comparison between a live and a local full-page screenshot.
 *
 *   node compare.mjs <live.png> <local.png> [options]
 *
 *   --threshold=N  channel delta that counts as a difference (default 8)
 *   --rows         group the result into row bands, which is how you tell "one photo decoded
 *                  differently" apart from "a section moved"
 *   --offset=N     compare live row y against local row y-N, for a page where something above the
 *                  fold was deliberately removed
 *   --from=N       first live row to compare (use it to skip a region you know is excluded)
 *   --to=N         last live row to compare
 *   --limit=N      how many sample pixels to print (default 10)
 *
 * Exit status is 1 when anything exceeded the threshold, so a run can be chained with &&.
 */

const { args, flags } = parseArgs(process.argv.slice(2), ["live.png", "local.png"]);
const [aFile, bFile] = args;
const threshold = Number(flags.threshold ?? 8);
const offset = Number(flags.offset ?? 0);
const limit = Number(flags.limit ?? 10);

const a = readPng(aFile);
const b = readPng(bFile);
const width = Math.min(a.width, b.width);
const from = Number(flags.from ?? 0);
const to = Math.min(Number(flags.to ?? a.height - 1), a.height - 1);

console.log(`${a.width}x${a.height} vs ${b.width}x${b.height}`);
if (a.width !== b.width || a.height !== b.height) {
  console.log(`height differs by ${Math.abs(a.height - b.height)}px`);
}

let differing = 0;
let worst = 0;
let box = null;
const samples = [];
const perRow = new Map();

for (let y = from; y <= to; y++) {
  const otherY = y - offset;
  if (otherY < 0 || otherY >= b.height) continue;
  let rowHits = 0;
  let rowWorst = 0;
  let rowMinX = Infinity;
  let rowMaxX = -1;

  for (let x = 0; x < width; x++) {
    const ia = (y * a.width + x) * a.channels;
    const ib = (otherY * b.width + x) * b.channels;
    const delta = channelDelta(a, b, ia, ib);
    if (delta <= threshold) continue;

    differing++;
    worst = Math.max(worst, delta);
    rowHits++;
    rowWorst = Math.max(rowWorst, delta);
    rowMinX = Math.min(rowMinX, x);
    rowMaxX = Math.max(rowMaxX, x);
    box = box
      ? {
          minX: Math.min(box.minX, x),
          maxX: Math.max(box.maxX, x),
          minY: Math.min(box.minY, y),
          maxY: Math.max(box.maxY, y),
        }
      : { minX: x, maxX: x, minY: y, maxY: y };
    if (samples.length < limit) {
      samples.push(`${x},${y} live ${hex(a, ia)} -> local ${hex(b, ib)} (delta ${delta})`);
    }
  }

  if (rowHits) perRow.set(y, { rowHits, rowWorst, rowMinX, rowMaxX });
}

const total = width * (to - from + 1);
console.log(
  `differing pixels (>${threshold}): ${differing} of ${total} = ${((differing / total) * 100).toFixed(4)}%` +
    (offset ? `  [local shifted ${offset}px]` : "") +
    `  worst channel delta ${worst}`,
);

if (box) console.log(`bounding box: x ${box.minX}..${box.maxX}, y ${box.minY}..${box.maxY}`);
if (samples.length) console.log(samples.join("\n"));

if (flags.rows) {
  for (const [start, end] of bands([...perRow.keys()])) {
    const rows = [...perRow.keys()].filter((y) => y >= start && y <= end);
    const hits = rows.reduce((n, y) => n + perRow.get(y).rowHits, 0);
    const rowWorst = Math.max(...rows.map((y) => perRow.get(y).rowWorst));
    const minX = Math.min(...rows.map((y) => perRow.get(y).rowMinX));
    const maxX = Math.max(...rows.map((y) => perRow.get(y).rowMaxX));
    console.log(
      `rows ${start}${end === start ? "" : `-${end}`}: ${hits} px, worst ${rowWorst}, x ${minX}..${maxX}`,
    );
  }
}

process.exit(differing ? 1 : 0);

/** Collapse nearby row numbers into ranges so a 400-row smear reads as one line. */
function bands(rows, gap = 3) {
  const sorted = rows.sort((l, r) => l - r);
  const out = [];
  for (const y of sorted) {
    const last = out.at(-1);
    if (last && y - last[1] <= gap) last[1] = y;
    else out.push([y, y]);
  }
  return out;
}
