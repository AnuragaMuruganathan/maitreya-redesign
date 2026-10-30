// Resizes the originals in assets-src/originals into small WebP files in assets/images.
// Targets are about 2× the largest size each image is shown at, never upscaled.
// Run: node scripts/optimize-images.mjs
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.join(process.cwd(), "assets-src", "originals");
const OUT = path.join(process.cwd(), "assets", "images");

// [output name, source file, { w | h, q }]
// w = max width, h = max height (for height-driven strips), q = WebP quality,
// crop = [w, h] cover-crop for landscape-only backgrounds, blur = soften tinted backgrounds
const IMAGES = [
  // hero + about
  ["hero-portrait", "hero.jpeg", { w: 1040 }],
  ["hero-bg", "maitreya-bg.jpg", { w: 1600, q: 60, blur: 0.8 }],
  ["hero-bg-mobile", "maitreya-bg.jpg", { w: 640, q: 60, blur: 0.8 }],
  ["portrait", "maitreya-portrait.jpg", { w: 1040 }],
  // retreats
  ["retreat-one-day", "retreat-a15.jpeg", { w: 900 }],
  ["retreat-private", "private-retreat.jpg", { w: 900 }],
  ["retreat-with-1", "s3.webp", { w: 900 }],
  ["retreat-with-2", "retreat-a9.jpeg", { w: 500 }],
  ["retreat-with-3", "g4.webp", { w: 500 }],
  ["venue-villa", "retreat-a2.jpg", { w: 700 }],
  ["venue-hall", "retreat-a1.jpeg", { w: 700 }],
  ["venue-river", "retreat-a3.jpg", { w: 700 }],
  ["venue-evenings", "retreat-group.jpg", { w: 700 }],
  ["upcoming-thumb", "retreat-a4.jpg", { w: 160 }],
  // experience
  ["exp-fire", "g-wa0032.jpg", { w: 1312 }],
  ["exp-chakras", "one-day-journey.webp", { w: 700 }],
  ["exp-mandala", "retreat-a4.jpg", { w: 700 }],
  ["exp-sound", "med-selflove.jpeg", { w: 700 }],
  ["exp-satsang", "g-180345.jpg", { w: 700 }],
  ["exp-nature", "retreat-a8.jpeg", { w: 1100, q: 68 }],
  ["exp-movement", "g-wa0270.jpg", { w: 1000 }],
  // meditation
  ["med-intuition", "med-intuition.jpeg", { w: 1200 }],
  ["med-detachment", "g-144934.jpg", { w: 1200 }],
  ["med-self-love", "med-selflove-2.jpeg", { w: 1200 }],
  ["med-activation", "med-activation.jpg", { w: 1200 }],
  ["med-active", "ig-4.webp", { w: 1200 }],
  // sessions
  ["one-to-one", "one-to-one.webp", { w: 1200 }],
  ["online", "meditation-1.jpg", { w: 700 }],
  ["training", "training.webp", { w: 700 }],
  // wisdom
  ["wisdom-prayer", "meet-me.jpg", { w: 700 }],
  ["wisdom-music", "med-selflove-3.jpg", { w: 700 }],
  ["wisdom-garden", "ig-mm3.webp", { w: 700 }],
  // gallery (height-driven rows)
  ...[
    ["g-partner", "retreat-a6.jpg"],
    ["g-hut-group", "g-121558.jpg"],
    ["g-offerings", "retreat-a13.jpeg"],
    ["g-teaching", "g6.webp"],
    ["g-standing", "retreat-a10.jpeg"],
    ["g-sharing", "ig-28.png"],
    ["g-bamboo-circle", "g-134353.jpg"],
    ["g-blessing", "retreat-a5.jpeg"],
    ["g-small-group", "one-to-one-3.webp"],
    ["g-lawn-group", "g-wa0030.jpg"],
    ["g-grass-circle", "retreat-a11.jpeg"],
    ["g-fire-lawn", "meditate-celebrate-crop.jpg"],
    ["g-evening-fire", "retreat-a7.jpeg"],
    ["g-gong", "retreat-dscf.jpg"],
    ["g-ashram", "ig-5.webp"],
    ["g-evening-circle", "g8.webp"],
    ["g-garden-group", "g-122747.webp"],
  ].map(([name, file]) => [name, file, { h: 520 }]),
  // voices
  ["voices-bg", "retreat-sunset.jpg", { crop: [1600, 1000], q: 60, blur: 1.2 }],
  ["voices-bg-mobile", "retreat-sunset.jpg", { w: 960, q: 60, blur: 1.2 }],
  ["voices-side-1", "meditate-celebrate-crop.jpg", { w: 420 }],
  ["voices-side-2", "one-to-one-2.jpg", { w: 420 }],
  // community avatars
  ...[
    ["avatar-1", "ig-27.png"],
    ["avatar-2", "invite-3.webp"],
    ["avatar-3", "g8.webp"],
    ["avatar-4", "invite-1.webp"],
    ["avatar-5", "invite-2.webp"],
  ].map(([name, file]) => [name, file, { w: 120 }]),
  // footer strip (squares)
  ...[
    ["strip-1", "retreat-a14.jpeg"],
    ["strip-2", "g10.webp"],
    ["strip-3", "retreat-a3.jpg"],
    ["strip-4", "g-122747.webp"],
    ["strip-5", "retreat-a12.jpeg"],
    ["strip-6", "retreat-a9.jpeg"],
  ].map(([name, file]) => [name, file, { w: 480 }]),
];

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

let before = 0;
let after = 0;
const seen = new Set();
for (const [name, file, { w, h, crop, q = 72, blur }] of IMAGES) {
  const input = path.join(SRC, file);
  const output = path.join(OUT, `${name}.webp`);
  let img = sharp(input).rotate();
  img = crop
    ? img.resize({ width: crop[0], height: crop[1], fit: "cover", withoutEnlargement: true })
    : img.resize({ width: w, height: h, fit: "inside", withoutEnlargement: true });
  if (blur) img = img.blur(blur);
  await img.webp({ quality: q, effort: 6 }).toFile(output);
  if (!seen.has(file)) {
    before += (await stat(input)).size;
    seen.add(file);
  }
  after += (await stat(output)).size;
}

const unused = (await readdir(SRC)).filter((f) => !seen.has(f));
const kb = (n) => `${Math.round(n / 1024)} KB`;
console.log(`${IMAGES.length} files written to assets/images: ${kb(before)} of originals -> ${kb(after)}`);
console.log(`Originals not used by the site: ${unused.join(", ")}`);
