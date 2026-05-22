import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";

const INPUT = "./public/avatar-chibi-v2.png";
const OUTPUT = "./public/avatar-chibi-v2.png";

// 1) Load image and ensure alpha channel
const image = sharp(INPUT);
const { data, info } = await image
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = info;
const channels = 4; // RGBA

// 2) Flood-fill from all four corners to mark background pixels transparent.
//    Treats white / near-white (r,g,b > 230) as background.
const THRESHOLD = 190; // catches both white (~255) and checker gray (~204)
const visited = new Uint8Array(width * height);
const queue = [];

function idx(x, y) { return (y * width + x) * channels; }
function isBackground(x, y) {
  const i = idx(x, y);
  return data[i] > THRESHOLD && data[i + 1] > THRESHOLD && data[i + 2] > THRESHOLD;
}
function enqueue(x, y) {
  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const pos = y * width + x;
  if (visited[pos]) return;
  visited[pos] = 1;
  if (isBackground(x, y)) queue.push([x, y]);
}

// Seed from every border pixel
for (let x = 0; x < width; x++) { enqueue(x, 0); enqueue(x, height - 1); }
for (let y = 0; y < height; y++) { enqueue(0, y); enqueue(width - 1, y); }

// BFS flood-fill
while (queue.length) {
  const [x, y] = queue.pop();
  data[idx(x, y) + 3] = 0; // make transparent
  enqueue(x + 1, y); enqueue(x - 1, y);
  enqueue(x, y + 1); enqueue(x, y - 1);
}

// 3) Re-create image from modified raw data, then auto-trim transparent edges
const trimmed = await sharp(Buffer.from(data), {
  raw: { width, height, channels },
})
  .trim({ threshold: 5 })
  .png({ compressionLevel: 9 })
  .toBuffer();

writeFileSync(OUTPUT, trimmed);

// Report final dimensions
const finalMeta = await sharp(trimmed).metadata();
console.log(`Done — ${finalMeta.width}x${finalMeta.height}px, ${(trimmed.length / 1024).toFixed(1)}KB`);
