// Piccoli aiuti condivisi tra slide e demo.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// colori semplici per il codice JavaScript (e un po' di Python): commenti, testi, numeri, parole chiave
const KW = /\b(const|let|var|new|function|return|if|else|for|while|import|from|export|true|false|def|class)\b/g;
export function highlight(line) {
  let ci = -1, q = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === q) q = null; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { q = ch; continue; }
    if ((ch === '/' && line[i + 1] === '/') || (ch === '#' && /^\s*$/.test(line.slice(0, i)))) { ci = i; break; }
  }
  const code = ci >= 0 ? line.slice(0, ci) : line;
  const comment = ci >= 0 ? line.slice(ci) : '';
  // si colorano prima i numeri e le parole chiave fuori dalle stringhe, poi le stringhe
  const parts = code.split(/('[^']*'|"[^"]*"|`[^`]*`)/g);
  let h = parts.map((p, i) => (i % 2
    ? `<span class="s">${esc(p)}</span>`
    : esc(p).replace(KW, '<span class="k">$1</span>').replace(/(^|[^\w#&])(\d+(\.\d+)?)/g, '$1<span class="n">$2</span>'))).join('');
  if (comment) h += `<span class="c">${esc(comment)}</span>`;
  return h;
}

// quali righe di "newLines" sono nuove rispetto a "oldLines"
export function diff(oldLines, newLines) {
  const count = new Map();
  for (const l of oldLines) count.set(l, (count.get(l) || 0) + 1);
  return newLines.map((l) => {
    const c = count.get(l) || 0;
    if (c > 0) { count.set(l, c - 1); return false; }
    return l.trim() !== '';
  });
}

export function codeHTML(lines, cls = []) {
  return lines.map((l, i) => `<div class="ln${cls[i] ? ' ' + cls[i] : ''}">${highlight(l) || ' '}</div>`).join('');
}

// carte da girare
export function flipCards(items, { cols = items.length, height = 300 } = {}) {
  return `<div class="grow" style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:22px;align-content:center">${items.map((it) => `
    <div class="flip" style="height:${height}px"><div class="in">
      <div class="face front">${it.ico ? `<span class="num">${it.ico}</span>` : ''}<b>${it.front}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</div>
      <div class="face back">${it.back}</div>
    </div></div>`).join('')}</div>`;
}
export function bindFlips(root) {
  $$('.flip', root).forEach((f) => (f.onclick = (e) => { e.stopPropagation(); f.classList.toggle('open'); }));
}

export function toast(text) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1600);
}

export async function copy(text, btn) {
  const old = btn?.textContent;
  try {
    await navigator.clipboard.writeText(text);
    if (btn) btn.textContent = 'Copiato';
  } catch {
    // ripiego per i browser che non permettono la copia (es. pagina aperta da file)
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove();
    if (btn) btn.textContent = ok ? 'Copiato' : 'Seleziona e copia a mano';
  }
  if (btn) setTimeout(() => (btn.textContent = old), 1600);
}

// three.js si carica da internet solo quando serve: se manca la rete le altre slide funzionano lo stesso
let threeP = null;
export function loadThree() {
  threeP ||= Promise.all([import('three'), import('three/addons/controls/OrbitControls.js')])
    .then(([THREE, oc]) => ({ THREE, OrbitControls: oc.OrbitControls }));
  return threeP;
}
export function threeError(box, err) {
  if (err) console.error(err);
  box.insertAdjacentHTML('beforeend', '<div class="err">Non riesco a caricare three.js.<br>Serve la connessione a internet.</div>');
}
