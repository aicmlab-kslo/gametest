// Procedural Canvas 2D sprite, tile, painting, flower-HP, and Ib-style pixel bust portrait renderer

export const TILE_SIZE = 32;

// Portrait image cache with automatic flood-fill green-screen removal & despill
const PORTRAIT_SOURCES = {
  ching: 'assets/portrait_ching.jpg',
  ming: 'assets/portrait_ming.jpg',
  yuet: 'assets/portrait_yuet.jpg',
  yuet_creepy: 'assets/portrait_yuet_creepy.jpg'
};

const processedPortraits = {};

function processChromaKeyPortrait(img) {
  const size = 160;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d', { willReadFrequently: true });
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(img, 0, 0, size, size);

  const imgData = octx.getImageData(0, 0, size, size);
  const d = imgData.data;
  const visited = new Uint8Array(size * size);

  const isBgGreen = (idx) => {
    const r = d[idx];
    const g = d[idx + 1];
    const b = d[idx + 2];
    return g > 125 && g - Math.max(r, b) > 38;
  };

  // Flood fill from all 4 outer edges so interior greens (if any) stay intact
  const stack = [];
  for (let x = 0; x < size; x++) {
    stack.push(x, 0, x, size - 1);
  }
  for (let y = 0; y < size; y++) {
    stack.push(0, y, size - 1, y);
  }

  while (stack.length > 0) {
    const y = stack.pop();
    const x = stack.pop();
    if (x < 0 || y < 0 || x >= size || y >= size) continue;
    const p = y * size + x;
    if (visited[p]) continue;
    visited[p] = 1;

    const idx = p * 4;
    if (isBgGreen(idx)) {
      d[idx + 3] = 0;
      stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }
  }

  // Edge despill: strip green JPEG anti-alias halo next to transparent pixels
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const p = y * size + x;
      const idx = p * 4;
      if (d[idx + 3] === 0) continue;

      let nearTrans = false;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < size && ny < size) {
          if (d[(ny * size + nx) * 4 + 3] === 0) {
            nearTrans = true;
            break;
          }
        }
      }

      if (nearTrans) {
        const r = d[idx];
        const g = d[idx + 1];
        const b = d[idx + 2];
        if (g > 105 && Math.max(r, b) < 80) {
          d[idx + 3] = 0;
        } else if (g > Math.max(r, b) + 8) {
          d[idx + 1] = Math.max(r, b);
        }
      }
    }
  }

  octx.putImageData(imgData, 0, 0);
  return off;
}

export function preloadPortraits() {
  for (const [key, url] of Object.entries(PORTRAIT_SOURCES)) {
    const img = new Image();
    img.onload = () => {
      processedPortraits[key] = processChromaKeyPortrait(img);
    };
    img.src = url;
  }
}

