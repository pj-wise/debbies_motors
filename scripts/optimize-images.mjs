/**
 * Re-exports the original Debbie Motors assets into web-ready derivatives.
 *
 *   node scripts/optimize-images.mjs
 *
 * Originals are copied untouched to /public/images/source (Asset 6 was an AVIF
 * saved with a .jpg extension, so it is copied with its real extension).
 * Derivatives are written to /public/images as WebP (imported by next/image for
 * automatic blur placeholders) plus AVIF siblings for direct use.
 */
import { copyFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "debbie_motors_assets", "Assets");
const OUT = path.join(ROOT, "public", "images");
const OUT_SRC = path.join(OUT, "source");

await mkdir(OUT_SRC, { recursive: true });

// 1. Preserve originals (real extensions).
const originals = [
  ["Asset 1.jpg", "asset-1-founder-at-work.jpg"],
  ["Asset 2.jpg", "asset-2-aci-registration-document.jpg"],
  ["Asset 3.jpg", "asset-3-hybrid-powertrain.jpg"],
  ["Asset 4.png", "asset-4-logo-lockup.png"],
  ["Asset 5.jpg", "asset-5-engine-sketch.jpg"],
  ["Asset 6.jpg", "asset-6-engine-bay-banner.avif"],
  ["Asset 7.jpg", "asset-7-service-van.jpg"],
];
for (const [from, to] of originals) {
  await copyFile(path.join(SRC, from), path.join(OUT_SRC, to));
}

async function emit(pipeline, name, { webp = 72, avif = 50 } = {}) {
  const webpPath = path.join(OUT, `${name}.webp`);
  const avifPath = path.join(OUT, `${name}.avif`);
  await pipeline.clone().webp({ quality: webp, effort: 6 }).toFile(webpPath);
  await pipeline.clone().avif({ quality: avif, effort: 6 }).toFile(avifPath);
  const sizes = await Promise.all([stat(webpPath), stat(avifPath)]);
  const meta = await sharp(webpPath).metadata();
  console.log(
    `${name}: ${meta.width}x${meta.height}  webp ${(sizes[0].size / 1024).toFixed(0)}KB  avif ${(sizes[1].size / 1024).toFixed(0)}KB`,
  );
}

// 2. Hero — engine-bay banner (Asset 6). Trim the torn "deckled" border the
//    old site baked into the image, then normalise.
{
  const img = sharp(path.join(SRC, "Asset 6.jpg"));
  const { width, height } = await img.metadata();
  const pipeline = img
    .extract({ left: 30, top: 0, width: width - 60, height: height - 14 })
    .modulate({ saturation: 0.92 })
    .sharpen({ sigma: 0.6 });
  await emit(pipeline, "hero-engine-bay", { webp: 74, avif: 52 });

  // Open Graph background (JPEG; the OG renderer does not read WebP).
  await sharp(path.join(SRC, "Asset 6.jpg"))
    .extract({ left: 30, top: 0, width: width - 60, height: height - 14 })
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .modulate({ brightness: 0.55, saturation: 0.6 })
    .jpeg({ quality: 70, mozjpeg: true })
    .toFile(path.join(OUT, "og-base.jpg"));
}

// 3. Founder at the bench (Asset 1). Low-res, overexposed cut-out on white;
//    tame the pink cast slightly and size for a ~560px column (2x).
{
  const pipeline = sharp(path.join(SRC, "Asset 1.jpg"))
    .resize({ width: 1000 })
    .modulate({ saturation: 0.85 })
    .gamma(1.1);
  await emit(pipeline, "founder-at-work", { webp: 74, avif: 52 });
}

// 4. Engine sketch (Asset 5) with the manufacturer's cam-cover script
//    removed — the brief forbids Ferrari trademarks on the site.
{
  const patch = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1056" height="816">
      <polygon points="331,322 426,344 421,374 321,350" fill="#fff"/>
      <line x1="318" y1="351" x2="421" y2="377" stroke="#1a1a1a" stroke-width="1.8"/>
    </svg>`,
  );
  const buf = await sharp(path.join(SRC, "Asset 5.jpg"))
    .composite([{ input: patch }])
    .png()
    .toBuffer();
  const pipeline = sharp(buf).greyscale().resize({ width: 880 });
  await emit(pipeline, "engine-sketch", { webp: 70, avif: 50 });
}

// 5. Marque badges (Ferrari, Lamborghini, Bugatti), cropped from the old-site
//    screenshot, the only copy supplied. Source pixels are ~60px tall, so they
//    are upscaled 3x and turned into ink-on-transparent PNGs for small display.
{
  const snap = path.join(
    ROOT,
    "debbie_motors_assets",
    "Snapshots (Before)",
    "Debbiemotors Snapshot.png",
  );
  const marques = [
    ["marque-ferrari", { left: 1218, top: 100, width: 52, height: 67 }],
    ["marque-lamborghini", { left: 1280, top: 102, width: 47, height: 63 }],
    ["marque-bugatti", { left: 1336, top: 110, width: 58, height: 44 }],
  ];
  for (const [name, box] of marques) {
    const grey = await sharp(snap)
      .extract(box)
      .flatten({ background: "#ffffff" })
      .greyscale()
      .trim({ background: "#ffffff", threshold: 30 })
      .resize({ height: 180, kernel: "lanczos3" })
      .normalise()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const { width, height } = grey.info;
    const rgba = Buffer.alloc(width * height * 4);
    for (let i = 0; i < width * height; i++) {
      // Luminance -> alpha; colour fixed to the site's ink (#1c1a17).
      const a = 255 - grey.data[i];
      rgba[i * 4] = 0x1c;
      rgba[i * 4 + 1] = 0x1a;
      rgba[i * 4 + 2] = 0x17;
      rgba[i * 4 + 3] = a < 24 ? 0 : a;
    }
    await sharp(rgba, { raw: { width, height, channels: 4 } })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUT, `${name}.png`));
    console.log(`${name}: ${width}x${height}`);
  }
}

console.log("done");
