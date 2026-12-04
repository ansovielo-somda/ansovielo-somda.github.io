// Builds the web images from the original graduation photo. Run with: npm run images
import sharp from "sharp";

const SOURCE = "assets/source/graduation-photo.jpg";
const INK = "#0a1f40";
const ACCENT = "#0d75ff";
const ACCENT_SOFT = "#abf5ed";
const ON_INK = "#eef6ff";

// Head and shoulders with the top of the CERDI stole, sized for the oval "o" of the hero name.
const PORTRAIT_CROP = { left: 212, top: 30, width: 286, height: 440 };
const PORTRAIT_SIZE = { width: 320, height: 492 };

const OG_SIZE = { width: 1200, height: 630 };
const OG_PORTRAIT_CROP = { left: 120, top: 20, width: 480, height: 630 };

async function buildPortrait() {
  await sharp(SOURCE)
    .extract(PORTRAIT_CROP)
    .resize(PORTRAIT_SIZE)
    .webp({ quality: 82 })
    .toFile("assets/portrait-oval.webp");
}

async function buildGraduationPhoto() {
  await sharp(SOURCE).webp({ quality: 80 }).toFile("assets/graduation.webp");
}

function ogText() {
  return `<svg width="${OG_SIZE.width}" height="${OG_SIZE.height}" xmlns="http://www.w3.org/2000/svg">
    <style>
      .name { font: 800 64px 'Arial Narrow', Arial, sans-serif; fill: ${ON_INK}; }
      .role { font: 700 34px Arial, sans-serif; fill: ${ACCENT_SOFT}; }
      .place { font: 400 26px Arial, sans-serif; fill: ${ON_INK}; }
    </style>
    <text x="72" y="214" class="name">Ansovielo Christopher</text>
    <text x="72" y="286" class="name">SOMDA</text>
    <text x="72" y="356" class="role">PhD candidate in energy economics</text>
    <text x="72" y="408" class="place">University of Savoie Mont Blanc · IREGE</text>
    <rect x="72" y="456" width="96" height="6" fill="${ACCENT}" />
  </svg>`;
}

async function buildSocialPreview() {
  const portrait = await sharp(SOURCE).extract(OG_PORTRAIT_CROP).resize({ height: OG_SIZE.height }).toBuffer();
  await sharp({ create: { ...OG_SIZE, channels: 3, background: INK } })
    .composite([
      { input: portrait, left: OG_SIZE.width - OG_PORTRAIT_CROP.width, top: 0 },
      { input: Buffer.from(ogText()), left: 0, top: 0 },
    ])
    .jpeg({ quality: 84 })
    .toFile("public/og-image.jpg");
}

await Promise.all([buildPortrait(), buildGraduationPhoto(), buildSocialPreview()]);
console.log("Images written: assets/portrait-oval.webp, assets/graduation.webp, public/og-image.jpg");
