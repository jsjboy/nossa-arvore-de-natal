/**
 * Áudio suave para a experiência:
 * - Usa uma caixinha de música natalina gerada via Web Audio API
 *   (ou toca um .mp3 próprio se `config.audio.customMp3Url` for definido).
 * - Compatível com o desbloqueio por primeiro toque exigido no iOS Safari.
 */

const MUSIC_BOX_NOTES = [
  // Melodia suave de caixinha de música (fá maior / lá menor aconchegante)
  { f: 392.0, d: 0.9, v: 0.04 },  // G4
  { f: 440.0, d: 0.45, v: 0.035 },// A4
  { f: 392.0, d: 0.7, v: 0.038 }, // G4
  { f: 329.6, d: 1.2, v: 0.04 },  // E4
  { f: 392.0, d: 0.9, v: 0.04 },  // G4
  { f: 440.0, d: 0.45, v: 0.035 },// A4
  { f: 392.0, d: 0.7, v: 0.038 }, // G4
  { f: 329.6, d: 1.2, v: 0.04 },  // E4
  { f: 587.3, d: 0.85, v: 0.036 },// D5
  { f: 587.3, d: 0.55, v: 0.032 },// D5
  { f: 493.9, d: 1.25, v: 0.04 }, // B4
  { f: 523.3, d: 0.85, v: 0.038 },// C5
  { f: 523.3, d: 0.55, v: 0.032 },// C5
  { f: 392.0, d: 1.3, v: 0.04 },  // G4
  { f: 440.0, d: 0.85, v: 0.035 },// A4
  { f: 440.0, d: 0.5, v: 0.032 }, // A4
  { f: 523.3, d: 0.75, v: 0.038 },// C5
  { f: 493.9, d: 0.5, v: 0.032 }, // B4
  { f: 440.0, d: 0.6, v: 0.032 }, // A4
  { f: 392.0, d: 0.9, v: 0.038 }, // G4
  { f: 440.0, d: 0.45, v: 0.035 },// A4
  { f: 392.0, d: 0.65, v: 0.036 },// G4
  { f: 329.6, d: 1.45, v: 0.04 }, // E4
  { f: 0, d: 0.9, v: 0 },         // Pausa suave antes de repetir
];

export class ChristmasAudio {
  constructor(audioConfig = {}) {
    this.config = audioConfig;
    this.ctx = null;
    this.enabled = audioConfig.enabledByDefault !== false;
    this.unlocked = false;
    this.loopTimer = null;
    this.noteIndex = 0;
    this.customEl = null;

    if (audioConfig.customMp3Url) {
      this.customEl = new Audio(audioConfig.customMp3Url);
      this.customEl.loop = true;
      this.customEl.preload = "auto";
      this.customEl.volume = 0.42;
    }
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlockAndStart() {
    if (this.unlocked) return;
    this.unlocked = true;
    this.ensureContext();
    if (this.enabled) {
      this.startMusic();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    this.unlocked = true;
    this.ensureContext();
    if (this.enabled) {
      this.startMusic();
      this.playBell();
    } else {
      this.stopMusic();
    }
    return this.enabled;
  }

  startMusic() {
    if (!this.enabled) return;
    if (this.customEl) {
      this.customEl.play().catch(() => {});
      return;
    }
    this.stopMusic();
    this.scheduleNextNote();
  }

  stopMusic() {
    if (this.customEl) {
      this.customEl.pause();
    }
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  scheduleNextNote() {
    if (!this.enabled) return;
    const note = MUSIC_BOX_NOTES[this.noteIndex];
    this.noteIndex = (this.noteIndex + 1) % MUSIC_BOX_NOTES.length;

    if (note.f > 0 && this.ctx && this.ctx.state === "running") {
      this.playMusicBoxTone(note.f, note.d * 1.4, note.v);
    }
    this.loopTimer = setTimeout(() => this.scheduleNextNote(), note.d * 1000);
  }

  playMusicBoxTone(freq, duration, volume = 0.04) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    oscHarm.type = "triangle";
    oscHarm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    oscHarm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    oscHarm.start(now);
    osc.stop(now + duration + 0.05);
    oscHarm.stop(now + duration + 0.05);
  }

  // Efeitos sonoros sutis
  playStarChime() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((f, i) => {
      setTimeout(() => this.playMusicBoxTone(f, 1.35, 0.048), i * 80);
    });
  }

  playBell() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playMusicBoxTone(880, 0.75, 0.045);
    setTimeout(() => this.playMusicBoxTone(1318.5, 0.65, 0.03), 65);
  }

  playPaper() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.value = 0.055;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
  }

  playGiftPop() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);

    [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
      setTimeout(() => this.playMusicBoxTone(f, 0.9, 0.04), 120 + i * 70);
    });
  }

  playFinale() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
    notes.forEach((f, i) => {
      setTimeout(() => this.playMusicBoxTone(f, 1.8, 0.045), i * 110);
    });
  }
}
