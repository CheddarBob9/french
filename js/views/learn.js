import { UNITS, LESSONS, getLesson, cardItems } from '../data/index.js';
import { state, markLessonDone } from '../store.js';
import { deckStats } from '../srs.js';
import { speakSequence, cancelSequence } from '../speech.js';
import { esc, itemRow, playButtons, $, $$ } from '../util.js';

export function renderLearn(el) {
  el.innerHTML = `
    <h1>Lessons</h1>
    <p class="muted">Work through them in order: each one builds on the last. Tap any French to hear it.</p>
    ${UNITS.map((u, ui) => `
      <h2>${ui + 1}. ${esc(u.title)}</h2>
      <div class="lesson-list">
        ${u.lessons.map((l) => {
          const done = state.lessonsDone[l.id];
          const st = deckStats(cardItems(l.items));
          const best = state.quizBest[l.id];
          return `<a class="lesson-card ${done ? 'done' : ''}" href="#/lesson/${l.id}">
            <div class="lesson-icon">${l.icon}</div>
            <div class="lesson-body">
              <div class="lesson-title">${esc(l.title)} ${done ? '<span class="check">✓</span>' : ''}</div>
              <div class="muted small">${esc(l.summary)}</div>
              <div class="lesson-meta">${l.items.length} words · ${st.learned} learned${best != null ? ` · quiz best ${best}%` : ''}</div>
            </div>
          </a>`;
        }).join('')}
      </div>`).join('')}
  `;
}

export function renderLesson(el, id) {
  const lesson = getLesson(id);
  if (!lesson) { el.innerHTML = '<p>Lesson not found. <a href="#/learn">Back to lessons</a></p>'; return; }
  const idx = LESSONS.indexOf(lesson);
  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];
  const done = !!state.lessonsDone[lesson.id];

  el.innerHTML = `
    <a class="back" href="#/learn">‹ Lessons</a>
    <div class="eyebrow">${esc(lesson.unit)} · Lesson ${idx + 1} of ${LESSONS.length}</div>
    <h1>${lesson.icon} ${esc(lesson.title)}</h1>
    <div class="prose">${lesson.intro || ''}</div>

    ${lesson.sections.map((s, si) => `
      <section class="lesson-section">
        <h2>${esc(s.h)}</h2>
        ${s.body ? `<div class="prose">${s.body}</div>` : ''}
        ${s.items?.length ? `<div class="list">${s.items.map(itemRow).join('')}</div>` : ''}
        ${s.dialogue ? dialogueHTML(s.dialogue, si) : ''}
      </section>`).join('')}

    <section class="lesson-end card">
      <h2>Practice this lesson</h2>
      <div class="btn-row">
        <a class="btn" href="#/cards/${lesson.id}">🃏 Flashcards</a>
        <a class="btn" href="#/quiz/${lesson.id}">✅ Quiz</a>
        <a class="btn" href="#/speak/${lesson.id}">🎤 Speak</a>
        ${lesson.id === 'verbs' || lesson.id === 'pronouns' ? '<a class="btn" href="#/verbs">⚡ Verb trainer</a>' : ''}
        ${lesson.id.startsWith('numbers') ? '<a class="btn" href="#/numbers">🔢 Number trainer</a>' : ''}
      </div>
      <button class="btn primary wide" id="mark-done" ${done ? 'disabled' : ''}>${done ? '✓ Lesson complete' : 'Mark lesson complete'}</button>
    </section>

    <nav class="pager">
      ${prev ? `<a href="#/lesson/${prev.id}">‹ ${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a href="#/lesson/${next.id}">${esc(next.title)} ›</a>` : '<span></span>'}
    </nav>
  `;

  $('#mark-done', el).addEventListener('click', (e) => {
    markLessonDone(lesson.id);
    e.target.textContent = '✓ Lesson complete';
    e.target.disabled = true;
  });

  // Dialogue "play all" buttons
  $$('.dialogue', el).forEach((box) => {
    const si = Number(box.dataset.section);
    const lines = lesson.sections[si].dialogue;
    const rows = $$('.dl-line', box);
    const run = (slow) => {
      speakSequence(
        lines.map((l) => ({ text: l.say || l.fr, pitch: l.who === 'A' ? 1.05 : 0.85 })),
        { slow, onLine: (n) => rows.forEach((r, k) => r.classList.toggle('speaking', k === n)) },
      );
    };
    $('.dl-play', box).addEventListener('click', () => run(false));
    $('.dl-slow', box).addEventListener('click', () => run(true));
    $('.dl-stop', box).addEventListener('click', () => { cancelSequence(); rows.forEach((r) => r.classList.remove('speaking')); });
    $('.dl-toggle', box).addEventListener('click', (e) => {
      box.classList.toggle('hide-en');
      e.target.textContent = box.classList.contains('hide-en') ? 'Show English' : 'Hide English';
    });
  });
}

function dialogueHTML(lines, si) {
  return `<div class="dialogue" data-section="${si}">
    <div class="btn-row small-btns">
      <button class="btn dl-play">▶ Play all</button>
      <button class="btn dl-slow">🐢 Slow</button>
      <button class="btn dl-stop">■ Stop</button>
      <button class="btn dl-toggle">Hide English</button>
    </div>
    ${lines.map((l) => `
      <div class="dl-line who-${l.who}" data-say="${esc(l.say || l.fr)}">
        <div class="dl-who">${l.who}</div>
        <div class="dl-text">
          <div class="dl-fr">${esc(l.fr)}</div>
          <div class="dl-en">${esc(l.en)}</div>
        </div>
        <div class="item-btns">${playButtons(l.say || l.fr)}</div>
      </div>`).join('')}
  </div>`;
}
