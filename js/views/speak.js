// Speaking practice: the browser's speech recognition listens to you say a phrase.
import { LESSONS, ITEMS, getLesson } from '../data/index.js';
import { state, recordActivity } from '../store.js';
import { speak } from '../speech.js';
import { toFrench } from '../numbers.js';
import { esc, shuffle, normalize, playButtons, sayText, tagHTML, $ } from '../util.js';

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const speakSupported = !!SR;

// Letters & abbreviations don't make sense to say aloud for scoring.
const speakable = (it) => !['alphabet', 'texting'].includes(it.lessonId) && !it.say && /[a-zà-ÿ]{2}/i.test(it.fr);

export function renderSpeakMenu(el) {
  el.innerHTML = `
    <h1>🎤 Speaking Practice</h1>
    <p class="muted">See a phrase, listen to it, then tap the mic and say it. Your device's speech recognition checks how close you got.</p>
    ${speakSupported ? '' : `<div class="card warn">Speech recognition isn't available in this browser. It works in <strong>Chrome</strong> (Android, Windows, Mac), <strong>Safari</strong> on iPhone/iPad/Mac, and <strong>Edge</strong>. Firefox doesn't support it yet.</div>`}
    <p class="muted small">Tip: the first time, your browser will ask for microphone permission. Some browsers send the audio to their speech service to recognise it.</p>
    <h2>Choose what to practice</h2>
    <div class="deck-list">
      <a class="deck-row" href="#/speak/mixed"><span class="deck-icon">🎲</span><span class="deck-title">Lessons I've completed</span></a>
      ${LESSONS.filter((l) => l.items.some(speakable)).map((l) => `<a class="deck-row" href="#/speak/${l.id}"><span class="deck-icon">${l.icon}</span><span class="deck-title">${esc(l.title)}</span></a>`).join('')}
    </div>`;
}

export function renderSpeak(el, key) {
  let pool;
  if (key === 'mixed') {
    pool = ITEMS.filter((it) => state.lessonsDone[it.lessonId] && speakable(it));
    if (pool.length < 5) pool = ITEMS.filter((it) => ['greetings', 'survival'].includes(it.lessonId) && speakable(it));
  } else pool = (getLesson(key)?.items || []).filter(speakable);
  if (!pool.length) { el.innerHTML = '<p>Nothing to practice here. <a href="#/speak">Back</a></p>'; return; }

  const title = key === 'mixed' ? 'Mixed' : getLesson(key).title;
  const queue = shuffle(pool);
  let n = 0;
  let rec = null;

  const show = () => {
    const item = queue[n % queue.length];
    el.innerHTML = `
      <a class="back" href="#/speak">‹ Speaking</a>
      <h1>🎤 ${esc(title)}</h1>
      <div class="card quiz-card">
        <div class="q-label">Say this out loud</div>
        <div class="q-big fr">${esc(item.fr)} ${tagHTML(item.t)}</div>
        ${item.p ? `<div class="item-p center">${esc(item.p)}</div>` : ''}
        <div class="item-en center">${esc(item.en)}</div>
        <div class="center listen-btns">${playButtons(sayText(item))}</div>
        <div class="center">
          <button class="mic-btn" id="mic" ${speakSupported ? '' : 'disabled'} aria-label="Start speaking">🎤</button>
          <div class="muted small" id="mic-status">${speakSupported ? 'Tap the mic, then speak' : 'Speech recognition not supported in this browser'}</div>
        </div>
        <div id="sfb"></div>
        <div class="btn-row"><button class="btn" id="snext">Skip ›</button></div>
      </div>`;
    $('#snext', el).onclick = () => { rec?.abort(); n++; show(); };
    if (!speakSupported) return;

    const mic = $('#mic', el);
    const status = $('#mic-status', el);
    mic.onclick = () => {
      if (mic.classList.contains('listening')) { rec?.stop(); return; }
      rec = new SR();
      rec.lang = 'fr-FR';
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      rec.onstart = () => { mic.classList.add('listening'); status.textContent = 'Listening… speak now'; };
      rec.onend = () => { mic.classList.remove('listening'); if (status.textContent.startsWith('Listening')) status.textContent = 'Didn\'t catch anything. Tap to try again.'; };
      rec.onerror = (e) => {
        mic.classList.remove('listening');
        status.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed'
          ? 'Microphone permission was blocked. Allow it in your browser settings.'
          : e.error === 'no-speech' ? 'Didn\'t hear anything. Tap to try again.'
          : e.error === 'network' ? 'Speech recognition needs an internet connection here.'
          : `Error: ${e.error}`;
      };
      rec.onresult = (e) => {
        const heard = [...e.results[0]].map((a) => a.transcript);
        const best = heard.map((h) => ({ h, s: score(item, h) })).sort((a, b) => b.s - a.s)[0];
        const pct = Math.round(best.s * 100);
        const verdict = pct >= 85 ? ['right', 'Excellent ! 🎉'] : pct >= 55 ? ['ok', 'Close. Listen again and retry'] : ['wrong', 'Not quite. Listen with 🐢 and try again'];
        status.textContent = 'Tap the mic to try again';
        $('#sfb', el).innerHTML = `
          <div class="feedback ${verdict[0]}">
            <div class="fb-title">${verdict[1]} <span class="muted small">(${pct}% match)</span></div>
            <div class="muted small">We heard:</div>
            <div class="item-fr">"${esc(best.h)}"</div>
          </div>`;
        $('#snext', el).textContent = 'Next ›';
        recordActivity();
      };
      try { rec.start(); } catch { /* already started */ }
    };
    if (state.settings.autoplay) speak(sayText(item));
  };
  show();
}

// Word-overlap score between the target phrase and what was heard (accents ignored).
function score(item, heard) {
  const targets = [item.fr, ...(item.alt || [])];
  heard = heard.replace(/\d+/g, (m) => toFrench(Number(m)));
  const h = normalize(heard, false).replace(/'/g, ' ').split(' ').filter(Boolean);
  let best = 0;
  for (const t of targets) {
    const w = normalize(t, false).replace(/'/g, ' ').split(' ').filter(Boolean);
    if (!w.length) continue;
    const pool = [...h];
    let hit = 0;
    for (const word of w) {
      const k = pool.indexOf(word);
      if (k >= 0) { hit++; pool.splice(k, 1); }
    }
    // Penalise extra words a little
    const s = hit / w.length - Math.max(0, pool.length) * 0.05;
    best = Math.max(best, s);
  }
  return Math.max(0, Math.min(1, best));
}
