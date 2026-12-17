import { sound } from './audio.js';
import {
  TILE_SIZE,
  drawTile,
  drawProp,
  drawCharacter,
  drawFlowerHP,
  drawPortrait,
  preloadPortraits
} from './sprites.js';
import { ITEMS, ENDINGS, ROOMS } from './data.js';

const SAVE_KEY = 'ming_hun_gallery_save_v1';
const ENDINGS_KEY = 'ming_hun_gallery_endings_v1';

export class GameEngine {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.lightCanvas = document.createElement('canvas');
    this.lightCanvas.width = this.canvas.width;
    this.lightCanvas.height = this.canvas.height;
    this.lightCtx = this.lightCanvas.getContext('2d');

    this.sound = sound;
    this.running = false;
    this.mode = 'title'; // 'title' | 'play' | 'dialogue' | 'modal' | 'ending'
    this.tick = 0;
    this.lastTime = 0;

    // Input state
    this.keys = {};
    this.touchDir = null;
    this.touchRun = false;

    // Game State
    this.resetState();

    // Dialogue State
    this.dialogueQueue = [];
    this.dialogueDoneCb = null;
    this.typingText = '';
    this.typingTarget = '';
    this.typingIndex = 0;
    this.typingTimer = 0;
    this.activeChoices = null;

