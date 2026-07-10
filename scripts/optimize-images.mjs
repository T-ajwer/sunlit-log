/*
  Converts the images the site actually loads to WebP at display-appropriate
  widths, so below-the-fold figures ship far smaller. Run after adding/replacing
  an asset: node scripts/optimize-images.mjs
*/
import sharp from "sharp";

const dir = "public/assets";

// [source, maxWidth] — width is capped to roughly 2x the largest display size.
const jobs = [
  ["kissan-fig1.png", 1000],
  ["sentiment-space.png", 1000],
  ["agri-app.png", 1000],
  ["xlmr-loss-curves.png", 1000],
  ["truckart-confusion.png", 1000],
  ["agri-shap.png", 1000],
  ["taj-hero.png", 320],
];

for (const [file, width] of jobs) {
  const out = `${dir}/${file.replace(/\.(png|jpe?g)$/, ".webp")}`;
  const info = await sharp(`${dir}/${file}`)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  console.log(`${out}  ${(info.size / 1024).toFixed(0)}kb`);
}
