import fs from 'fs';
import path from 'path';
import QRCode from 'qrcode';
import { execSync } from 'child_process';
import puppeteer from 'puppeteer-core';

// Paths
const jpegPath = path.resolve('public/images/donations/upi-qr.jpeg');
const svgPath = path.resolve('public/images/donations/upi-qr.svg');
const decoderScript = path.resolve('scripts/decode-qr.py');

async function main() {
  console.log('=== Step 1: Decode Original JPEG ===');
  if (!fs.existsSync(jpegPath)) {
    throw new Error(`Original JPEG not found at ${jpegPath}`);
  }

  // Decode original JPEG using python decoder
  const jpegPayload = execSync(`python "${decoderScript}" "${jpegPath}"`).toString().trim();
  console.log('Original JPEG Decoded Payload:');
  console.log(jpegPayload);

  if (!jpegPayload || jpegPayload.includes('ERROR')) {
    throw new Error('Failed to recover payload from original JPEG');
  }

  console.log('\n=== Step 2: Generate Artistic Arabic Calligraphy & Islamic Geometric SVG ===');
  const qr = QRCode.create(jpegPayload, { errorCorrectionLevel: 'M' });
  const N = qr.modules.size; // 49
  const margin = 4;
  const totalGrid = N + margin * 2; // 57

  const svgSize = 340;
  const padding = 20;
  const qrArea = svgSize - padding * 2;
  const cellSize = qrArea / totalGrid;

  const isDark = (r, c) => (r >= 0 && r < N && c >= 0 && c < N ? !!qr.modules.get(r, c) : false);

  const isFinder = (r, c) => {
    if (r < 7 && c < 7) return true;
    if (r < 7 && c >= N - 7) return true;
    if (r >= N - 7 && c < 7) return true;
    return false;
  };

  const getX = (c) => padding + (c + margin) * cellSize;
  const getY = (r) => padding + (r + margin) * cellSize;

  const chamfer = cellSize * 0.18; // 18% subtle calligraphic nib chamfer
  const overlap = 0.05;

  let pathEmerald = '';
  let pathSecondary = '';

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (!isDark(r, c)) continue;
      if (isFinder(r, c)) continue;

      const x = getX(c);
      const y = getY(r);
      const cs = cellSize + overlap;

      const T = isDark(r - 1, c) && !isFinder(r - 1, c);
      const B = isDark(r + 1, c) && !isFinder(r + 1, c);
      const L = isDark(r, c - 1) && !isFinder(r, c - 1);
      const R = isDark(r, c + 1) && !isFinder(r, c + 1);

      const isNuqta = !T && !B && !L && !R;
      const isSecondary = (r * 7 + c * 3) % 13 === 0 && !isNuqta;

      let d = '';
      if (isNuqta) {
        // Arabic diamond nuqta with 85% width so center is 100% solid
        const cx = x + cellSize / 2;
        const cy = y + cellSize / 2;
        const dR = cellSize * 0.52;
        d = `M${cx.toFixed(2)},${(cy - dR).toFixed(2)} L${(cx + dR).toFixed(2)},${cy.toFixed(2)} L${cx.toFixed(2)},${(cy + dR).toFixed(2)} L${(cx - dR).toFixed(2)},${cy.toFixed(2)} Z `;
      } else {
        // Connected calligraphic polygon with nib-angled outer corner bevels
        const tlBevel = !T && !L;
        const trBevel = !T && !R;
        const brBevel = !B && !R;
        const blBevel = !B && !L;

        const x0 = x;
        const x1 = x + cs;
        const y0 = y;
        const y1 = y + cs;

        const p1x = tlBevel ? x0 + chamfer : x0;
        const p1y = y0;
        const p2x = trBevel ? x1 - chamfer : x1;
        const p2y = y0;

        const p3x = x1;
        const p3y = trBevel ? y0 + chamfer : y0;
        const p4x = x1;
        const p4y = brBevel ? y1 - chamfer : y1;

        const p5x = brBevel ? x1 - chamfer : x1;
        const p5y = y1;
        const p6x = blBevel ? x0 + chamfer : x0;
        const p6y = y1;

        const p7x = x0;
        const p7y = blBevel ? y1 - chamfer : y1;
        const p8x = x0;
        const p8y = tlBevel ? y0 + chamfer : y0;

        d = `M${p1x.toFixed(2)},${p1y.toFixed(2)} L${p2x.toFixed(2)},${p2y.toFixed(2)} L${p3x.toFixed(2)},${p3y.toFixed(2)} L${p4x.toFixed(2)},${p4y.toFixed(2)} L${p5x.toFixed(2)},${p5y.toFixed(2)} L${p6x.toFixed(2)},${p6y.toFixed(2)} L${p7x.toFixed(2)},${p7y.toFixed(2)} L${p8x.toFixed(2)},${p8y.toFixed(2)} Z `;
      }

      if (isSecondary) {
        pathSecondary += d;
      } else {
        pathEmerald += d;
      }
    }
  }

  // Robust Finder Patterns:
  // Exactly 7x7 outer, 5x5 inner gap, 3x3 eye with subtle 45-degree chamfers on the 4 outer corners
  const renderFinder = (startR, startC) => {
    const fx = getX(startC);
    const fy = getY(startR);
    const fw = cellSize * 7;
    const eyeInset = cellSize * 2;
    const eyeSize = cellSize * 3;

    return `
      <!-- 7x7 Outer Frame (Emerald) -->
      <rect x="${fx.toFixed(2)}" y="${fy.toFixed(2)}" width="${fw.toFixed(2)}" height="${fw.toFixed(2)}" rx="${(cellSize * 0.4).toFixed(2)}" fill="#064e3b" />
      <!-- 5x5 White Gap -->
      <rect x="${(fx + cellSize).toFixed(2)}" y="${(fy + cellSize).toFixed(2)}" width="${(cellSize * 5).toFixed(2)}" height="${(cellSize * 5).toFixed(2)}" fill="#ffffff" />
      <!-- 3x3 Solid Eye (Emerald) -->
      <rect x="${(fx + eyeInset).toFixed(2)}" y="${(fy + eyeInset).toFixed(2)}" width="${eyeSize.toFixed(2)}" height="${eyeSize.toFixed(2)}" rx="${(cellSize * 0.3).toFixed(2)}" fill="#064e3b" />
    `;
  };

  const finders = renderFinder(0, 0) + renderFinder(0, N - 7) + renderFinder(N - 7, 0);

  // 8-pointed star generator for corner accents
  function generateStar8(cx, cy, rOuter, rInner) {
    let points = [];
    for (let i = 0; i < 16; i++) {
      const angle = (i * Math.PI) / 8 - Math.PI / 2;
      const r = i % 2 === 0 ? rOuter : rInner;
      const x = (cx + r * Math.cos(angle)).toFixed(2);
      const y = (cy + r * Math.sin(angle)).toFixed(2);
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  }

  const starTL = generateStar8(18, 18, 6.5, 3.8);
  const starTR = generateStar8(svgSize - 18, 18, 6.5, 3.8);
  const starBL = generateStar8(18, svgSize - 18, 6.5, 3.8);
  const starBR = generateStar8(svgSize - 18, svgSize - 18, 6.5, 3.8);

  const starTC = generateStar8(svgSize / 2, 11, 4.5, 2.7);
  const starBC = generateStar8(svgSize / 2, svgSize - 11, 4.5, 2.7);
  const starLC = generateStar8(11, svgSize / 2, 4.5, 2.7);
  const starRC = generateStar8(svgSize - 11, svgSize / 2, 4.5, 2.7);

  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgSize} ${svgSize}" width="100%" height="100%" shape-rendering="crispEdges">
  <!-- Warm Ivory Canvas Background -->
  <rect width="${svgSize}" height="${svgSize}" fill="#fdfbf7" rx="16" />

  <!-- Outer Islamic Emerald Border -->
  <rect x="6" y="6" width="${svgSize - 12}" height="${svgSize - 12}" fill="none" stroke="#064e3b" stroke-width="1.2" stroke-opacity="0.25" rx="12" />

  <!-- Inner Fine Gold Inset Frame -->
  <rect x="11" y="11" width="${svgSize - 22}" height="${svgSize - 22}" fill="none" stroke="#c59b27" stroke-width="0.8" stroke-opacity="0.45" rx="8" />

  <!-- Symmetrical Islamic 8-Pointed Corner Star Motifs -->
  <polygon points="${starTL}" fill="none" stroke="#c59b27" stroke-width="0.8" />
  <circle cx="18" cy="18" r="1.3" fill="#064e3b" />

  <polygon points="${starTR}" fill="none" stroke="#c59b27" stroke-width="0.8" />
  <circle cx="${svgSize - 18}" cy="18" r="1.3" fill="#064e3b" />

  <polygon points="${starBL}" fill="none" stroke="#c59b27" stroke-width="0.8" />
  <circle cx="18" cy="${svgSize - 18}" r="1.3" fill="#064e3b" />

  <polygon points="${starBR}" fill="none" stroke="#c59b27" stroke-width="0.8" />
  <circle cx="${svgSize - 18}" cy="${svgSize - 18}" r="1.3" fill="#064e3b" />

  <!-- Midpoint Star Accents -->
  <polygon points="${starTC}" fill="none" stroke="#c59b27" stroke-width="0.65" />
  <polygon points="${starBC}" fill="none" stroke="#c59b27" stroke-width="0.65" />
  <polygon points="${starLC}" fill="none" stroke="#c59b27" stroke-width="0.65" />
  <polygon points="${starRC}" fill="none" stroke="#c59b27" stroke-width="0.65" />

  <!-- Stylized Finder Patterns -->
  ${finders}

  <!-- Deep Emerald Green Calligraphic Modules -->
  <path fill="#064e3b" d="${pathEmerald.trim()}" />

  <!-- Secondary Green Calligraphic Modules (#4f9f38) -->
  <path fill="#4f9f38" d="${pathSecondary.trim()}" />
</svg>
`;

  fs.writeFileSync(svgPath, svgContent, 'utf8');
  console.log(`Generated artistic calligraphy vector SVG at ${svgPath} (${svgContent.length} bytes)`);

  console.log('\n=== Step 3: Decode Generated SVG & Verify Match ===');
  const chromePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
  ];
  const chromePath = chromePaths.find(p => fs.existsSync(p));
  if (!chromePath) {
    throw new Error('Chrome not found for rendering verification');
  }

  const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });

  // Test at multiple scales (150px, 250px, 400px)
  const testSizes = [150, 250, 400];
  let allMatched = true;

  for (const size of testSizes) {
    const page = await browser.newPage();
    await page.setViewport({ width: size + 40, height: size + 40 });
    await page.setContent(`<!DOCTYPE html><html><body style="margin:0;padding:20px;background:#ffffff;display:flex;justify-content:center;align-items:center;"><div style="width:${size}px;height:${size}px;">${svgContent}</div></body></html>`);
    
    const tempPng = path.resolve(`temp-qr-${size}.png`);
    await page.screenshot({ path: tempPng });
    await page.close();

    const svgDecoded = execSync(`python "${decoderScript}" "${tempPng}"`).toString().trim();
    fs.unlinkSync(tempPng);

    const matches = svgDecoded === jpegPayload;
    console.log(`- Render Scale ${size}px decode: ${matches ? '✅ EXACT MATCH' : '❌ MISMATCH'}`);
    if (!matches) {
      console.error(`  Expected: ${jpegPayload}`);
      console.error(`  Got:      ${svgDecoded}`);
      allMatched = false;
    }
  }

  await browser.close();

  if (!allMatched) {
    throw new Error('SVG decode verification failed at one or more sizes!');
  }

  console.log('\n🎉 ALL CHECKS PASSED: Refined SVG decodes to the exact same payload as the original JPEG across all sizes!');
}

main().catch(err => {
  console.error('Execution error:', err);
  process.exit(1);
});
