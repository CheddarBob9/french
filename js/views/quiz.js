import { UNITS, ITEMS, LESSONS, getLesson } from '../data/index.js';
import { state, setQuizScore } from '../store.js';
import { speak, supported as ttsSupported } from '../speech.js';
import { esc, shuffle, sample, checkAnswer, playButtons, sayText, tagHTML, accentBar, $ } from '../util.js';

const QUIZ_LEN = 10;

function poolFor(key) {
  if (key === 'mixed') {
    const done = ITEMS.filter((it) => state.lessonsDone[it.lessonId]);
    return done.length >= 8 ? done : ITEMS.filter((it) => ['greetings', 'survival', 'numbers1'].includes(it.lessonId));
  }
  if (key === 'all') return ITEMS;
  return getLesson(key)?.items || [];
}

function titleFor(key) {
  if (key === 'mixed') return 'Mixed review';
  if (key === 'all') return 'Everything';
  return getLesson(key)?.title || key;
}

export function renderQuizMenu(el) {
  const row = (key, icon, title, sub = '') => {
    const best = state.quizBest[key];
    return `<a class="deck-row" href="#/quiz/${key}">
      <span class="deck-icon">${icon}</span>
      <span class="deck-title">${esc(title)}${sub ? `<span class="muted small"> · ${esc(sub)}</span>` : ''}</span>
      ${best != null ? `<span class="badge ${best >= 80 ? 'ok' : ''}">best ${best}%</span>` : ''}
    </a>`;
  };
  el.innerHTML = `
    <h1>Quizzes</h1>
    <p class="muted">10 questions mixing multiple choice, listening, and typing the French. Accents are forgiven while you type, but you'll be told if they're missing.</p>
    <div class="deck-list">
      ${row('mixed', '🎲', 'Mixed review', 'lessons you\'ve completed')}
      ${row('all', '🌍', 'Everything', 'all lessons')}
    </div>
    <h2>Listening</h2>
    <div class="deck-list">
      <a class="deck-row" href="#/listen"><span class="deck-icon">🎧</span><span class="deck-title">Listening drill<span class="muted small"> · hear it, pick the meaning</span></span></a>
      <a class="deck-row" href="#/listen/dictation"><span class="deck-icon">✍️</span><span class="deck-title">Dictation<span class="muted small"> · hear it, type it</span></span></a>
    </div>
    ${UNITS.map((u) => `
      <h2>${esc(u.title)}</h2>
      <div class="deck-list">${u.lessons.map((l) => row(l.id, l.icon, l.title)).join('')}</div>
    `).join('')}
  `;
}

