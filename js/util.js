export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function shuffle(arr) {
  const a = [...arr];
  for (let n = a.length - 1; n > 0; n--) {
    const k = Math.floor(Math.random() * (n + 1));
    [a[n], a[k]] = [a[k], a[n]];
  }
  return a;
}

export const sample = (arr, n) => shuffle(arr).slice(0, n);

/** Normalize an answer for comparison. keepAccents=false strips é→e etc. */
export function normalize(s, keepAccents = true) {
  let t = String(s).toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .replace(/\.\.\.|…/g, ' ')
    .replace(/[?!.,;:«»"()]/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!keepAccents) t = t.normalize('NFD').replace(/[̀-ͯ]/g, '');
  return t;
}

/** Compare a typed answer with the accepted answers. Returns 'exact' | 'accents' | false. */
export function checkAnswer(typed, answers) {
  const a = normalize(typed);
  if (!a) return false;
  if (answers.some((ans) => normalize(ans) === a)) return 'exact';
  const b = normalize(typed, false);
  if (answers.some((ans) => normalize(ans, false) === b)) return 'accents';
  return false;
}

export const TAG_LABELS = { informal: 'informal', slang: 'slang', vulgar: 'vulgar', formal: 'formal' };

export const tagHTML = (t) => (t ? `<span class="tag ${t}">${TAG_LABELS[t] || t}</span>` : '');

/** Two small play buttons: normal and slow. */
export function playButtons(text) {
  const s = esc(text);
  return `<button class="icon-btn play" data-say="${s}" aria-label="Play audio">🔊</button>` +
    `<button class="icon-btn play slow" data-say="${s}" data-slow="1" aria-label="Play slowly">🐢</button>`;
}

export const sayText = (item) => item.say || item.fr;

/** A tappable vocabulary row. */
export function itemRow(item) {
  return `<div class="item" data-say="${esc(sayText(item))}">
    <div class="item-main">
      <div class="item-fr">${esc(item.fr)} ${tagHTML(item.t)}</div>
      ${item.p ? `<div class="item-p">${esc(item.p)}</div>` : ''}
      <div class="item-en">${esc(item.en)}</div>
      ${item.n ? `<div class="item-n">${esc(item.n)}</div>` : ''}
    </div>
    <div class="item-btns">${playButtons(sayText(item))}</div>
  </div>`;
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Special characters keyboard for typing French on any device. */
export function accentBar(targetSelector) {
  const chars = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'û', 'ù', 'ë', 'ï', 'œ', "'"];
  return `<div class="accent-bar" data-target="${esc(targetSelector)}">${chars
    .map((c) => `<button type="button" class="accent-key" data-char="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
}

export function insertAtCursor(input, text) {
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;
  input.value = input.value.slice(0, start) + text + input.value.slice(end);
  const pos = start + text.length;
  input.focus();
  input.setSelectionRange(pos, pos);
}

/** Deterministic pick based on today's date (word of the day). */
export function dailyPick(arr) {
  const d = new Date();
  const seed = d.getFullYear() * 1000 + Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86_400_000);
  return arr[(seed * 2654435761) % arr.length >>> 0];
}
