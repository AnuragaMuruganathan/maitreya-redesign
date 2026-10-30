// Downloads the original Maitreya Heartfulness imagery into assets-src/originals
// so the rebuilt site is fully self-hosted. Run: node scripts/fetch-assets.mjs
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const BASE = "https://maitreyaheartfulness.com/wp-content/uploads/";
const OUT = path.join(process.cwd(), "assets-src", "originals");

// [local name, ...candidate paths (first that resolves wins)]
const ASSETS = [
  // brand
  ["logo.png", "2024/06/logo2-removebg-preview.png"],
  ["logo-footer.png", "2024/06/10.png"],
  // hero + about
  ["hero.jpeg", "2024/07/WhatsApp-Image-2024-07-15-at-05.49.49.jpeg"],
  ["maitreya-portrait.jpg", "2024/08/Maitreya-1.jpg", "2024/08/Maitreya-1-695x1024.jpg"],
  ["maitreya-bg.jpg", "2024/06/img-20230405-wa0031-m2WB0Gro1qfWOV63-1.jpg"],
  ["maitreya-29.png", "2024/06/29.png"],
  ["maitreya-offerings.jpg", "2024/06/snapinsta.app_305724443_461515372566899_1606005104117423894_n_1080-YbNnz0pXVJczKZZ0.jpg"],
  ["blessing-1.png", "2024/06/24.png"],
  ["blessing-2.png", "2024/06/25.png"],
  ["meditate-celebrate.jpeg", "2024/07/WhatsApp-Image-2024-07-15-at-06.16.15-1.jpeg", "2024/07/WhatsApp-Image-2024-07-15-at-06.16.15-1-738x700.jpeg"],
  ["capture.png", "2024/06/Capture.png"],
  // retreats
  ["retreats-bg.webp", "2024/06/last-scaled.webp"],
  ["one-day-hero.jpg", "2024/08/20240616_174456-min-scaled.jpg"],
  ["one-day-bg.webp", "2024/06/img-20230406-wa0072-AE02KGMv1efpk040.webp"],
  ["one-day-journey.avif", "2024/06/img-20220925-wa0012-mp83xMOW9phXLvvb.avif"],
  ["private-retreat.jpg", "2024/08/private-retreat.jpg", "2024/08/private-retreat-768x1024.jpg"],
  ["retreat-sunset.jpg", "2024/08/20240616_172027-min-scaled.jpg"],
  ["retreat-group.jpg", "2024/08/20240616_173013-scaled.jpg"],
  ["retreat-dscf.jpg", "2024/08/DSCF5652-scaled.jpg"],
  // meditation
  ["meditation-bg.avif", "2024/06/stones_crag_moss_brown_haired_yoga_sitting_530664_1366x768-m5K24GLJP5iLVq96.avif"],
  ["med-intuition.jpeg", "2024/09/Third-eye-Large.jpeg"],
  ["med-detachment.avif", "2024/06/diya-diwali-orange-flame-fire-mP47GBQ52QFrqo6L-1.avif"],
  ["med-selflove.jpeg", "2024/09/Heartfulness_Meditation_a1.jpeg", "2024/09/Heartfulness_Meditation_a1-1024x682.jpeg"],
  ["med-selflove-2.jpeg", "2024/09/Heartfulness_Meditation_a3.jpeg"],
  ["med-selflove-3.jpg", "2024/09/Heartfulness_Meditation_a4.jpg"],
  ["med-activation.jpg", "2024/09/7-chakra.jpg", "2024/09/7-chakra-1229x1536.jpg"],
  ["med-active.webp", "2024/06/snapinsta.app_353847297_279947241070167_2516842122920616009_n_1080-AMqa9gLwl6sj10qy.webp"],
  ["med-online.png", "2024/06/33.png"],
  ["meditation-1.jpg", "2024/08/Meditation-1-scaled.jpg"],
  ["online.jpg", "2024/08/Maitriya_online-3.jpg"],
  // sessions
  ["meet-me.jpg", "2024/08/Maitreya_meet_me.jpg", "2024/08/Maitreya_meet_me-800x450.jpg"],
  ["one-to-one.avif", "2024/06/img-20221228-wa0035-AwvjowJrZOTzV4Qa.avif"],
  ["one-to-one-2.jpg", "2024/09/A4930CA0-C6AB-4161-BFA2-2DEC1C71193F.jpg"],
  ["one-to-one-3.avif", "2024/06/screenshot-2023-09-29-at-12.05.42-am-mxBjaoqODvHxGy7P.avif"],
  ["invite-1.avif", "2024/06/1.avif"],
  ["invite-2.avif", "2024/06/2.avif"],
  ["invite-3.avif", "2024/06/3.avif"],
  ["training.avif", "2024/06/photo-1603983616619-faf118d6c374.avif"],
  ["contact-bg.avif", "2024/06/Cim1.avif"],
  // gallery
  ...Array.from({ length: 15 }, (_, i) => {
    const n = i + 1;
    return [`retreat-a${n}`, `2024/09/Maitreya_Retreat_a${n}.jpeg`, `2024/09/Maitreya_Retreat_a${n}.jpg`];
  }),
  ["g-144934.jpg", "2024/08/20240614_144934-scaled.jpg"],
  ["g-121558.jpg", "2024/06/IMG_20230909_121558_336.jpg"],
  ["g-134353.jpg", "2024/06/IMG_20230903_134353_367.jpg"],
  ["g-wa0032.jpg", "2024/06/IMG-20230309-WA0032.jpg"],
  ["g-wa0030.jpg", "2024/06/IMG-20221228-WA0030.jpg"],
  ["g-wa0270.jpg", "2024/06/IMG-20230831-WA0270.jpg"],
  ["g-180345.jpg", "2024/06/20221109_180345-scaled.jpg"],
  ["g-122747.webp", "2024/06/IMG_20230209_122747_258.webp"],
  ["g-4.png", "2024/06/4.png"],
  ["g4.avif", "2024/06/g4.avif"],
  ["g6.avif", "2024/06/g6.avif"],
  ["g8.avif", "2024/06/g8.avif"],
  ["g10.avif", "2024/06/g10.avif"],
  ["g11.avif", "2024/06/g11.avif"],
  ["s3.avif", "2024/06/s3.avif"],
  // instagram tiles
  ...["12", "14", "16", "26", "27", "28"].map((n) => [`ig-${n}.png`, `2024/06/${n}.png`]),
  ...["mm1", "mm2", "mm3", "4", "5"].map((n) => [`ig-${n}.avif`, `2024/06/${n}.avif`]),
];

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function fetchOne([name, ...candidates]) {
  for (const rel of candidates) {
    const res = await fetch(BASE + rel, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) continue;
    // the host serves .avif as text/plain, so sniff the bytes instead
    const buf = Buffer.from(await res.arrayBuffer());
    const isImage =
      (res.headers.get("content-type") ?? "").startsWith("image/") ||
      buf.subarray(4, 12).toString("latin1").startsWith("ftypavi");
    if (!isImage) continue;
    // keep the real extension when the name was given without one
    const file = path.extname(name) ? name : name + path.extname(rel);
    const dest = path.join(OUT, file);
    if (await exists(dest)) return `skip ${file}`;
    await writeFile(dest, buf);
    return `ok   ${file}  <- ${rel}`;
  }
  return `FAIL ${name}`;
}

await mkdir(OUT, { recursive: true });
for (let i = 0; i < ASSETS.length; i += 6) {
  const batch = await Promise.all(ASSETS.slice(i, i + 6).map(fetchOne));
  batch.forEach((line) => console.log(line));
}
