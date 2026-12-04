import { UNITS, ITEMS, getLesson, cardItems } from '../data/index.js';
import { state } from '../store.js';
import { buildSession, deckStats, review, nextDueTime, isNew } from '../srs.js';
import { speak } from '../speech.js';
import { esc, tagHTML, playButtons, sayText, shuffle, $ } from '../util.js';

const SPECIAL = {
  due: { title: 'All due cards', icon: '⏰', items: () => cardItems(ITEMS) },
  all: { title: 'Everything (mixed)', icon: '🌍', items: () => cardItems(ITEMS) },
  started: { title: 'Lessons I\'ve completed', icon: '📗', items: () => cardItems(ITEMS.filter((it) => state.lessonsDone[it.lessonId])) },
  slang: { title: 'Slang, verlan & texting', icon: '😎', items: () => cardItems(ITEMS.filter((it) => ['slang', 'verlan', 'texting', 'informal'].includes(it.lessonId))) },
};

function deckFor(id) {
  if (SPECIAL[id]) return { id, ...SPECIAL[id], items: SPECIAL[id].items() };
  const l = getLesson(id);
  return l ? { id, title: l.title, icon: l.icon, items: cardItems(l.items) } : null;
}

export function renderDecks(el) {
  const deckRow = (d) => {
    const st = deckStats(d.items);
    const badge = st.due ? `<span class="badge due">${st.due} due</span>` : st.fresh ? `<span class="badge">${st.fresh} new</span>` : '<span class="badge ok">✓</span>';
    return `<a class="deck-row" href="#/cards/${d.id}">
      <span class="deck-icon">${d.icon}</span>
      <span class="deck-title">${esc(d.title)}<span class="muted small"> · ${st.learned}/${st.total} learned</span></span>
      ${badge}
    </a>`;
  };
  el.innerHTML = `
    <h1>Flashcards</h1>
    <p class="muted">Cards use <strong>spaced repetition</strong>: words you know well come back less often, and tricky ones come back sooner. Be honest with the buttons!</p>
    <div class="deck-list">
      ${['due', 'started', 'slang', 'all'].map((k) => deckRow(deckFor(k))).join('')}
    </div>
    ${UNITS.map((u) => `
      <h2>${esc(u.title)}</h2>
      <div class="deck-list">${u.lessons.map((l) => deckRow(deckFor(l.id))).join('')}</div>
    `).join('')}
  `;
}

