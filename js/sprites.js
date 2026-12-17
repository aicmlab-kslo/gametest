// Procedural Canvas 2D sprite, tile, painting, flower-HP, and portrait renderer

export const TILE_SIZE = 32;

// Tile IDs:
// 0: Dark void
// 1: Gallery parquet wood floor (normal)
// 2: Tong Lau mosaic floor (cursed)
// 3: Red bridal carpet
// 4: Wall (gallery white/beige)
// 5: Wall (cursed dark Tong Lau brick/wood)
// 6: Locked Door
// 7: Open Door / Stairs
// 8: Display Pedestal / Exhibit
// 9: Framed Painting on Wall
// 10: Red Lantern Pillar
// 11: Bridal Sedan Chair (花轎)
// 12: Pomelo Water Basin (淨水盤 - Heal!)
// 13: Ancestral Altar (神檯)
// 14: Camphorwood Chest (樟木箱)
// 15: Octagonal Bronze Mirror (照妖鏡)
// 16: Paper Offering Doll / Effigy (紙紮人)
// 17: Grandfather Clock (老爺鐘)
// 18: Banquet / Mahjong Table (喜宴桌)
// 19: Sealed Door with Red Talisman (封條門)
// 20: Red Thread Knot Pillar (同心紅結)

export function drawTile(ctx, tileId, x, y, tick, isCursed, variant = 0) {
  const px = x * TILE_SIZE;
  const py = y * TILE_SIZE;

  switch (tileId) {
    case 0: // Void
      ctx.fillStyle = '#050204';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      break;

    case 1: // Gallery parquet wood
      ctx.fillStyle = '#c8aa82';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = '#b9996f';
      ctx.fillRect(px, py + 15, TILE_SIZE, 1);
      ctx.fillRect(px + 15, py, 1, 15);
      ctx.fillRect(px + 7, py + 16, 1, 16);
      break;

    case 2: // HK Tong Lau vintage mosaic tile (花階磚)
      ctx.fillStyle = '#241a1d';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = '#36272a';
      ctx.fillRect(px + 2, py + 2, 13, 13);
      ctx.fillRect(px + 17, py + 17, 13, 13);
      ctx.fillStyle = '#1e3531';
      ctx.fillRect(px + 17, py + 2, 13, 13);
      ctx.fillRect(px + 2, py + 17, 13, 13);
      // subtle crimson stain on some tiles
      if ((x * 7 + y * 13) % 11 === 0) {
        ctx.fillStyle = 'rgba(130, 12, 22, 0.35)';
        ctx.beginPath();
        ctx.arc(px + 16, py + 16, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      break;

    case 3: // Red bridal carpet
      ctx.fillStyle = isCursed ? '#5b0e16' : '#8e1b26';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = isCursed ? '#7d1b24' : '#b8323e';
      ctx.fillRect(px + 3, py, TILE_SIZE - 6, TILE_SIZE);
      ctx.fillStyle = '#d9b26f';
      ctx.fillRect(px + 2, py, 1, TILE_SIZE);
      ctx.fillRect(px + TILE_SIZE - 3, py, 1, TILE_SIZE);
      break;

    case 4: // Normal Gallery Wall
      ctx.fillStyle = '#dfd6c7';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = '#b9ae9b';
      ctx.fillRect(px, py + 24, TILE_SIZE, 8);
      ctx.fillStyle = '#8b7a64';
      ctx.fillRect(px, py + 23, TILE_SIZE, 2);
      break;

    case 5: // Cursed Tong Lau Dark Wall
      ctx.fillStyle = '#211116';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = '#331921';
      ctx.fillRect(px + 1, py + 1, 14, 10);
      ctx.fillRect(px + 17, py + 1, 14, 10);
      ctx.fillRect(px + 8, py + 13, 15, 10);
      ctx.fillStyle = '#14080b';
      ctx.fillRect(px, py + 24, TILE_SIZE, 8);
      break;

    case 6: // Locked / Closed Mahogany Door
      drawTile(ctx, isCursed ? 5 : 4, x, y, tick, isCursed);
      ctx.fillStyle = '#471b14';
      ctx.fillRect(px + 4, py + 2, 24, 30);
      ctx.strokeStyle = '#d9b26f';
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 6, py + 4, 20, 26);
      ctx.fillStyle = '#d9b26f';
      ctx.fillRect(px + 21, py + 16, 3, 3);
      break;

    case 7: // Open Passage / Portal
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#090306';
      ctx.fillRect(px + 4, py + 2, 24, 28);
      ctx.strokeStyle = isCursed ? '#a8202c' : '#8b7a64';
      ctx.strokeRect(px + 4, py + 2, 24, 28);
      // subtle glow arrow
      ctx.fillStyle = `rgba(217, 178, 111, ${0.4 + 0.3 * Math.sin(tick * 0.08)})`;
      ctx.fillRect(px + 14, py + 14, 4, 4);
      break;

    case 8: // Display Case / Pedestal
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#4a2e22';
      ctx.fillRect(px + 4, py + 10, 24, 18);
      ctx.fillStyle = isCursed ? 'rgba(180, 40, 60, 0.35)' : 'rgba(180, 230, 240, 0.35)';
      ctx.fillRect(px + 5, py + 4, 22, 14);
      ctx.strokeStyle = '#d9b26f';
      ctx.strokeRect(px + 5, py + 4, 22, 14);
      // Small artifact glint
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(px + 14, py + 9, 4, 5);
      break;

    case 9: // Framed Painting on Wall
      drawTile(ctx, isCursed ? 5 : 4, x, y, tick, isCursed);
      ctx.fillStyle = '#8b6832';
      ctx.fillRect(px + 3, py + 3, 26, 22);
      ctx.fillStyle = isCursed ? '#3d0911' : '#572226';
      ctx.fillRect(px + 5, py + 5, 22, 18);
      // Tiny bride / silhouette inside frame
      ctx.fillStyle = '#d92b3a';
      ctx.fillRect(px + 13, py + 12, 6, 9);
      ctx.fillStyle = '#f2d9c9';
      ctx.fillRect(px + 14, py + 7, 4, 4);
      break;

    case 10: // Glowing Red Lantern Pillar
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#2b1215';
      ctx.fillRect(px + 12, py + 16, 8, 14);
      const glow = 0.75 + 0.25 * Math.sin(tick * 0.1 + x);
      ctx.fillStyle = `rgba(220, 35, 45, ${glow})`;
      ctx.beginPath();
      ctx.ellipse(px + 16, py + 11, 8, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(px + 12, py + 2, 8, 2);
      ctx.fillRect(px + 12, py + 19, 8, 2);
      break;

    case 11: // Bridal Sedan Chair (大紅花轎)
      drawTile(ctx, isCursed ? 2 : 3, x, y, tick, isCursed);
      ctx.fillStyle = '#730f18';
      ctx.fillRect(px + 3, py + 4, 26, 24);
      ctx.fillStyle = '#b81d2a';
      ctx.fillRect(px + 5, py + 6, 22, 18);
      ctx.fillStyle = '#d9b26f';
      ctx.fillRect(px + 2, py + 3, 28, 3);
      ctx.fillRect(px + 13, py + 11, 6, 8);
      ctx.fillStyle = '#190609';
      ctx.fillRect(px + 11, py + 12, 10, 8);
      break;

    case 12: // Pomelo Leaf Water Basin (淨水盤 - Heals HP)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#5c493e';
      ctx.beginPath();
      ctx.arc(px + 16, py + 17, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#48a9a6';
      ctx.beginPath();
      ctx.arc(px + 16, py + 16, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9be8e4';
      ctx.fillRect(px + 13 + Math.sin(tick * 0.08) * 2, py + 14, 3, 2);
      break;

    case 13: // Ancestral Altar (神檯)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#4a1b16';
      ctx.fillRect(px + 2, py + 8, 28, 22);
      ctx.fillStyle = '#290d0a';
      ctx.fillRect(px + 12, py + 3, 8, 12);
      // Red candle flames
      ctx.fillStyle = '#e63946';
      ctx.fillRect(px + 5, py + 8, 3, 7);
      ctx.fillRect(px + 24, py + 8, 3, 7);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(px + 6, py + 5 + (tick % 4 === 0 ? 1 : 0), 2, 3);
      ctx.fillRect(px + 25, py + 5 + (tick % 5 === 0 ? 1 : 0), 2, 3);
      break;

    case 14: // Camphorwood Chest (樟木箱)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#5c2a1b';
      ctx.fillRect(px + 4, py + 9, 24, 18);
      ctx.strokeStyle = '#d9b26f';
      ctx.strokeRect(px + 4, py + 9, 24, 18);
      ctx.fillStyle = '#d9b26f';
      ctx.fillRect(px + 14, py + 16, 4, 5);
      break;

    case 15: // Octagonal Bronze Mirror (八角照妖鏡)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#543822';
      ctx.fillRect(px + 10, py + 22, 12, 7);
      ctx.fillStyle = '#c9a14a';
      ctx.beginPath();
      ctx.arc(px + 16, py + 13, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8aa8a6';
      ctx.beginPath();
      ctx.arc(px + 16, py + 13, 7, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 16: // Paper Offering Doll / Effigy (紙紮公仔)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      // Blue/red paper robe
      ctx.fillStyle = variant === 1 ? '#b81d2a' : '#2d4d6b';
      ctx.fillRect(px + 10, py + 14, 12, 14);
      // Pale paper head + red cheeks
      ctx.fillStyle = '#f2ede4';
      ctx.beginPath();
      ctx.arc(px + 16, py + 9, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e63946';
      ctx.fillRect(px + 12, py + 10, 2, 2);
      ctx.fillRect(px + 18, py + 10, 2, 2);
      ctx.fillStyle = '#111';
      ctx.fillRect(px + 13, py + 7, 2, 2);
      ctx.fillRect(px + 17, py + 7, 2, 2);
      break;

    case 17: // Grandfather Clock (老爺鐘)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#3b1e14';
      ctx.fillRect(px + 7, py + 2, 18, 28);
      ctx.fillStyle = '#e9dec7';
      ctx.beginPath();
      ctx.arc(px + 16, py + 10, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111';
      ctx.fillRect(px + 15, py + 7, 2, 4);
      ctx.fillStyle = '#d9b26f';
      ctx.fillRect(px + 15, py + 19, 2, 7);
      break;

    case 18: // Banquet / Mahjong Table (喜宴桌)
      drawTile(ctx, isCursed ? 2 : 1, x, y, tick, isCursed);
      ctx.fillStyle = '#7c1721';
      ctx.fillRect(px + 3, py + 5, 26, 22);
      ctx.strokeStyle = '#d9b26f';
      ctx.strokeRect(px + 4, py + 6, 24, 20);
      // Small tea cups
      ctx.fillStyle = '#f5ebd6';
      ctx.fillRect(px + 9, py + 11, 4, 4);
      ctx.fillRect(px + 19, py + 16, 4, 4);
      break;

    case 19: // Sealed Exit Door with Talisman
      drawTile(ctx, isCursed ? 5 : 4, x, y, tick, isCursed);
      ctx.fillStyle = '#3d1510';
      ctx.fillRect(px + 4, py + 2, 24, 30);
      // Yellow/red paper talisman seal
      ctx.fillStyle = '#f4d35e';
      ctx.fillRect(px + 12, py + 5, 8, 20);
      ctx.fillStyle = '#b81d2a';
      ctx.fillRect(px + 14, py + 8, 4, 14);
      break;

    case 20: // Red Thread Knot Pillar (同心紅結)
      drawTile(ctx, 2, x, y, tick, true);
      ctx.fillStyle = '#2d1216';
      ctx.fillRect(px + 10, py + 8, 12, 22);
      ctx.strokeStyle = '#ff2a3c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px + 16, py + 12, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ff4d5a';
      ctx.fillRect(px + 14, py + 10, 4, 4);
      break;

    default:
      ctx.fillStyle = '#111';
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
  }
}

export function drawCharacter(ctx, id, px, py, dir = 'down', frame = 0) {
  const bob = frame % 2 === 1 ? -1 : 0;
  ctx.save();
  ctx.translate(px, py + bob);

  // Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(16, 28, 9, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (id === 'ching') {
    // Ah Ching: dark cardigan, skirt, bob hair, red ribbon
    // Legs
    ctx.fillStyle = '#222';
    const step = frame % 4 === 1 ? -2 : frame % 4 === 3 ? 2 : 0;
    ctx.fillRect(11, 22 + (step > 0 ? 1 : 0), 4, 6);
    ctx.fillRect(17, 22 + (step < 0 ? 1 : 0), 4, 6);
    // Skirt & Cardigan
    ctx.fillStyle = '#2f3e4e';
    ctx.fillRect(9, 17, 14, 6);
    ctx.fillStyle = '#482834';
    ctx.fillRect(9, 11, 14, 7);
    // Red ribbon
    ctx.fillStyle = '#e63946';
    ctx.fillRect(14, 12, 4, 3);
    // Head
    ctx.fillStyle = '#f6dccb';
    ctx.fillRect(10, 3, 12, 10);
    // Hair
    ctx.fillStyle = '#1d161b';
    ctx.fillRect(9, 2, 14, 5);
    if (dir === 'up') {
      ctx.fillRect(9, 2, 14, 11);
    } else {
      ctx.fillRect(9, 4, 2, 8);
      ctx.fillRect(21, 4, 2, 8);
      // Eyes
      ctx.fillStyle = '#1a1115';
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      ctx.fillRect(12 + ex, 8, 2, 2);
      ctx.fillRect(18 + ex, 8, 2, 2);
    }
  } else if (id === 'ming') {
    // Chow Ming: Khaki trench coat, dark slacks, glasses
    ctx.fillStyle = '#1c1d24';
    ctx.fillRect(11, 22, 4, 7);
    ctx.fillRect(17, 22, 4, 7);
    ctx.fillStyle = '#8b7355'; // tweed/khaki coat
    ctx.fillRect(8, 11, 16, 12);
    ctx.fillStyle = '#ded5c5';
    ctx.fillRect(14, 11, 4, 5);
    ctx.fillStyle = '#edd0bd';
    ctx.fillRect(10, 2, 12, 10);
    ctx.fillStyle = '#241c1a';
    ctx.fillRect(9, 1, 14, 4);
    if (dir === 'up') {
      ctx.fillRect(9, 2, 14, 9);
    } else {
      ctx.fillStyle = '#2c3e50';
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      ctx.fillRect(11 + ex, 6, 4, 3);
      ctx.fillRect(17 + ex, 6, 4, 3);
      ctx.fillStyle = '#a8dadc';
      ctx.fillRect(12 + ex, 7, 2, 1);
      ctx.fillRect(18 + ex, 7, 2, 1);
    }
  } else if (id === 'yuet') {
    // Yuet: Red embroidered Kwa / Cheongsam, twin buns or hairpins
    ctx.fillStyle = '#9e1724';
    ctx.fillRect(9, 12, 14, 15);
    ctx.fillStyle = '#d9b26f'; // gold trim
    ctx.fillRect(15, 13, 2, 13);
    ctx.fillRect(9, 25, 14, 2);
    ctx.fillStyle = '#f8e3d8';
    ctx.fillRect(10, 3, 12, 10);
    ctx.fillStyle = '#140c10';
    ctx.fillRect(9, 2, 14, 4);
    // Hair buns + red ornaments
    ctx.fillRect(7, 3, 3, 4);
    ctx.fillRect(22, 3, 3, 4);
    ctx.fillStyle = '#e63946';
    ctx.fillRect(7, 2, 2, 2);
    ctx.fillRect(23, 2, 2, 2);
    if (dir === 'up') {
      ctx.fillRect(9, 3, 14, 10);
    } else {
      ctx.fillStyle = '#2b090e';
      ctx.fillRect(12, 7, 2, 2);
      ctx.fillRect(18, 7, 2, 2);
      ctx.fillStyle = '#d62828';
      ctx.fillRect(15, 10, 2, 1);
    }
  } else if (id === 'npc_staff') {
    ctx.fillStyle = '#222831';
    ctx.fillRect(9, 12, 14, 15);
    ctx.fillStyle = '#f2d3be';
    ctx.fillRect(10, 3, 12, 10);
    ctx.fillStyle = '#222';
    ctx.fillRect(10, 2, 12, 4);
    ctx.fillRect(12, 7, 2, 2);
    ctx.fillRect(18, 7, 2, 2);
  } else if (id === 'enemy_doll') {
    // Creepy Paper Bride / Doll Enemy
    ctx.fillStyle = '#e8e0d5';
    ctx.fillRect(10, 13, 12, 14);
    ctx.fillStyle = '#b81d2a';
    ctx.fillRect(12, 14, 8, 12);
    ctx.fillStyle = '#f5efe6';
    ctx.beginPath();
    ctx.arc(16, 8, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e63946';
    ctx.fillRect(11, 9, 2, 2);
    ctx.fillRect(19, 9, 2, 2);
    // hollow eyes
    ctx.fillStyle = '#120508';
    ctx.fillRect(13, 6, 2, 3);
    ctx.fillRect(17, 6, 2, 3);
  } else if (id === 'enemy_bride' || id === 'enemy_yuet') {
    // Floating Red Bride Spirit
    const floatY = Math.sin(Date.now() * 0.008) * 3;
    ctx.translate(0, floatY);
    ctx.fillStyle = 'rgba(184, 29, 42, 0.9)';
    ctx.beginPath();
    ctx.moveTo(16, 8);
    ctx.lineTo(5, 29);
    ctx.lineTo(27, 29);
    ctx.closePath();
    ctx.fill();
    // Long black hair & veiled face
    ctx.fillStyle = '#12080b';
    ctx.fillRect(9, 2, 14, 13);
    ctx.fillStyle = '#f4d9d0';
    ctx.fillRect(12, 4, 8, 7);
    ctx.fillStyle = '#ff1e38';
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

  // Stem
  ctx.strokeStyle = '#4e7a51';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 4);
  ctx.lineTo(cx, h - 3);
  ctx.stroke();

  // 5 petals of 紅絨花
  for (let i = 0; i < maxHp; i++) {
    const angle = (i * (Math.PI * 2)) / maxHp - Math.PI / 2;
    const px = cx + Math.cos(angle) * 9;
    const py = cy + Math.sin(angle) * 9 - 2;
    ctx.beginPath();
    ctx.arc(px, py, 6.2, 0, Math.PI * 2);
    if (i < hp) {
      ctx.fillStyle = '#e63946';
      ctx.fill();
      ctx.strokeStyle = '#ff99a4';
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(70, 25, 32, 0.35)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(130, 60, 70, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Gold center stamen
  ctx.fillStyle = hp > 0 ? '#ffd166' : '#555';
  ctx.beginPath();
  ctx.arc(cx, cy - 2, 4, 0, Math.PI * 2);
  ctx.fill();
}

export function drawPortrait(canvas, speaker, mood = 'normal') {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, speaker === 'yuet' && mood === 'creepy' ? '#40070f' : '#26111a');
  grad.addColorStop(1, '#0e0609');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  if (speaker === 'ching') {
    // Hair back
    ctx.fillStyle = '#1b1419';
    ctx.fillRect(24, 18, 64, 72);
    // Shoulders
    ctx.fillStyle = '#482834';
    ctx.fillRect(22, 82, 68, 30);
    // White collar & red ribbon
    ctx.fillStyle = '#f2eae4';
    ctx.beginPath();
    ctx.moveTo(42, 82);
    ctx.lineTo(56, 98);
    ctx.lineTo(70, 82);
    ctx.fill();
    ctx.fillStyle = '#e63946';
    ctx.fillRect(51, 88, 10, 8);
    // Face
    ctx.fillStyle = '#f7decb';
    ctx.beginPath();
    ctx.arc(56, 52, 24, 0, Math.PI * 2);
    ctx.fill();
    // Hair bangs
    ctx.fillStyle = '#1b1419';
    ctx.beginPath();
    ctx.arc(56, 40, 26, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(30, 38, 12, 34);
    ctx.fillRect(70, 38, 12, 34);
    // Eyes
    ctx.fillStyle = '#1c1218';
    const eyeH = mood === 'scared' ? 8 : 6;
    ctx.fillRect(42, 50, 6, eyeH);
    ctx.fillRect(64, 50, 6, eyeH);
    ctx.fillStyle = '#fff';
    ctx.fillRect(43, 51, 2, 2);
    ctx.fillRect(65, 51, 2, 2);
    // Mouth
    ctx.fillStyle = '#b55b65';
    if (mood === 'scared') {
      ctx.beginPath();
      ctx.arc(56, 67, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(52, 66, 8, 2);
    }
  } else if (speaker === 'ming') {
    // Khaki Coat
    ctx.fillStyle = '#8b7355';
    ctx.fillRect(18, 80, 76, 32);
    ctx.fillStyle = '#e3dacb';
    ctx.fillRect(44, 80, 24, 32);
    // Hair & Face
    ctx.fillStyle = '#edd0bd';
    ctx.beginPath();
    ctx.arc(56, 50, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241c1a';
    ctx.beginPath();
    ctx.arc(56, 36, 25, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(31, 34, 8, 22);
    ctx.fillRect(73, 34, 8, 22);
    // Glasses
    ctx.strokeStyle = '#36454f';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(38, 46, 15, 11);
    ctx.strokeRect(59, 46, 15, 11);
    ctx.beginPath();
    ctx.moveTo(53, 51);
    ctx.lineTo(59, 51);
    ctx.stroke();
    // Eyes behind glasses
    ctx.fillStyle = '#1f1614';
    ctx.fillRect(43, 49, 4, 4);
    ctx.fillRect(65, 49, 4, 4);
    // Mouth / Stubble
    ctx.fillStyle = '#8c5a52';
    ctx.fillRect(50, 66, 12, 2);
  } else if (speaker === 'yuet') {
    // Red bridal Kwa
    ctx.fillStyle = '#9e1724';
    ctx.fillRect(20, 82, 72, 30);
    ctx.strokeStyle = '#d9b26f';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 84, 28, 28);
    // Hair & Twin Buns
    ctx.fillStyle = '#12090d';
    ctx.beginPath();
    ctx.arc(26, 34, 11, 0, Math.PI * 2);
    ctx.arc(86, 34, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e63946';
    ctx.fillRect(22, 23, 8, 5);
    ctx.fillRect(82, 23, 8, 5);
    // Pale porcelain face
    ctx.fillStyle = mood === 'creepy' ? '#ede4e6' : '#f8e3d8';
    ctx.beginPath();
    ctx.arc(56, 52, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#12090d';
    ctx.beginPath();
    ctx.arc(56, 38, 25, Math.PI, Math.PI * 2);
    ctx.fill();
    // Eyes
    if (mood === 'creepy') {
      ctx.fillStyle = '#090204';
      ctx.fillRect(40, 47, 10, 10);
      ctx.fillRect(62, 47, 10, 10);
      ctx.fillStyle = '#ff1e38';
      ctx.fillRect(44, 51, 3, 3);
      ctx.fillRect(66, 51, 3, 3);
      // Wide crimson smile
      ctx.strokeStyle = '#b81d2a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(56, 61, 10, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#290c12';
      ctx.fillRect(42, 50, 6, 5);
      ctx.fillRect(64, 50, 6, 5);
      ctx.fillStyle = '#d62828';
      ctx.fillRect(51, 65, 10, 2);
    }
  }
}
