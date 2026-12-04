import { ITEMS, LESSONS } from '../data/index.js';
import { esc, itemRow, normalize, $ } from '../util.js';

let lastQuery = '';
let lastFilter = '';

export function renderPhrases(el) {
  el.innerHTML = `
    <h1>🔎 Phrasebook</h1>
    <p class="muted">Every word and phrase in the app (${ITEMS.length} of them). Search in English or French, no accents needed.</p>
    <input id="q" class="text-input" type="search" placeholder="Search… e.g. hungry, merci, cool" value="${esc(lastQuery)}">
    <div class="chips filter-chips" id="filters">
      <button class="chip ${lastFilter === '' ? 'on' : ''}" data-f="">All</button>
      <button class="chip ${lastFilter === 'informal' ? 'on' : ''}" data-f="informal">Informal</button>
      <button class="chip ${lastFilter === 'slang' ? 'on' : ''}" data-f="slang">Slang</button>
      <button class="chip ${lastFilter === 'vulgar' ? 'on' : ''}" data-f="vulgar">Vulgar</button>
      <button class="chip ${lastFilter === 'formal' ? 'on' : ''}" data-f="formal">Formal</button>
    </div>
    <div id="results"></div>
  `;
  const input = $('#q', el);
  const results = $('#results', el);

  const run = () => {
    lastQuery = input.value;
    const q = normalize(input.value, false);
    let list = ITEMS;
    if (lastFilter) list = list.filter((it) => it.t === lastFilter);
    if (q) {
      list = list.filter((it) =>
        normalize(`${it.fr} ${it.say || ''} ${(it.alt || []).join(' ')}`, false).includes(q) ||
        normalize(it.en, false).includes(q) ||
        (it.n && normalize(it.n, false).includes(q) && q.length > 3));
    }
    // De-duplicate identical French entries that appear in more than one lesson.
    const seen = new Set();
    list = list.filter((it) => (seen.has(it.fr) ? false : seen.add(it.fr)));

    if (!q && !lastFilter) {
      // Browse by lesson
      results.innerHTML = LESSONS.map((l) => `
        <details class="phr-group">
          <summary>${l.icon} ${esc(l.title)} <span class="muted small">(${l.items.length})</span></summary>
          <div class="list">${l.items.map(itemRow).join('')}</div>
        </details>`).join('');
      return;
    }
    results.innerHTML = list.length
      ? `<div class="muted small">${list.length} result${list.length === 1 ? '' : 's'}</div><div class="list">${list.slice(0, 200).map(itemRow).join('')}</div>`
      : '<p class="muted">No matches. Try a different word.</p>';
  };

  input.addEventListener('input', run);
  $('#filters', el).addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    lastFilter = b.dataset.f;
    el.querySelectorAll('#filters .chip').forEach((c) => c.classList.toggle('on', c === b));
    run();
  });
  run();
}
