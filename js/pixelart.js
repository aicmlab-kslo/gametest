// High-precision 16-bit RPGMaker 2000 / Ib-style pixel-art bitmap generator & cache
// Every tile (32x32), tall prop (32x48 / 48x48 / 64x48), and character sprite (32x44)
// is pre-baked once into an offscreen crisp pixel canvas.

export const TILE_SIZE = 32;

const tileCache = new Map();
const spriteCache = new Map();

function createPixelCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return { canvas: c, ctx };
}

// Deterministic pseudo-random for crisp pixel dithering & stone/wood grain
function hash2(x, y, seed = 1) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function px(ctx, x, y, color, w = 1, h = 1) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

// Draw a 2D ASCII pixel matrix onto a canvas context at (ox, oy)
function drawPixelMatrix(ctx, ox, oy, rows, palette) {
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.' || ch === ' ') continue;
      const col = palette[ch];
      if (col) {
        ctx.fillStyle = col;
        ctx.fillRect(ox + x, oy + y, 1, 1);
      }
    }
  }
}

// ============================================================
// 1. HIGH-PRECISION 32x32 BASE TILES
// ============================================================
export function getTileBitmap(tileId, isCursed, variant = 0) {
  const key = `${tileId}_${isCursed ? 1 : 0}_${variant}`;
  if (tileCache.has(key)) return tileCache.get(key);

  const { canvas, ctx } = createPixelCanvas(32, 32);

  switch (tileId) {
    case 0: // Pitch black void
      px(ctx, 0, 0, '#030304', 32, 32);
      break;

    case 1: {
      // Gallery warm oak parquet floor with staggered planks & bevel grain
      const shades = ['#9d8261', '#947958', '#a68b69', '#8c7151'];
      for (let y = 0; y < 32; y++) {
        for (let x = 0; x < 32; x++) {
          const plankRow = Math.floor(y / 8);
          const plankCol = Math.floor((x + (plankRow % 2) * 16) / 16);
          const base = shades[(plankRow * 3 + plankCol + variant) % shades.length];
          px(ctx, x, y, base);
          // Wood grain streaks
          if (hash2(x >> 1, y, plankRow + variant * 7) > 0.78) {
            px(ctx, x, y, 'rgba(65, 45, 28, 0.18)');
          } else if (hash2(x >> 2, y, 99) > 0.86) {
            px(ctx, x, y, 'rgba(235, 210, 175, 0.12)');
          }
        }
      }
      // Crisp 1px plank seams + highlight edge
      for (let y = 0; y < 32; y += 8) {
        px(ctx, 0, y, '#5c4630', 32, 1);
        px(ctx, 0, y + 1, 'rgba(235, 205, 168, 0.22)', 32, 1);
        const seamX = (Math.floor(y / 8) % 2) * 16 + 15;
        px(ctx, seamX % 32, y, '#5c4630', 1, 8);
      }
      break;
    }

    case 2: {
      // Vintage 1960s Hong Kong Tong Lau 花階磚 (Emerald/Cream/Charcoal Mosaic Tile!)
      px(ctx, 0, 0, '#171c1b', 32, 32);
      // 16x16 sub-tiles (2x2 per 32x32) with intricate 16-bit floral/diamond pattern
      for (let ty = 0; ty < 2; ty++) {
        for (let tx = 0; tx < 2; tx++) {
          const ox = tx * 16;
          const oy = ty * 16;
          // Grout lines
          px(ctx, ox, oy, '#0d1010', 16, 16);
          px(ctx, ox + 1, oy + 1, '#232b2a', 14, 14);
          // Corner jade triangles
          px(ctx, ox + 1, oy + 1, '#1d3632', 4, 4);
          px(ctx, ox + 11, oy + 1, '#1d3632', 4, 4);
          px(ctx, ox + 1, oy + 11, '#1d3632', 4, 4);
          px(ctx, ox + 11, oy + 11, '#1d3632', 4, 4);
          // Center HK quatrefoil flower motif
          const petal = (tx + ty + variant) % 2 === 0 ? '#39524d' : '#4a3034';
          px(ctx, ox + 6, oy + 3, petal, 4, 10);
          px(ctx, ox + 3, oy + 6, petal, 10, 4);
          px(ctx, ox + 6, oy + 6, '#5c6a66', 4, 4);
          px(ctx, ox + 7, oy + 7, '#8c9996', 2, 2);
          // Subtle aged wear/dither
          for (let py = 1; py < 15; py++) {
            for (let px0 = 1; px0 < 15; px0++) {
              if (hash2(ox + px0, oy + py, variant + 13) > 0.84) {
                px(ctx, ox + px0, oy + py, 'rgba(0,0,0,0.25)');
              }
            }
          }
        }
      }
      // Occasional dried crimson stain / crack
      if (variant === 1) {
        px(ctx, 18, 20, 'rgba(110, 12, 20, 0.45)', 5, 3);
        px(ctx, 20, 19, 'rgba(140, 18, 28, 0.4)', 3, 5);
        px(ctx, 6, 9, '#0a0c0c', 1, 4);
        px(ctx, 7, 13, '#0a0c0c', 2, 1);
      }
      break;
    }

    case 3: {
      // Ornate Crimson Velvet Bridal Carpet Runner with gold embroidery
      const baseBg = isCursed ? '#360a10' : '#63141d';
      const inner = isCursed ? '#4f1018' : '#851e29';
      const hi = isCursed ? '#661822' : '#9e2835';
      const gold = isCursed ? '#8a734b' : '#c7a762';
      px(ctx, 0, 0, isCursed ? '#171c1b' : '#8c7151', 32, 32);
      // Outer drop shadow onto floor
      px(ctx, 1, 0, 'rgba(0,0,0,0.5)', 30, 32);
      px(ctx, 2, 0, baseBg, 28, 32);
      px(ctx, 4, 0, gold, 1, 32);
      px(ctx, 27, 0, gold, 1, 32);
      px(ctx, 5, 0, inner, 22, 32);
      // Woven diamond brocade pixel dithering
      for (let y = 0; y < 32; y++) {
        for (let x = 6; x < 26; x++) {
          if ((x + y) % 6 === 0 || (x - y + 32) % 6 === 0) {
            px(ctx, x, y, hi);
          } else if (hash2(x, y, 7) > 0.85) {
            px(ctx, x, y, baseBg);
          }
        }
      }
      // Center gold auspicious fretwork every 16px
      for (let oy of [4, 20]) {
        px(ctx, 14, oy, gold, 4, 1);
        px(ctx, 13, oy + 1, gold, 1, 2);
        px(ctx, 18, oy + 1, gold, 1, 2);
        px(ctx, 14, oy + 3, gold, 4, 1);
      }
      break;
    }

    case 4: {
      // Normal Museum Wall: cream textured plaster + dark wood molding & wainscoting
      px(ctx, 0, 0, '#bdb5a4', 32, 20);
      for (let y = 0; y < 20; y++) {
        for (let x = 0; x < 32; x++) {
          const r = hash2(x, y, 31);
          if (r > 0.86) px(ctx, x, y, '#b0a796');
          else if (r < 0.1) px(ctx, x, y, '#c9c1b0');
        }
      }
      px(ctx, 0, 0, '#d9d2c3', 32, 1);
      // Chair rail molding
      px(ctx, 0, 19, '#5e4c3b', 32, 1);
      px(ctx, 0, 20, '#856d55', 32, 1);
      // Wainscoting panels
      px(ctx, 0, 21, '#6b5541', 32, 10);
      px(ctx, 2, 23, '#544130', 12, 6);
      px(ctx, 18, 23, '#544130', 12, 6);
      px(ctx, 3, 24, '#7a624b', 10, 4);
      px(ctx, 19, 24, '#7a624b', 10, 4);
      // Floor baseboard shadow
      px(ctx, 0, 30, '#36291e', 32, 2);
      break;
    }

    case 5: {
      // Cursed Ib-Style Dark Textured Museum / Tong Lau Wall
      px(ctx, 0, 0, '#1d2322', 32, 21);
      // Vertical faded stripe wallpaper + peeling plaster dithering
      for (let y = 0; y < 21; y++) {
        for (let x = 0; x < 32; x++) {
          if (x % 4 === 0) px(ctx, x, y, '#232b29');
          const r = hash2(x, y, 53);
          if (r > 0.87) px(ctx, x, y, '#161b1a');
          else if (r < 0.08) px(ctx, x, y, '#2b3432');
        }
      }
      // Subtle plaster crack on variant 1
      if (variant === 1) {
        px(ctx, 9, 4, '#0f1313', 1, 5);
        px(ctx, 10, 9, '#0f1313', 1, 4);
        px(ctx, 11, 13, '#0f1313', 2, 2);
      }
      // Dark molding & recessed wood wainscoting
      px(ctx, 0, 20, '#35403e', 32, 1);
      px(ctx, 0, 21, '#131717', 32, 10);
      px(ctx, 2, 23, '#0d1010', 12, 6);
      px(ctx, 18, 23, '#0d1010', 12, 6);
      px(ctx, 3, 24, '#1b2120', 10, 4);
      px(ctx, 19, 24, '#1b2120', 10, 4);
      px(ctx, 0, 30, '#070808', 32, 2);
      break;
    }

    case 6: {
      // Ornate Locked Mahogany Door with brass lion-head/ring knocker
      ctx.drawImage(getTileBitmap(isCursed ? 5 : 4, isCursed, 0), 0, 0);
      // Stone doorframe
      px(ctx, 3, 1, '#121313', 26, 31);
      px(ctx, 4, 2, '#4a231b', 24, 30);
      px(ctx, 5, 3, '#3b1a14', 22, 28);
      // Door relief panels
      px(ctx, 7, 5, '#592b22', 8, 10);
      px(ctx, 17, 5, '#592b22', 8, 10);
      px(ctx, 7, 17, '#592b22', 8, 12);
      px(ctx, 17, 17, '#592b22', 8, 12);
      px(ctx, 8, 6, '#4a2119', 6, 8);
      px(ctx, 18, 6, '#4a2119', 6, 8);
      // Brass doorknob & keyhole plate
      px(ctx, 22, 15, '#c9ab67', 3, 5);
      px(ctx, 23, 16, '#f0d88b', 1, 2);
      px(ctx, 23, 18, '#1a0c09', 1, 2);
      break;
    }

    case 7: {
      // Open Dark Doorway / Descending Steps
      ctx.drawImage(getTileBitmap(isCursed ? 2 : 1, isCursed, 0), 0, 0);
      px(ctx, 3, 1, '#2e2723', 26, 30);
      px(ctx, 5, 3, '#050506', 22, 28);
      // Subtle stone steps descending into shadow
      px(ctx, 6, 24, '#1c1f1e', 20, 2);
      px(ctx, 6, 20, '#141716', 20, 2);
      px(ctx, 6, 16, '#0d0f0f', 20, 2);
      // Soft threshold frame highlight
      px(ctx, 4, 2, '#5c5244', 1, 28);
      px(ctx, 27, 2, '#5c5244', 1, 28);
      px(ctx, 4, 2, '#5c5244', 24, 1);
      break;
    }

    case 19: {
      // Sealed Exit Door with Hong Kong Yellow/Red Ghost-Sealing Talismans (符咒封條)
      ctx.drawImage(getTileBitmap(6, isCursed, 0), 0, 0);
      // Crisscross red & yellow paper talisman strips
      for (let i = 0; i < 20; i++) {
        px(ctx, 6 + i, 6 + i, '#d4b348', 3, 2);
        px(ctx, 24 - i, 6 + i, '#d4b348', 3, 2);
        if (i % 2 === 0) {
          px(ctx, 7 + i, 6 + i, '#9c1722', 1, 1);
          px(ctx, 25 - i, 6 + i, '#9c1722', 1, 1);
        }
      }
      // Center vertical talisman
      px(ctx, 13, 4, '#ebd067', 6, 22);
      px(ctx, 13, 4, '#7d6423', 6, 1);
      px(ctx, 15, 7, '#a81b27', 2, 16);
      px(ctx, 14, 9, '#a81b27', 4, 1);
      px(ctx, 14, 13, '#a81b27', 4, 1);
      px(ctx, 14, 17, '#a81b27', 4, 1);
      break;
    }

    default:
      // Floor base underneath transparent props (props themselves are drawn in Y-sorted pass!)
      return getTileBitmap(isCursed ? 2 : 1, isCursed, variant);
  }

  tileCache.set(key, canvas);
  return canvas;
}

