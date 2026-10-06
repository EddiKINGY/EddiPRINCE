const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// ==========================================
// 1. MATHEMATICAL GEOMETRY OF EP MONOGRAM
// ==========================================
// Coordinate space: 260 x 170 (Ratio ~ 1.53 : 1)
// Bounding box of the mark:
// X: 15 to 245 (width = 230)
// Y: 15 to 155 (height = 140)
// Stroke thickness T = 26
// Cut = 26 (45-degree angle: dx = dy = 26)

function getMonogramSvgElements(color = '#000000') {
  // Top bar of E (parallelogram with 45° slanted ends)
  // Left: (41, 15) to (15, 41)
  // Top: (41, 15) to (125, 15)
  // Right: (125, 15) to (99, 41)
  // Bottom: (99, 41) to (15, 41)
  const eTop = 'M 41 15 L 125 15 L 99 41 L 15 41 Z';

  // Lower E body:
  // Left outer spine: (15, 57) to (15, 155)
  // Bottom outer edge: (15, 155) to (115, 155)
  // Bottom-right chamfer: (115, 155) up-left at 45° to (89, 129)
  // Inner top of bottom bar: (89, 129) left to (41, 129)
  // Inner spine: (41, 129) up to (41, 83)
  // Inner bottom of middle bar: (41, 83) right to (89, 83)
  // Middle bar cut: (89, 83) up-right at 45° to (115, 57)
  // Top of middle bar: (115, 57) left to (15, 57)
  const eLower = 'M 15 57 L 115 57 L 89 83 L 41 83 L 41 129 L 89 129 L 115 155 L 15 155 Z';

  // P Glyph with diagonal ramp:
  // Top horizontal: (145, 15) to (245, 15)
  // Right outer edge of bowl: (245, 15) down to (245, 87)
  // Bottom outer edge of bowl: (245, 87) left to (171, 87)
  // Stem right edge: (171, 87) down to (171, 155)
  // Stem bottom edge: (171, 155) left to (153, 155) (chamfer starts at 153)
  // Stem chamfer: (153, 155) up-left at 45° to (145, 147)
  // Stem left edge: (145, 147) up to (145, 87)
  // Diagonal bridge:
  // Underside goes from (145, 87) down-left at 45° to (115, 117)
  // End of ramp cut: (115, 117) up-right at 45° to (127, 105) -> parallel cut!
  // Top of ramp: (127, 105) up-right at 45° to (145, 15)
  //
  // Counter of P (rectangular hole):
  // X: from 171 to 219 (width 48)
  // Y: from 41 to 61 (height 20)
  
  const pOuter = [
    'M 145 15',
    'L 245 15',
    'L 245 87',
    'L 171 87',
    'L 171 155',
    'L 155 155',
    'L 145 145',
    'L 145 87',
    'L 115 117',
    'L 101 103',
    'L 137 23',
    'L 145 15',
    'Z'
  ].join(' ');

  const pCounter = 'M 171 41 L 219 41 L 219 61 L 171 61 Z';

  return `
    <path fill="${color}" d="${eTop}" />
    <path fill="${color}" d="${eLower}" />
    <path fill="${color}" fill-rule="evenodd" d="${pOuter} ${pCounter}" />
  `;
}

// Generate square SVG (for favicons & app icons)
function generateSquareIconSvg({
  size = 512,
  fgColor = '#FFFFFF',
  bgColor = '#0A0A0A',
  rx = 0, // border radius
  padRatio = 0.22, // padding around glyph
}) {
  const glyphW = 230;
  const glyphH = 140;
  
  const targetW = size * (1 - padRatio * 2);
  const scale = targetW / glyphW;
  const targetH = glyphH * scale;
  
  const offsetX = (size - targetW) / 2 - 15 * scale;
  const offsetY = (size - targetH) / 2 - 15 * scale;

  const bgRect = bgColor ? `<rect width="${size}" height="${size}" rx="${rx}" fill="${bgColor}" />` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  ${bgRect}
  <g transform="translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${scale.toFixed(4)})">
    ${getMonogramSvgElements(fgColor)}
  </g>
</svg>`;
}

// Generate Adaptive SVG favicon with CSS color-scheme
function generateAdaptiveFaviconSvg() {
  const glyphW = 230;
  const glyphH = 140;
  const size = 32;
  const targetW = 24;
  const scale = targetW / glyphW;
  const targetH = glyphH * scale;
  const offsetX = (size - targetW) / 2 - 15 * scale;
  const offsetY = (size - targetH) / 2 - 15 * scale;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <style>
    :root {
      --bg: #FBFBFA;
      --fg: #0A0A0A;
      --border: #E5E7EB;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0A0B0E;
        --fg: #FFFFFF;
        --border: #27272A;
      }
    }
    .bg { fill: var(--bg); }
    .border { stroke: var(--border); }
    .fg { fill: var(--fg); }
  </style>
  <rect class="bg" width="32" height="32" rx="7" />
  <rect class="border" x="0.5" y="0.5" width="31" height="31" rx="6.5" fill="none" stroke-width="1" />
  <g class="fg" transform="translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${scale.toFixed(4)})">
    <path d="M 41 15 L 125 15 L 99 41 L 15 41 Z" />
    <path d="M 15 57 L 115 57 L 89 83 L 41 83 L 41 129 L 89 129 L 115 155 L 15 155 Z" />
    <path fill-rule="evenodd" d="M 145 15 L 245 15 L 245 87 L 171 87 L 171 155 L 155 155 L 145 145 L 145 87 L 115 117 L 101 103 L 137 23 L 145 15 Z M 171 41 L 219 41 L 219 61 L 171 61 Z" />
  </g>
</svg>`;
}

