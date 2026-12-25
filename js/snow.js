/**
 * Canvas 2D de alta densidade (Retina/iOS) com:
 * - Neve caindo suavemente em camadas de profundidade
 * - Estrelinhas cintilantes nas fases noturnas (intro e finale)
 * - Explosões delicadas de faíscas douradas ao abrir surpresas
 */

export class SnowCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.phase = "intro";
    this.flakes = [];
    this.stars = [];
    this.sparkles = [];
    this.rafId = null;
    this.lastTime = 0;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.resize = this.resize.bind(this);
    this.tick = this.tick.bind(this);

    window.addEventListener("resize", this.resize, { passive: true });
    this.resize();
    this.seedParticles();
    this.start();
  }

  setPhase(phase) {
    this.phase = phase;
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  seedParticles() {
    const isSmall = this.width < 600;
    const flakeCount = this.reducedMotion ? 24 : isSmall ? 58 : 90;
    this.flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      r: 1.2 + Math.random() * 2.8,
      speedY: 16 + Math.random() * 28,
      driftAmp: 12 + Math.random() * 20,
      driftFreq: 0.4 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.52,
    }));

    const starCount = isSmall ? 38 : 65;
    this.stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * (this.height * 0.68),
      r: 0.8 + Math.random() * 1.9,
      twinkleSpeed: 1.1 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  triggerSparkleBurst(x, y, count = 24) {
    if (this.reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 55 + Math.random() * 145;
      this.sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 35,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.55,
        r: 1.8 + Math.random() * 2.6,
        color: i % 3 === 0 ? "#fffdf0" : i % 3 === 1 ? "#f7d97e" : "#e3a94e",
      });
    }
  }

  start() {
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  tick(now) {
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    const t = now / 1000;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Estrelinhas cintilantes no céu noturno
    if (this.phase === "intro" || this.phase === "finale") {
      for (const s of this.stars) {
        const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.twinkleSpeed + s.phase));
        ctx.fillStyle = `rgba(255, 248, 224, ${(twinkle * 0.82).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Neve suave
    const snowTint = this.phase === "tree" ? "255, 255, 255" : "242, 246, 255";
    for (const f of this.flakes) {
      if (!this.reducedMotion) {
        f.y += f.speedY * dt;
        const dx = Math.sin(t * f.driftFreq + f.phase) * f.driftAmp * dt;
        f.x += dx;

        if (f.y > this.height + 10) {
          f.y = -10;
          f.x = Math.random() * this.width;
        }
        if (f.x < -12) f.x = this.width + 12;
        if (f.x > this.width + 12) f.x = -12;
      }

      ctx.fillStyle = `rgba(${snowTint}, ${f.alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Faíscas douradas temporárias
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const p = this.sparkles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.sparkles.splice(i, 1);
        continue;
      }
      p.vy += 120 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const alpha = 1 - p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.life * 3.5);
      // Estrelinha de 4 pontas
      ctx.beginPath();
      const s = p.r;
      ctx.moveTo(0, -s * 1.9);
      ctx.quadraticCurveTo(0, 0, s * 1.9, 0);
      ctx.quadraticCurveTo(0, 0, 0, s * 1.9);
      ctx.quadraticCurveTo(0, 0, -s * 1.9, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s * 1.9);
      ctx.fill();
      ctx.restore();
    }

    this.rafId = requestAnimationFrame(this.tick);
  }
}