export function renderCardSession(el, deckId) {
  const deck = deckFor(deckId);
  if (!deck) { el.innerHTML = '<p>Deck not found. <a href="#/cards">Back</a></p>'; return; }

  const newLimit = deckId === 'due' ? 0 : Number(state.settings.newPerSession) || 10;
  let queue = buildSession(deck.items, newLimit);
  if (deckId === 'all') queue = shuffle(queue);
  const total = queue.length;
  let reviewed = 0;
  let againCount = 0;

  const header = () => `<a class="back" href="#/cards">‹ Decks</a><h1>${deck.icon} ${esc(deck.title)}</h1>`;

  if (!queue.length) {
    const nd = nextDueTime(deck.items);
    el.innerHTML = `${header()}
      <div class="card center">
        <div class="big-emoji">🎉</div>
        <p><strong>Nothing to review right now.</strong></p>
        <p class="muted">${nd ? `Next card is due ${timeUntil(nd)}.` : 'All caught up.'}</p>
        <div class="btn-row center">
          <button class="btn" id="cram">Practice anyway</button>
          <a class="btn" href="#/cards">Other decks</a>
        </div>
      </div>`;
    $('#cram', el).addEventListener('click', () => cram(el, deck, header));
    return;
  }

  const show = () => {
    if (!queue.length) return finish();
    const item = queue[0];
    const front = state.settings.cardFront;
    const frontHTML = front === 'fr'
      ? `<div class="fc-fr">${esc(item.fr)}</div>`
      : `<div class="fc-en">${esc(item.en)}</div>`;
    el.innerHTML = `${header()}
      <div class="progress"><div class="progress-bar" style="width:${(reviewed / Math.max(total, 1)) * 100}%"></div></div>
      <div class="muted small center">${queue.length} left${isNew(item.id) ? ' · <span class="badge">new</span>' : ''}</div>
      <div class="flashcard" id="fc" tabindex="0">
        <div class="fc-front">
          ${frontHTML}
          ${front === 'fr' ? `<div class="fc-actions">${playButtons(sayText(item))}</div>` : ''}
          <div class="muted small fc-hint">Tap to flip</div>
        </div>
        <div class="fc-back hidden">
          <div class="fc-fr">${esc(item.fr)} ${tagHTML(item.t)}</div>
          ${item.p ? `<div class="item-p">${esc(item.p)}</div>` : ''}
          <div class="fc-en">${esc(item.en)}</div>
          ${item.n ? `<div class="item-n">${esc(item.n)}</div>` : ''}
          <div class="fc-actions">${playButtons(sayText(item))}</div>
        </div>
      </div>
      <div class="grade-row hidden" id="grades">
        <button class="btn grade again" data-g="again">Again<small>forgot</small></button>
        <button class="btn grade hard" data-g="hard">Hard<small>barely</small></button>
        <button class="btn grade good" data-g="good">Good<small>got it</small></button>
        <button class="btn grade easy" data-g="easy">Easy<small>too easy</small></button>
      </div>
      <button class="btn primary wide" id="flip">Show answer</button>
    `;
    if (front === 'fr' && state.settings.autoplay) speak(sayText(item));

    const flip = () => {
      if (!$('.fc-back', el).classList.contains('hidden')) return;
      $('.fc-front', el).classList.add('hidden');
      $('.fc-back', el).classList.remove('hidden');
      $('#grades', el).classList.remove('hidden');
      $('#flip', el).classList.add('hidden');
      if (front === 'en' && state.settings.autoplay) speak(sayText(item));
    };
    $('#fc', el).addEventListener('click', (e) => { if (!e.target.closest('[data-say]')) flip(); });
    $('#flip', el).addEventListener('click', flip);
    el.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => {
      const g = b.dataset.g;
      review(item.id, g);
      queue.shift();
      reviewed++;
      if (g === 'again') {
        againCount++;
        // bring it back a few cards later
        queue.splice(Math.min(3, queue.length), 0, item);
      }
      show();
    }));
    keyHandler = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      const map = { 1: 'again', 2: 'hard', 3: 'good', 4: 'easy' };
      if (map[e.key] && !$('#grades', el).classList.contains('hidden')) el.querySelector(`[data-g="${map[e.key]}"]`).click();
    };
  };

  const finish = () => {
    el.innerHTML = `${header()}
      <div class="card center">
        <div class="big-emoji">🏁</div>
        <p><strong>Session done!</strong> You reviewed ${total} card${total === 1 ? '' : 's'}${againCount ? ` (and repeated ${againCount} tricky one${againCount === 1 ? '' : 's'})` : ''}.</p>
        <p class="muted">Come back tomorrow; the cards you found hard will be waiting.</p>
        <div class="btn-row center">
          <button class="btn" id="more">Keep going</button>
          <a class="btn" href="#/cards">Other decks</a>
        </div>
      </div>`;
    $('#more', el).addEventListener('click', () => renderCardSession(el, deckId));
  };

  show();
}

// "Practice anyway": run through the deck without affecting the schedule much.
function cram(el, deck, header) {
  const queue = shuffle(deck.items).slice(0, 20);
  let n = 0;
  const show = () => {
    if (n >= queue.length) {
      el.innerHTML = `${header()}<div class="card center"><p><strong>Done!</strong></p><a class="btn" href="#/cards">Back to decks</a></div>`;
      return;
    }
    const item = queue[n];
    el.innerHTML = `${header()}
      <div class="muted small center">Practice mode · ${n + 1} / ${queue.length}</div>
      <div class="flashcard" id="fc">
        <div class="fc-front"><div class="fc-fr">${esc(item.fr)}</div><div class="fc-actions">${playButtons(sayText(item))}</div><div class="muted small fc-hint">Tap to flip</div></div>
        <div class="fc-back hidden"><div class="fc-fr">${esc(item.fr)}</div>${item.p ? `<div class="item-p">${esc(item.p)}</div>` : ''}<div class="fc-en">${esc(item.en)}</div>${item.n ? `<div class="item-n">${esc(item.n)}</div>` : ''}</div>
      </div>
      <button class="btn primary wide" id="next">Show answer</button>`;
    const flip = () => {
      $('.fc-front', el).classList.add('hidden');
      $('.fc-back', el).classList.remove('hidden');
      $('#next', el).textContent = 'Next ›';
      $('#next', el).onclick = () => { n++; show(); };
    };
    $('#fc', el).addEventListener('click', (e) => { if (!e.target.closest('[data-say]')) flip(); });
    $('#next', el).onclick = flip;
    if (state.settings.autoplay) speak(sayText(item));
  };
  show();
}

function timeUntil(t) {
  const mins = Math.round((t - Date.now()) / 60000);
  if (mins < 60) return `in ${Math.max(1, mins)} min`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `in ${hrs} hour${hrs === 1 ? '' : 's'}`;
  const days = Math.round(hrs / 24);
  return `in ${days} day${days === 1 ? '' : 's'}`;
}

// Keyboard shortcuts for desktop (space = flip, 1–4 = grade)
let keyHandler = null;
document.addEventListener('keydown', (e) => {
  if (location.hash.startsWith('#/cards/') && keyHandler) keyHandler(e);
});
window.addEventListener('hashchange', () => { keyHandler = null; });