/** mode: 'mixed' | 'listen' | 'dictation' */
export function renderQuiz(el, key, mode = 'mixed') {
  const pool = poolFor(key);
  if (!pool.length) { el.innerHTML = '<p>Quiz not found. <a href="#/quiz">Back</a></p>'; return; }

  const canListen = ttsSupported;
  const questions = sample(pool, Math.min(QUIZ_LEN, pool.length)).map((item) => {
    let types;
    if (mode === 'listen') types = ['listen'];
    else if (mode === 'dictation') types = ['dictation'];
    else {
      types = ['fr2en', 'en2fr', 'fr2en', 'en2fr'];
      if (canListen) types.push('listen');
      if (item.fr.length <= 32) types.push('type', 'type');
    }
    const type = types[Math.floor(Math.random() * types.length)];
    return { item, type, choices: needsChoices(type) ? makeChoices(item, pool, type) : null };
  });

  const label = mode === 'listen' ? 'Listening drill' : mode === 'dictation' ? 'Dictation' : titleFor(key);
  const backHref = mode === 'mixed' ? '#/quiz' : '#/quiz';
  let n = 0;
  let score = 0;
  const missed = [];

  const header = () => `<a class="back" href="${backHref}">‹ Quizzes</a><h1>${esc(label)}</h1>
    <div class="progress"><div class="progress-bar" style="width:${(n / questions.length) * 100}%"></div></div>
    <div class="muted small center">Question ${Math.min(n + 1, questions.length)} of ${questions.length} · Score ${score}</div>`;

  const show = () => {
    if (n >= questions.length) return finish();
    const q = questions[n];
    const { item, type } = q;
    let prompt = '';
    if (type === 'fr2en') prompt = `<div class="q-label">What does this mean?</div><div class="q-big fr">${esc(item.fr)}</div><div class="center">${playButtons(sayText(item))}</div>`;
    if (type === 'en2fr') prompt = `<div class="q-label">How do you say this in French?</div><div class="q-big">${esc(item.en)}</div>`;
    if (type === 'listen') prompt = `<div class="q-label">Listen. What does it mean?</div><div class="center listen-btns">${playButtons(sayText(item))}</div>`;
    if (type === 'type') prompt = `<div class="q-label">Type it in French</div><div class="q-big">${esc(item.en)}</div>`;
    if (type === 'dictation') prompt = `<div class="q-label">Listen and type what you hear</div><div class="center listen-btns">${playButtons(sayText(item))}</div>`;

    const answerArea = q.choices
      ? `<div class="choices">${q.choices.map((c, k) => `<button class="choice" data-k="${k}">${esc(c.text)}</button>`).join('')}</div>`
      : `<form id="type-form" class="type-form" autocomplete="off">
          <input id="answer" class="text-input" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type in French…" lang="fr">
          ${accentBar('#answer')}
          <div class="btn-row">
            <button type="button" class="btn" id="giveup">I don't know</button>
            <button type="submit" class="btn primary">Check</button>
          </div>
        </form>`;

    el.innerHTML = `${header()}<div class="card quiz-card">${prompt}${answerArea}<div id="feedback"></div></div>`;
    if (type === 'listen' || type === 'dictation') speak(sayText(item));

    const reveal = (correct, extra = '') => {
      if (correct) score++; else missed.push(item);
      $('#feedback', el).innerHTML = `
        <div class="feedback ${correct ? 'right' : 'wrong'}">
          <div class="fb-title">${correct ? '✓ Correct!' : '✗ Not quite'}${extra}</div>
          <div class="item-fr">${esc(item.fr)} ${tagHTML(item.t)} ${playButtons(sayText(item))}</div>
          ${item.p ? `<div class="item-p">${esc(item.p)}</div>` : ''}
          <div class="item-en">${esc(item.en)}</div>
          ${item.n ? `<div class="item-n">${esc(item.n)}</div>` : ''}
        </div>
        <button class="btn primary wide" id="next">${n + 1 >= questions.length ? 'See results' : 'Next ›'}</button>`;
      if (type !== 'listen' && type !== 'dictation' && type !== 'fr2en') speak(sayText(item));
      const nb = $('#next', el);
      nb.addEventListener('click', () => { n++; show(); });
      nb.focus();
    };

    if (q.choices) {
      el.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => {
        const pick = q.choices[Number(b.dataset.k)];
        el.querySelectorAll('.choice').forEach((x, k) => {
          x.disabled = true;
          if (q.choices[k].correct) x.classList.add('right');
        });
        if (!pick.correct) b.classList.add('wrong');
        reveal(pick.correct);
      }));
    } else {
      const input = $('#answer', el);
      input.focus();
      const answers = [item.fr, ...(item.alt || []), ...(item.say ? [item.say] : [])];
      $('#type-form', el).addEventListener('submit', (e) => {
        e.preventDefault();
        if (input.disabled || !input.value.trim()) return;
        const res = checkAnswer(input.value, answers);
        input.disabled = true;
        input.classList.add(res ? 'right' : 'wrong');
        $('.accent-bar', el)?.remove();
        e.target.querySelector('.btn-row')?.remove();
        reveal(!!res, res === 'accents' ? ' <span class="muted small">(watch the accents!)</span>' : '');
      });
      $('#giveup', el).addEventListener('click', () => {
        input.disabled = true;
        $('.accent-bar', el)?.remove();
        $('#type-form .btn-row', el)?.remove();
        reveal(false);
      });
    }
  };

  const finish = () => {
    const pct = Math.round((score / questions.length) * 100);
    const scoreKey = mode === 'mixed' ? key : `${mode}`;
    setQuizScore(scoreKey, pct);
    const msg = pct === 100 ? 'Parfait ! 🎉' : pct >= 80 ? 'Très bien ! 👏' : pct >= 50 ? 'Pas mal ! Keep going 💪' : 'Courage ! Review and try again 🙂';
    el.innerHTML = `<a class="back" href="${backHref}">‹ Quizzes</a><h1>${esc(label)}</h1>
      <div class="card center">
        <div class="score-big">${score}/${questions.length}</div>
        <p data-say="${esc(msg.replace(/[^\p{L}\s!'’]/gu, '').trim())}"><strong>${msg}</strong></p>
        <div class="btn-row center">
          <button class="btn primary" id="again">Try again</button>
          ${mode === 'mixed' && getLesson(key) ? `<a class="btn" href="#/lesson/${key}">Review lesson</a>` : ''}
          <a class="btn" href="#/quiz">All quizzes</a>
        </div>
      </div>
      ${missed.length ? `<h2>Words to review</h2><div class="list">${missed.map((it) => `
        <div class="item" data-say="${esc(sayText(it))}"><div class="item-main"><div class="item-fr">${esc(it.fr)}</div>${it.p ? `<div class="item-p">${esc(it.p)}</div>` : ''}<div class="item-en">${esc(it.en)}</div></div><div class="item-btns">${playButtons(sayText(it))}</div></div>`).join('')}</div>` : ''}`;
    $('#again', el).addEventListener('click', () => renderQuiz(el, key, mode));
  };

  show();
}

