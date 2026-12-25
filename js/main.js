/**
 * Orquestrador principal da Árvore de Natal Interativa
 */

import { CHRISTMAS_CONFIG } from "./config.js";
import { ChristmasAudio } from "./audio.js";
import { SnowCanvas } from "./snow.js";
import { renderTreeDecorations, syncTreeOpenedState } from "./tree.js";
import { ModalController } from "./modals.js";

const STORAGE_KEY = "nossa_arvore_natal_state_v2";

function loadState(maxMemories, maxVouchers) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { star: false, memories: new Set(), gifts: new Set(), finaleShown: false };
    const parsed = JSON.parse(raw);
    const validMemories = Array.isArray(parsed.memories)
      ? parsed.memories.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < maxMemories)
      : [];
    const validGifts = Array.isArray(parsed.gifts)
      ? parsed.gifts.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < maxVouchers)
      : [];
    return {
      star: Boolean(parsed.star),
      memories: new Set(validMemories),
      gifts: new Set(validGifts),
      finaleShown: Boolean(parsed.finaleShown),
    };
  } catch {
    return { star: false, memories: new Set(), gifts: new Set(), finaleShown: false };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        star: state.star,
        memories: Array.from(state.memories),
        gifts: Array.from(state.gifts),
        finaleShown: state.finaleShown,
      })
    );
  } catch {
    // Sem suporte a localStorage (ex.: navegação privada restritiva)
  }
}

function init() {
  const cfg = CHRISTMAS_CONFIG;
  const body = document.body;
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const starBtn = document.getElementById("star-btn");
  const introCta = document.getElementById("intro-cta");
  const coupleHeading = document.getElementById("couple-heading");
  const surprisesSubtitle = document.getElementById("surprises-subtitle");
  const finaleReopenBtn = document.getElementById("finale-reopen-btn");
  const introTitle = document.getElementById("intro-title");
  const introHint = document.getElementById("intro-hint");
  const soundToggle = document.getElementById("sound-toggle");
  const resetBtn = document.getElementById("reset-btn");
  const garlandsSvg = document.getElementById("tree-garlands-svg");
  const lightsLayer = document.getElementById("fairy-lights-layer");
  const baublesLayer = document.getElementById("baubles-layer");
  const giftsLayer = document.getElementById("gifts-layer");
  const toastEl = document.getElementById("toast");

  document.title = cfg.meta.pageTitle;
  coupleHeading.textContent = `${cfg.couple.herName} e ${cfg.couple.hisName}`;
  introTitle.textContent = cfg.opening.subtitle;
  introHint.textContent = cfg.opening.hint;
  introCta.textContent = cfg.opening.ctaLabel;
  finaleReopenBtn.textContent = cfg.header.replayFinaleLabel;

  const state = loadState(cfg.memories.length, cfg.vouchers.length);
  const totalSurprises = 1 + cfg.memories.length + cfg.vouchers.length;

  const audio = new ChristmasAudio(cfg.audio);
  const snow = new SnowCanvas(document.getElementById("snow-canvas"));

  soundToggle.setAttribute("aria-pressed", String(audio.enabled));

  let phase = "intro";
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  function setPhase(nextPhase) {
    phase = nextPhase;
    body.dataset.phase = nextPhase;
    snow.setPhase(nextPhase);
    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        nextPhase === "tree" ? "#c9cfe3" : "#171d3d"
      );
    }
  }

  function getOpenedCount() {
    return (state.star ? 1 : 0) + state.memories.size + state.gifts.size;
  }

  function updateProgressUI() {
    const remaining = Math.max(0, totalSurprises - getOpenedCount());
    if (remaining === 0) {
      surprisesSubtitle.textContent = cfg.header.completeLabel;
      finaleReopenBtn.hidden = false;
    } else if (remaining === 1) {
      surprisesSubtitle.textContent = cfg.header.remainingSingular;
      finaleReopenBtn.hidden = true;
    } else {
      surprisesSubtitle.textContent = cfg.header.remainingPlural.replace("{n}", remaining);
      finaleReopenBtn.hidden = true;
    }
    syncTreeOpenedState({ starBtn, baublesLayer, giftsLayer, state });
  }

  function checkAndTriggerFinale() {
    if (getOpenedCount() >= totalSurprises && !state.finaleShown) {
      state.finaleShown = true;
      saveState(state);
      setTimeout(() => {
        setPhase("finale");
        modals.openFinaleModal();
      }, 450);
    }
  }

  const modals = new ModalController({
    config: cfg,
    audio,
    snow,
    onMemoryOpened: (idx) => {
      state.memories.add(idx);
      saveState(state);
      updateProgressUI();
    },
    onGiftOpened: (idx) => {
      state.gifts.add(idx);
      saveState(state);
      updateProgressUI();
    },
    onLetterOpened: () => {
      state.star = true;
      saveState(state);
      updateProgressUI();
    },
    onCloseAny: (prevType) => {
      if (prevType === "finale") {
        setPhase("tree");
      } else {
        checkAndTriggerFinale();
      }
    },
  });

  function lightUpTree(x, y) {
    audio.unlockAndStart();
    if (phase === "intro") {
      setPhase("tree");
      audio.playStarChime();
      snow.triggerSparkleBurst(x ?? window.innerWidth / 2, y ?? window.innerHeight * 0.25, 32);
    }
  }

  // Renderiza luzes, guirlandas, bolinhas e presentes
  renderTreeDecorations({
    garlandsSvg,
    lightsLayer,
    baublesLayer,
    giftsLayer,
    config: cfg,
    onSelectMemory: (idx, cx, cy) => {
      audio.unlockAndStart();
      if (phase === "intro") {
        lightUpTree(cx, cy);
        return;
      }
      snow.triggerSparkleBurst(cx, cy, 18);
      modals.openMemoryModal(idx);
    },
    onSelectGift: (idx, cx, cy) => {
      audio.unlockAndStart();
      if (phase === "intro") {
        lightUpTree(cx, cy);
        return;
      }
      snow.triggerSparkleBurst(cx, cy, 22);
      modals.openGiftModal(idx);
    },
  });

  updateProgressUI();
  setPhase("intro");

  // Clique na estrela
  starBtn.addEventListener("click", () => {
    const rect = starBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    if (phase === "intro") {
      lightUpTree(cx, cy);
      return;
    }

    audio.unlockAndStart();
    state.star = true;
    saveState(state);
    updateProgressUI();
    snow.triggerSparkleBurst(cx, cy, 26);
    modals.openStarModal();
  });

  // Botão da abertura
  introCta.addEventListener("click", () => {
    const rect = starBtn.getBoundingClientRect();
    lightUpTree(rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  // Reabrir cartão final
  finaleReopenBtn.addEventListener("click", () => {
    audio.unlockAndStart();
    setPhase("finale");
    modals.openFinaleModal();
  });

  // Som
  soundToggle.addEventListener("click", () => {
    const isOn = audio.toggle();
    soundToggle.setAttribute("aria-pressed", String(isOn));
    showToast(isOn ? "Música ligada ♪" : "Música silenciada");
  });

  // Reiniciar surpresas (útil para testar ou rever tudo do zero)
  resetBtn.addEventListener("click", () => {
    state.star = false;
    state.memories.clear();
    state.gifts.clear();
    state.finaleShown = false;
    saveState(state);
    updateProgressUI();
    setPhase("intro");
    showToast("Árvore reiniciada — toque na estrela!");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