// ============================================================
// 2. HIGH-PRECISION PROP & FURNITURE SPRITES (16-bit Pixel Art)
// ============================================================
export function getPropBitmap(tileId, tick, isCursed) {
  // Animated tiles (candles, lanterns, water) use small frame bucket
  const animBucket = [10, 12, 13, 20].includes(tileId) ? Math.floor(tick / 10) % 2 : 0;
  const key = `prop_${tileId}_${isCursed ? 1 : 0}_${animBucket}`;
  if (spriteCache.has(key)) return spriteCache.get(key);

  let w = 32, h = 32;
  if ([11, 13].includes(tileId)) { w = 40; h = 42; }
  if ([17, 15, 16].includes(tileId)) { w = 32; h = 44; }
  if (tileId === 9) { w = 32; h = 32; }

  const { canvas, ctx } = createPixelCanvas(w, h);

  switch (tileId) {
    case 8: {
      // Museum Glass Display Case with Velvet Pedestal & Artifact
      // Floor shadow
      px(ctx, 3, 27, 'rgba(0,0,0,0.48)', 26, 4);
      // Dark mahogany base
      px(ctx, 4, 14, '#140f0d', 24, 15);
      px(ctx, 5, 15, '#472c22', 22, 13);
      px(ctx, 6, 16, '#5e3c2f', 20, 2);
      px(ctx, 6, 20, '#362018', 20, 6);
      // Velvet cushion & gold plaque
      px(ctx, 13, 22, '#bfa165', 6, 3);
      px(ctx, 7, 14, isCursed ? '#541219' : '#6e1b24', 18, 2);
      // Artifact inside glass (gold hairpin / miniature bridal ornament)
      px(ctx, 14, 9, '#d9b86c', 4, 5);
      px(ctx, 15, 7, '#f5df98', 2, 2);
      px(ctx, 13, 11, '#c42b37', 2, 2);
      px(ctx, 17, 11, '#c42b37', 2, 2);
      // Glass vitrine edges & diagonal glare pixels
      px(ctx, 5, 3, 'rgba(180, 215, 215, 0.2)', 22, 12);
      px(ctx, 5, 3, '#7b8c8a', 22, 1);
      px(ctx, 5, 3, '#7b8c8a', 1, 12);
      px(ctx, 26, 3, '#7b8c8a', 1, 12);
      // Diagonal reflection
      for (let i = 0; i < 6; i++) {
        px(ctx, 8 + i, 5 + i, 'rgba(235, 250, 250, 0.45)', 1, 1);
      }
      break;
    }

    case 9: {
      // Ornate Framed Painting on Gallery Wall
      px(ctx, 2, 2, '#0d0d0d', 28, 25);
      // Carved Gilded Frame with corner accents
      px(ctx, 3, 2, '#8c6f3e', 26, 23);
      px(ctx, 4, 3, '#b89756', 24, 21);
      px(ctx, 3, 2, '#d9bc75', 2, 2);
      px(ctx, 27, 2, '#d9bc75', 2, 2);
      px(ctx, 3, 23, '#d9bc75', 2, 2);
      px(ctx, 27, 23, '#d9bc75', 2, 2);
      // Recessed canvas
      px(ctx, 6, 5, '#17090b', 20, 17);
      px(ctx, 7, 6, isCursed ? '#240b0e' : '#2e1619', 18, 15);
      // Pixel portrait silhouette inside painting
      px(ctx, 13, 8, '#12080a', 6, 6);
      px(ctx, 14, 9, '#d9c5bb', 4, 4);
      px(ctx, 14, 8, '#170d10', 4, 2);
      // Red bridal dress folds
      px(ctx, 11, 14, '#8c1722', 10, 7);
      px(ctx, 13, 14, '#b52432', 6, 7);
      px(ctx, 15, 14, '#cfb06b', 2, 6);
      if (isCursed) {
        px(ctx, 14, 10, '#ff1e32', 1, 1);
        px(ctx, 17, 10, '#ff1e32', 1, 1);
      }
      break;
    }

    case 10: {
      // Glowing HK Paper Red Lantern Stand (花燈柱)
      px(ctx, 10, 27, 'rgba(0,0,0,0.5)', 12, 4);
      // Carved stand
      px(ctx, 13, 18, '#140c0c', 6, 11);
      px(ctx, 14, 18, '#3d221c', 4, 10);
      px(ctx, 11, 27, '#2e1814', 10, 2);
      // Lantern body (ribbed red silk)
      const c1 = animBucket ? '#9c1722' : '#8a131d';
      const c2 = animBucket ? '#d9323f' : '#c22734';
      const c3 = animBucket ? '#f27263' : '#e05a4d';
      px(ctx, 9, 4, '#1a0709', 14, 15);
      px(ctx, 10, 5, c1, 12, 13);
      px(ctx, 12, 5, c2, 8, 13);
      px(ctx, 14, 7, c3, 4, 9);
      // Horizontal bamboo ribs
      px(ctx, 10, 8, 'rgba(60, 5, 10, 0.5)', 12, 1);
      px(ctx, 10, 12, 'rgba(60, 5, 10, 0.5)', 12, 1);
      px(ctx, 10, 15, 'rgba(60, 5, 10, 0.5)', 12, 1);
      // Gold caps & red tassel
      px(ctx, 12, 3, '#c7a454', 8, 2);
      px(ctx, 12, 18, '#c7a454', 8, 2);
      px(ctx, 15, 20, '#b51f2b', 2, 4);
      break;
    }

    case 11: {
      // Grand Carved Bridal Sedan Chair (40x42 大紅花轎)
      px(ctx, 4, 36, 'rgba(0,0,0,0.55)', 32, 5);
      // Carrying poles
      px(ctx, 1, 28, '#2b1510', 38, 3);
      px(ctx, 1, 29, '#5e3326', 38, 1);
      // Main box frame
      px(ctx, 6, 12, '#1a0709', 28, 25);
      px(ctx, 7, 13, '#6b1018', 26, 23);
      px(ctx, 9, 14, '#941a25', 22, 20);
      // Dark parted entrance curtain
      px(ctx, 14, 16, '#120507', 12, 17);
      px(ctx, 13, 16, '#b82532', 2, 17);
      px(ctx, 25, 16, '#b82532', 2, 17);
      // Pagoda double-eave roof + golden phoenix finials
      px(ctx, 3, 9, '#1a0709', 34, 5);
      px(ctx, 4, 10, '#8c1722', 32, 3);
      px(ctx, 7, 6, '#a31e2a', 26, 4);
      px(ctx, 13, 3, '#bfa054', 14, 3);
      px(ctx, 18, 1, '#ebd078', 4, 3);
      // Gold eaves & tassels
      px(ctx, 4, 13, '#d4b263', 32, 1);
      px(ctx, 5, 14, '#b8222f', 2, 5);
      px(ctx, 33, 14, '#b8222f', 2, 5);
      break;
    }

    case 12: {
      // Celadon Porcelain Basin with Pomelo Leaf Water (神檯淨水盤)
      px(ctx, 5, 25, 'rgba(0,0,0,0.48)', 22, 5);
      // Wooden stand
      px(ctx, 9, 21, '#2b1b15', 14, 6);
      px(ctx, 10, 22, '#4a3126', 12, 4);
      // Celadon porcelain bowl
      px(ctx, 6, 11, '#111c1b', 20, 12);
      px(ctx, 7, 12, '#4d736e', 18, 10);
      px(ctx, 9, 13, '#6b9992', 14, 7);
      // Clear healing water surface & ripple
      px(ctx, 8, 10, '#2c6b69', 16, 6);
      px(ctx, 9, 11, '#4ca3a0', 14, 4);
      // Floating green pomelo leaf (柚葉) + sparkle
      px(ctx, 13, 12, '#488a45', 4, 2);
      px(ctx, 14, 11, '#68b564', 2, 1);
      px(ctx, animBucket ? 18 : 11, 12, '#b8f5f0', 2, 1);
      break;
    }

    case 13: {
      // Traditional Ancestral Altar (40x42 喜堂神檯)
      px(ctx, 2, 36, 'rgba(0,0,0,0.55)', 36, 5);
      // Altar table
      px(ctx, 3, 17, '#1a0a09', 34, 21);
      px(ctx, 4, 18, '#4a1b16', 32, 19);
      px(ctx, 4, 18, '#732c24', 32, 3);
      // Embroidered red altar cloth
      px(ctx, 10, 22, '#8c1722', 20, 14);
      px(ctx, 11, 23, '#bfa054', 18, 1);
      px(ctx, 11, 34, '#bfa054', 18, 1);
      px(ctx, 18, 26, '#d9b86c', 4, 4); // Gold Double Happiness motif
      // Ancestral tablet (神主牌) at back center
      px(ctx, 15, 5, '#120808', 10, 14);
      px(ctx, 16, 6, '#361613', 8, 12);
      px(ctx, 19, 8, '#cfb065', 2, 8);
      // Brass incense burner + wisps of smoke
      px(ctx, 17, 15, '#c7a454', 6, 3);
      px(ctx, 19, animBucket ? 11 : 10, 'rgba(210, 220, 220, 0.5)', 1, 3);
      // Pair of Dragon-Phoenix Red Candles with flickering flames
      for (const cx of [7, 30]) {
        px(ctx, cx, 11, '#b8212e', 3, 7);
        px(ctx, cx + 1, 8, animBucket ? '#ffe07d' : '#ffaa47', 1, 3);
        px(ctx, cx, 9, 'rgba(255, 190, 80, 0.35)', 3, 2);
      }
      break;
    }

    case 14: {
      // Carved Camphorwood Dowry Chest (樟木嫁妝箱)
      px(ctx, 3, 26, 'rgba(0,0,0,0.5)', 26, 4);
      px(ctx, 4, 9, '#170c08', 24, 19);
      px(ctx, 5, 10, '#592c1d', 22, 17);
      px(ctx, 6, 11, '#733b27', 20, 4);
      px(ctx, 5, 16, '#361910', 22, 1);
      // Brass corner brackets & round lockplate
      px(ctx, 5, 10, '#bfa054', 3, 3);
      px(ctx, 24, 10, '#bfa054', 3, 3);
      px(ctx, 5, 24, '#bfa054', 3, 3);
      px(ctx, 24, 24, '#bfa054', 3, 3);
      px(ctx, 14, 14, '#d9bc6c', 4, 6);
      px(ctx, 15, 16, '#1c0f0a', 2, 2);
      break;
    }

    case 15: {
      // Tall Standing Octagonal Bronze Mirror (32x44 照妖銅鏡/穿衣鏡)
      px(ctx, 6, 39, 'rgba(0,0,0,0.5)', 20, 4);
      // Carved mahogany stand & legs
      px(ctx, 8, 28, '#291711', 2, 12);
      px(ctx, 22, 28, '#291711', 2, 12);
      px(ctx, 9, 36, '#42261c', 14, 2);
      // Bronze frame
      px(ctx, 7, 6, '#1a120a', 18, 25);
      px(ctx, 8, 7, '#8f7236', 16, 23);
      px(ctx, 9, 8, '#bfa054', 14, 21);
      // Silvery haunted mirror glass with diagonal sheen
      px(ctx, 10, 9, '#5e7372', 12, 19);
      px(ctx, 11, 10, '#789492', 10, 17);
      for (let i = 0; i < 8; i++) {
        px(ctx, 12 + i, 12 + i, '#a3c2bf', 1, 1);
      }
      break;
    }

    case 16: {
      // Life-size Paper Offering Effigy (32x44 紙紮公仔)
      px(ctx, 8, 39, 'rgba(0,0,0,0.5)', 16, 4);
      // Paper robe & folded sleeves
      px(ctx, 9, 18, '#120e12', 14, 22);
      px(ctx, 10, 19, '#2b455e', 12, 20);
      px(ctx, 13, 20, '#3a5c7d', 6, 18);
      px(ctx, 15, 20, '#1e2f40', 2, 18);
      // Paper hands tucked in sleeves
      px(ctx, 11, 26, '#e3ddd4', 3, 3);
      px(ctx, 18, 26, '#e3ddd4', 3, 3);
      // Pale paper head + traditional cap + eerie painted blush
      px(ctx, 10, 5, '#120e12', 12, 13);
      px(ctx, 11, 6, '#ebe5dc', 10, 11);
      px(ctx, 11, 4, '#1b2633', 10, 4);
      px(ctx, 15, 2, '#9c1722', 2, 2);
      // Blank painted eyes & bright red cheeks
      px(ctx, 13, 10, '#140c0e', 2, 2);
      px(ctx, 17, 10, '#140c0e', 2, 2);
      px(ctx, 12, 13, '#d9323f', 2, 2);
      px(ctx, 18, 13, '#d9323f', 2, 2);
      px(ctx, 15, 14, '#a81b27', 2, 1);
      break;
    }

    case 17: {
      // Tall Grandfather Clock (32x44 老爺鐘)
      px(ctx, 6, 39, 'rgba(0,0,0,0.55)', 20, 4);
      px(ctx, 6, 2, '#120a07', 20, 38);
      px(ctx, 7, 3, '#422217', 18, 36);
      px(ctx, 9, 4, '#593022', 14, 34);
      // Clock crown
      px(ctx, 8, 1, '#593022', 16, 3);
      px(ctx, 15, 0, '#bfa054', 2, 2);
      // Clock dial face
      px(ctx, 10, 6, '#9e8349', 12, 12);
      px(ctx, 11, 7, '#ded5c1', 10, 10);
      px(ctx, 15, 9, '#1a1615', 1, 4);
      px(ctx, 15, 12, '#1a1615', 3, 1);
      // Glass pendulum window
      px(ctx, 11, 20, '#120b09', 10, 14);
      px(ctx, 15, 21, '#c9ab67', 2, 9);
      px(ctx, 14, 29, '#ebd078', 4, 4);
      break;
    }

    case 18: {
      // Red Banquet Table with Porcelain Teacups
      px(ctx, 2, 27, 'rgba(0,0,0,0.5)', 28, 4);
      px(ctx, 3, 6, '#1c080a', 26, 22);
      px(ctx, 4, 7, '#73141d', 24, 19);
      px(ctx, 5, 8, '#8c1b26', 22, 15);
      px(ctx, 6, 9, '#bfa054', 20, 1);
      px(ctx, 6, 21, '#bfa054', 20, 1);
      // Porcelain teacups & longevity buns
      px(ctx, 9, 12, '#e3ddd4', 4, 4);
      px(ctx, 10, 13, '#63261d', 2, 2);
      px(ctx, 19, 14, '#e3ddd4', 4, 4);
      px(ctx, 20, 15, '#63261d', 2, 2);
      px(ctx, 14, 11, '#f0d6d9', 4, 3);
      break;
    }

    case 20: {
      // Red Thread Knot Pillar (同心紅結柱)
      px(ctx, 8, 27, 'rgba(0,0,0,0.5)', 16, 4);
      px(ctx, 10, 6, '#14080a', 12, 23);
      px(ctx, 11, 7, '#38151a', 10, 21);
      // Glowing crimson infinity knot
      const red = animBucket ? '#e82e3f' : '#bd1e2c';
      px(ctx, 11, 10, red, 10, 2);
      px(ctx, 12, 9, red, 8, 6);
      px(ctx, 14, 11, '#ff7380', 4, 2);
      px(ctx, 12, 15, red, 2, 6);
      px(ctx, 18, 15, red, 2, 6);
      break;
    }
  }

  spriteCache.set(key, canvas);
  return canvas;
}

