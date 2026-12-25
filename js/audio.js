/**
 * Áudio suave para a experiência:
 * - Usa uma caixinha de música natalina gerada via Web Audio API
 *   (ou toca um .mp3 próprio se `config.audio.customMp3Url` for definido).
 * - Compatível com o desbloqueio por primeiro toque, modo silencioso
 *   (via audioSession + canal de mídia) e retomada após interrupções no iOS/Android.
 */

const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

const MUSIC_BOX_NOTES = [
  // Melodia suave de caixinha de música (fá maior / lá menor aconchegante)
  { f: 392.0, d: 0.9, v: 0.15 },   // G4
  { f: 440.0, d: 0.45, v: 0.135 }, // A4
  { f: 392.0, d: 0.7, v: 0.145 },  // G4
  { f: 329.6, d: 1.2, v: 0.15 },   // E4
  { f: 392.0, d: 0.9, v: 0.15 },   // G4
  { f: 440.0, d: 0.45, v: 0.135 }, // A4
  { f: 392.0, d: 0.7, v: 0.145 },  // G4
  { f: 329.6, d: 1.2, v: 0.15 },   // E4
  { f: 587.3, d: 0.85, v: 0.14 },  // D5
  { f: 587.3, d: 0.55, v: 0.13 },  // D5
  { f: 493.9, d: 1.25, v: 0.15 },  // B4
  { f: 523.3, d: 0.85, v: 0.145 }, // C5
  { f: 523.3, d: 0.55, v: 0.13 },  // C5
  { f: 392.0, d: 1.3, v: 0.15 },   // G4
  { f: 440.0, d: 0.85, v: 0.135 }, // A4
  { f: 440.0, d: 0.5, v: 0.13 },   // A4
  { f: 523.3, d: 0.75, v: 0.145 }, // C5
  { f: 493.9, d: 0.5, v: 0.13 },   // B4
  { f: 440.0, d: 0.6, v: 0.13 },   // A4
  { f: 392.0, d: 0.9, v: 0.145 },  // G4
  { f: 440.0, d: 0.45, v: 0.135 }, // A4
  { f: 392.0, d: 0.65, v: 0.14 },  // G4
  { f: 329.6, d: 1.45, v: 0.15 },  // E4
  { f: 0, d: 0.9, v: 0 },          // Pausa suave antes de repetir
];

export class ChristmasAudio {
  constructor(audioConfig = {}) {
    this.config = audioConfig;
    this.ctx = null;
    this.outputNode = null;
    this.enabled = audioConfig.enabledByDefault !== false;
    this.unlocked = false;
    this.mediaUnlocked = false;
    this.loopTimer = null;
    this.noteIndex = 0;
    this.customEl = null;

    if (audioConfig.customMp3Url && typeof Audio !== "undefined") {
      this.customEl = new Audio(audioConfig.customMp3Url);
      this.customEl.loop = true;
      this.customEl.preload = "auto";
      this.customEl.playsInline = true;
      this.customEl.volume = 0.55;
    }

    this.bindMobileRecovery();
  }

  setAudioSessionPlayback() {
    if (typeof navigator !== "undefined" && "audioSession" in navigator) {
      try {
        navigator.audioSession.type = "playback";
      } catch {
        // Ignora navegadores que não permitem alterar audioSession
      }
    }
  }

  unlockMediaChannel() {
    this.setAudioSessionPlayback();
    if (this.mediaUnlocked || typeof Audio === "undefined") return;
    this.mediaUnlocked = true;
    try {
      const silentEl = new Audio(SILENT_WAV_DATA_URI);
      silentEl.playsInline = true;
      silentEl.volume = 0.01;
      const p = silentEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    } catch {
      // Sem suporte ou bloqueado antes do gesto do usuário
    }
  }

