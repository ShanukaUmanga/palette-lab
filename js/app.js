/* PaletteLab — browser-only color tools. User palettes are stored locally. */
const $ = (selector) => document.querySelector(selector);
const STORAGE_KEY = "palettelab.saved.v1";
const paletteRoot = $("#palette");
const message = $("#palette-message");
let palette = ["#6C3CE9", "#B44CFF", "#FF6B6B", "#FFB84D", "#17132B"].map(hex => ({ hex, locked: false }));

function randomHex() {
  return "#" + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, "0").toUpperCase();
}
function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1900);
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied to clipboard");
  } catch {
    showToast("Clipboard access is unavailable in this browser");
  }
}
function renderPalette() {
  paletteRoot.innerHTML = "";
  palette.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "swatch";
    const color = document.createElement("div");
    color.className = "swatch-color";
    color.style.background = item.hex;
    const lock = document.createElement("button");
    lock.className = "lock-btn";
    lock.type = "button";
    lock.title = item.locked ? "Unlock color" : "Lock color";
    lock.setAttribute("aria-label", lock.title);
    lock.textContent = item.locked ? "●" : "○";
    lock.addEventListener("click", () => {
      item.locked = !item.locked;
      renderPalette();
    });
    color.append(lock);
    const info = document.createElement("div");
    info.className = "swatch-info";
    const value = document.createElement("strong");
    value.textContent = item.hex;
    value.tabIndex = 0;
    value.title = "Click to copy HEX";
    value.style.cursor = "copy";
    value.addEventListener("click", () => copyText(item.hex));
    const label = document.createElement("span");
    label.textContent = `COLOR ${String(index + 1).padStart(2, "0")} · ${item.locked ? "LOCKED" : "READY"}`;
    info.append(value, label);
    card.append(color, info);
    paletteRoot.append(card);
  });
}
function generatePalette() {
  palette = palette.map(item => item.locked ? item : { hex: randomHex(), locked: false });
  renderPalette();
  message.textContent = "A fresh palette is ready.";
}
function getSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function savePalette() {
  const saved = getSaved();
  const colors = palette.map(item => item.hex);
  if (saved.some(item => JSON.stringify(item.colors) === JSON.stringify(colors))) {
    message.textContent = "This palette is already saved.";
    return;
  }
  saved.unshift({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, colors, created: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved.slice(0, 30)));
  message.textContent = "Palette saved to this browser.";
  renderSaved();
}
function renderSaved() {
  const root = $("#saved-list");
  const saved = getSaved();
  root.innerHTML = "";
  if (!saved.length) {
    root.innerHTML = '<div class="empty-state">Your collection is waiting for its first palette. Save one you love.</div>';
    return;
  }
  saved.forEach(item => {
    const card = document.createElement("article");
    card.className = "saved-item";
    const colors = document.createElement("div");
    colors.className = "saved-colors";
    item.colors.forEach(hex => {
      const swatch = document.createElement("span");
      swatch.style.background = hex;
      swatch.style.flex = "1";
      colors.append(swatch);
    });
    const bottom = document.createElement("div");
    bottom.className = "saved-item-bottom";
    const date = document.createElement("span");
    date.textContent = new Date(item.created).toLocaleDateString();
    const actions = document.createElement("div");
    const load = document.createElement("button");
    load.textContent = "Load";
    load.addEventListener("click", () => {
      palette = item.colors.map(hex => ({ hex, locked: false }));
      renderPalette();
      $("#studio").scrollIntoView({ behavior: "smooth" });
    });
    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(getSaved().filter(savedItem => savedItem.id !== item.id)));
      renderSaved();
    });
    actions.append(load, document.createTextNode(" · "), remove);
    bottom.append(date, actions);
    card.append(colors, bottom);
    root.append(card);
  });
}
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return { r: parseInt(clean.slice(0, 2), 16), g: parseInt(clean.slice(2, 4), 16), b: parseInt(clean.slice(4, 6), 16) };
}
function rgbToHsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) h = s = 0;
  else {
    const d = max - min;
    s = l > .5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      default: h = (r - g) / d + 4;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}
function updateConverter() {
  const hex = $("#single-color").value.toUpperCase();
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb);
  $("#selected-hex").textContent = hex;
  $("#hex-value").textContent = hex;
  $("#rgb-value").textContent = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  $("#hsl-value").textContent = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}
function linearChannel(value) {
  const channel = value / 255;
  return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
}
function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return .2126 * linearChannel(r) + .7152 * linearChannel(g) + .0722 * linearChannel(b);
}
function updateContrast() {
  const text = $("#text-color").value;
  const background = $("#background-color").value;
  $("#contrast-preview").style.color = text;
  $("#contrast-preview").style.background = background;
  const l1 = luminance(text), l2 = luminance(background);
  const ratio = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05);
  $("#ratio").textContent = `${ratio.toFixed(2)}:1`;
  const checks = [
    ["AA normal", ratio >= 4.5],
    ["AA large", ratio >= 3],
    ["AAA normal", ratio >= 7]
  ];
  $("#wcag-badges").innerHTML = checks.map(([label, pass]) => `<span class="${pass ? "pass" : ""}">${pass ? "✓" : "–"} ${label}</span>`).join("");
}
function updateGradient() {
  const value = `linear-gradient(${$("#grad-direction").value}, ${$("#grad-one").value}, ${$("#grad-two").value})`;
  $("#gradient-preview").style.background = value;
  return value;
}

$("#generate").addEventListener("click", generatePalette);
$("#save-palette").addEventListener("click", savePalette);
$("#copy-palette").addEventListener("click", () => copyText(palette.map(item => item.hex).join(", ")));
$("#export-css").addEventListener("click", () => {
  const css = `:root {\n${palette.map((item, i) => `  --color-${i + 1}: ${item.hex};`).join("\n")}\n}`;
  const blob = new Blob([css], { type: "text/css" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "palettelab-colors.css"; a.click();
  URL.revokeObjectURL(url);
  showToast("CSS file exported");
});
["grad-one", "grad-two", "grad-direction"].forEach(id => $(`#${id}`).addEventListener("input", updateGradient));
$("#copy-gradient").addEventListener("click", () => copyText(`background: ${updateGradient()};`));
["text-color", "background-color"].forEach(id => $(`#${id}`).addEventListener("input", updateContrast));
$("#single-color").addEventListener("input", updateConverter);
document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", () => copyText($(`#${button.dataset.copy}`).textContent));
});
$("#clear-saved").addEventListener("click", () => {
  if (!getSaved().length) return;
  if (window.confirm("Clear all saved palettes from this browser?")) {
    localStorage.removeItem(STORAGE_KEY);
    renderSaved();
  }
});

renderPalette();
renderSaved();
updateConverter();
updateContrast();
updateGradient();
