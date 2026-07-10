/*
  Generates the 1200x630 Open Graph share image (public/og.png). Rasterized from
  an SVG via sharp. Uses a system sans (Clash Display is not available to the SVG
  renderer) and the Ground Truth warm field gradient. Run: node scripts/make-og.mjs
*/
import sharp from "sharp";

const W = 1200;
const H = 630;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="field" cx="8%" cy="108%" r="115%">
      <stop offset="0%" stop-color="#0fb07a" stop-opacity="0.55"/>
      <stop offset="28%" stop-color="#e8b23a" stop-opacity="0.42"/>
      <stop offset="52%" stop-color="#e0233a" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="#1e5bff" stop-opacity="0.14"/>
      <stop offset="82%" stop-color="#0b0a08" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#eef1f4"/>
      <stop offset="50%" stop-color="#868c93"/>
      <stop offset="100%" stop-color="#d5d9de"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#0b0a08"/>
  <rect width="${W}" height="${H}" fill="url(#field)"/>
  <text x="80" y="118" font-family="Arial, sans-serif" font-size="26" letter-spacing="8" fill="#a7a093">TAJWER FATIMA</text>
  <text x="74" y="322" font-family="Arial, sans-serif" font-weight="700" font-size="140" letter-spacing="-4" fill="#f4f1ea">Ground Truth</text>
  <rect x="80" y="366" width="160" height="4" fill="url(#chrome)"/>
  <text x="80" y="446" font-family="Arial, sans-serif" font-size="40" fill="#c7cbd1">AI you won’t dread deploying.</text>
  <text x="80" y="554" font-family="Arial, sans-serif" font-size="24" letter-spacing="6" fill="#a7a093">THE FARM · THE LANGUAGE · THE RING</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og.png");
console.log("public/og.png written");
