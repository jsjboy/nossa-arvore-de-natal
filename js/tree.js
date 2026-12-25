/**
 * Renderização da árvore interativa:
 * - Guirlandas delicadas de contas vermelhas (SVG)
 * - Luzinhas douradas pisca-pisca com efeito bokeh
 * - Bolinhas interativas (quantidade dinâmica, fechadas em aquarela -> abertas com foto)
 * - 3 presentes ilustrados na base da árvore (tampas separadas para pular ao abrir)
 */

const DEFAULT_COLORS = ["crimson", "blue", "ivory", "blush", "plum"];
const DEFAULT_PATTERNS = ["solid", "stripes", "band", "dots"];

/**
 * Calcula automaticamente posições em camadas triangulares dentro da silhueta do pinheiro
 * para qualquer quantidade de memórias (ex.: 20 -> 1 + 2 + 3 + 4 + 5 + 5).
 */
export function computeBaublePositions(count) {
  if (count <= 0) return [];
  let numRows = 1;
  while ((numRows * (numRows + 1)) / 2 < count) {
    numRows += 1;
  }

  const rows = Array.from({ length: numRows }, (_, i) => i + 1);
  let deficit = (numRows * (numRows + 1)) / 2 - count;
  for (let i = numRows - 1; i >= 0 && deficit > 0; i -= 1) {
    rows[i] -= 1;
    deficit -= 1;
  }

  const positions = [];
  for (let r = 0; r < numRows; r += 1) {
    const k = rows[r];
    if (k <= 0) continue;
    const t = numRows === 1 ? 0.5 : r / (numRows - 1);
    const yBase = 20 + t * 55;
    const halfW = 7 + t * 25;

    for (let c = 0; c < k; c += 1) {
      if (k === 1) {
        positions.push({
          x: 50,
          y: Number(yBase.toFixed(2)),
        });
      } else {
        const u = c / (k - 1);
        const x = 50 - halfW + u * (2 * halfW);
        const arc = Math.sin(u * Math.PI) * 1.8;
        const stagger = (r + c) % 2 === 0 ? -0.8 : 0.8;
        positions.push({
          x: Number(x.toFixed(2)),
          y: Number((yBase + arc + stagger).toFixed(2)),
        });
      }
    }
  }

  return positions;
}

// Curvas das guirlandas alinhadas ao pinheiro (viewBox 0 0 100 150 -> proporção ~0.667)
const GARLAND_PATHS = [
  "M 38 35 Q 50 41 62 34",
  "M 30 55 Q 50 65 70 53",
  "M 23 79 Q 50 92 77 77",
  "M 16 105 Q 50 120 84 102",
];

// Coordenadas das luzinhas douradas dentro da silhueta do pinheiro (% da .tree-stage)
const FAIRY_LIGHTS = [
  // Topo
  [48, 17, 7], [53, 21, 8], [43, 24, 9], [56, 28, 7],
  // Camada 2
  [38, 30, 8], [46, 33, 10], [54, 34, 8], [62, 32, 9],
  [34, 39, 9], [43, 41, 7], [52, 42, 10], [60, 41, 8], [66, 40, 7],
  // Camada 3
  [29, 46, 8], [38, 49, 10], [47, 50, 9], [56, 49, 10], [65, 48, 8], [71, 47, 7],
  [26, 56, 9], [36, 58, 8], [45, 59, 10], [55, 58, 9], [64, 57, 10], [73, 56, 8],
  // Camada 4
  [21, 63, 8], [31, 66, 10], [41, 67, 9], [51, 67, 11], [61, 66, 9], [71, 65, 10], [79, 64, 7],
  [17, 72, 8], [26, 74, 10], [37, 76, 9], [48, 76, 10], [59, 75, 9], [70, 74, 10], [82, 72, 8],
  [23, 80, 8], [34, 82, 9], [46, 83, 10], [58, 82, 8], [72, 81, 9],
];