  ensureContext() {
    this.setAudioSessionPlayback();
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        if (typeof this.ctx.createDynamicsCompressor === "function") {
          const compressor = this.ctx.createDynamicsCompressor();
          compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
          compressor.knee.setValueAtTime(18, this.ctx.currentTime);
          compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
          compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
          compressor.release.setValueAtTime(0.15, this.ctx.currentTime);
          compressor.connect(this.ctx.destination);
          this.outputNode = compressor;
        } else {
          this.outputNode = this.ctx.destination;
        }
      }
    }
    if (this.ctx && this.ctx.state !== "running") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playSilentGestureBuffer(ctx) {
    if (!ctx) return;
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignora erro caso o navegador não permita buffer imediato
    }
  }

  bindMobileRecovery() {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    const recoverOnGesture = () => {
      if (this.unlocked && this.enabled && this.ctx && this.ctx.state !== "running") {
        this.unlockMediaChannel();
        this.ensureContext();
      }
    };

    window.addEventListener("touchstart", recoverOnGesture, { passive: true });
    window.addEventListener("pointerdown", recoverOnGesture, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.stopMusic();
      } else if (this.unlocked && this.enabled) {
        this.ensureContext();
        this.startMusic();
      }
    });
  }

  unlockAndStart() {
    this.unlockMediaChannel();
    const ctx = this.ensureContext();
    this.playSilentGestureBuffer(ctx);

    if (this.unlocked) {
      if (this.enabled && !this.loopTimer && !this.customEl) {
        this.startMusic();
      } else if (this.enabled && this.customEl && this.customEl.paused) {
        this.customEl.play().catch(() => {});
      }
      return;
    }

    this.unlocked = true;
    if (!this.enabled) return;

    if (this.customEl) {
      this.startMusic();
      return;
    }

    if (ctx && ctx.state !== "running") {
      ctx
        .resume()
        .then(() => {
          if (this.enabled) this.startMusic();
        })
        .catch(() => {
          if (this.enabled) this.startMusic();
        });
    } else {
      this.startMusic();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    this.unlocked = true;
    this.unlockMediaChannel();
    const ctx = this.ensureContext();
    this.playSilentGestureBuffer(ctx);

    if (this.enabled) {
      if (ctx && ctx.state !== "running") {
        ctx
          .resume()
          .then(() => {
            if (!this.enabled) return;
            this.startMusic();
            this.playBell();
          })
          .catch(() => {
            if (!this.enabled) return;
            this.startMusic();
            this.playBell();
          });
      } else {
        this.startMusic();
        this.playBell();
      }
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

    if (this.ctx && this.ctx.state !== "running") {
      this.ctx.resume().catch(() => {});
    }
    if (note.f > 0 && this.ctx && this.ctx.state === "running") {
      this.playMusicBoxTone(note.f, note.d * 1.4, note.v);
    }
    this.loopTimer = setTimeout(() => this.scheduleNextNote(), note.d * 1000);
  }

  playMusicBoxTone(freq, duration, volume = 0.15) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const target = this.outputNode || ctx.destination;

    const osc = ctx.createOscillator();
    const oscHarm2 = ctx.createOscillator();
    const oscHarm3 = ctx.createOscillator();
    const gain = ctx.createGain();
    const harm2Gain = ctx.createGain();
    const harm3Gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    oscHarm2.type = "triangle";
    oscHarm2.frequency.setValueAtTime(freq * 2, now);
    harm2Gain.gain.setValueAtTime(0.26, now);

    oscHarm3.type = "sine";
    oscHarm3.frequency.setValueAtTime(freq * 3, now);
    harm3Gain.gain.setValueAtTime(0.07, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    oscHarm2.connect(harm2Gain);
    harm2Gain.connect(gain);
    oscHarm3.connect(harm3Gain);
    harm3Gain.connect(gain);
    gain.connect(target);

    osc.start(now);
    oscHarm2.start(now);
    oscHarm3.start(now);
    osc.stop(now + duration + 0.05);
    oscHarm2.stop(now + duration + 0.05);
    oscHarm3.stop(now + duration + 0.05);
  }

  // Efeitos sonoros sutis
  playStarChime() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((f, i) => {
      setTimeout(() => this.playMusicBoxTone(f, 1.35, 0.15), i * 80);
    });
  }

  playBell() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playMusicBoxTone(880, 0.75, 0.16);
    setTimeout(() => this.playMusicBoxTone(1318.5, 0.65, 0.11), 65);
  }

  playPaper() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const target = this.outputNode || ctx.destination;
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
    gain.gain.value = 0.16;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(target);
    source.start();
  }

  playGiftPop() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const target = this.outputNode || ctx.destination;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain);
    gain.connect(target);
    osc.start(now);
    osc.stop(now + 0.22);

    [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
      setTimeout(() => this.playMusicBoxTone(f, 0.9, 0.13), 120 + i * 70);
    });
  }

  playFinale() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
    notes.forEach((f, i) => {
      setTimeout(() => this.playMusicBoxTone(f, 1.8, 0.15), i * 110);
    });
  }
}
