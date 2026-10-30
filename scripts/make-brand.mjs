// Turns the original logo files into transparent alpha masks so they can be
// tinted with CSS (mask-image) on light and dark grounds.
// Run after fetch-assets: node scripts/make-brand.mjs
import sharp from "sharp";
import { mkdir, readdir, unlink } from "node:fs/promises";

const SRC = "assets-src/originals";
const OUT = "public/brand";
await mkdir(OUT, { recursive: true });

// Footer mark: maroon ink on a flat #F1F1F1 ground -> derive alpha from ink coverage.
async function knockout(file, out, crop) {
  let img = sharp(`${SRC}/${file}`);
  if (crop) img = img.extract(crop);
  const { data, info } = await img.raw().ensureAlpha().toBuffer({ resolveWithObject: true });
  const ground = 241;
  const ink = 35; // green channel of #8A2334
  const px = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const g = data[i * 4 + 1];
    const a = Math.max(0, Math.min(1, (ground - g) / (ground - ink)));
    px.set([138, 35, 52, Math.round(a * 255)], i * 4);
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toFile(`${OUT}/${out}`);
}

await knockout("logo-footer.png", "mark-full.png");
// hands + enso only (the artwork above the MAITREYA lettering)
await knockout("logo-footer.png", "mark.png", { left: 80, top: 20, width: 255, height: 300 });

// Header script wordmark: already transparent; keep its alpha, paint it solid.
const { data, info } = await sharp(`${SRC}/logo.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < info.width * info.height; i++) {
  data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = 255;
}
await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
  .trim({ threshold: 1 })
  .png()
  .toFile(`${OUT}/wordmark.png`);

for (const f of ["mark-full.png", "mark.png", "wordmark.png"]) {
  const m = await sharp(`${OUT}/${f}`).metadata();
  console.log(f, `${m.width}x${m.height}`);
}

// Turbopack can't statically import AVIF, so re-encode those originals as WebP.
for (const f of await readdir(SRC)) {
  if (!f.endsWith(".avif")) continue;
  const out = `${SRC}/${f.replace(/\.avif$/, ".webp")}`;
  await sharp(`${SRC}/${f}`).webp({ quality: 86 }).toFile(out);
  await unlink(`${SRC}/${f}`);
  console.log("webp", out);
}
