// Sprite, tile, prop, flower-HP, and Ib-style pixel bust portrait renderer
import {
  TILE_SIZE,
  getTileBitmap,
  getPropBitmap,
  getCenterpiecePaintingBitmap,
  getCharacterBitmap
} from './pixelart.js';

export { TILE_SIZE };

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

export function drawTile(ctx, tileId, x, y, tick, isCursed, variant = 0, wideMode = null) {
  const bmp = getTileBitmap(tileId, isCursed, variant);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(bmp, x * TILE_SIZE, y * TILE_SIZE);

  // Wall paintings (tile 9) render directly onto the wall layer
  if (tileId === 9) {
    if (wideMode === 'right') {
      const mural = getCenterpiecePaintingBitmap(isCursed);
      ctx.drawImage(mural, (x - 1) * TILE_SIZE, y * TILE_SIZE);
    } else if (wideMode !== 'left') {
      const prop = getPropBitmap(9, tick, isCursed);
      ctx.drawImage(prop, x * TILE_SIZE, y * TILE_SIZE);
    }
  }
}

export function drawProp(ctx, tileId, x, y, tick, isCursed) {
  const prop = getPropBitmap(tileId, tick, isCursed);
  if (!prop) return;
  ctx.imageSmoothingEnabled = false;
  const dx = x * TILE_SIZE + Math.round((TILE_SIZE - prop.width) / 2);
  const dy = (y + 1) * TILE_SIZE - prop.height;
  ctx.drawImage(prop, dx, dy);
}

export function drawCharacter(ctx, id, px, py, dir = 'down', frame = 0) {
  const bmp = getCharacterBitmap(id, dir, frame);
  ctx.imageSmoothingEnabled = false;
  // Character sprites are 32x44; align feet to (px, py + 32)
  let floatY = 0;
  if (id === 'enemy_bride' || id === 'enemy_yuet') {
    floatY = Math.round(Math.sin(Date.now() * 0.008) * 2.5);
  }
  ctx.drawImage(bmp, Math.round(px), Math.round(py + TILE_SIZE - bmp.height + floatY));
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
    const drawSize = 176;
    const dx = Math.round((w - drawSize) / 2);
    const dy = h - drawSize;
    ctx.drawImage(cached, dx, dy, drawSize, drawSize);
    return;
  }

  const img = new Image();
  img.onload = () => {
    processedPortraits[key] = processChromaKeyPortrait(img);
    drawPortrait(canvas, speaker, mood);
  };
  if (PORTRAIT_SOURCES[key]) {
    img.src = PORTRAIT_SOURCES[key];
  }
}