export function buildGiftBoxSvg(theme = "pink-dots") {
  if (theme === "pink-dots") {
    return `
      <svg viewBox="0 0 120 112" aria-hidden="true">
        <g class="gift-body-group">
          <rect x="14" y="42" width="92" height="66" rx="4" fill="#dfafb2"/>
          <rect x="14" y="42" width="92" height="66" rx="4" fill="url(#dotsPink)" opacity="0.72"/>
          <rect x="52" y="42" width="16" height="66" fill="#f9f4eb"/>
          <rect x="14" y="42" width="92" height="6" fill="#b87c82" opacity="0.35"/>
          <rect x="14" y="42" width="92" height="66" rx="4" fill="none" stroke="#c38e93" stroke-width="1.2"/>
        </g>
        <g class="gift-lid-group">
          <rect x="8" y="28" width="104" height="18" rx="4" fill="#e9bec1" stroke="#c59095" stroke-width="1.2"/>
          <rect x="50" y="28" width="20" height="18" fill="#fcf8f1"/>
          <path d="M60 28 C46 6, 26 12, 34 25 C38 30, 50 30, 60 28 Z" fill="#fcf8f1" stroke="#d5c6b8" stroke-width="1.2"/>
          <path d="M60 28 C74 6, 94 12, 86 25 C82 30, 70 30, 60 28 Z" fill="#f4ede1" stroke="#d5c6b8" stroke-width="1.2"/>
          <circle cx="60" cy="27" r="6" fill="#fffdf8" stroke="#d5c6b8" stroke-width="1.2"/>
        </g>
        <defs>
          <pattern id="dotsPink" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="6" r="2.2" fill="#fcf4f4"/>
            <circle cx="13" cy="13" r="1.8" fill="#fcf4f4"/>
          </pattern>
        </defs>
      </svg>
    `;
  }

  if (theme === "blue-stripes") {
    return `
      <svg viewBox="0 0 140 132" aria-hidden="true">
        <g class="gift-body-group">
          <rect x="14" y="46" width="112" height="82" rx="4" fill="#b4c4d6"/>
          <rect x="14" y="46" width="112" height="82" rx="4" fill="url(#stripesBlue)" opacity="0.58"/>
          <rect x="61" y="46" width="18" height="82" fill="#d99499"/>
          <rect x="14" y="46" width="112" height="7" fill="#6f849d" opacity="0.28"/>
          <rect x="14" y="46" width="112" height="82" rx="4" fill="none" stroke="#8ea2b8" stroke-width="1.2"/>
          <!-- Etiqueta de coração pendurada -->
          <line x1="78" y1="54" x2="94" y2="74" stroke="#f5eee3" stroke-width="1.4"/>
          <g transform="translate(94,74) rotate(12)">
            <rect x="-10" y="0" width="22" height="26" rx="3" fill="#fcf8f0" stroke="#c8bdb0" stroke-width="1"/>
            <path d="M1 18 C1 18 -6 13 -6 9.5 C-6 7.5 -4.2 6 -2.5 6 C-1 6 0.2 6.8 1 8 C1.8 6.8 3 6 4.5 6 C6.2 6 8 7.5 8 9.5 C8 13 1 18 1 18 Z" fill="#a83335"/>
          </g>
        </g>
        <g class="gift-lid-group">
          <rect x="7" y="30" width="126" height="21" rx="4" fill="#c3d1e0" stroke="#8ea2b8" stroke-width="1.2"/>
          <rect x="59" y="30" width="22" height="21" fill="#d99499"/>
          <path d="M70 30 C52 2, 26 10, 38 26 C44 33, 58 32, 70 30 Z" fill="#dfa0a5" stroke="#b9757a" stroke-width="1.2"/>
          <path d="M70 30 C88 2, 114 10, 102 26 C96 33, 82 32, 70 30 Z" fill="#cf8a90" stroke="#b9757a" stroke-width="1.2"/>
          <path d="M64 31 L50 48 L57 49 L68 33 Z" fill="#d38e94"/>
          <path d="M76 31 L90 48 L83 49 L72 33 Z" fill="#c67f85"/>
          <circle cx="70" cy="29" r="7" fill="#e6adb1" stroke="#b9757a" stroke-width="1.2"/>
        </g>
        <defs>
          <pattern id="stripesBlue" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
            <rect width="5" height="16" fill="#eef3f8"/>
          </pattern>
        </defs>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 116 104" aria-hidden="true">
      <g class="gift-body-group">
        <rect x="13" y="38" width="90" height="62" rx="4" fill="#a83b40"/>
        <rect x="13" y="38" width="90" height="62" rx="4" fill="url(#dotsCrimson)" opacity="0.62"/>
        <rect x="50" y="38" width="16" height="62" fill="#f3eadb"/>
        <rect x="13" y="38" width="90" height="6" fill="#6b1f22" opacity="0.34"/>
        <rect x="13" y="38" width="90" height="62" rx="4" fill="none" stroke="#85272b" stroke-width="1.2"/>
      </g>
      <g class="gift-lid-group">
        <rect x="7" y="24" width="102" height="17" rx="4" fill="#bc4a4f" stroke="#85272b" stroke-width="1.2"/>
        <rect x="48" y="24" width="20" height="17" fill="#f8f1e4"/>
        <path d="M58 24 C44 4, 26 10, 34 22 C38 27, 48 26, 58 24 Z" fill="#f8f1e4" stroke="#cfc2ae" stroke-width="1.2"/>
        <path d="M58 24 C72 4, 90 10, 82 22 C78 27, 68 26, 58 24 Z" fill="#ece2d0" stroke="#cfc2ae" stroke-width="1.2"/>
        <circle cx="58" cy="23" r="6" fill="#fcf8f0" stroke="#cfc2ae" stroke-width="1.2"/>
      </g>
      <defs>
        <pattern id="dotsCrimson" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="5" r="2" fill="#f8dede"/>
          <circle cx="12" cy="12" r="1.6" fill="#f8dede"/>
        </pattern>
      </defs>
    </svg>
  `;
}

export function renderTreeDecorations({
  garlandsSvg,
  lightsLayer,
  baublesLayer,
  giftsLayer,
  config,
  onSelectMemory,
  onSelectGift,
}) {
  // 1. Guirlandas de contas vermelhas
  const garlandsMarkup = GARLAND_PATHS.map(
    (d) => `
      <path d="${d}" fill="none" stroke="rgba(164, 52, 54, 0.28)" stroke-width="0.65" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#b53b3e" stroke-width="1.35" stroke-dasharray="0.1 2.7" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="rgba(255, 224, 198, 0.45)" stroke-width="0.45" stroke-dasharray="0.1 2.7" stroke-linecap="round" stroke-dashoffset="0.15"/>
    `
  ).join("");
  garlandsSvg.innerHTML = garlandsMarkup;

  // 2. Luzinhas douradas
  lightsLayer.innerHTML = FAIRY_LIGHTS.map(([x, y, size], idx) => {
    const dur = (2.2 + ((idx * 17) % 19) / 10).toFixed(2);
    const delay = (((idx * 23) % 30) / 10).toFixed(2);
    return `<span class="fairy-light" style="left:${x}%;top:${y}%;--size:${size}px;--dur:${dur}s;--delay:-${delay}s"></span>`;
  }).join("");

  // 3. Bolinhas de memória (quantidade e distribuição automáticas)
  const memCount = config.memories.length;
  const autoPositions = computeBaublePositions(memCount);
  baublesLayer.dataset.density =
    memCount > 22 ? "dense" : memCount >= 13 ? "rich" : "normal";

  baublesLayer.innerHTML = "";
  config.memories.forEach((mem, index) => {
    const pos = autoPositions[index] || { x: 50, y: 50 };
    const x = typeof mem.x === "number" ? mem.x : pos.x;
    const y = typeof mem.y === "number" ? mem.y : pos.y;
    const color = mem.baubleColor || DEFAULT_COLORS[index % DEFAULT_COLORS.length];
    const pattern = mem.baublePattern || DEFAULT_PATTERNS[index % DEFAULT_PATTERNS.length];

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bauble-btn";
    btn.dataset.memoryIndex = String(index);
    btn.dataset.color = color;
    btn.dataset.pattern = pattern;
    btn.style.left = `${x}%`;
    btn.style.top = `${y}%`;
    btn.style.setProperty("--sway-dur", `${(4.1 + (index % 4) * 0.45).toFixed(2)}s`);
    btn.style.setProperty("--sway-delay", `${-((index * 0.7) % 3.5).toFixed(2)}s`);
    btn.setAttribute("aria-label", `Abrir lembrança ${index + 1}: ${mem.title}`);

    btn.innerHTML = `
      <span class="bauble-cap" aria-hidden="true"></span>
      <span class="bauble-sphere">
        <img class="bauble-photo-img" src="${mem.photo}" alt="" loading="lazy" style="object-position:${mem.focus || "center"}" />
      </span>
    `;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rect = btn.getBoundingClientRect();
      onSelectMemory(index, rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
    baublesLayer.appendChild(btn);
  });

  // 4. 3 caixas de presente na base
  giftsLayer.innerHTML = "";
  config.vouchers.forEach((voucher, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gift-btn";
    btn.dataset.giftIndex = String(index);
    btn.dataset.theme = voucher.boxTheme || "pink-dots";
    btn.setAttribute("aria-label", `Abrir presente ${voucher.number}: ${voucher.title}`);
    btn.innerHTML = `
      ${buildGiftBoxSvg(voucher.boxTheme)}
      <span class="gift-badge-open" aria-hidden="true">✓</span>
    `;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rect = btn.getBoundingClientRect();
      onSelectGift(index, rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
    giftsLayer.appendChild(btn);
  });
}

export function syncTreeOpenedState({ starBtn, baublesLayer, giftsLayer, state }) {
  starBtn.classList.toggle("is-opened", Boolean(state.star));

  baublesLayer.querySelectorAll(".bauble-btn").forEach((btn) => {
    const idx = Number(btn.dataset.memoryIndex);
    btn.classList.toggle("is-opened", state.memories.has(idx));
  });

  giftsLayer.querySelectorAll(".gift-btn").forEach((btn) => {
    const idx = Number(btn.dataset.giftIndex);
    btn.classList.toggle("is-opened", state.gifts.has(idx));
  });
}