// Grand 2-tile-wide (64x32) centerpiece painting: 《百年好合・冥嫁圖》
export function getCenterpiecePaintingBitmap(isCursed) {
  const key = `center_painting_${isCursed ? 1 : 0}`;
  if (spriteCache.has(key)) return spriteCache.get(key);

  const { canvas, ctx } = createPixelCanvas(64, 32);
  // Outer shadow & ornate gilded museum frame
  px(ctx, 2, 1, '#0d0b0a', 60, 29);
  px(ctx, 3, 2, '#7d6133', 58, 27);
  px(ctx, 4, 3, '#bfa054', 56, 25);
  px(ctx, 6, 5, '#4f3a1c', 52, 21);
  // Corner rosettes
  for (const [cx, cy] of [[3, 2], [58, 2], [3, 26], [58, 26]]) {
    px(ctx, cx, cy, '#ebd078', 3, 3);
  }
  // Dark painted canvas background
  px(ctx, 7, 6, isCursed ? '#170609' : '#241114', 50, 19);
  // Painted bridal sedan silhouette on left
  px(ctx, 11, 10, '#4f1018', 16, 15);
  px(ctx, 9, 9, '#6e1722', 20, 2);
  px(ctx, 15, 13, '#0a0305', 8, 12);
  // Painted Ghost Bride sitting/standing on right
  px(ctx, 38, 8, '#0f080b', 10, 11);
  px(ctx, 40, 10, '#e3d1ca', 6, 6);
  px(ctx, 35, 16, '#8c1722', 16, 9);
  px(ctx, 38, 16, '#b82532', 10, 9);
  px(ctx, 42, 16, '#cfb06b', 2, 8);
  // Glowing crimson eyes when cursed
  if (isCursed) {
    px(ctx, 41, 12, '#ff1e32', 1, 1);
    px(ctx, 44, 12, '#ff1e32', 1, 1);
    // Subtle blood/vermilion drip at bottom of frame
    px(ctx, 41, 25, '#a81824', 2, 4);
    px(ctx, 42, 29, '#a81824', 1, 2);
  } else {
    px(ctx, 41, 12, '#1f0b0e', 1, 1);
    px(ctx, 44, 12, '#1f0b0e', 1, 1);
  }

  spriteCache.set(key, canvas);
  return canvas;
}