const needsChoices = (type) => type === 'fr2en' || type === 'en2fr' || type === 'listen';

function makeChoices(item, pool, type) {
  const field = type === 'en2fr' ? 'fr' : 'en';
  const correctText = item[field];
  // Prefer distractors from the same lesson so they're plausible.
  const same = pool.filter((it) => it.lessonId === item.lessonId);
  const candidates = shuffle(same.length >= 6 ? same : pool.length >= 6 ? pool : ITEMS);
  const seen = new Set([correctText.toLowerCase()]);
  const wrong = [];
  for (const c of candidates) {
    const t = c[field];
    if (seen.has(t.toLowerCase())) continue;
    seen.add(t.toLowerCase());
    wrong.push({ text: t, correct: false });
    if (wrong.length === 3) break;
  }
  return shuffle([{ text: correctText, correct: true }, ...wrong]);
}

// Listening hub: pick a scope then run listen/dictation quiz.
export function renderListen(el, mode = 'listen') {
  const isDict = mode === 'dictation';
  el.innerHTML = `
    <a class="back" href="#/quiz">‹ Quizzes</a>
    <h1>${isDict ? '✍️ Dictation' : '🎧 Listening drill'}</h1>
    <p class="muted">${isDict ? 'You\'ll hear a word or phrase. Type exactly what you hear, using the accent keys if needed.' : 'You\'ll hear French with no text. Pick what it means. Use 🐢 to hear it slowly.'}</p>
    ${ttsSupported ? '' : '<div class="card warn">Your browser doesn\'t support speech, so this drill won\'t work here. Try Chrome or Safari.</div>'}
    <h2>Choose what to practice</h2>
    <div class="deck-list">
      <a class="deck-row" href="#/listen/${mode}/mixed"><span class="deck-icon">🎲</span><span class="deck-title">Lessons I've completed</span></a>
      <a class="deck-row" href="#/listen/${mode}/all"><span class="deck-icon">🌍</span><span class="deck-title">Everything</span></a>
      ${LESSONS.map((l) => `<a class="deck-row" href="#/listen/${mode}/${l.id}"><span class="deck-icon">${l.icon}</span><span class="deck-title">${esc(l.title)}</span></a>`).join('')}
    </div>`;
}
