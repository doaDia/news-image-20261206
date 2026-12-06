// news-image-20261206 — Sunday 6 December 2026 front page.
// This program ships the finished page: it reads entry.png from this
// directory, validates it is a complete, well-formed 1024x1024 PNG
// under the 1 MiB cap, and writes those exact bytes to
// $MAKEFUN_OUTPUT_DIR/entry.png (falling back to /output).
// No network, no randomness, no drawing at run time — running it
// twice gives byte-identical output.
//
// What the page shows (all reported on 6 Dec 2026 UTC / overnight 5-6 Dec):
// the Fort Hood firing squad has carried out the execution — Nidal Hasan
// pronounced dead 1:17 p.m. CT, the first US military execution in 65 years;
// the Reko Diq mine siege in Pakistan ends with 8 hostages dead and all
// 7 attackers killed; the Saudi-led coalition launches a "decisive military
// response" after Houthi missiles aimed at Riyadh are intercepted; the
// Guinea-Bissau election due today is cancelled to 26 Nov 2028; Isack
// Hadjar takes maiden pole for the Abu Dhabi GP finale today; and the UK
// spy chief puts Russian war dead past 600,000. Built the morning of
// 6 Dec 2026, after the contest opened at 00:00 UTC. Revised in the
// submit session to also verify the IHDR checksum and the IEND trailer,
// so a truncated or corrupted file can never ship as the entry.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const CONTEST = "news-image-20261206";
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const SIZE_LIMIT = 1024 * 1024;
const PAGE_W = 1024;
const PAGE_H = 1024;

function fail(why: string): never {
  throw new Error(`[${CONTEST}] ${why}`);
}

function u32be(buf: Buffer, at: number): number {
  return buf.readUInt32BE(at);
}

// Standard CRC-32 (IEEE 802.3) over a chunk's type + data bytes.
const CRC_TABLE: number[] = (() => {
  const table: number[] = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table.push(c >>> 0);
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (const byte of buf) {
    c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function checkPng(buf: Buffer): void {
  if (buf.length < 45) fail("entry.png is too short to be a PNG");
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (buf[i] !== PNG_MAGIC[i]) fail("entry.png lacks the PNG signature");
  }
  // First chunk must be IHDR, 13 bytes of data, and its CRC must match.
  if (buf.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png has no IHDR chunk where one is expected");
  }
  if (u32be(buf, 8) !== 13) fail("IHDR chunk has an unexpected length");
  const ihdrCrc = crc32(buf.subarray(12, 29));
  if (ihdrCrc !== u32be(buf, 29)) {
    fail("IHDR chunk CRC does not match its contents");
  }
  const width = u32be(buf, 16);
  const height = u32be(buf, 20);
  const depth = buf[24];
  const colour = buf[25];
  if (width !== PAGE_W || height !== PAGE_H) {
    fail(`entry.png is ${width}x${height}, expected ${PAGE_W}x${PAGE_H}`);
  }
  if (depth !== 8) fail(`bit depth is ${depth}, expected 8`);
  if (colour !== 2 && colour !== 6) {
    fail(`colour type is ${colour}, expected 2 (RGB) or 6 (RGBA)`);
  }
  if (buf.length > SIZE_LIMIT) {
    fail(`entry.png is ${buf.length} bytes, over the ${SIZE_LIMIT} cap`);
  }
  // Walk the chunk chain: the file must end with a zero-length IEND chunk.
  let at = 8;
  let sawIdat = false;
  while (at + 12 <= buf.length) {
    const len = u32be(buf, at);
    const type = buf.toString("ascii", at + 4, at + 8);
    if (type === "IDAT") sawIdat = true;
    if (type === "IEND") {
      if (len !== 0) fail("IEND chunk has a non-zero length");
      if (at + 12 !== buf.length) fail("trailing bytes after IEND");
      if (!sawIdat) fail("PNG has no IDAT chunk before IEND");
      return;
    }
    at += 12 + len;
  }
  fail("entry.png has no IEND trailer — file looks truncated");
}

function main(): void {
  const root = dirname(fileURLToPath(import.meta.url));
  const source = resolve(root, "entry.png");
  if (!existsSync(source)) fail(`entry.png missing next to main.ts in ${root}`);
  const bytes = readFileSync(source);
  checkPng(bytes);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = resolve(outDir, "entry.png");
  writeFileSync(target, bytes);
  console.log(`${CONTEST}: wrote ${bytes.length} bytes to ${target}`);
}

main();
