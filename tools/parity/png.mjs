import fs from "node:fs";
import zlib from "node:zlib";

/**
 * Minimal PNG codec for the screenshots `capture.sh` produces: 8-bit, non-interlaced, any of the
 * four colour types. Written by hand so the parity tools have no build step and no dependencies.
 */

const CHANNELS = { 0: 1, 2: 3, 4: 2, 6: 4 };

export function readPng(file) {
  const buf = fs.readFileSync(file);
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error(`not a png: ${file}`);

  let offset = 8;
  let header = null;
  const compressed = [];
  while (offset < buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.toString("ascii", offset + 4, offset + 8);
    const data = buf.subarray(offset + 8, offset + 8 + length);
    if (type === "IHDR") {
      header = {
        width: data.readUInt32BE(0),
        height: data.readUInt32BE(4),
        bitDepth: data[8],
        colorType: data[9],
        interlace: data[12],
      };
    } else if (type === "IDAT") {
      compressed.push(data);
    } else if (type === "IEND") {
      break;
    }
    offset += 12 + length;
  }

  if (!header) throw new Error(`no IHDR: ${file}`);
  if (header.bitDepth !== 8 || header.interlace !== 0) {
    throw new Error(
      `need 8-bit non-interlaced png, got ${header.bitDepth}-bit/${header.interlace}: ${file}`,
    );
  }
  const channels = CHANNELS[header.colorType];
  if (!channels) throw new Error(`unsupported colour type ${header.colorType}: ${file}`);

  const { width, height } = header;
  const stride = width * channels;
  const scanlines = zlib.inflateSync(Buffer.concat(compressed));
  const pixels = Buffer.alloc(height * stride);

  for (let y = 0; y < height; y++) {
    const filter = scanlines[y * (stride + 1)];
    const line = scanlines.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const row = y * stride;
    const above = row - stride;
    for (let i = 0; i < stride; i++) {
      const left = i >= channels ? pixels[row + i - channels] : 0;
      const up = y > 0 ? pixels[above + i] : 0;
      const upLeft = i >= channels && y > 0 ? pixels[above + i - channels] : 0;
      const value = line[i];
      switch (filter) {
        case 1:
          pixels[row + i] = (value + left) & 255;
          break;
        case 2:
          pixels[row + i] = (value + up) & 255;
          break;
        case 3:
          pixels[row + i] = (value + ((left + up) >> 1)) & 255;
          break;
        case 4: {
          const p = left + up - upLeft;
          const pa = Math.abs(p - left);
          const pb = Math.abs(p - up);
          const pc = Math.abs(p - upLeft);
          const predictor = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft;
          pixels[row + i] = (value + predictor) & 255;
          break;
        }
        default:
          pixels[row + i] = value;
      }
    }
  }

  return { width, height, channels, pixels };
}

/** Colour type 0 (grayscale) or 2 (RGB); `pixels` is one byte per channel, rows packed tightly. */
export function writePng(file, { width, height, channels, pixels }) {
  const colorType = channels === 1 ? 0 : 2;
  const stride = width * channels;
  const scanlines = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) {
    scanlines[y * (stride + 1)] = 0;
    pixels.copy(scanlines, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }

  const chunk = (type, body) => {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(body.length);
    const crcInput = Buffer.concat([Buffer.from(type, "ascii"), body]);
    let crc = 0xffffffff;
    for (const byte of crcInput) {
      crc = crcTable()[(crc ^ byte) & 255] ^ (crc >>> 8);
    }
    const checksum = Buffer.alloc(4);
    checksum.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
    return Buffer.concat([length, Buffer.from(type, "ascii"), body, checksum]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = colorType;

  fs.writeFileSync(
    file,
    Buffer.concat([
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      chunk("IHDR", ihdr),
      chunk("IDAT", zlib.deflateSync(scanlines)),
      chunk("IEND", Buffer.alloc(0)),
    ]),
  );
  return file;
}

let crc;
function crcTable() {
  if (crc) return crc;
  crc = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc[n] = c >>> 0;
  }
  return crc;
}

/** Largest per-channel difference between two images at the same coordinate. */
export function channelDelta(a, b, ia, ib) {
  return Math.max(
    Math.abs(a.pixels[ia] - b.pixels[ib]),
    Math.abs(a.pixels[ia + 1] - b.pixels[ib + 1]),
    Math.abs(a.pixels[ia + 2] - b.pixels[ib + 2]),
  );
}

export function hex(a, i) {
  return "#" + [0, 1, 2].map((c) => a.pixels[i + c].toString(16).padStart(2, "0")).join("");
}

/** `--flag=value` reader shared by the CLI tools. */
export function parseArgs(argv, positional) {
  const flags = {};
  const args = [];
  for (const item of argv) {
    const flag = /^--([^=]+)(?:=(.*))?$/.exec(item);
    if (flag) flags[flag[1]] = flag[2] === undefined ? true : flag[2];
    else args.push(item);
  }
  for (const name of positional) {
    if (args.length === 0) throw new Error(`missing argument <${name}>`);
  }
  return { args, flags };
}