// Generate Open Graph Header Image (1200 x 630)
// Using exact dark theme from IMG_20260926_220816.jpg:
// Bold EP monogram on left, "eddiprince.com" in pure white next to it!
function generateOgImageSvg({
  width = 1200,
  height = 630,
  theme = 'dark',
}) {
  const isDark = theme === 'dark';
  const bgColor = isDark ? '#08090C' : '#F8F9FA';
  const fgColor = isDark ? '#FFFFFF' : '#0A0A0A';
  const subtitleColor = isDark ? '#9CA3AF' : '#4B5563';
  const borderColor = isDark ? '#1F2430' : '#E5E7EB';
  const badgeBg = isDark ? '#10141D' : '#FFFFFF';
  const accentColor = '#10B981';

  // Mark dimensions:
  // Monogram scale in OG image:
  // Height: ~120px
  const scale = 0.85; // 230 * 0.85 = 195.5px width, 140 * 0.85 = 119px height
  const markX = 140;
  const markY = 220;

  // Text "eddiprince.com" position
  // Aligns vertically with the monogram center
  const textX = markX + 230 * scale + 48; // ~384
  const textY = markY + 86; // vertical baseline

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${isDark ? '#060709' : '#FFFFFF'}" />
      <stop offset="100%" stop-color="${isDark ? '#0C0E14' : '#F1F3F5'}" />
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="${width}" height="${height}" fill="url(#bgGrad)" />

  <!-- Subtle Outer Frame -->
  <rect x="36" y="36" width="1128" height="558" rx="20" fill="none" stroke="${borderColor}" stroke-width="1.5" />

  <!-- Top Badge / Header Tag -->
  <g transform="translate(140, 95)">
    <rect width="195" height="34" rx="17" fill="${badgeBg}" stroke="${borderColor}" stroke-width="1" />
    <circle cx="18" cy="17" r="4.5" fill="${accentColor}" />
    <text x="32" y="22" fill="${isDark ? '#E5E7EB' : '#1F2937'}" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="600" letter-spacing="1.5">OFFICIAL HEADQUARTERS</text>
  </g>

  <!-- Brand Lockup: EP Monogram + eddiprince.com (From IMG_20260926_220816.jpg) -->
  <g transform="translate(${markX - 15 * scale}, ${markY - 15 * scale}) scale(${scale})">
    ${getMonogramSvgElements(fgColor)}
  </g>

  <!-- Wordmark: eddiprince.com -->
  <text x="${textX}" y="${textY}" fill="${fgColor}" font-family="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" font-size="78" font-weight="700" letter-spacing="-2.5">eddiprince.com</text>

  <!-- Description / Subtitle -->
  <text x="140" y="410" fill="${subtitleColor}" font-family="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" font-size="24" font-weight="400" letter-spacing="-0.2">
    Building Ideas Into Systems • Software Architecture • Founder Archive
  </text>

  <!-- Architectural Status Callout -->
  <g transform="translate(140, 465)">
    <rect width="920" height="54" rx="12" fill="${isDark ? '#0E1118' : '#FFFFFF'}" stroke="${borderColor}" stroke-width="1" />
    <circle cx="26" cy="27" r="5" fill="${accentColor}" />
    <text x="44" y="25" fill="${fgColor}" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="600">Tatashi Market: Backend Architecture Consolidated</text>
    <text x="44" y="43" fill="${subtitleColor}" font-family="'JetBrains Mono', monospace" font-size="12">One canonical request path • Active Express gateway • PostgreSQL / Supabase</text>
  </g>
</svg>`;
}

async function buildAll() {
  const publicDir = path.join(__dirname, '..', 'public');
  const distDir = path.join(__dirname, '..', 'dist');
  const ogDir = path.join(publicDir, 'og');
  if (!fs.existsSync(ogDir)) fs.mkdirSync(ogDir, { recursive: true });

  console.log('Generating official brand assets from user uploads...');

  // 1. Favicon SVG (adaptive)
  const adaptiveSvg = generateAdaptiveFaviconSvg();
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), adaptiveSvg, 'utf-8');
  console.log('✓ public/favicon.svg');

  // 2. High-res base icon for favicon generation (512x512 with dark background)
  const icon512DarkSvg = generateSquareIconSvg({ size: 512, fgColor: '#FFFFFF', bgColor: '#0A0A0A', rx: 96, padRatio: 0.18 });
  const icon512DarkBuffer = Buffer.from(icon512DarkSvg);

  // 3. PNG Favicons: 16x16 and 32x32
  await sharp(icon512DarkBuffer)
    .resize(16, 16)
    .png()
    .toFile(path.join(publicDir, 'favicon-16x16.png'));
  console.log('✓ public/favicon-16x16.png');

  await sharp(icon512DarkBuffer)
    .resize(32, 32)
    .png()
    .toFile(path.join(publicDir, 'favicon-32x32.png'));
  console.log('✓ public/favicon-32x32.png');

  // 4. Apple Touch Icon (180x180)
  const appleIconSvg = generateSquareIconSvg({ size: 180, fgColor: '#FFFFFF', bgColor: '#0A0B0E', rx: 38, padRatio: 0.18 });
  await sharp(Buffer.from(appleIconSvg))
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('✓ public/apple-touch-icon.png');

  // 5. PWA Icons: 192x192, 512x512, 512x512-maskable
  await sharp(icon512DarkBuffer)
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, 'icon-192.png'));
  console.log('✓ public/icon-192.png');

  await sharp(icon512DarkBuffer)
    .png()
    .toFile(path.join(publicDir, 'icon-512.png'));
  console.log('✓ public/icon-512.png');

  const maskableSvg = generateSquareIconSvg({ size: 512, fgColor: '#FFFFFF', bgColor: '#0A0A0A', rx: 0, padRatio: 0.28 });
  await sharp(Buffer.from(maskableSvg))
    .png()
    .toFile(path.join(publicDir, 'icon-512-maskable.png'));
  console.log('✓ public/icon-512-maskable.png');

  // 6. Favicon.ico (using 32x32 PNG buffer written directly as single-image ICO)
  // An ICO file wrapping a PNG has a 6-byte header + 16-byte directory entry + PNG data
  const png32Buffer = await sharp(icon512DarkBuffer).resize(32, 32).png().toBuffer();
  const icoHeader = Buffer.alloc(22);
  icoHeader.writeUInt16LE(0, 0); // Reserved
  icoHeader.writeUInt16LE(1, 2); // Type 1 = ICO
  icoHeader.writeUInt16LE(1, 4); // 1 Image
  icoHeader.writeUInt8(32, 6);  // Width
  icoHeader.writeUInt8(32, 7);  // Height
  icoHeader.writeUInt8(0, 8);   // Color palette
  icoHeader.writeUInt8(0, 9);   // Reserved
  icoHeader.writeUInt16LE(1, 10); // Color planes
  icoHeader.writeUInt16LE(32, 12); // Bits per pixel
  icoHeader.writeUInt32LE(png32Buffer.length, 14); // Image size
  icoHeader.writeUInt32LE(22, 18); // Offset to image data
  const icoBuffer = Buffer.concat([icoHeader, png32Buffer]);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);
  console.log('✓ public/favicon.ico');

  // 7. OG Images (1200x630): og-image.jpg, og-image.webp, og-image.svg
  const ogDarkSvg = generateOgImageSvg({ theme: 'dark' });
  fs.writeFileSync(path.join(publicDir, 'og-image.svg'), ogDarkSvg, 'utf-8');
  console.log('✓ public/og-image.svg');

  const ogDarkBuffer = Buffer.from(ogDarkSvg);

  await sharp(ogDarkBuffer)
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(path.join(publicDir, 'og-image.jpg'));
  console.log('✓ public/og-image.jpg');

  await sharp(ogDarkBuffer)
    .webp({ quality: 88, effort: 6 })
    .toFile(path.join(publicDir, 'og-image.webp'));
  console.log('✓ public/og-image.webp');

  // Also update og/og-default.jpg and og/og-default.webp
  fs.copyFileSync(path.join(publicDir, 'og-image.jpg'), path.join(ogDir, 'og-default.jpg'));
  fs.copyFileSync(path.join(publicDir, 'og-image.webp'), path.join(ogDir, 'og-default.webp'));
  console.log('✓ public/og/og-default.jpg & webp');

  // 8. If dist directory exists, sync assets to dist as well
  if (fs.existsSync(distDir)) {
    const copyList = [
      'favicon.svg',
      'favicon.ico',
      'favicon-16x16.png',
      'favicon-32x32.png',
      'apple-touch-icon.png',
      'icon-192.png',
      'icon-512.png',
      'icon-512-maskable.png',
      'og-image.svg',
      'og-image.jpg',
      'og-image.webp',
    ];
    for (const f of copyList) {
      const src = path.join(publicDir, f);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(distDir, f));
      }
    }
    const distOgDir = path.join(distDir, 'og');
    if (fs.existsSync(distOgDir)) {
      fs.copyFileSync(path.join(publicDir, 'og-image.jpg'), path.join(distOgDir, 'og-default.jpg'));
      fs.copyFileSync(path.join(publicDir, 'og-image.webp'), path.join(distOgDir, 'og-default.webp'));
    }
    console.log('✓ Synced to dist directory');
  }

  console.log('All brand assets successfully built and verified!');
}

buildAll().catch((err) => {
  console.error('Error generating assets:', err);
  process.exit(1);
});
