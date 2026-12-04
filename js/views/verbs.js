import { VERBS, PRONOUNS, withPronoun } from '../data/conjugations.js';
import { speak } from '../speech.js';
import { recordActivity } from '../store.js';
import { esc, playButtons, checkAnswer, accentBar, $ } from '../util.js';

let selected = new Set(VERBS.slice(0, 6).map((v) => v.inf));

export function renderVerbs(el) {
  el.innerHTML = `
    <h1>⚡ Verb Trainer</h1>
    <p class="muted">Present tense of the most common verbs. Study the tables, then drill. Remember: <em>je / tu / il / ils</em> forms often <strong>sound the same</strong>, so the spelling is the hard part!</p>

    <div class="card">
      <label class="field-label">Verbs to drill <span class="muted small">(tap to toggle)</span></label>
      <div class="chips" id="vsel">${VERBS.map((v) => `<button class="chip ${selected.has(v.inf) ? 'on' : ''}" data-v="${esc(v.inf)}">${esc(v.inf)}</button>`).join('')}</div>
      <div class="btn-row small-btns">
        <button class="btn" id="v-top">Top 6</button>
        <button class="btn" id="v-all">All</button>
        <button class="btn" id="v-er">Regular -er</button>
      </div>
    </div>

    <div class="card quiz-card" id="vdrill"></div>

    <h2>Reference tables</h2>
    <div id="vtables">${VERBS.map(tableHTML).join('')}</div>
  `;

  const drill = makeDrill($('#vdrill', el));
  const sync = () => {
    el.querySelectorAll('#vsel .chip').forEach((c) => c.classList.toggle('on', selected.has(c.dataset.v)));
    drill.next();
  };
  $('#vsel', el).addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]'); if (!b) return;
    if (selected.has(b.dataset.v)) { if (selected.size > 1) selected.delete(b.dataset.v); } else selected.add(b.dataset.v);
    sync();
  });
  $('#v-top', el).onclick = () => { selected = new Set(VERBS.slice(0, 6).map((v) => v.inf)); sync(); };
  $('#v-all', el).onclick = () => { selected = new Set(VERBS.map((v) => v.inf)); sync(); };
  $('#v-er', el).onclick = () => { selected = new Set(VERBS.filter((v) => v.regular === '-er').map((v) => v.inf)); sync(); };
  drill.next();
}

function tableHTML(v) {
  const all = v.forms.map((f, k) => withPronoun(k, f)).join(', ');
  return `<details class="phr-group">
    <summary>${esc(v.inf)} <span class="muted small">· ${esc(v.en)}${v.regular ? ` · regular ${v.regular}` : ''}</span></summary>
    <div class="conj">
      <div class="btn-row small-btns"><button class="btn" data-say="${esc(all)}">🔊 Hear all</button></div>
      <table class="ref">
        ${v.forms.map((f, k) => {
          const full = withPronoun(k, f);
          const pro = full.startsWith("j'") ? "j'" : PRONOUNS[k];
          return `<tr data-say="${esc(full)}" class="conj-row"><td>${esc(pro)}</td><td><strong>${esc(f)}</strong></td></tr>`;
        }).join('')}
      </table>
    </div>
  </details>`;
}

function makeDrill(box) {
  let right = 0, total = 0, streak = 0, last = '', first = true;
  const next = () => {
    const pool = VERBS.filter((v) => selected.has(v.inf));
    let v, k, key;
    do {
      v = pool[Math.floor(Math.random() * pool.length)];
      k = Math.floor(Math.random() * 6);
      key = v.inf + k;
    } while (key === last && pool.length * 6 > 1);
    last = key;
    const subj = PRONOUNS[k].includes('/') ? PRONOUNS[k].split('/')[Math.floor(Math.random() * PRONOUNS[k].split('/').length)] : PRONOUNS[k];
    const full = withPronoun(k, v.forms[k], subj);
    box.innerHTML = `
      <div class="muted small center">Correct ${right}/${total} · Streak ${streak}${streak >= 5 ? ' 🔥' : ''}</div>
      <div class="q-label">Conjugate <strong>${esc(v.inf)}</strong> <span class="muted">(${esc(v.en)})</span></div>
      <div class="q-big">${esc(subj === 'je' ? 'je / j\'' : subj)} ___</div>
      <form id="vform" class="type-form" autocomplete="off">
        <input id="vans" class="text-input" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" lang="fr" placeholder="verb form…">
        ${accentBar('#vans')}
        <div class="btn-row">
          <button type="button" class="btn" id="vskip">Show me</button>
          <button type="submit" class="btn primary">Check</button>
        </div>
      </form>
      <div id="vfb"></div>`;
    const input = box.querySelector('#vans');
    // Don't pop up the phone keyboard the moment the page opens.
    if (!first) input.focus({ preventScroll: true });
    first = false;
    const answers = [v.forms[k], full];
    const done = (ok, note = '') => {
      total++; if (ok) { right++; streak++; } else streak = 0;
      recordActivity();
      input.disabled = true;
      input.classList.add(ok ? 'right' : 'wrong');
      box.querySelector('.accent-bar')?.remove();
      box.querySelector('#vform .btn-row')?.remove();
      box.querySelector('#vfb').innerHTML = `
        <div class="feedback ${ok ? 'right' : 'wrong'}">
          <div class="fb-title">${ok ? '✓ Correct!' : '✗ Not quite'}${note}</div>
          <div class="item-fr">${esc(full)} ${playButtons(full)}</div>
          <div class="item-en">${esc(v.inf)}: ${esc(v.en)}</div>
        </div>
        <button class="btn primary wide" id="vnext">Next ›</button>`;
      speak(full);
      const nb = box.querySelector('#vnext');
      nb.addEventListener('click', next);
      nb.focus({ preventScroll: true });
    };
    box.querySelector('#vform').addEventListener('submit', (e) => {
      e.preventDefault();
      if (input.disabled || !input.value.trim()) return;
      const res = checkAnswer(input.value, answers);
      done(!!res, res === 'accents' ? ' <span class="muted small">(watch the accents!)</span>' : '');
    });
    box.querySelector('#vskip').addEventListener('click', () => done(false));
  };
  return { next };
}
