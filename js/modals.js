/**
 * Modais da experiência:
 * 1. Estrela (contador exato ao vivo + mão do Papai Noel entregando envelope)
 * 2. Carta completa
 * 3. Bolinha de memória (flip 3D + legenda palavra por palavra + paginação/swipe)
 * 4. Presentes (caixa tremendo + tampa pulando -> envelope verde estrelado -> Vale vintage)
 * 5. Cartão postal final ("A nossa árvore está completa")
 */

import { buildGiftBoxSvg } from "./tree.js";

function interpolate(text, couple) {
  return String(text || "")
    .replaceAll("{herName}", couple.herName)
    .replaceAll("{hisName}", couple.hisName)
    .replaceAll("{year}", couple.yearLabel);
}

function isVideoMemory(mem) {
  return Boolean(
    mem &&
      (mem.mediaType === "video" ||
        mem.video ||
        /\.(mp4|webm|mov)$/i.test(mem.photo || ""))
  );
}

/** Calcula diferença exata de calendário (anos, meses, dias, HH:MM:SS) */
export function computeElapsed(startIso) {
  const start = new Date(startIso);
  const now = new Date();
  if (Number.isNaN(start.getTime()) || now < start) {
    return { years: 0, months: 0, days: 0, hh: "00", mm: "00", ss: "00" };
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonthEnd.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");

  return { years, months, days, hh, mm, ss };
}

function getVoucherIconSvg(iconType) {
  if (iconType === "dinner") {
    return `
      <svg viewBox="0 0 110 100" aria-hidden="true">
        <ellipse cx="55" cy="84" rx="44" ry="8" fill="#e9dfd2"/>
        <!-- Vela -->
        <rect x="50" y="34" width="10" height="44" rx="3" fill="#fcf6ea" stroke="#d5c6b2" stroke-width="1.4"/>
        <path d="M55 12 Q64 24 55 34 Q46 24 55 12 Z" fill="#f3be4f"/>
        <path d="M55 19 Q59 25 55 31 Q51 25 55 19 Z" fill="#fff8d6"/>
        <!-- Taças -->
        <g stroke="#9e2a2b" stroke-width="1.6" fill="none">
          <path d="M22 36 Q22 56 32 56 Q42 56 42 36 Z" fill="#f2d6d6"/>
          <line x1="32" y1="56" x2="32" y2="78"/>
          <line x1="23" y1="78" x2="41" y2="78"/>
          <path d="M68 36 Q68 56 78 56 Q88 56 88 36 Z" fill="#f2d6d6"/>
          <line x1="78" y1="56" x2="78" y2="78"/>
          <line x1="69" y1="78" x2="87" y2="78"/>
        </g>
        <path d="M23.5 46 Q32 49 40.5 46 L40 50 Q32 56 24 50 Z" fill="#a8333a" opacity="0.72"/>
        <path d="M69.5 46 Q78 49 86.5 46 L86 50 Q78 56 70 50 Z" fill="#a8333a" opacity="0.72"/>
      </svg>
    `;
  }

  if (iconType === "movie") {
    return `
      <svg viewBox="0 0 110 100" aria-hidden="true">
        <ellipse cx="55" cy="86" rx="40" ry="7" fill="#e9dfd2"/>
        <!-- Pipoca -->
        <circle cx="40" cy="34" r="10" fill="#fff8df" stroke="#e0cb9a" stroke-width="1.3"/>
        <circle cx="54" cy="28" r="11" fill="#fffdf2" stroke="#e0cb9a" stroke-width="1.3"/>
        <circle cx="69" cy="34" r="10" fill="#fcefb9" stroke="#e0cb9a" stroke-width="1.3"/>
        <polygon points="34,38 76,38 69,82 41,82" fill="#fcf6ec" stroke="#c8b7a5" stroke-width="1.3"/>
        <polygon points="41,38 49,38 47,82 42,82" fill="#a8333a"/>
        <polygon points="56,38 64,38 61,82 55,82" fill="#a8333a"/>
        <!-- Ingresso -->
        <g transform="translate(64,54) rotate(12)">
          <rect x="0" y="0" width="36" height="22" rx="3" fill="#f7e7c8" stroke="#9e2a2b" stroke-width="1.4"/>
          <line x1="8" y1="7" x2="28" y2="7" stroke="#9e2a2b" stroke-width="1.4"/>
          <line x1="8" y1="13" x2="22" y2="13" stroke="#9e2a2b" stroke-width="1.2"/>
        </g>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 116 100" aria-hidden="true">
      <ellipse cx="58" cy="88" rx="40" ry="7" fill="#e9dfd2"/>
      <!-- Sacolas no carrinho -->
      <rect x="34" y="24" width="22" height="30" rx="2" fill="#d9a559" stroke="#a67532" stroke-width="1.3"/>
      <rect x="52" y="18" width="18" height="34" rx="2" fill="#7e98b6" stroke="#536b88" stroke-width="1.3"/>
      <rect x="64" y="26" width="22" height="28" rx="2" fill="#b34d6a" stroke="#7c2e45" stroke-width="1.3"/>
      <!-- Carrinho -->
      <path d="M16 24 L28 24 L36 66 L86 66 L94 34 L31 34" fill="none" stroke="#858991" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="34" y1="50" x2="90" y2="50" stroke="#a4a9b2" stroke-width="2"/>
      <line x1="50" y1="34" x2="52" y2="66" stroke="#a4a9b2" stroke-width="2"/>
      <line x1="70" y1="34" x2="68" y2="66" stroke="#a4a9b2" stroke-width="2"/>
      <path d="M16 24 L22 24" stroke="#9e2a2b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="44" cy="78" r="7" fill="#595d66"/>
      <circle cx="78" cy="78" r="7" fill="#595d66"/>
      <circle cx="44" cy="78" r="2.6" fill="#fcfaf5"/>
      <circle cx="78" cy="78" r="2.6" fill="#fcfaf5"/>
    </svg>
  `;
}

export class ModalController {
  constructor({ config, audio, snow, onMemoryOpened, onGiftOpened, onLetterOpened, onCloseAny }) {
    this.config = config;
    this.audio = audio;
    this.snow = snow;
    this.onMemoryOpened = onMemoryOpened;
    this.onGiftOpened = onGiftOpened;
    this.onLetterOpened = onLetterOpened;
    this.onCloseAny = onCloseAny;

    this.backdrop = document.getElementById("modal-backdrop");
    this.closeBtn = document.getElementById("modal-close-btn");
    this.modalLayer = document.getElementById("modal-layer");
    this.modalSlot = document.getElementById("modal-slot");

    this.activeType = null;
    this.activeMemoryIdx = 0;
    this.counterTimer = null;
    this.unwrapTimers = [];
    this.touchStartX = null;

    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleClose = this.handleClose.bind(this);

    this.closeBtn.addEventListener("click", this.handleClose);
    this.backdrop.addEventListener("click", this.handleClose);
    window.addEventListener("keydown", this.handleKeyDown);
  }

  clearTimers() {
    if (this.counterTimer) {
      clearInterval(this.counterTimer);
      this.counterTimer = null;
    }
    this.unwrapTimers.forEach((id) => clearTimeout(id));
    this.unwrapTimers = [];
    this.modalSlot?.querySelectorAll("video").forEach((vid) => {
      try {
        vid.pause();
      } catch {
        // Ignora erro ao pausar vídeo removido
      }
    });
  }

  openShell(type, { nightBackdrop = false, showClose = true } = {}) {
    this.clearTimers();
    this.activeType = type;

    document.body.classList.add("modal-open");
    this.backdrop.classList.toggle("modal-backdrop--night", nightBackdrop);
    this.modalLayer.classList.toggle("modal-layer--finale", type === "finale");
    this.backdrop.hidden = false;
    this.modalLayer.hidden = false;
    this.closeBtn.hidden = !showClose;

    requestAnimationFrame(() => {
      this.backdrop.classList.add("is-open");
      this.modalLayer.classList.add("is-open");
    });

    this.modalLayer.scrollTop = 0;
  }

  handleClose() {
    if (!this.activeType) return;
    const prevType = this.activeType;
    this.clearTimers();
    this.activeType = null;

    this.backdrop.classList.remove("is-open");
    this.modalLayer.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    this.closeBtn.hidden = true;

    setTimeout(() => {
      if (!this.activeType) {
        this.backdrop.hidden = true;
        this.modalLayer.hidden = true;
        this.modalSlot.innerHTML = "";
        this.backdrop.classList.remove("modal-backdrop--night");
        this.modalLayer.classList.remove("modal-layer--finale");
      }
    }, 340);

    if (this.onCloseAny) {
      this.onCloseAny(prevType);
    }
  }

  handleKeyDown(e) {
    if (!this.activeType) return;
    if (e.key === "Escape") {
      this.handleClose();
    } else if (this.activeType === "memory") {
      if (e.key === "ArrowLeft") this.navigateMemory(-1);
      if (e.key === "ArrowRight") this.navigateMemory(1);
    }
  }

  /* 1. MODAL DA ESTRELA */
  openStarModal() {
    const { couple, letter } = this.config;
    this.openShell("star");
    this.audio.playStarChime();

    this.modalSlot.innerHTML = `
      <div class="star-modal-content">
        <div class="modal-star-wrap">
          <div class="modal-star-rays" aria-hidden="true"></div>
          <img class="modal-star-img" src="./assets/art/star-watercolor.png" alt="Estrela dourada" />
        </div>

        <p class="counter-eyebrow">Nossa estrela brilha há</p>

        <div class="counter-grid" aria-live="off">
          <div class="counter-cell">
            <span class="counter-num" id="cnt-years">0</span>
            <span class="counter-label" id="lbl-years">ANOS</span>
          </div>
          <div class="counter-cell">
            <span class="counter-num" id="cnt-months">0</span>
            <span class="counter-label" id="lbl-months">MESES</span>
          </div>
          <div class="counter-cell">
            <span class="counter-num" id="cnt-days">0</span>
            <span class="counter-label" id="lbl-days">DIAS</span>
          </div>
        </div>

        <p class="counter-clock-line">
          <span>e contando</span>
          <span class="counter-hms" id="cnt-hms">00:00:00</span>
        </p>
        <p class="counter-since">desde ${couple.displayStartDate}</p>

        <p class="letter-prompt">${interpolate(letter.prompt, couple)}</p>

        <div class="santa-delivery-stage">
          <button type="button" class="vintage-envelope-btn" id="open-letter-btn" aria-label="Abrir carta">
            <svg class="envelope-holly" viewBox="0 0 60 44" aria-hidden="true">
              <path d="M26 24 C14 10, 4 12, 8 24 C12 34, 22 30, 26 24 Z" fill="#4f7a55"/>
              <path d="M28 24 C36 8, 52 10, 46 24 C42 32, 32 30, 28 24 Z" fill="#3a6142"/>
              <circle cx="24" cy="24" r="5" fill="#b33438"/>
              <circle cx="31" cy="22" r="4.8" fill="#9e2a2b"/>
              <circle cx="28" cy="29" r="4.6" fill="#c74347"/>
            </svg>
            <span class="envelope-twine-h" aria-hidden="true"></span>
            <span class="envelope-twine-v" aria-hidden="true"></span>
            <svg class="envelope-bow" viewBox="0 0 42 30" aria-hidden="true">
              <path d="M21 15 C12 4, 2 8, 7 18 C11 23, 18 19, 21 15 Z" fill="none" stroke="#9e2a2b" stroke-width="2.6"/>
              <path d="M21 15 C30 4, 40 8, 35 18 C31 23, 24 19, 21 15 Z" fill="none" stroke="#9e2a2b" stroke-width="2.6"/>
              <path d="M21 16 L12 28 M21 16 L30 28" stroke="#9e2a2b" stroke-width="2.4" stroke-linecap="round"/>
              <circle cx="21" cy="15" r="3" fill="#852022"/>
            </svg>
            <span class="envelope-postmark" aria-hidden="true">
              CORREIO
              <span>★</span>
              NATAL
            </span>
            <span class="envelope-stamp" aria-hidden="true">
              <img src="${letter.stampPhoto}" alt="" />
            </span>
            <span class="envelope-address">
              <span class="envelope-to-label">para</span>
              <span class="envelope-to-name">${couple.herName}</span>
              <span class="envelope-from">${interpolate(letter.envelopeFrom, couple)}</span>
            </span>
          </button>

          <img class="santa-hand-img" src="./assets/art/santa-hand.png" alt="" aria-hidden="true" />
        </div>

        <p class="envelope-tap-hint">${letter.envelopeHint}</p>
      </div>
    `;

    const updateClock = () => {
      const e = computeElapsed(couple.startDate);
      const yrsEl = document.getElementById("cnt-years");
      if (!yrsEl) return;
      yrsEl.textContent = e.years;
      document.getElementById("lbl-years").textContent = e.years === 1 ? "ANO" : "ANOS";
      document.getElementById("cnt-months").textContent = e.months;
      document.getElementById("lbl-months").textContent = e.months === 1 ? "MÊS" : "MESES";
      document.getElementById("cnt-days").textContent = e.days;
      document.getElementById("lbl-days").textContent = e.days === 1 ? "DIA" : "DIAS";
      document.getElementById("cnt-hms").textContent = `${e.hh}:${e.mm}:${e.ss}`;
    };

    updateClock();
    this.counterTimer = setInterval(updateClock, 1000);

    document.getElementById("open-letter-btn").addEventListener("click", () => {
      this.audio.playPaper();
      if (this.onLetterOpened) this.onLetterOpened();
      this.openLetterModal();
    });
  }

  /* 2. MODAL DA CARTA ABERTA */
  openLetterModal() {
    const { couple, letter } = this.config;
    this.openShell("letter");

    const paragraphsHtml = letter.paragraphs
      .map((p) => `<p>${interpolate(p, couple)}</p>`)
      .join("");

    this.modalSlot.innerHTML = `
      <div class="letter-modal-wrap">
        <div class="letter-card" role="document">
          <div class="letter-header-deco">✦ ${couple.yearLabel} ✦</div>
          <h2 class="letter-salutation">${interpolate(letter.salutation, couple)}</h2>
          <div class="letter-body">${paragraphsHtml}</div>
          <p class="letter-signature">${interpolate(letter.signature, couple)}</p>
        </div>
        <button type="button" class="letter-back-btn" id="letter-back-to-star">← Voltar para a estrela</button>
      </div>
    `;

    document.getElementById("letter-back-to-star").addEventListener("click", () => {
      this.openStarModal();
    });
  }

  /* 3. MODAL DAS MEMÓRIAS (dinâmico) */
  openMemoryModal(index) {
    this.activeMemoryIdx = index;
    this.openShell("memory");
    this.renderMemorySlide(index, { playFlip: true });
  }

  navigateMemory(delta) {
    const total = this.config.memories.length;
    const next = this.activeMemoryIdx + delta;
    if (next < 0 || next >= total) return;
    this.activeMemoryIdx = next;
    this.renderMemorySlide(next, { playFlip: true });
  }

  renderMemorySlide(index, { playFlip = true } = {}) {
    const total = this.config.memories.length;
    const mem = this.config.memories[index];
    const isVideo = isVideoMemory(mem);

    this.audio.playBell();
    if (this.onMemoryOpened) this.onMemoryOpened(index);

    const mediaHtml = isVideo
      ? `<video
          class="ornament-media-video"
          src="${mem.video || mem.photo}"
          ${mem.photo && mem.video ? `poster="${mem.photo}"` : ""}
          style="object-position:${mem.focus || "center"}"
          autoplay
          loop
          muted
          playsinline
          preload="auto"
          aria-label="${mem.title}"
        ></video>`
      : `<img src="${mem.photo}" alt="${mem.title}" style="object-position:${mem.focus || "center"}" />`;

    const wordsHtml = mem.caption
      .split(/\s+/)
      .map((word, wi) => `<span class="word" style="--wd:${(0.45 + wi * 0.085).toFixed(2)}s">${word}</span>`)
      .join(" ");

    this.modalSlot.innerHTML = `
      <div class="memory-modal-content" id="memory-swipe-zone">
        <div class="ornament-hanger">
          <span class="ornament-thread" aria-hidden="true"></span>
          <span class="ornament-metal-cap" aria-hidden="true"></span>
          <div class="ornament-flip-scene">
            <div class="ornament-flip-card ${playFlip ? "" : "is-flipped"}" id="ornament-flip-card">
              <div class="ornament-face ornament-face--front" aria-hidden="true"></div>
              <div class="ornament-face ornament-face--back">
                ${mediaHtml}
              </div>
            </div>
          </div>
        </div>

        ${mem.date ? `<p class="memory-date">${mem.date}</p>` : ""}

        <div class="memory-title-row">
          <h2 class="memory-title">${mem.title}</h2>
        </div>

        <p class="memory-caption">${wordsHtml}</p>

        <div class="memory-pagination">
          <button type="button" class="page-arrow-btn" id="mem-prev" aria-label="Lembrança anterior" ${index === 0 ? "disabled" : ""}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <span class="page-counter">${index + 1} de ${total}</span>
          <button type="button" class="page-arrow-btn" id="mem-next" aria-label="Próxima lembrança" ${index === total - 1 ? "disabled" : ""}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </div>
    `;

    // Garante autoplay mudo em loop também no iOS/Safari
    const vid = this.modalSlot.querySelector(".ornament-media-video");
    if (vid) {
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      vid.play().catch(() => {});
    }

    // Aciona giro 3D revelando a foto dentro da bolinha
    if (playFlip) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const card = document.getElementById("ornament-flip-card");
          if (card) card.classList.add("is-flipped");
        }, 160);
      });
    }

    document.getElementById("mem-prev")?.addEventListener("click", () => this.navigateMemory(-1));
    document.getElementById("mem-next")?.addEventListener("click", () => this.navigateMemory(1));

    // Suporte a swipe horizontal no iOS
    const swipeZone = document.getElementById("memory-swipe-zone");
    if (swipeZone) {
      swipeZone.addEventListener("touchstart", (e) => {
        this.touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      swipeZone.addEventListener("touchend", (e) => {
        if (this.touchStartX === null) return;
        const diff = e.changedTouches[0].clientX - this.touchStartX;
        this.touchStartX = null;
        if (Math.abs(diff) > 48) {
          this.navigateMemory(diff < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
  }

  /* 4. MODAL DOS PRESENTES (3 estágios: caixa -> envelope -> vale) */
  openGiftModal(index) {
    const voucher = this.config.vouchers[index];
    const { couple } = this.config;
    this.openShell("gift");
    this.audio.playGiftPop();
    if (this.onGiftOpened) this.onGiftOpened(index);

    // Estágio 1: Caixa tremendo + tampa pulando no ar
    this.modalSlot.innerHTML = `
      <div class="gift-modal-content">
        <div class="gift-unwrap-stage">
          <div class="gift-box-zoom">
            ${buildGiftBoxSvg(voucher.boxTheme)}
          </div>
        </div>
      </div>
    `;

    // Faíscas no instante em que a tampa salta
    this.unwrapTimers.push(
      setTimeout(() => {
        this.snow.triggerSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.44, 26);
      }, 600)
    );

    // Estágio 2: Envelope creme com forro verde-pinheiro estrelado
    this.unwrapTimers.push(
      setTimeout(() => {
        if (this.activeType !== "gift") return;
        this.audio.playPaper();
        this.modalSlot.innerHTML = `
          <div class="gift-modal-content">
            <div class="gift-unwrap-stage">
              <div class="gift-envelope-stage">
                <div class="gift-env-flap" aria-hidden="true"></div>
                <div class="gift-env-peek-card" aria-hidden="true">
                  <div class="gift-env-peek-eyebrow">✦ ${couple.yearLabel} ✦</div>
                  <div class="gift-env-peek-title">Vale</div>
                </div>
                <div class="gift-env-back" aria-hidden="true"></div>
                <div class="gift-env-front" aria-hidden="true"></div>
                <div class="gift-env-front-bottom">
                  <span>Para ${couple.herName}</span>
                </div>
              </div>
            </div>
          </div>
        `;
      }, 1350)
    );

    // Estágio 3: Cartão-Vale vintage completo
    this.unwrapTimers.push(
      setTimeout(() => {
        if (this.activeType !== "gift") return;
        this.audio.playBell();
        this.modalSlot.innerHTML = `
          <div class="gift-modal-content voucher-card-wrap">
            <article class="voucher-card" aria-label="Vale presente ${voucher.title}">
              <p class="voucher-eyebrow">✦ ${couple.yearLabel} ✦</p>
              <h2 class="voucher-wordmark">Vale</h2>
              <svg class="voucher-flourish" viewBox="0 0 120 12" aria-hidden="true">
                <path d="M6 7 Q32 2 60 7 T114 6" fill="none" stroke="#9e2a2b" stroke-width="1.3" stroke-linecap="round" opacity="0.72"/>
              </svg>
              <p class="voucher-entitles">Este vale dá direito a</p>

              <div class="voucher-illustration-box">
                ${getVoucherIconSvg(voucher.iconType)}
              </div>

              <h3 class="voucher-title">${voucher.title}</h3>
              <p class="voucher-description">${voucher.description}</p>

              <div class="voucher-fields">
                <div class="voucher-field">
                  <span class="voucher-field-label">Para</span>
                  <span class="voucher-field-value">${couple.herName}</span>
                </div>
                <div class="voucher-field">
                  <span class="voucher-field-label">De</span>
                  <span class="voucher-field-value">${couple.hisName}</span>
                </div>
              </div>

              <div class="voucher-stub">
                <span>${voucher.number}</span>
                <span>${voucher.validity}</span>
              </div>
            </article>
          </div>
        `;
      }, 2450)
    );
  }

  /* 5. CARTÃO POSTAL FINAL */
  openFinaleModal() {
    const { couple, finale } = this.config;
    this.openShell("finale", { nightBackdrop: true, showClose: false });
    this.audio.playFinale();
    this.snow.triggerSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.34, 34);

    this.modalSlot.innerHTML = `
      <div class="finale-wrap">
        <div class="finale-wreath-badge" aria-hidden="true">
          <img class="finale-wreath-img" src="./assets/art/wreath-watercolor.png" alt="" />
          <img class="finale-star-img" src="./assets/art/star-watercolor.png" alt="" />
        </div>
        <article class="finale-card">
          <p class="finale-eyebrow">${interpolate(finale.eyebrow, couple)}</p>
          <h2 class="finale-heading">${interpolate(finale.heading, couple)}</h2>
          <p class="finale-message">${interpolate(finale.message, couple)}</p>
          <p class="finale-signature">${interpolate(finale.signature, couple)}</p>
        </article>
        <button type="button" class="finale-return-btn" id="finale-return-btn">
          ${finale.buttonText}
        </button>
      </div>
    `;

    document.getElementById("finale-return-btn").addEventListener("click", () => {
      this.handleClose();
    });
  }
}
