// Web Audio API procedural horror soundscape & SFX engine (zero external assets)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmInterval = null;
    this.currentTheme = null;
    this.stepIndex = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopBGM();
    } else if (this.currentTheme) {
      const theme = this.currentTheme;
      this.currentTheme = null;
      this.playBGM(theme);
    }
    return this.enabled;
  }

  playTone(freq, duration = 0.2, type = 'sine', volume = 0.08, slideTo = null) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playNoise(duration = 0.15, volume = 0.06) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.value = volume;
    noise.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }

  sfxStep() {
    this.playNoise(0.04, 0.02);
  }

  sfxBlip(speaker = 'narrator') {
    const pitchMap = {
      ching: 620,
      ming: 340,
      yuet: 780,
      narrator: 440,
      ghost: 210
    };
    const base = pitchMap[speaker] || 440;
    this.playTone(base + (Math.random() * 30 - 15), 0.045, 'triangle', 0.035);
  }

  sfxPickup() {
    this.playTone(587.33, 0.12, 'triangle', 0.09);
    setTimeout(() => this.playTone(880, 0.25, 'sine', 0.09), 90);
  }

  sfxUnlock() {
    this.playTone(330, 0.1, 'square', 0.05);
    setTimeout(() => this.playTone(523.25, 0.2, 'triangle', 0.08), 80);
    setTimeout(() => this.playTone(659.25, 0.3, 'sine', 0.08), 180);
  }

  sfxLocked() {
    this.playTone(140, 0.1, 'sawtooth', 0.06, 90);
  }

  sfxDamage() {
    this.playNoise(0.25, 0.14);
    this.playTone(180, 0.35, 'sawtooth', 0.12, 55);
  }

  sfxHeal() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.28, 'sine', 0.07), idx * 75);
    });
  }

  sfxScare() {
    this.playNoise(0.45, 0.16);
    this.playTone(110, 0.6, 'sawtooth', 0.14, 70);
    this.playTone(117, 0.6, 'sawtooth', 0.12, 74);
  }

  sfxLighter() {
    this.playNoise(0.08, 0.08);
    setTimeout(() => this.playTone(920, 0.12, 'sine', 0.05), 40);
  }

  stopBGM() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }

  playBGM(theme) {
    if (this.currentTheme === theme && this.bgmInterval) return;
    this.currentTheme = theme;
    this.stopBGM();
    if (!this.enabled || !theme) return;

    this.stepIndex = 0;

    // Pentatonic scales with HK melancholic / eerie music-box vibe
    const themes = {
      gallery: {
        tempo: 520,
        notes: [523.25, 659.25, 587.33, 440, 392, 440, 523.25, 329.63],
        wave: 'sine',
        vol: 0.04
      },
      cursed: {
        tempo: 680,
        // Haunting Chinese minor pentatonic (D, F, G, A, C) + dissonant half-step
        notes: [293.66, 349.23, 392.0, 440.0, 415.3, 349.23, 293.66, 261.63],
        wave: 'triangle',
        vol: 0.045
      },
      chase: {
        tempo: 220,
        notes: [146.83, 155.56, 293.66, 146.83, 220.0, 155.56, 311.13, 146.83],
        wave: 'sawtooth',
        vol: 0.042
      },
      ending_good: {
        tempo: 480,
        notes: [392.0, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0],
        wave: 'sine',
        vol: 0.05
      },
      ending_bad: {
        tempo: 780,
        notes: [293.66, 277.18, 261.63, 246.94, 220.0, 0, 220.0, 0],
        wave: 'triangle',
        vol: 0.04
      }
    };

    const cfg = themes[theme];
    if (!cfg) return;

    this.bgmInterval = setInterval(() => {
      if (!this.enabled) return;
      const note = cfg.notes[this.stepIndex % cfg.notes.length];
      if (note > 0) {
        this.playTone(note, (cfg.tempo / 1000) * 1.15, cfg.wave, cfg.vol);
        // Subtle bass drone every 4 beats
        if (this.stepIndex % 4 === 0 && theme !== 'gallery') {
          this.playTone(note / 2, (cfg.tempo / 1000) * 2.2, 'sine', cfg.vol * 0.7);
        }
      }
      this.stepIndex++;
    }, cfg.tempo);
  }
}

export const sound = new SoundEngine();
