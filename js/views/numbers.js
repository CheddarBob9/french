import { toFrench, RANGES, randInt } from '../numbers.js';
import { speak, supported as ttsSupported } from '../speech.js';
import { recordActivity } from '../store.js';
import { esc, shuffle, playButtons, $ } from '../util.js';

const MODES = [
  { id: 'listen', label: '🎧 Hear it → type the digits' },
  { id: 'read', label: '📖 Read it → type the digits' },
  { id: 'pick', label: '🔢 See digits → pick the French' },
];

let cfg = { range: '20', mode: ttsSupported ? 'listen' : 'read' };

export function renderNumbers(el) {
  el.innerHTML = `
    <h1>🔢 Number Trainer</h1>
    <p class="muted">Numbers are one of the hardest things to catch by ear: prices, phone numbers, times. Drill them here until they're automatic.</p>

    <div class="card">
      <label class="field-label">Range</label>
      <div class="chips" id="ranges">${RANGES.map((r) => `<button class="chip ${r.id === cfg.range ? 'on' : ''}" data-r="${r.id}">${r.label}</button>`).join('')}</div>
      <label class="field-label">Mode</label>
      <div class="chips" id="modes">${MODES.map((m) => `<button class="chip ${m.id === cfg.mode ? 'on' : ''}" data-m="${m.id}" ${m.id === 'listen' && !ttsSupported ? 'disabled' : ''}>${m.label}</button>`).join('')}</div>
    </div>

    <div class="card quiz-card" id="drill"></div>

    <h2>Converter</h2>
    <div class="card">
      <p class="muted small">Type any number to see and hear it in French.</p>
      <input id="conv" class="text-input" type="number" inputmode="numeric" min="0" max="999999999" placeholder="e.g. 1984">
      <div id="conv-out" class="conv-out"></div>
    </div>
  `;

  $('#ranges', el).addEventListener('click', (e) => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    cfg.range = b.dataset.r;
    el.querySelectorAll('#ranges .chip').forEach((c) => c.classList.toggle('on', c === b));
    drill.reset();
  });
  $('#modes', el).addEventListener('click', (e) => {
    const b = e.target.closest('[data-m]'); if (!b || b.disabled) return;
    cfg.mode = b.dataset.m;
    el.querySelectorAll('#modes .chip').forEach((c) => c.classList.toggle('on', c === b));
    drill.reset();
  });

  const conv = $('#conv', el);
  conv.addEventListener('input', () => {
    const v = conv.value.trim();
    const out = $('#conv-out', el);
    if (v === '' || isNaN(Number(v)) || Number(v) < 0 || Number(v) > 999999999) { out.innerHTML = ''; return; }
    const words = toFrench(Number(v));
    out.innerHTML = `<div class="item-fr">${esc(words)}</div><div>${playButtons(words)}</div>`;
  });

  const drill = makeDrill($('#drill', el));
  drill.reset();
}

function makeDrill(box) {
  let streak = 0, right = 0, total = 0, current = null, last = null;

  const newNumber = () => {
    const r = RANGES.find((x) => x.id === cfg.range);
    let n;
    do { n = randInt(r.min, r.max); } while (n === last && r.max > r.min);
    last = n;
    return n;
  };

  const stats = () => `<div class="muted small center">Correct ${right}/${total} · Streak ${streak}${streak >= 5 ? ' 🔥' : ''}</div>`;

  const ask = () => {
    current = newNumber();
    const words = toFrench(current);
    if (cfg.mode === 'pick') {
      const opts = new Set([current]);
      const r = RANGES.find((x) => x.id === cfg.range);
      // Close-by distractors are much more useful than random ones.
      let guard = 0;
      while (opts.size < 4 && guard++ < 100) {
        const delta = [1, -1, 10, -10, 2, -2, 20, -20, 11, -11][randInt(0, 9)];
        const c = current + delta;
        if (c >= r.min && c <= r.max) opts.add(c);
        else opts.add(randInt(r.min, r.max));
      }
      const choices = shuffle([...opts]);
      box.innerHTML = `${stats()}
        <div class="q-label">Which is the French for…</div>
        <div class="q-big">${current.toLocaleString('en-US')}</div>
        <div class="choices">${choices.map((c) => `<button class="choice" data-n="${c}">${esc(toFrench(c))}</button>`).join('')}</div>
        <div id="nfb"></div>`;
      box.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => {
        const ok = Number(b.dataset.n) === current;
        box.querySelectorAll('.choice').forEach((x) => {
          x.disabled = true;
          if (Number(x.dataset.n) === current) x.classList.add('right');
        });
        if (!ok) b.classList.add('wrong');
        result(ok, words);
      }));
      return;
    }

    box.innerHTML = `${stats()}
      ${cfg.mode === 'listen'
        ? `<div class="q-label">Listen and type the number</div><div class="center listen-btns">${playButtons(words)}</div>`
        : `<div class="q-label">Type this number in digits</div><div class="q-big fr">${esc(words)}</div>`}
      <form id="nform" class="type-form" autocomplete="off">
        <input id="nans" class="text-input big" type="text" inputmode="numeric" pattern="[0-9 ,.]*" placeholder="?">
        <div class="btn-row">
          <button type="button" class="btn" id="nskip">Show me</button>
          <button type="submit" class="btn primary">Check</button>
        </div>
      </form>
      <div id="nfb"></div>`;
    if (cfg.mode === 'listen') speak(words);
    const input = box.querySelector('#nans');
    input.focus();
    box.querySelector('#nform').addEventListener('submit', (e) => {
      e.preventDefault();
      if (input.disabled || !input.value.trim()) return;
      const typed = Number(input.value.replace(/[\s,.]/g, ''));
      const ok = typed === current;
      input.disabled = true;
      input.classList.add(ok ? 'right' : 'wrong');
      box.querySelector('#nform .btn-row').remove();
      result(ok, words);
    });
    box.querySelector('#nskip').addEventListener('click', () => {
      input.disabled = true;
      box.querySelector('#nform .btn-row').remove();
      result(false, words);
    });
  };

  const result = (ok, words) => {
    total++;
    if (ok) { right++; streak++; } else streak = 0;
    recordActivity();
    box.querySelector('#nfb').innerHTML = `
      <div class="feedback ${ok ? 'right' : 'wrong'}">
        <div class="fb-title">${ok ? '✓ Correct!' : '✗ Not quite'}</div>
        <div class="q-big small-big">${current.toLocaleString('en-US')}</div>
        <div class="item-fr">${esc(words)} ${playButtons(words)}</div>
      </div>
      <button class="btn primary wide" id="nnext">Next ›</button>`;
    if (cfg.mode !== 'listen') speak(words);
    const nb = box.querySelector('#nnext');
    nb.addEventListener('click', ask);
    nb.focus();
  };

  return { reset: () => { streak = 0; right = 0; total = 0; ask(); } };
}