export function drawTile(ctx, tileId, x, y, tick, isCursed, variant = 0) {
  const px = x * TILE_SIZE;
  const py = y * TILE_SIZE;

  switch (tileId) {
    case 0: // Pitch Void
      ctx.fillStyle = '#030304';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      break;

    case 1: // Gallery parquet wood (muted Ib museum palette)
      ctx.fillStyle = '#9c8669';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = '#8b7559';
      ctx.fillRect(px, py + 15, TILE_SIZE, 1);
      ctx.fillRect(px + 15, py, 1, 15);
      ctx.fillRect(px + 7, py + 16, 1, 16);
      ctx.fillStyle = 'rgba(0,0,0,0.06)';
      if (variant) ctx.fillRect(px + 2, py + 2, 12, 12);
      break;

    case 2: // Cursed Dark Slate & Tong Lau Mosaic Floor
      ctx.fillStyle = '#181c1c';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = '#202626';
      ctx.fillRect(px + 1, py + 1, 14, 14);
      ctx.fillRect(px + 17, py + 17, 14, 14);
      ctx.fillStyle = '#14201f';
      ctx.fillRect(px + 17, py + 1, 14, 14);
      ctx.fillRect(px + 1, py + 17, 14, 14);
      if ((x * 7 + y * 13) % 11 === 0) {
        ctx.fillStyle = 'rgba(130, 14, 24, 0.35)';
        ctx.fillRect(px + 12, py + 14, 7, 5);
        ctx.fillRect(px + 14, py + 12, 4, 8);
      }
      break;

    case 3: // Red bridal carpet (desaturated horror crimson)
      ctx.fillStyle = isCursed ? '#3d0c12' : '#6e1922';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = isCursed ? '#59141d' : '#8f242f';
      ctx.fillRect(px + 3, py, TILE_SIZE - 6, TILE_SIZE);
      ctx.fillStyle = isCursed ? '#8a7351' : '#bfa16b';
      ctx.fillRect(px + 2, py, 1, TILE_SIZE);
      ctx.fillRect(px + TILE_SIZE - 3, py, 1, TILE_SIZE);
      break;

    case 4: // Normal Gallery Wall
      ctx.fillStyle = '#b8b2a6';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = '#979186';
      ctx.fillRect(px, py + 22, TILE_SIZE, 10);
      ctx.fillStyle = '#5e5951';
      ctx.fillRect(px, py + 21, TILE_SIZE, 2);
      ctx.fillRect(px, py + 31, TILE_SIZE, 1);
      break;

    case 5: // Cursed Ib-Style Dark Textured Museum Wall
      ctx.fillStyle = '#202625';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      // Subtle pixel noise texture matching screenshot wall
      ctx.fillStyle = '#272f2e';
      ctx.fillRect(px + 2, py + 3, 6, 4);
      ctx.fillRect(px + 18, py + 8, 8, 5);
      ctx.fillRect(px + 8, py + 14, 7, 4);
      // Wainscoting & dark trim
      ctx.fillStyle = '#141919';
      ctx.fillRect(px, py + 22, TILE_SIZE, 10);
      ctx.fillStyle = '#384240';
      ctx.fillRect(px, py + 21, TILE_SIZE, 1);
      ctx.fillStyle = '#090b0b';
      ctx.fillRect(px, py + 30, TILE_SIZE, 2);
      break;

    case 6: // Locked Mahogany Door
      drawTile(ctx, isCursed ? 5 : 4, x, y, tick, isCursed);
      ctx.fillStyle = '#3b1c17';
      ctx.fillRect(px + 4, py + 2, 24, 30);
      ctx.strokeStyle = '#7a6849';
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 6, py + 4, 20, 26);
      ctx.fillStyle = '#b59b67';
      ctx.fillRect(px + 21, py + 16, 3, 3);
      break;

    case 7: // Open Passage / Portal
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#060707';
      ctx.fillRect(px + 4, py + 2, 24, 28);
      ctx.strokeStyle = isCursed ? '#7d2028' : '#696256';
      ctx.strokeRect(px + 4, py + 2, 24, 28);
      ctx.fillStyle = `rgba(205, 190, 150, ${0.35 + 0.3 * Math.sin(tick * 0.08)})`;
      ctx.fillRect(px + 14, py + 14, 4, 4);
      break;

    case 8: // Display Case / Pedestal
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#121515';
      ctx.fillRect(px + 4, py + 10, 24, 19);
      ctx.fillStyle = '#332822';
      ctx.fillRect(px + 5, py + 11, 22, 16);
      ctx.fillStyle = isCursed ? 'rgba(160, 45, 55, 0.3)' : 'rgba(170, 205, 205, 0.28)';
      ctx.fillRect(px + 5, py + 4, 22, 13);
      ctx.strokeStyle = '#7d7564';
      ctx.strokeRect(px + 5, py + 4, 22, 13);
      ctx.fillStyle = '#d4b872';
      ctx.fillRect(px + 14, py + 8, 4, 5);
      break;

    case 9: // Framed Painting on Wall
      drawTile(ctx, isCursed ? 5 : 4, x, y, tick, isCursed);
      ctx.fillStyle = '#111212';
      ctx.fillRect(px + 2, py + 2, 28, 24);
      ctx.fillStyle = '#6e5835';
      ctx.fillRect(px + 3, py + 3, 26, 22);
      ctx.fillStyle = isCursed ? '#2b090e' : '#3d1c20';
      ctx.fillRect(px + 5, py + 5, 22, 18);
      ctx.fillStyle = '#a8222e';
      ctx.fillRect(px + 13, py + 12, 6, 9);
      ctx.fillStyle = '#dfd0c5';
      ctx.fillRect(px + 14, py + 7, 4, 4);
      break;

    case 10: // Glowing Red Lantern Pillar
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#171113';
      ctx.fillRect(px + 12, py + 16, 8, 14);
      const glow = 0.72 + 0.24 * Math.sin(tick * 0.1 + x);
      ctx.fillStyle = `rgba(186, 30, 40, ${glow})`;
      ctx.beginPath();
      ctx.ellipse(px + 16, py + 11, 8, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#bfa165';
      ctx.fillRect(px + 12, py + 2, 8, 2);
      ctx.fillRect(px + 12, py + 19, 8, 2);
      break;

    case 11: // Bridal Sedan Chair (大紅花轎)
      drawTile(ctx, isCursed ? 2 : 3, x, y, tick, isCursed);
      ctx.fillStyle = '#12080a';
      ctx.fillRect(px + 2, py + 3, 28, 26);
      ctx.fillStyle = '#631119';
      ctx.fillRect(px + 3, py + 4, 26, 24);
      ctx.fillStyle = '#991b27';
      ctx.fillRect(px + 5, py + 6, 22, 18);
      ctx.fillStyle = '#bfa165';
      ctx.fillRect(px + 2, py + 3, 28, 3);
      ctx.fillStyle = '#140608';
      ctx.fillRect(px + 11, py + 12, 10, 8);
      break;

    case 12: // Pomelo Leaf Water Basin (淨水盤 - Heals HP)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#101212';
      ctx.beginPath();
      ctx.arc(px + 16, py + 17, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4c413b';
      ctx.beginPath();
      ctx.arc(px + 16, py + 17, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#388785';
      ctx.beginPath();
      ctx.arc(px + 16, py + 16, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#90d6d2';
      ctx.fillRect(px + 13 + Math.sin(tick * 0.08) * 2, py + 14, 3, 2);
      break;

    case 13: // Ancestral Altar (神檯)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#120b0a';
      ctx.fillRect(px + 1, py + 7, 30, 24);
      ctx.fillStyle = '#3d1915';
      ctx.fillRect(px + 2, py + 8, 28, 22);
      ctx.fillStyle = '#1f0c0a';
      ctx.fillRect(px + 12, py + 3, 8, 12);
      ctx.fillStyle = '#c42b37';
      ctx.fillRect(px + 5, py + 8, 3, 7);
      ctx.fillRect(px + 24, py + 8, 3, 7);
      ctx.fillStyle = '#f2c864';
      ctx.fillRect(px + 6, py + 5 + (tick % 4 === 0 ? 1 : 0), 2, 3);
      ctx.fillRect(px + 25, py + 5 + (tick % 5 === 0 ? 1 : 0), 2, 3);
      break;

    case 14: // Camphorwood Chest (樟木箱)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#140c0a';
      ctx.fillRect(px + 3, py + 8, 26, 20);
      ctx.fillStyle = '#4f261b';
      ctx.fillRect(px + 4, py + 9, 24, 18);
      ctx.strokeStyle = '#9c8353';
      ctx.strokeRect(px + 4, py + 9, 24, 18);
      ctx.fillStyle = '#bfa165';
      ctx.fillRect(px + 14, py + 16, 4, 5);
      break;

    case 15: // Octagonal Bronze Mirror (八角照妖鏡)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#3d2a1c';
      ctx.fillRect(px + 10, py + 22, 12, 7);
      ctx.fillStyle = '#9e8242';
      ctx.beginPath();
      ctx.arc(px + 16, py + 13, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#75918f';
      ctx.beginPath();
      ctx.arc(px + 16, py + 13, 7, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 16: // Paper Offering Doll / Effigy (紙紮公仔)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = variant === 1 ? '#8c1a24' : '#283f54';
      ctx.fillRect(px + 10, py + 14, 12, 14);
      ctx.fillStyle = '#dfd9d0';
      ctx.beginPath();
      ctx.arc(px + 16, py + 9, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c42b37';
      ctx.fillRect(px + 12, py + 10, 2, 2);
      ctx.fillRect(px + 18, py + 10, 2, 2);
      ctx.fillStyle = '#111';
      ctx.fillRect(px + 13, py + 7, 2, 2);
      ctx.fillRect(px + 17, py + 7, 2, 2);
      break;

    case 17: // Grandfather Clock (老爺鐘)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#120b09';
      ctx.fillRect(px + 6, py + 1, 20, 30);
      ctx.fillStyle = '#361d15';
      ctx.fillRect(px + 7, py + 2, 18, 28);
      ctx.fillStyle = '#d6ccb8';
      ctx.beginPath();
      ctx.arc(px + 16, py + 10, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111';
      ctx.fillRect(px + 15, py + 7, 2, 4);
      ctx.fillStyle = '#bfa165';
      ctx.fillRect(px + 15, py + 19, 2, 7);
      break;

    case 18: // Banquet Table (喜宴桌)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#63151d';
      ctx.fillRect(px + 3, py + 5, 26, 22);
      ctx.strokeStyle = '#9e8554';
      ctx.strokeRect(px + 4, py + 6, 24, 20);
      ctx.fillStyle = '#dfd6c5';
      ctx.fillRect(px + 9, py + 11, 4, 4);
      ctx.fillRect(px + 19, py + 16, 4, 4);
      break;

    case 19: // Sealed Exit Door with Talisman
      drawTile(ctx, isCursed ? 5 : 4, x, y, tick, isCursed);
      ctx.fillStyle = '#331410';
      ctx.fillRect(px + 4, py + 2, 24, 30);
      ctx.fillStyle = '#d9bc57';
      ctx.fillRect(px + 12, py + 5, 8, 20);
      ctx.fillStyle = '#9e1924';
      ctx.fillRect(px + 14, py + 8, 4, 14);
      break;

    case 20: // Red Thread Knot Pillar (同心紅結)
      drawTile(ctx, 2, x, y, tick, true);
      ctx.fillStyle = '#211114';
      ctx.fillRect(px + 10, py + 8, 12, 22);
      ctx.strokeStyle = '#cc2332';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px + 16, py + 12, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#e03e4b';
      ctx.fillRect(px + 14, py + 10, 4, 4);
      break;

    default:
      ctx.fillStyle = '#080909';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
  }
}

export function drawCharacter(ctx, id, px, py, dir = 'down', frame = 0) {
  const bob = frame % 2 === 1 ? -1 : 0;
  ctx.save();
  ctx.translate(px, py + bob);

  // Soft shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.beginPath();
  ctx.ellipse(16, 28, 8.5, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const drawOutlinedBox = (x, y, w, h, fill, outline = '#120e12') => {
    ctx.fillStyle = outline;
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  };

  if (id === 'ching') {
    const step = frame % 4 === 1 ? -1 : frame % 4 === 3 ? 1 : 0;
    ctx.fillStyle = '#1b1a1f';
    ctx.fillRect(11, 22 + (step > 0 ? 1 : 0), 4, 6);
    ctx.fillRect(17, 22 + (step < 0 ? 1 : 0), 4, 6);
    drawOutlinedBox(9, 17, 14, 6, '#26303b');
    drawOutlinedBox(9, 11, 14, 7, '#5c2631');
    ctx.fillStyle = '#c42b37';
    ctx.fillRect(14, 12, 4, 3);
    drawOutlinedBox(10, 3, 12, 10, '#edd3c2');
    ctx.fillStyle = '#1a151a';
    ctx.fillRect(9, 1, 14, 5);
    if (dir === 'up') {
      ctx.fillRect(9, 2, 14, 11);
    } else {
      ctx.fillRect(9, 4, 2, 8);
      ctx.fillRect(21, 4, 2, 8);
      ctx.fillStyle = '#151014';
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      ctx.fillRect(12 + ex, 8, 2, 2);
      ctx.fillRect(18 + ex, 8, 2, 2);
    }
  } else if (id === 'ming') {
    ctx.fillStyle = '#18191e';
    ctx.fillRect(11, 22, 4, 7);
    ctx.fillRect(17, 22, 4, 7);
    drawOutlinedBox(8, 11, 16, 12, '#7d735d');
    ctx.fillStyle = '#474f45';
    ctx.fillRect(14, 11, 4, 7);
    drawOutlinedBox(10, 2, 12, 10, '#dfd0c3');
    ctx.fillStyle = '#1b1a1c';
    ctx.fillRect(9, 1, 14, 4);
    if (dir === 'up') {
      ctx.fillRect(9, 2, 14, 9);
    } else {
      ctx.fillStyle = '#263038';
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      ctx.fillRect(11 + ex, 6, 4, 3);
      ctx.fillRect(17 + ex, 6, 4, 3);
      ctx.fillStyle = '#9db5b5';
      ctx.fillRect(12 + ex, 7, 2, 1);
      ctx.fillRect(18 + ex, 7, 2, 1);
    }
  } else if (id === 'yuet') {
    drawOutlinedBox(9, 12, 14, 15, '#7a1620');
    ctx.fillStyle = '#bfa165';
    ctx.fillRect(15, 13, 2, 13);
    ctx.fillRect(9, 25, 14, 2);
    drawOutlinedBox(10, 3, 12, 10, '#efe1db');
    ctx.fillStyle = '#120b0e';
    ctx.fillRect(9, 2, 14, 4);
    ctx.fillRect(7, 3, 3, 4);
    ctx.fillRect(22, 3, 3, 4);
    ctx.fillStyle = '#c42b37';
    ctx.fillRect(7, 2, 2, 2);
    ctx.fillRect(23, 2, 2, 2);
    if (dir === 'up') {
      ctx.fillRect(9, 3, 14, 10);
    } else {
      ctx.fillStyle = '#1e090c';
      ctx.fillRect(12, 7, 2, 2);
      ctx.fillRect(18, 7, 2, 2);
      ctx.fillStyle = '#b8252e';
      ctx.fillRect(15, 10, 2, 1);
    }
  } else if (id === 'npc_staff') {
    drawOutlinedBox(9, 12, 14, 15, '#252b30');
    drawOutlinedBox(10, 3, 12, 10, '#ead0be');
    ctx.fillStyle = '#222';
    ctx.fillRect(10, 2, 12, 4);
    ctx.fillRect(12, 7, 2, 2);
    ctx.fillRect(18, 7, 2, 2);
  } else if (id === 'enemy_doll') {
    drawOutlinedBox(10, 13, 12, 14, '#dcd5ca');
    ctx.fillStyle = '#991b27';
    ctx.fillRect(12, 14, 8, 12);
    ctx.fillStyle = '#120b0d';
    ctx.beginPath();
    ctx.arc(16, 8, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ebe4dc';
    ctx.beginPath();
    ctx.arc(16, 8, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cf2b38';
    ctx.fillRect(11, 9, 2, 2);
    ctx.fillRect(19, 9, 2, 2);
    ctx.fillStyle = '#120508';
    ctx.fillRect(13, 6, 2, 3);
    ctx.fillRect(17, 6, 2, 3);
  } else if (id === 'enemy_bride' || id === 'enemy_yuet') {
    const floatY = Math.sin(Date.now() * 0.008) * 3;
    ctx.translate(0, floatY);
    ctx.fillStyle = 'rgba(135, 18, 28, 0.92)';
    ctx.beginPath();
    ctx.moveTo(16, 8);
    ctx.lineTo(5, 29);
    ctx.lineTo(27, 29);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#10080a';
    ctx.fillRect(9, 2, 14, 13);
    ctx.fillStyle = '#e8d7d2';
    ctx.fillRect(12, 4, 8, 7);
    ctx.fillStyle = '#eb1e32';
    ctx.fillRect(13, 7, 2, 2);
    ctx.fillRect(17, 7, 2, 2);
  }

  ctx.restore();
}

export function drawFlowerHP(canvas, hp, maxHp = 5) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2;

  ctx.strokeStyle = '#4e7552';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 4);
  ctx.lineTo(cx, h - 3);
  ctx.stroke();

  for (let i = 0; i < maxHp; i++) {
    const angle = (i * (Math.PI * 2)) / maxHp - Math.PI / 2;
    const px = cx + Math.cos(angle) * 9;
    const py = cy + Math.sin(angle) * 9 - 2;
    ctx.beginPath();
    ctx.arc(px, py, 6.2, 0, Math.PI * 2);
    if (i < hp) {
      ctx.fillStyle = '#c92634';
      ctx.fill();
      ctx.strokeStyle = '#f08a93';
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(40, 22, 25, 0.45)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(110, 65, 72, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  ctx.fillStyle = hp > 0 ? '#e8c468' : '#555';
  ctx.beginPath();
  ctx.arc(cx, cy - 2, 3.8, 0, Math.PI * 2);
  ctx.fill();
}

export function drawPortrait(canvas, speaker, mood = 'normal') {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const key = speaker === 'yuet' && mood === 'creepy' ? 'yuet_creepy' : speaker;
  const cached = processedPortraits[key];

  if (cached) {
    ctx.imageSmoothingEnabled = false;
    // Draw bottom-aligned bust portrait so shoulders sit cleanly against bottom edge
    const drawSize = 176;
    const dx = Math.round((w - drawSize) / 2);
    const dy = h - drawSize;
    ctx.drawImage(cached, dx, dy, drawSize, drawSize);
    return;
  }

  // Fallback if image is still loading asynchronously
  const img = new Image();
  img.onload = () => {
    processedPortraits[key] = processChromaKeyPortrait(img);
    drawPortrait(canvas, speaker, mood);
  };
  if (PORTRAIT_SOURCES[key]) {
    img.src = PORTRAIT_SOURCES[key];
  }
}