// ============================================================
// 3. HIGH-PRECISION 16-BIT RPGMAKER CHARACTER SPRITES (32x44)
// ============================================================
// Each character sprite is 32x44 (classic RPGMaker tall proportion!)
// so heads, hair, coats, skirts, and footsteps look rich & detailed.
export function getCharacterBitmap(id, dir = 'down', frame = 0) {
  const walkStep = frame % 4; // 0: idle, 1: left foot, 2: idle, 3: right foot
  const key = `char_${id}_${dir}_${walkStep}`;
  if (spriteCache.has(key)) return spriteCache.get(key);

  const { canvas, ctx } = createPixelCanvas(32, 44);
  const bob = walkStep === 1 || walkStep === 3 ? -1 : 0;

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(9, 39, 14, 3);
  ctx.fillRect(11, 38, 10, 5);

  const y0 = 2 + bob;

  if (id === 'ching') {
    // Ah Ching: Burgundy cardigan, cream collar & red ribbon, pleated skirt, dark bob
    const lFootY = walkStep === 1 ? y0 + 33 : y0 + 35;
    const rFootY = walkStep === 3 ? y0 + 33 : y0 + 35;
    // Legs & dark shoes
    px(ctx, 12, y0 + 30, '#e3c4b3', 3, 5);
    px(ctx, 17, y0 + 30, '#e3c4b3', 3, 5);
    px(ctx, 11, lFootY, '#141217', 4, 4);
    px(ctx, 17, rFootY, '#141217', 4, 4);
    // Skirt
    px(ctx, 9, y0 + 25, '#12151c', 14, 7);
    px(ctx, 10, y0 + 26, '#26303d', 12, 5);
    px(ctx, 13, y0 + 26, '#1c232e', 2, 5);
    px(ctx, 17, y0 + 26, '#1c232e', 2, 5);
    // Cardigan + arms
    px(ctx, 8, y0 + 16, '#170c0f', 16, 10);
    px(ctx, 9, y0 + 17, '#5c232e', 14, 8);
    px(ctx, 10, y0 + 18, '#732e3b', 4, 6);
    px(ctx, 18, y0 + 18, '#732e3b', 4, 6);
    // Cream blouse + red ribbon
    if (dir !== 'up') {
      px(ctx, 14, y0 + 17, '#e6dfd3', 4, 7);
      px(ctx, 15, y0 + 18, '#b82532', 2, 3);
    }
    // Head & detailed dark bob hair
    px(ctx, 9, y0 + 2, '#141016', 14, 15);
    px(ctx, 10, y0 + 3, '#261e29', 12, 4);
    if (dir === 'up') {
      px(ctx, 10, y0 + 4, '#261e29', 12, 12);
      px(ctx, 12, y0 + 6, '#382d3b', 8, 2);
    } else {
      px(ctx, 11, y0 + 7, '#f0d5c5', 10, 9);
      // Hair bangs + side locks
      px(ctx, 10, y0 + 4, '#1c1620', 12, 4);
      px(ctx, 10, y0 + 7, '#1c1620', 2, 9);
      px(ctx, 20, y0 + 7, '#1c1620', 2, 9);
      // Eyes
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      px(ctx, 12 + ex, y0 + 11, '#1c141c', 2, 3);
      px(ctx, 18 + ex, y0 + 11, '#1c141c', 2, 3);
      px(ctx, 12 + ex, y0 + 11, '#ffffff', 1, 1);
      px(ctx, 18 + ex, y0 + 11, '#ffffff', 1, 1);
    }
  } else if (id === 'ming') {
    // Chow Ming: Tattered khaki trench coat, olive shirt, messy dark hair, glasses
    const lFootY = walkStep === 1 ? y0 + 33 : y0 + 35;
    const rFootY = walkStep === 3 ? y0 + 33 : y0 + 35;
    px(ctx, 12, y0 + 30, '#1e2126', 3, 6);
    px(ctx, 17, y0 + 30, '#1e2126', 3, 6);
    px(ctx, 11, lFootY, '#121214', 4, 4);
    px(ctx, 17, rFootY, '#121214', 4, 4);
    // Trench coat body & lapels
    px(ctx, 7, y0 + 16, '#1a1714', 18, 16);
    px(ctx, 8, y0 + 17, '#756b56', 16, 14);
    px(ctx, 9, y0 + 18, '#8c8169', 5, 11);
    px(ctx, 18, y0 + 18, '#8c8169', 5, 11);
    if (dir !== 'up') {
      px(ctx, 14, y0 + 17, '#4d5747', 4, 11);
      px(ctx, 12, y0 + 17, '#635946', 2, 5);
      px(ctx, 18, y0 + 17, '#635946', 2, 5);
    }
    // Messy dark hair + pale weary face + glasses
    px(ctx, 8, y0 + 1, '#141316', 16, 16);
    px(ctx, 9, y0 + 2, '#242329', 14, 5);
    if (dir === 'up') {
      px(ctx, 9, y0 + 3, '#242329', 14, 13);
    } else {
      px(ctx, 11, y0 + 7, '#e0cfc3', 10, 9);
      px(ctx, 10, y0 + 3, '#1f1e24', 12, 5);
      px(ctx, 13, y0 + 6, '#1f1e24', 2, 3); // messy strand over forehead
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      // Glasses frame + dark under-eye shadow
      px(ctx, 11 + ex, y0 + 10, '#323d42', 4, 3);
      px(ctx, 17 + ex, y0 + 10, '#323d42', 4, 3);
      px(ctx, 15 + ex, y0 + 11, '#323d42', 2, 1);
      px(ctx, 12 + ex, y0 + 11, '#98b0b0', 2, 1);
      px(ctx, 18 + ex, y0 + 11, '#98b0b0', 2, 1);
    }
  } else if (id === 'yuet') {
    // Yuet: Crimson embroidered Kwa jacket + skirt, black twin buns + red pins
    const lFootY = walkStep === 1 ? y0 + 34 : y0 + 35;
    const rFootY = walkStep === 3 ? y0 + 34 : y0 + 35;
    px(ctx, 11, lFootY, '#6e1018', 4, 4);
    px(ctx, 17, rFootY, '#6e1018', 4, 4);
    // Long red Kwa skirt + gold border
    px(ctx, 9, y0 + 16, '#1a0709', 14, 19);
    px(ctx, 10, y0 + 17, '#7d151f', 12, 17);
    px(ctx, 11, y0 + 18, '#991e2a', 10, 14);
    px(ctx, 10, y0 + 32, '#c4a45c', 12, 1);
    if (dir !== 'up') {
      px(ctx, 15, y0 + 18, '#c4a45c', 2, 9);
    }
    // Twin buns & red pins
    px(ctx, 6, y0 + 2, '#120b0e', 5, 6);
    px(ctx, 21, y0 + 2, '#120b0e', 5, 6);
    px(ctx, 7, y0 + 3, '#c42b37', 2, 2);
    px(ctx, 23, y0 + 3, '#c42b37', 2, 2);
    // Head
    px(ctx, 9, y0 + 2, '#120b0e', 14, 14);
    if (dir === 'up') {
      px(ctx, 10, y0 + 4, '#21161c', 12, 12);
    } else {
      px(ctx, 11, y0 + 7, '#f2e3dc', 10, 9);
      px(ctx, 10, y0 + 4, '#1a1116', 12, 4);
      px(ctx, 12, y0 + 11, '#1a0b0e', 2, 2);
      px(ctx, 18, y0 + 11, '#1a0b0e', 2, 2);
      px(ctx, 15, y0 + 14, '#b82530', 2, 1);
    }
  } else if (id === 'npc_staff') {
    px(ctx, 11, y0 + 33, '#141416', 4, 5);
    px(ctx, 17, y0 + 33, '#141416', 4, 5);
    px(ctx, 9, y0 + 16, '#14171c', 14, 17);
    px(ctx, 10, y0 + 17, '#28303b', 12, 15);
    px(ctx, 14, y0 + 17, '#e6e2da', 4, 6);
    px(ctx, 10, y0 + 3, '#18181c', 12, 13);
    px(ctx, 11, y0 + 7, '#ebcfbd', 10, 9);
    px(ctx, 12, y0 + 11, '#18181c', 2, 2);
    px(ctx, 18, y0 + 11, '#18181c', 2, 2);
  } else if (id === 'enemy_doll') {
    // Creepy Paper Bride Doll
    px(ctx, 9, y0 + 17, '#140c0e', 14, 20);
    px(ctx, 10, y0 + 18, '#dcd6cc', 12, 18);
    px(ctx, 12, y0 + 19, '#941925', 8, 15);
    px(ctx, 9, y0 + 3, '#140c0e', 14, 14);
    px(ctx, 10, y0 + 4, '#ebe5dc', 12, 12);
    px(ctx, 12, y0 + 8, '#120608', 3, 3);
    px(ctx, 17, y0 + 8, '#120608', 3, 3);
    px(ctx, 11, y0 + 12, '#d9303d', 2, 2);
    px(ctx, 19, y0 + 12, '#d9303d', 2, 2);
  } else if (id === 'enemy_bride' || id === 'enemy_yuet') {
    // Floating Red Ghost Bride Spirit with tattered hem & glowing crimson eyes
    const fy = y0;
    px(ctx, 7, fy + 15, '#2b0509', 18, 22);
    px(ctx, 8, fy + 16, '#7a111c', 16, 19);
    px(ctx, 11, fy + 17, '#a81e2c', 10, 16);
    // Tattered bottom shreds
    px(ctx, 7, fy + 35, '#590b13', 3, 3);
    px(ctx, 14, fy + 36, '#590b13', 4, 3);
    px(ctx, 22, fy + 35, '#590b13', 3, 3);
    // Long flowing black hair & blood-red hairpins
    px(ctx, 8, fy + 1, '#0d0608', 16, 18);
    px(ctx, 6, fy + 4, '#a81b27', 4, 1);
    px(ctx, 22, fy + 4, '#a81b27', 4, 1);
    px(ctx, 11, fy + 6, '#e8d9d4', 10, 10);
    px(ctx, 12, fy + 9, '#0a0204', 3, 3);
    px(ctx, 17, fy + 9, '#0a0204', 3, 3);
    px(ctx, 13, fy + 10, '#ff1e32', 1, 1);
    px(ctx, 18, fy + 10, '#ff1e32', 1, 1);
    px(ctx, 13, fy + 14, '#7a111c', 6, 1);
  }

  spriteCache.set(key, canvas);
  return canvas;
}