    // Particles (paper ash / red petals)
    this.particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * 640,
      y: Math.random() * 480,
      vx: -0.3 - Math.random() * 0.4,
      vy: 0.4 + Math.random() * 0.7,
      size: 2 + Math.random() * 2.5,
      color: Math.random() > 0.4 ? 'rgba(230, 57, 70, 0.55)' : 'rgba(235, 225, 215, 0.4)'
    }));

    this.bindEvents();
    preloadPortraits();
    this.updateEndingGalleryCount();
    this.checkContinueAvailable();
  }

  resetState() {
    this.rooms = structuredCloneRooms();
    this.currentRoomId = 'hall_normal';
    this.player = {
      x: 9 * TILE_SIZE,
      y: 12 * TILE_SIZE,
      dir: 'up',
      frame: 0,
      stepTimer: 0,
      invuln: 0
    };
    this.trail = [];
    this.party = []; // e.g. ['ming', 'yuet']
    this.inventory = [];
    this.hp = 5;
    this.maxHp = 5;
    this.flags = {
      cursed: false,
      paintingInspected: false,
      gotFlower: false,
      mirrorClue: false,
      gotPinSeal: false,
      gotYingSeal: false,
      corridorUnlocked: false,
      foundLighter: false,
      mingJoined: false,
      clockSolved: false,
      altarLit: false,
      gotThread: false,
      workshopChase: false,
      workshopCleared: false,
      yuetJoined: false,
      chestUnlocked: false,
      yuetExposed: false,
      mingPinned: false,
      mingSaved: false,
      knotLeft: false,
      knotRight: false
    };
    this.enemies = [];
    this.cameraShake = 0;
  }

  startNewGame() {
    this.sound.init();
    this.resetState();
    this.mode = 'play';
    document.getElementById('title-screen').classList.add('hidden');
    document.getElementById('ending-screen').classList.add('hidden');
    this.syncHUD();
    this.enterRoom('hall_normal', 9, 12, 'up');
    this.say([
      { speaker: 'ching', mood: 'normal', text: '「呢度就係西營盤新開嘅『陳氏民俗藝術館』？出面落咁大雨，入嚟避下雨兼睇下《舊日婚嫁展》先。」' },
      { speaker: 'narrator', text: '（提示：使用方向鍵 / WASD 移動，按 Z / Enter / 空白鍵調查展品與人物，X / Esc 打開物品欄。）' }
    ]);
    if (!this.running) {
      this.running = true;
      this.lastTime = performance.now();
      requestAnimationFrame((t) => this.loop(t));
    }
  }

  loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      this.sound.init();
      this.resetState();
      this.flags = { ...this.flags, ...data.flags };
      this.inventory = data.inventory || [];
      this.party = data.party || [];
      this.hp = data.hp ?? 5;
      // Apply dynamic tile mutations based on flags
      if (this.flags.cursed) {
        this.applyCursedHallTiles();
      }
      if (this.flags.corridorUnlocked) {
        this.updateGridTile('corridor_red', 23, 7, 7);
      }
      if (this.flags.workshopChase) {
        this.updateGridTile('workshop', 12, 0, 7);
      }
      if (this.flags.knotLeft) {
        this.updateGridTile('altar_finale', 4, 3, 2);
      }
      if (this.flags.knotRight) {
        this.updateGridTile('altar_finale', 15, 3, 2);
      }

      this.mode = 'play';
      document.getElementById('title-screen').classList.add('hidden');
      document.getElementById('ending-screen').classList.add('hidden');
      this.enterRoom(data.roomId, data.tx, data.ty, 'down');
      this.syncHUD();

      if (!this.running) {
        this.running = true;
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
      }
    } catch {
      this.startNewGame();
    }
  }

  saveGame(tx, ty) {
    try {
      const payload = {
        roomId: this.currentRoomId,
        tx,
        ty,
        hp: this.hp,
        inventory: this.inventory,
        party: this.party,
        flags: this.flags
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      this.checkContinueAvailable();
    } catch {
      // Ignore storage quota errors
    }
  }

  checkContinueAvailable() {
    const btn = document.getElementById('btn-continue');
    if (localStorage.getItem(SAVE_KEY)) {
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  }

  getUnlockedEndings() {
    try {
      return JSON.parse(localStorage.getItem(ENDINGS_KEY) || '[]');
    } catch {
      return [];
    }
  }

  unlockEnding(id) {
    const list = this.getUnlockedEndings();
    if (!list.includes(id)) {
      list.push(id);
      localStorage.setItem(ENDINGS_KEY, JSON.stringify(list));
      this.updateEndingGalleryCount();
    }
  }

  updateEndingGalleryCount() {
    const el = document.getElementById('endings-count');
    if (el) el.textContent = String(this.getUnlockedEndings().length);
  }

  updateGridTile(roomId, x, y, tileId) {
    const room = this.rooms[roomId];
    if (room && room.grid[y] && room.grid[y][x] !== undefined) {
      room.grid[y][x] = tileId;
    }
  }

  applyCursedHallTiles() {
    const r = this.rooms.hall_normal;
    r.isCursed = true;
    r.bgm = 'cursed';
    // Convert floor/walls to cursed Tong Lau aesthetics
    for (let y = 0; y < r.grid.length; y++) {
      for (let x = 0; x < r.grid[0].length; x++) {
        if (r.grid[y][x] === 1) r.grid[y][x] = 2;
        if (r.grid[y][x] === 4) r.grid[y][x] = 5;
      }
    }
    // Seal front exit with talismans
    r.grid[14][9] = 19;
    r.grid[14][10] = 19;
    // Open passage behind main painting
    r.grid[1][9] = 7;
    r.grid[1][10] = 7;
    if (!this.flags.gotFlower) {
      r.grid[6][6] = 8;
    }
  }

  triggerBlackout() {
    this.flags.cursed = true;
    this.addItem('red_packet');
    this.sound.sfxScare();
    this.triggerFlash('#000000', 500);
    this.cameraShake = 18;
    this.applyCursedHallTiles();
    this.playBGM('cursed');
    this.syncHUD();
    this.say([
      { speaker: 'narrator', text: '——「啪！」' },
      { speaker: 'narrator', text: '整個展廳的射燈瞬間熄滅！雷鳴聲轟然炸響，原本館內的職員與冷氣聲在黑暗中徹底消失。' },
      { speaker: 'narrator', text: '再亮起微弱紅光時，大門已貼滿血紅封條，而中央那幅《冥嫁圖》背後出現了幽深的樓梯……' },
      { speaker: 'ching', mood: 'scared', text: '「唔係呀嘛……全部人去晒邊？！左邊紅地毯隔離多咗個發光嘅底座（x:6, y:6），去睇下先！」' }
    ]);
  }

  enterRoom(roomId, tx, ty, dir = 'down') {
    this.currentRoomId = roomId;
    const room = this.rooms[roomId];
    this.player.x = tx * TILE_SIZE;
    this.player.y = ty * TILE_SIZE;
    this.player.dir = dir;
    this.trail = Array.from({ length: 48 }, () => ({
      x: this.player.x,
      y: this.player.y,
      dir
    }));

    // Initialize room enemies
    this.enemies = (room.enemies || []).map((e) => ({
      ...e,
      px: e.x * TILE_SIZE,
      py: e.y * TILE_SIZE,
      dir: 'down',
      phase: Math.random() * Math.PI * 2
    }));

    this.playBGM(room.bgm);
    this.syncHUD();
  }

  warp(roomId, tx, ty, dir = 'down') {
    this.triggerFlash('#000000', 280);
    this.enterRoom(roomId, tx, ty, dir);
  }

  playBGM(theme) {
    this.sound.playBGM(theme);
  }

  triggerFlash(color = '#ffffff', ms = 220) {
    const el = document.getElementById('flash-overlay');
    el.style.background = color;
    el.style.opacity = '0.85';
    setTimeout(() => {
      el.style.opacity = '0';
    }, ms);
  }

  // Inventory & Party Helpers
  addItem(id) {
    if (!this.inventory.includes(id)) {
      this.inventory.push(id);
      this.sound.sfxPickup();
      this.syncHUD();
    }
  }

  removeItem(id) {
    this.inventory = this.inventory.filter((x) => x !== id);
    this.syncHUD();
  }

  hasItem(id) {
    return this.inventory.includes(id);
  }

  joinParty(id) {
    if (!this.party.includes(id)) {
      this.party.push(id);
      this.syncHUD();
    }
  }

  removePartyMember(id) {
    this.party = this.party.filter((x) => x !== id);
    this.syncHUD();
  }

  setHP(val) {
    this.hp = Math.max(0, Math.min(this.maxHp, val));
    this.syncHUD();
    if (this.hp <= 0) {
      this.triggerGameOver();
    }
  }

  damagePlayer(amount = 1) {
    if (this.player.invuln > 0 || this.mode !== 'play') return;
    this.player.invuln = 1.6;
    this.cameraShake = 14;
    this.sound.sfxDamage();
    this.triggerFlash('#b81d2a', 260);
    this.setHP(this.hp - amount);
  }

  useHealingBasin(basinId) {
    this.sound.sfxHeal();
    this.hp = this.maxHp;
    const tx = Math.round(this.player.x / TILE_SIZE);
    const ty = Math.round(this.player.y / TILE_SIZE);
    this.saveGame(tx, ty);
    this.syncHUD();
    this.say([
      { speaker: 'narrator', text: '神檯上的【柚葉淨水盤】散發著淡淡草木清香。你將五瓣紅絨花輕輕沾了沾淨水——' },
      { speaker: 'narrator', text: '枯萎的花瓣重新舒展，生命值已完全恢復（5/5）！\n（進度已於此神檯安全記錄。）' }
    ]);
  }

  syncHUD() {
    const room = this.rooms[this.currentRoomId];
    document.getElementById('location-label').textContent = room ? room.name : '';

    // HP Panel
    const hpPanel = document.getElementById('hp-panel');
    if (this.flags.gotFlower) {
      hpPanel.classList.remove('hidden');
      drawFlowerHP(document.getElementById('flower-canvas'), this.hp, this.maxHp);
      document.getElementById('hp-text').textContent = `${this.hp} / ${this.maxHp}`;
    } else {
      hpPanel.classList.add('hidden');
    }

    // Party Panel
    const partyPanel = document.getElementById('party-panel');
    if (this.party.length > 0) {
      partyPanel.classList.remove('hidden');
      partyPanel.innerHTML = this.party
        .map((id) => {
          const label = id === 'ming' ? '同行：周明' : '同行：阿悅';
          return `<span class="party-chip ${id}">${label}</span>`;
        })
        .join('');
    } else {
      partyPanel.classList.add('hidden');
      partyPanel.innerHTML = '';
    }

    // Chase Border
    const chaseEl = document.getElementById('chase-overlay');
    if (this.flags.workshopChase || this.currentRoomId === 'altar_finale') {
      chaseEl.classList.remove('hidden');
    } else {
      chaseEl.classList.add('hidden');
    }

    // Quick Inventory
    const quickList = document.getElementById('quick-items-list');
    if (this.inventory.length === 0) {
      quickList.innerHTML = '<span>（空）</span>';
    } else {
      quickList.innerHTML = this.inventory
        .map((id) => {
          const item = ITEMS[id];
          return item ? `<span class="quick-pill" title="${item.desc}">${item.icon} ${item.name}</span>` : '';
        })
        .join('');
    }
  }

  // Dialogue Engine
  say(lines, onComplete = null) {
    if (!lines || lines.length === 0) {
      if (onComplete) onComplete();
      return;
    }
    this.mode = 'dialogue';
    this.dialogueQueue = [...lines];
    this.dialogueDoneCb = onComplete;
    this.showNextDialogueLine();
  }

  showNextDialogueLine() {
    if (this.dialogueQueue.length === 0) {
      document.getElementById('dialogue-box').classList.add('hidden');
      this.mode = 'play';
      const cb = this.dialogueDoneCb;
      this.dialogueDoneCb = null;
      if (cb) cb();
      return;
    }

    const line = this.dialogueQueue.shift();
    const box = document.getElementById('dialogue-box');
    const portraitFrame = document.getElementById('portrait-frame');
    const portraitCanvas = document.getElementById('portrait-canvas');
    const speakerName = document.getElementById('speaker-name');
    const choiceList = document.getElementById('choice-list');
    const nextHint = document.getElementById('dialogue-next');

    box.classList.remove('hidden');
    choiceList.classList.add('hidden');
    choiceList.innerHTML = '';
    this.activeChoices = null;

    const nameMap = {
      ching: '阿澄（主角）',
      ming: '周明（文物修復員）',
      yuet: '阿悅',
      ghost: '？？？',
      narrator: line.name || ''
    };

    speakerName.textContent = nameMap[line.speaker] || '';
    if (['ching', 'ming', 'yuet'].includes(line.speaker)) {
      portraitFrame.classList.remove('hidden');
      drawPortrait(portraitCanvas, line.speaker, line.mood || 'normal');
    } else {
      portraitFrame.classList.add('hidden');
    }

    this.currentSpeaker = line.speaker || 'narrator';
    this.typingTarget = line.text || '';
    this.typingText = '';
    this.typingIndex = 0;
    this.typingTimer = 0;
    this.pendingChoices = line.choices || null;
    document.getElementById('dialogue-text').textContent = '';
    nextHint.classList.toggle('hidden', Boolean(this.pendingChoices));
  }

  advanceDialogue() {
    if (this.mode !== 'dialogue') return;
    if (this.activeChoices) return; // Wait for choice click

    if (this.typingIndex < this.typingTarget.length) {
      // Complete immediately
      this.typingIndex = this.typingTarget.length;
      document.getElementById('dialogue-text').textContent = this.typingTarget;
      this.renderPendingChoicesIfReady();
      return;
    }

    this.showNextDialogueLine();
  }

  renderPendingChoicesIfReady() {
    if (!this.pendingChoices) return;
    const choiceList = document.getElementById('choice-list');
    choiceList.innerHTML = '';
    this.activeChoices = this.pendingChoices;
    this.pendingChoices = null;

    this.activeChoices.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = `${idx + 1}. ${ch.label}`;
      btn.onclick = () => {
        this.activeChoices = null;
        document.getElementById('dialogue-box').classList.add('hidden');
        this.mode = 'play';
        this.dialogueQueue = [];
        ch.action();
      };
      choiceList.appendChild(btn);
    });
    choiceList.classList.remove('hidden');
  }

  // Interactive Modals (Inventory, Clock, Keypad, Info)
  openInventory() {
    if (this.mode !== 'play') return;
    this.mode = 'modal';
    const modal = document.getElementById('inventory-modal');
    const grid = document.getElementById('inventory-grid');
    const detailTitle = document.getElementById('item-detail-title');
    const detailDesc = document.getElementById('item-detail-desc');
    const useBtn = document.getElementById('btn-use-item');

    grid.innerHTML = '';
    useBtn.classList.add('hidden');

    if (this.inventory.length === 0) {
      grid.innerHTML = '<div style="color:#9e888c;font-size:13px;">袋入面空空如也……</div>';
      detailTitle.textContent = '無隨身物品';
      detailDesc.textContent = '在美術館探索時，多調查展品、鏡子與工作台以收集關鍵線索。';
    } else {
      this.inventory.forEach((id, idx) => {
        const item = ITEMS[id];
        if (!item) return;
        const el = document.createElement('div');
        el.className = `inv-item ${idx === 0 ? 'selected' : ''}`;
        el.innerHTML = `<span>${item.icon}</span><span>${item.name}</span>`;
        el.onclick = () => {
          grid.querySelectorAll('.inv-item').forEach((n) => n.classList.remove('selected'));
          el.classList.add('selected');
          detailTitle.textContent = `${item.icon} ${item.name}`;
          detailDesc.textContent = item.desc;
        };
        grid.appendChild(el);
      });
      const first = ITEMS[this.inventory[0]];
      if (first) {
        detailTitle.textContent = `${first.icon} ${first.name}`;
        detailDesc.textContent = first.desc;
      }
    }
    modal.classList.remove('hidden');
  }

  closeModals() {
    document.getElementById('inventory-modal').classList.add('hidden');
    document.getElementById('puzzle-modal').classList.add('hidden');
    document.getElementById('info-modal').classList.add('hidden');
    if (this.mode === 'modal') {
      this.mode = 'play';
    }
  }

  openClockPuzzle(onSubmit) {
    this.mode = 'modal';
    const modal = document.getElementById('puzzle-modal');
    document.getElementById('puzzle-title').textContent = '🕰️ 紙紮工坊・老爺古鐘機關';
    const body = document.getElementById('puzzle-body');
    const times = [
      { label: '午時正 (12:00)', val: '12' },
      { label: '申時 (15:00)', val: '15' },
      { label: '酉時 (18:00)', val: '18' },
      { label: '亥時 (21:00)', val: '21' },
      { label: '子時正 (23:00)', val: '23' },
      { label: '寅時 (03:00)', val: '03' }
    ];
    body.innerHTML = `
      <p>古鐘表面刻著十二時辰。要打開底座暗格，必須將時針撥到《通勝》記載的「冥婚拜堂吉時」：</p>
      <div class="clock-options">
        ${times.map((t) => `<button class="clock-btn" data-val="${t.val}">${t.label}</button>`).join('')}
      </div>
    `;
    body.querySelectorAll('.clock-btn').forEach((btn) => {
      btn.onclick = () => {
        const val = btn.dataset.val;
        modal.classList.add('hidden');
        this.mode = 'play';
        onSubmit(val);
      };
    });
    modal.classList.remove('hidden');
  }

  openKeypadPuzzle(expectedCode, title, onUnlock) {
    this.mode = 'modal';
    const modal = document.getElementById('puzzle-modal');
    document.getElementById('puzzle-title').textContent = `🔐 ${title}`;
    const body = document.getElementById('puzzle-body');
    let code = '';

    body.innerHTML = `
      <p style="font-size:13px;color:#d6c0c4;">請輸入四位數字密碼（提示可在西北房間的日記與日曆找到）：</p>
      <div id="kp-disp" class="keypad-display">----</div>
      <div class="keypad-grid">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, '清除', 0, '開鎖']
          .map((k) => `<button class="key-btn" data-k="${k}">${k}</button>`)
          .join('')}
      </div>
    `;
    const disp = body.querySelector('#kp-disp');
    const refresh = () => {
      disp.textContent = code.padEnd(4, '-');
    };

    body.querySelectorAll('.key-btn').forEach((btn) => {
      btn.onclick = () => {
        const k = btn.dataset.k;
        if (k === '清除') {
          code = '';
          refresh();
        } else if (k === '開鎖') {
          if (code === expectedCode) {
            modal.classList.add('hidden');
            this.mode = 'play';
            onUnlock();
          } else {
            this.sound.sfxLocked();
            code = '';
            disp.textContent = 'ERR!';
            setTimeout(refresh, 450);
          }
        } else if (code.length < 4) {
          this.sound.sfxBlip('narrator');
          code += k;
          refresh();
        }
      };
    });
    modal.classList.remove('hidden');
  }

  openInfoModal(type) {
    const modal = document.getElementById('info-modal');
    const title = document.getElementById('info-title');
    const body = document.getElementById('info-body');
    if (this.mode === 'play') this.mode = 'modal';

    if (type === 'help') {
      title.textContent = '📖 遊戲操作與生存指南';
      body.innerHTML = `
        <ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          <li><b>移動：</b>方向鍵 / WASD（按住 <b>Shift</b> 可輕跑）</li>
          <li><b>調查與對話：</b>Z / Enter / 空白鍵（靠近展品、鏡子、門或 NPC 按下）</li>
          <li><b>物品與線索：</b>X / Esc 打開物品欄，仔細閱讀《通勝殘頁》與日記提示</li>
          <li><b>紅絨花（HP）：</b>共 5 片花瓣，撞到紙紮偶或畫靈會凋零；尋找發光的藍綠色<b>「神檯淨水盤」</b>可回復滿血並存檔！</li>
          <li><b>多結局分支：</b>關鍵選擇與是否拯救同伴，將決定 3 個截然不同的結局。</li>
        </ul>
      `;
    } else if (type === 'endings') {
      title.textContent = '🏮 結局圖鑑';
      const unlocked = this.getUnlockedEndings();
      body.innerHTML = Object.values(ENDINGS)
        .map((e) => {
          const isOpen = unlocked.includes(e.id);
          return `
            <div style="border:1px solid #4c5a58;padding:10px;margin-bottom:8px;background:#101a19;">
              <div style="color:#aebfbd;font-size:12px;">${e.badge}</div>
              <div style="font-weight:700;margin:2px 0;color:#eef3f2;">${isOpen ? e.title : '？？？ （尚未解鎖）'}</div>
              <div style="font-size:12px;color:#9aa7a5;">
                ${isOpen ? '已收錄此結局的記憶碎片。' : this.getEndingHint(e.id)}
              </div>
            </div>
          `;
        })
        .join('');
    }
    modal.classList.remove('hidden');
  }

  getEndingHint(id) {
    if (id === 'ending_a') return '提示：拒絕誘惑，並在最後祭壇救下被紅線纏住的同伴，共同燒毀畫作。';
    if (id === 'ending_b') return '提示：拒絕誘惑，但未有救出同伴便獨自燒毀畫作逃離。';
    return '提示：在舊唐樓面對穿衣鏡的真相時，選擇接受對方的雙喜紅包。';
  }

  // Endings & Game Over
  triggerEnding(endingId) {
    this.mode = 'ending';
    this.unlockEnding(endingId);
    const ending = ENDINGS[endingId];
    this.playBGM(endingId === 'ending_a' ? 'ending_good' : 'ending_bad');
    document.getElementById('ending-badge').textContent = ending.badge;
    document.getElementById('ending-title').textContent = ending.title;
    document.getElementById('ending-desc').textContent = ending.desc;
    document.getElementById('ending-screen').classList.remove('hidden');
    localStorage.removeItem(SAVE_KEY);
    this.checkContinueAvailable();
  }

  triggerGameOver() {
    this.mode = 'ending';
    this.playBGM('ending_bad');
    document.getElementById('ending-badge').textContent = 'GAME OVER';
    document.getElementById('ending-title').textContent = '《花落魂散・永遠留宿》';
    document.getElementById('ending-desc').textContent =
      '五片紅絨花瓣盡數凋零，隨風化作紙灰。\n' +
      '意識沉入無邊的朱紅黑暗之中，耳邊只餘遠處漸漸響起的嗩吶與喜鼓聲……\n\n' +
      '（提示：多利用角落的【神檯淨水盤】回復花瓣並記錄進度。）';
    document.getElementById('ending-screen').classList.remove('hidden');
  }

  // Interaction lookup
  getTargetTile() {
    const cx = Math.floor((this.player.x + 16) / TILE_SIZE);
    const cy = Math.floor((this.player.y + 18) / TILE_SIZE);
    const offsets = {
      up: [0, -1],
      down: [0, 1],
      left: [-1, 0],
      right: [1, 0]
    };
    const [dx, dy] = offsets[this.player.dir] || [0, 0];
    return { tx: cx + dx, ty: cy + dy, cx, cy };
  }

  findInteractable(tx, ty, cx, cy) {
    const room = this.rooms[this.currentRoomId];
    if (!room) return null;

    const matches = (obj, x, y) => {
      if (obj.condition && !obj.condition(this.flags)) return false;
      const xs = Array.isArray(obj.x) ? obj.x : [obj.x];
      const ys = Array.isArray(obj.y) ? obj.y : [obj.y];
      if (Array.isArray(obj.x) && Array.isArray(obj.y) && xs.length === ys.length) {
        return xs.some((ox, i) => ox === x && ys[i] === y);
      }
      return xs.includes(x) && ys.includes(y);
    };

    return (
      room.objects.find((o) => matches(o, tx, ty)) ||
      room.objects.find((o) => matches(o, cx, cy)) ||
      null
    );
  }

  interact() {
    if (this.mode === 'dialogue') {
      this.advanceDialogue();
      return;
    }
    if (this.mode !== 'play') return;

    const { tx, ty, cx, cy } = this.getTargetTile();
    const obj = this.findInteractable(tx, ty, cx, cy);
    if (obj && obj.onInteract) {
      obj.onInteract(this);
    }
  }

  // Movement & Collision
  canWalkAt(px, py) {
    const room = this.rooms[this.currentRoomId];
    const grid = room.grid;
    const h = grid.length;
    const w = grid[0].length;
    // Forgiving inner bounding box (20x16 near feet)
    const corners = [
      [px + 6, py + 14],
      [px + 25, py + 14],
      [px + 6, py + 29],
      [px + 25, py + 29]
    ];
    for (const [cx, cy] of corners) {
      const tx = Math.floor(cx / TILE_SIZE);
      const ty = Math.floor(cy / TILE_SIZE);
      if (tx < 0 || ty < 0 || tx >= w || ty >= h) return false;
      if (room.solidTiles.includes(grid[ty][tx])) return false;

      // Also collide with active NPCs
      for (const npc of room.npcs || []) {
        if (npc.condition && !npc.condition(this.flags)) continue;
        if (npc.x === tx && npc.y === ty) return false;
      }
    }
    return true;
  }

  update(dt) {
    this.tick++;
    if (this.cameraShake > 0) this.cameraShake *= 0.85;
    if (this.cameraShake < 0.3) this.cameraShake = 0;

    // Update drifting particles
    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y > 480) {
        p.y = -5;
        p.x = Math.random() * 640;
      }
      if (p.x < 0) p.x = 640;
    }

    if (this.mode === 'dialogue') {
      if (this.typingIndex < this.typingTarget.length) {
        this.typingTimer += dt;
        if (this.typingTimer >= 0.024) {
          this.typingTimer = 0;
          this.typingIndex++;
          document.getElementById('dialogue-text').textContent = this.typingTarget.slice(
            0,
            this.typingIndex
          );
          if (this.typingIndex % 3 === 0) {
            this.sound.sfxBlip(this.currentSpeaker);
          }
          if (this.typingIndex >= this.typingTarget.length) {
            this.renderPendingChoicesIfReady();
          }
        }
      }
      return;
    }

    if (this.mode !== 'play') return;

    if (this.player.invuln > 0) {
      this.player.invuln = Math.max(0, this.player.invuln - dt);
    }

    // Player Input Vector
    let dx = 0;
    let dy = 0;
    if (this.keys['ArrowUp'] || this.keys['KeyW'] || this.touchDir === 'up') dy -= 1;
    if (this.keys['ArrowDown'] || this.keys['KeyS'] || this.touchDir === 'down') dy += 1;
    if (this.keys['ArrowLeft'] || this.keys['KeyA'] || this.touchDir === 'left') dx -= 1;
    if (this.keys['ArrowRight'] || this.keys['KeyD'] || this.touchDir === 'right') dx += 1;

    if (dx !== 0 || dy !== 0) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        this.player.dir = dx < 0 ? 'left' : 'right';
      } else {
        this.player.dir = dy < 0 ? 'up' : 'down';
      }
      const len = Math.hypot(dx, dy);
      const isRun = this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.touchRun;
      const speed = (isRun ? 155 : 108) * dt;
      const nx = this.player.x + (dx / len) * speed;
      const ny = this.player.y + (dy / len) * speed;

      let moved = false;
      if (this.canWalkAt(nx, this.player.y)) {
        this.player.x = nx;
        moved = true;
      }
      if (this.canWalkAt(this.player.x, ny)) {
        this.player.y = ny;
        moved = true;
      }

      if (moved) {
        this.player.stepTimer += dt;
        if (this.player.stepTimer > (isRun ? 0.14 : 0.2)) {
          this.player.stepTimer = 0;
          this.player.frame = (this.player.frame + 1) % 4;
          this.sound.sfxStep();
        }
        this.trail.unshift({ x: this.player.x, y: this.player.y, dir: this.player.dir });
        if (this.trail.length > 60) this.trail.pop();
      }
    } else {
      this.player.frame = 0;
    }

    // Update Enemies
    for (const enemy of this.enemies) {
      if (enemy.condition && !enemy.condition(this.flags)) continue;
      if (enemy.mode === 'patrol') {
        enemy.phase += dt * enemy.speed;
        const offsetX = Math.sin(enemy.phase) * (enemy.range * TILE_SIZE);
        const targetX = enemy.homeX * TILE_SIZE + offsetX;
        enemy.dir = targetX >= enemy.px ? 'right' : 'left';
        enemy.px = targetX;
        if (enemy.sprite === 'enemy_yuet') {
          enemy.py = enemy.homeY * TILE_SIZE + Math.cos(enemy.phase * 1.4) * (2.2 * TILE_SIZE);
        }
      } else if (enemy.mode === 'chase') {
        const vx = this.player.x - enemy.px;
        const vy = this.player.y - enemy.py;
        const dist = Math.hypot(vx, vy) || 1;
        const step = enemy.speed * 42 * dt;
        enemy.px += (vx / dist) * step;
        enemy.py += (vy / dist) * step;
      }

      // Collision check with player
      const distPlayer = Math.hypot(this.player.x - enemy.px, this.player.y - enemy.py);
      if (distPlayer < 22) {
        this.damagePlayer(1);
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const room = this.rooms[this.currentRoomId];
    if (!room) return;

    const mapW = room.grid[0].length * TILE_SIZE;
    const mapH = room.grid.length * TILE_SIZE;
    let camX = Math.round(this.player.x + 16 - this.canvas.width / 2);
    let camY = Math.round(this.player.y + 16 - this.canvas.height / 2);
    camX = Math.max(0, Math.min(Math.max(0, mapW - this.canvas.width), camX));
    camY = Math.max(0, Math.min(Math.max(0, mapH - this.canvas.height), camY));

    const shakeX = this.cameraShake ? (Math.random() - 0.5) * this.cameraShake : 0;
    const shakeY = this.cameraShake ? (Math.random() - 0.5) * this.cameraShake : 0;

    ctx.fillStyle = '#050204';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    ctx.save();
    ctx.translate(-camX + shakeX, -camY + shakeY);

    // Pass 1: Base floor, carpet, walls, doors & wall paintings
    const PROP_TILES = new Set([8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20]);
    const yDrawables = [];

    for (let y = 0; y < room.grid.length; y++) {
      for (let x = 0; x < room.grid[0].length; x++) {
        const tid = room.grid[y][x];
        let wideMode = null;
        if (tid === 9) {
          if (room.grid[y][x + 1] === 9) wideMode = 'left';
          else if (room.grid[y][x - 1] === 9) wideMode = 'right';
        }
        drawTile(ctx, tid, x, y, this.tick, room.isCursed, (x + y) % 2, wideMode);
        if (PROP_TILES.has(tid)) {
          yDrawables.push({
            feetY: (y + 1) * TILE_SIZE,
            draw: () => drawProp(ctx, tid, x, y, this.tick, room.isCursed)
          });
        }
      }
    }

    // Special glowing pixel Red Packet drop in hall_normal
    if (this.currentRoomId === 'hall_normal' && this.flags.paintingInspected && !this.flags.cursed) {
      const rx = 9 * TILE_SIZE + 9;
      const ry = 6 * TILE_SIZE + 12;
      ctx.fillStyle = '#1a0709';
      ctx.fillRect(rx - 1, ry - 1, 16, 12);
      ctx.fillStyle = '#a81b27';
      ctx.fillRect(rx, ry, 14, 10);
      ctx.fillStyle = '#c42b37';
      ctx.fillRect(rx + 1, ry + 1, 12, 4);
      ctx.fillStyle = `rgba(235, 208, 110, ${0.65 + 0.35 * Math.sin(this.tick * 0.14)})`;
      ctx.fillRect(rx + 5, ry + 3, 4, 4);
    }

    // Queue Room NPCs
    for (const npc of room.npcs || []) {
      if (npc.condition && !npc.condition(this.flags)) continue;
      const nx = npc.x * TILE_SIZE;
      const ny = npc.y * TILE_SIZE;
      yDrawables.push({
        feetY: ny + TILE_SIZE,
        draw: () => {
          drawCharacter(ctx, npc.sprite, nx, ny, npc.dir, 0);
          if (npc.id === 'ming_pinned_npc') {
            ctx.strokeStyle = '#d92132';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(nx + 4, ny + 4);
            ctx.lineTo(nx + 28, ny + 22);
            ctx.moveTo(nx + 28, ny + 4);
            ctx.lineTo(nx + 4, ny + 22);
            ctx.stroke();
          }
        }
      });
    }

    // Queue Party Followers (behind player via trail)
    for (let i = this.party.length - 1; i >= 0; i--) {
      const memberId = this.party[i];
      const idx = Math.min(this.trail.length - 1, (i + 1) * 14);
      const pos = this.trail[idx] || { x: this.player.x, y: this.player.y, dir: this.player.dir };
      yDrawables.push({
        feetY: pos.y + TILE_SIZE,
        draw: () => drawCharacter(ctx, memberId, pos.x, pos.y, pos.dir, this.player.frame)
      });
    }

    // Queue Player
    if (this.player.invuln <= 0 || Math.floor(this.tick / 4) % 2 === 0) {
      yDrawables.push({
        feetY: this.player.y + TILE_SIZE,
        draw: () =>
          drawCharacter(ctx, 'ching', this.player.x, this.player.y, this.player.dir, this.player.frame)
      });
    }

    // Queue Enemies
    for (const enemy of this.enemies) {
      if (enemy.condition && !enemy.condition(this.flags)) continue;
      yDrawables.push({
        feetY: enemy.py + TILE_SIZE,
        draw: () =>
          drawCharacter(ctx, enemy.sprite, enemy.px, enemy.py, enemy.dir, Math.floor(this.tick / 8) % 4)
      });
    }

    // Pass 2: Y-Sorted depth render
    yDrawables.sort((a, b) => a.feetY - b.feetY);
    for (const item of yDrawables) {
      item.draw();
    }

    // Interaction prompt indicator (clears 44px tall sprite head)
    if (this.mode === 'play') {
      const { tx, ty, cx, cy } = this.getTargetTile();
      const target = this.findInteractable(tx, ty, cx, cy);
      if (target) {
        const px = this.player.x + 16;
        const py = this.player.y - 18 + Math.sin(this.tick * 0.15) * 2;
        ctx.fillStyle = 'rgba(20, 31, 30, 0.92)';
        ctx.fillRect(px - 22, py - 12, 44, 16);
        ctx.strokeStyle = '#7a8280';
        ctx.lineWidth = 1;
        ctx.strokeRect(px - 22, py - 12, 44, 16);
        ctx.fillStyle = '#eef3f2';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Z 調查', px, py);
      }
    }

    ctx.restore();

    // Lighting Darkness Mask in Cursed Rooms
    if (room.isCursed) {
      const lctx = this.lightCtx;
      lctx.globalCompositeOperation = 'source-over';
      lctx.clearRect(0, 0, this.lightCanvas.width, this.lightCanvas.height);
      lctx.fillStyle =
        this.flags.workshopChase || this.currentRoomId === 'altar_finale'
          ? 'rgba(18, 3, 6, 0.68)'
          : 'rgba(6, 2, 4, 0.62)';
      lctx.fillRect(0, 0, this.lightCanvas.width, this.lightCanvas.height);

      lctx.globalCompositeOperation = 'destination-out';
      const cutLight = (sx, sy, radius) => {
        const g = lctx.createRadialGradient(sx, sy, radius * 0.15, sx, sy, radius);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        lctx.fillStyle = g;
        lctx.beginPath();
        lctx.arc(sx, sy, radius, 0, Math.PI * 2);
        lctx.fill();
      };

      // Player aura (brighter when Chow Ming's lighter is with you!)
      const auraRadius = this.party.includes('ming') ? 165 : 125;
      cutLight(this.player.x + 16 - camX, this.player.y + 16 - camY, auraRadius);

      // Lanterns & Water Basins glow
      for (let y = 0; y < room.grid.length; y++) {
        for (let x = 0; x < room.grid[0].length; x++) {
          const t = room.grid[y][x];
          if (t === 10 || t === 12 || t === 13 || t === 20) {
            cutLight(x * TILE_SIZE + 16 - camX, y * TILE_SIZE + 16 - camY, 85);
          }
        }
      }
      ctx.drawImage(this.lightCanvas, 0, 0);

      // Drifting paper ash & petals
      for (const p of this.particles) {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    }
  }

  loop(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.update(dt);
    this.render();
    if (this.running) {
      requestAnimationFrame((t) => this.loop(t));
    }
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        if (this.mode === 'play' || this.mode === 'dialogue') {
          e.preventDefault();
        }
      }

      if (e.code === 'KeyZ' || e.code === 'Enter' || e.code === 'Space') {
        if (this.mode === 'play' || this.mode === 'dialogue') {
          this.interact();
        }
      } else if (e.code === 'KeyX' || e.code === 'Escape') {
        if (this.mode === 'play') {
          this.openInventory();
        } else if (this.mode === 'modal') {
          this.closeModals();
        }
      } else if (this.activeChoices && (e.code === 'Digit1' || e.code === 'Digit2')) {
        const idx = e.code === 'Digit1' ? 0 : 1;
        const buttons = document.querySelectorAll('#choice-list .choice-btn');
        if (buttons[idx]) buttons[idx].click();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    // UI Buttons
    document.getElementById('btn-start').onclick = () => this.startNewGame();
    document.getElementById('btn-continue').onclick = () => this.loadGame();
    document.getElementById('btn-endings').onclick = () => this.openInfoModal('endings');
    document.getElementById('btn-help').onclick = () => this.openInfoModal('help');
    document.getElementById('btn-open-inv').onclick = () => {
      if (this.mode === 'play') this.openInventory();
    };
    document.getElementById('btn-interact-ui').onclick = () => this.interact();
    document.getElementById('dialogue-box').onclick = (e) => {
      if (!e.target.classList.contains('choice-btn')) {
        this.advanceDialogue();
      }
    };

    document.getElementById('btn-close-inv').onclick = () => this.closeModals();
    document.getElementById('btn-close-puzzle').onclick = () => this.closeModals();
    document.getElementById('btn-close-info').onclick = () => this.closeModals();

    document.getElementById('btn-audio').onclick = (e) => {
      const on = this.sound.toggle();
      e.target.textContent = on ? '🔊 音效: 開' : '🔇 音效: 關';
    };

    document.getElementById('btn-retry').onclick = () => {
      if (localStorage.getItem(SAVE_KEY)) {
        this.loadGame();
      } else {
        this.startNewGame();
      }
    };
    document.getElementById('btn-back-title').onclick = () => {
      this.mode = 'title';
      this.sound.stopBGM();
      document.getElementById('ending-screen').classList.add('hidden');
      document.getElementById('title-screen').classList.remove('hidden');
      this.checkContinueAvailable();
      this.updateEndingGalleryCount();
    };

    // Touch / D-Pad Buttons
    document.querySelectorAll('.dpad-btn[data-dir]').forEach((btn) => {
      const dir = btn.dataset.dir;
      const start = (ev) => {
        ev.preventDefault();
        this.touchDir = dir;
      };
      const end = () => {
        if (this.touchDir === dir) this.touchDir = null;
      };
      btn.addEventListener('pointerdown', start);
      btn.addEventListener('pointerup', end);
      btn.addEventListener('pointerleave', end);
    });

    const runBtn = document.getElementById('touch-run');
    runBtn.addEventListener('pointerdown', () => (this.touchRun = true));
    runBtn.addEventListener('pointerup', () => (this.touchRun = false));
    document.getElementById('touch-z').onclick = () => this.interact();
    document.getElementById('touch-x').onclick = () => {
      if (this.mode === 'play') this.openInventory();
      else if (this.mode === 'modal') this.closeModals();
    };
  }
}

function structuredCloneRooms() {
  const out = {};
  for (const [k, room] of Object.entries(ROOMS)) {
    out[k] = {
      ...room,
      grid: room.grid.map((row) => [...row])
    };
  }
  return out;
}
