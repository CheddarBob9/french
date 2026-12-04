import { LESSONS, ITEMS, cardItems } from '../data/index.js';
import { state, currentStreak } from '../store.js';
import { deckStats } from '../srs.js';
import { esc, itemRow, dailyPick } from '../util.js';

export function renderHome(el) {
  const done = LESSONS.filter((l) => state.lessonsDone[l.id]).length;
  const next = LESSONS.find((l) => !state.lessonsDone[l.id]);
  const stats = deckStats(cardItems(ITEMS));
  const streak = currentStreak();
  const pool = ITEMS.filter((it) => !['alphabet', 'texting'].includes(it.lessonId) && it.fr.length > 2 && it.t !== 'vulgar');
  const word = dailyPick(pool);
  const hour = new Date().getHours();
  const hello = hour >= 18 || hour < 4 ? 'Bonsoir' : 'Bonjour';

  el.innerHTML = `
    <section class="hero">
      <h1 data-say="${hello} !">${hello} ! 👋</h1>
      <p class="muted">Learn real, everyday French: tap any French text to hear it.</p>
    </section>

    <div class="stats">
      <div class="stat"><div class="stat-num">${streak}</div><div class="stat-label">day streak 🔥</div></div>
      <div class="stat"><div class="stat-num">${done}/${LESSONS.length}</div><div class="stat-label">lessons done</div></div>
      <div class="stat"><div class="stat-num">${stats.learned}</div><div class="stat-label">words learned</div></div>
      <div class="stat"><div class="stat-num">${stats.due}</div><div class="stat-label">cards due</div></div>
    </div>

    ${next ? `
    <a class="card big-link" href="#/lesson/${next.id}">
      <div class="big-link-icon">${next.icon}</div>
      <div>
        <div class="eyebrow">${done ? 'Next lesson' : 'Start here'}</div>
        <div class="big-link-title">${esc(next.title)}</div>
        <div class="muted small">${esc(next.summary)}</div>
      </div>
      <div class="chev">›</div>
    </a>` : `
    <div class="card"><strong>🎉 Félicitations !</strong> You've finished every lesson. Keep your flashcards going so the words stick.</div>`}

    ${stats.due ? `
    <a class="card big-link" href="#/cards/due">
      <div class="big-link-icon">🃏</div>
      <div>
        <div class="eyebrow">Review</div>
        <div class="big-link-title">${stats.due} card${stats.due === 1 ? '' : 's'} due</div>
        <div class="muted small">A few minutes a day is the fastest way to remember words.</div>
      </div>
      <div class="chev">›</div>
    </a>` : ''}

    <h2>Word of the day</h2>
    <div class="list">${itemRow(word)}</div>

    <h2>Practice</h2>
    <div class="tiles">
      <a class="tile" href="#/learn"><span>📚</span>Lessons</a>
      <a class="tile" href="#/cards"><span>🃏</span>Flashcards</a>
      <a class="tile" href="#/quiz"><span>✅</span>Quizzes</a>
      <a class="tile" href="#/numbers"><span>🔢</span>Number trainer</a>
      <a class="tile" href="#/verbs"><span>⚡</span>Verb trainer</a>
      <a class="tile" href="#/speak"><span>🎤</span>Speaking</a>
      <a class="tile" href="#/listen"><span>🎧</span>Listening drill</a>
      <a class="tile" href="#/phrases"><span>🔎</span>Phrasebook</a>
    </div>
  `;
}
