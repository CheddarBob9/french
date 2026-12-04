import { speak, cancelSequence, supported as ttsSupported, frenchVoices, onVoices } from './speech.js';
import { insertAtCursor } from './util.js';
import { renderHome } from './views/home.js';
import { renderLearn, renderLesson } from './views/learn.js';
import { renderDecks, renderCardSession } from './views/cards.js';
import { renderQuizMenu, renderQuiz, renderListen } from './views/quiz.js';
import { renderNumbers } from './views/numbers.js';
import { renderPhrases } from './views/phrases.js';
import { renderSettings } from './views/settings.js';
import { renderVerbs } from './views/verbs.js';
import { renderSpeakMenu, renderSpeak } from './views/speak.js';

const main = document.getElementById('main');

const routes = [
  [/^$/, () => renderHome(main), 'home'],
  [/^learn$/, () => renderLearn(main), 'learn'],
  [/^lesson\/([\w-]+)$/, (m) => renderLesson(main, m[1]), 'learn'],
  [/^cards$/, () => renderDecks(main), 'cards'],
  [/^cards\/([\w-]+)$/, (m) => renderCardSession(main, m[1]), 'cards'],
  [/^quiz$/, () => renderQuizMenu(main), 'quiz'],
  [/^quiz\/([\w-]+)$/, (m) => renderQuiz(main, m[1], 'mixed'), 'quiz'],
  [/^listen$/, () => renderListen(main, 'listen'), 'quiz'],
  [/^listen\/dictation$/, () => renderListen(main, 'dictation'), 'quiz'],
  [/^listen\/(listen|dictation)\/([\w-]+)$/, (m) => renderQuiz(main, m[2], m[1]), 'quiz'],
  [/^numbers$/, () => renderNumbers(main), 'more'],
  [/^verbs$/, () => renderVerbs(main), 'more'],
  [/^speak$/, () => renderSpeakMenu(main), 'more'],
  [/^speak\/([\w-]+)$/, (m) => renderSpeak(main, m[1]), 'more'],
  [/^phrases$/, () => renderPhrases(main), 'more'],
  [/^settings$/, () => renderSettings(main), 'more'],
  [/^more$/, () => renderMore(), 'more'],
];

function route() {
  cancelSequence();
  const path = location.hash.replace(/^#\/?/, '');
  for (const [re, fn, tab] of routes) {
    const m = path.match(re);
    if (m) {
      fn(m);
      document.querySelectorAll('.tabbar a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab));
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
      return;
    }
  }
  main.innerHTML = '<h1>Page not found</h1><p><a href="#/">Go home</a></p>';
}

function renderMore() {
  main.innerHTML = `
    <h1>More</h1>
    <div class="deck-list">
      <a class="deck-row" href="#/numbers"><span class="deck-icon">🔢</span><span class="deck-title">Number trainer</span></a>
      <a class="deck-row" href="#/verbs"><span class="deck-icon">⚡</span><span class="deck-title">Verb trainer</span></a>
      <a class="deck-row" href="#/speak"><span class="deck-icon">🎤</span><span class="deck-title">Speaking practice</span></a>
      <a class="deck-row" href="#/listen"><span class="deck-icon">🎧</span><span class="deck-title">Listening drill</span></a>
      <a class="deck-row" href="#/listen/dictation"><span class="deck-icon">✍️</span><span class="deck-title">Dictation</span></a>
      <a class="deck-row" href="#/phrases"><span class="deck-icon">🔎</span><span class="deck-title">Phrasebook &amp; search</span></a>
      <a class="deck-row" href="#/settings"><span class="deck-icon">⚙️</span><span class="deck-title">Settings &amp; audio</span></a>
    </div>`;
}

// Anything with data-say plays audio when tapped (buttons, vocab rows, dialogue lines).
document.addEventListener('click', (e) => {
  const key = e.target.closest('.accent-key');
  if (key) {
    const input = document.querySelector(key.parentElement.dataset.target);
    if (input && !input.disabled) insertAtCursor(input, key.dataset.char);
    return;
  }
  const el = e.target.closest('[data-say]');
  if (!el) return;
  if (e.target.closest('a, input, select, label') && !e.target.closest('button[data-say]')) return;
  const btn = e.target.closest('button[data-say]') || el;
  speak(btn.dataset.say, { slow: !!btn.dataset.slow });
  btn.classList.add('pulse');
  setTimeout(() => btn.classList.remove('pulse'), 400);
});

// Let people know if audio won't work well.
function audioBanner() {
  const bar = document.getElementById('audio-banner');
  if (!ttsSupported) {
    bar.innerHTML = '🔇 Your browser can\'t play speech. Try Chrome, Edge or Safari for audio.';
    bar.hidden = false;
    return;
  }
  // Give voices a moment to load before warning.
  setTimeout(() => {
    if (!frenchVoices().length && !sessionStorage.getItem('voice-warned')) {
      bar.innerHTML = '🔈 No French voice found on this device, so audio may sound English-accented. <a href="#/settings">How to fix</a> <button class="icon-btn" id="dismiss-banner" aria-label="Dismiss">✕</button>';
      bar.hidden = false;
      document.getElementById('dismiss-banner').onclick = () => { bar.hidden = true; sessionStorage.setItem('voice-warned', '1'); };
    }
  }, 2500);
  onVoices((v) => { if (v.length) bar.hidden = true; });
}

window.addEventListener('hashchange', route);
route();
audioBanner();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
