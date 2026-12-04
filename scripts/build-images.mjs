// Builds the web images from the original graduation photo. Run with: npm run images
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const SOURCE = "assets/source/graduation-photo.jpg";
// The site palette (app/globals.css): navy for what matters, Salvia Blue for the surface.
const INK = "#000831";
const INK_SOFT = "#26365e";
const BLUE = "#96bfe6";

// Head and shoulders with the top of the CERDI stole, sized for the oval "o" of the hero name.
const PORTRAIT_CROP = { left: 212, top: 30, width: 286, height: 440 };
const PORTRAIT_SIZE = { width: 320, height: 492 };

// "AS" in Source Serif 4 Bold, drawn from the site's own font at 256 px: white letters on black,
// a mask that buildIcons paints in the palette, so a palette change never means redrawing it.
const MONOGRAM_MASK = "assets/source/monogram-mask.png";
const ICON_CORNER_RATIO = 0.18;
// Tabs use 16 and 32 px; Google asks for a multiple of 48 px.
const FAVICON_SIZES = [16, 32, 48];
const PNG_ICON_SIZE = 192;
const APPLE_ICON_SIZE = 180;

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
      .name { font: 800 64px 'Arial Narrow', Arial, sans-serif; fill: ${INK}; }
      .role { font: 700 34px Arial, sans-serif; fill: ${INK}; }
      .place { font: 400 26px Arial, sans-serif; fill: ${INK_SOFT}; }
    </style>
    <text x="72" y="214" class="name">Ansovielo Christopher</text>
    <text x="72" y="286" class="name">SOMDA</text>
    <text x="72" y="356" class="role">PhD candidate in energy economics</text>
    <text x="72" y="408" class="place">University of Savoie Mont Blanc · IREGE</text>
    <rect x="72" y="456" width="96" height="6" fill="${INK}" />
  </svg>`;
}

async function buildSocialPreview() {
  const portrait = await sharp(SOURCE).extract(OG_PORTRAIT_CROP).resize({ height: OG_SIZE.height }).toBuffer();
  await sharp({ create: { ...OG_SIZE, channels: 3, background: BLUE } })
    .composite([
      { input: portrait, left: OG_SIZE.width - OG_PORTRAIT_CROP.width, top: 0 },
      { input: Buffer.from(ogText()), left: 0, top: 0 },
    ])
    .jpeg({ quality: 84 })
    .toFile("public/og-image.jpg");
}

function roundedCorners(size) {
  const radius = Math.round(size * ICON_CORNER_RATIO);
  return Buffer.from(`<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" rx="${radius}" fill="#fff"/></svg>`);
}

/** Navy letters on Salvia Blue, like the name on the hero. */
async function paintMonogram() {
  const { width, height } = await sharp(MONOGRAM_MASK).metadata();
  const letters = await sharp({ create: { width, height, channels: 3, background: INK } })
    .joinChannel(MONOGRAM_MASK)
    .png()
    .toBuffer();
  return sharp({ create: { width, height, channels: 3, background: BLUE } })
    .composite([{ input: letters }])
    .removeAlpha()
    .png()
    .toBuffer();
}

async function roundedIcon(monogram, size) {
  return sharp(monogram)
    .resize(size, size)
    .composite([{ input: roundedCorners(size), blend: "dest-in" }])
    .png()
    .toBuffer();
}

/** Packs PNG images into one .ico file, the format browsers and Google look for at /favicon.ico. */
function packIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length + 16 * images.length;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(({ png }) => png)]);
}

async function buildIcons() {
  const monogram = await paintMonogram();
  const favicons = await Promise.all(FAVICON_SIZES.map(async (size) => ({ size, png: await roundedIcon(monogram, size) })));
  await writeFile("public/favicon.ico", packIco(favicons));
  await writeFile("public/icon.png", await roundedIcon(monogram, PNG_ICON_SIZE));
  // iOS rounds the corners itself and fills transparent ones with black, so its icon stays square.
  await sharp(monogram).resize(APPLE_ICON_SIZE, APPLE_ICON_SIZE).png().toFile("public/apple-icon.png");
}

await Promise.all([buildPortrait(), buildGraduationPhoto(), buildSocialPreview(), buildIcons()]);
console.log("Images written: assets/portrait-oval.webp, assets/graduation.webp, public/og-image.jpg, public/favicon.ico, public/icon.png, public/apple-icon.png");
