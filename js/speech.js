// Text-to-speech using the browser's built-in voices (Web Speech API).
// No audio files needed; works offline on most phones and computers.
import { state, save } from './store.js';

const synth = window.speechSynthesis;
let voices = [];
const listeners = new Set();

export const supported = !!synth && typeof SpeechSynthesisUtterance !== 'undefined';

function loadVoices() {
  if (!supported) return;
  voices = synth.getVoices().filter((v) => /^fr\b/i.test(v.lang.replace('_', '-')));
  // Prefer France French, then local/offline voices, then names that tend to be good quality.
  const score = (v) =>
    (/fr-FR/i.test(v.lang.replace('_', '-')) ? 4 : 0) +
    (/(premium|enhanced|natural|neural|google)/i.test(v.name) ? 2 : 0) +
    (v.localService ? 1 : 0);
  voices.sort((a, b) => score(b) - score(a));
  listeners.forEach((fn) => fn(voices));
}

if (supported) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
  // Some browsers (older Safari) never fire voiceschanged; poll briefly.
  let tries = 0;
  const poll = setInterval(() => {
    if (voices.length || ++tries > 20) clearInterval(poll);
    else loadVoices();
  }, 250);
}

export const frenchVoices = () => voices;
export const onVoices = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

function pickVoice() {
  const chosen = voices.find((v) => v.voiceURI === state.settings.voiceURI);
  return chosen || voices[0] || null;
}

export function setVoice(uri) {
  state.settings.voiceURI = uri;
  save();
}

/**
 * Speak French text. opts.slow halves the speed, opts.pitch tweaks the voice
 * (used to tell dialogue speakers apart). Returns a promise resolved when done.
 */
export function speak(text, opts = {}) {
  if (!supported || !text) return Promise.resolve();
  if (!opts.queue) synth.cancel();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = v?.lang || 'fr-FR';
    const base = Number(state.settings.rate) || 0.9;
    u.rate = opts.slow ? Math.max(0.4, base * 0.6) : base;
    u.pitch = opts.pitch ?? 1;
    u.onend = u.onerror = () => resolve();
    // Chrome sometimes stays paused after a tab switch.
    if (synth.paused) synth.resume();
    synth.speak(u);
  });
}

export function stop() {
  if (supported) synth.cancel();
}

/** Play a list of lines one after another (dialogues). */
export async function speakSequence(lines, { slow = false, onLine } = {}) {
  stop();
  let cancelled = false;
  const token = {};
  speakSequence.current = token;
  for (let n = 0; n < lines.length; n++) {
    if (speakSequence.current !== token) { cancelled = true; break; }
    onLine?.(n);
    await speak(lines[n].text, { slow, pitch: lines[n].pitch, queue: true });
    await new Promise((r) => setTimeout(r, 350));
  }
  if (!cancelled) onLine?.(-1);
}

export function cancelSequence() {
  speakSequence.current = null;
  stop();
}
