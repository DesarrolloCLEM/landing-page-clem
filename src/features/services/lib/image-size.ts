import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

export type ImageSize = { width: number; height: number };

const PUBLIC_DIR = path.join(process.cwd(), "public");
const cache = new Map<string, ImageSize | null>();

function readPng(buffer: Buffer): ImageSize | null {
  if (buffer.length < 24 || buffer.toString("ascii", 1, 4) !== "PNG") return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function readWebp(buffer: Buffer): ImageSize | null {
  if (buffer.length < 30 || buffer.toString("ascii", 8, 12) !== "WEBP") return null;
  const format = buffer.toString("ascii", 12, 16);
  if (format === "VP8X") {
    return { width: buffer.readUIntLE(24, 3) + 1, height: buffer.readUIntLE(27, 3) + 1 };
  }
  if (format === "VP8 ") {
    return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
  }
  if (format === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}

function readJpeg(buffer: Buffer): ImageSize | null {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) return null;
    const marker = buffer[offset + 1];
    // SOF0..SOF15 hold the frame size, except DHT (c4), JPG (c8) and DAC (cc).
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
    }
    offset += 2 + buffer.readUInt16BE(offset + 2);
  }
  return null;
}

/**
 * Intrinsic size of an image served from `public/` (a path such as "/images/a.webp").
 *
 * The hero type depends on the photo's width, and the data files only declare `src`. Reading
 * the file header while prerendering keeps the choice automatic: when a photo is replaced, the
 * hero follows it without anyone editing a width by hand. It is a synchronous read on purpose,
 * as with `cacheComponents` it resolves at build time without `"use cache"`.
 * Returns `null` for remote or unreadable images, which the callers treat as "no photo".
 */
export function getImageSize(src: string): ImageSize | null {
  const cached = cache.get(src);
  if (cached !== undefined) return cached;

  let size: ImageSize | null = null;
  if (src.startsWith("/") && !src.startsWith("//")) {
    const file = path.join(PUBLIC_DIR, src);
    // Never read outside public/, whatever the data says.
    if (file.startsWith(PUBLIC_DIR + path.sep)) {
      try {
        const buffer = readFileSync(file);
        size = readWebp(buffer) ?? readJpeg(buffer) ?? readPng(buffer);
      } catch {
        size = null;
      }
    }
  }
  cache.set(src, size);
  return size;
}
