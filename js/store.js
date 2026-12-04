// Progress + settings, persisted in localStorage.
const KEY = 'parlons-v1';

const DEFAULTS = {
  lessonsDone: {},      // lessonId -> date completed
  srs: {},              // itemId -> { box, due (ms), seen }
  quizBest: {},         // lessonId|'mixed' -> best percent
  streak: { last: null, count: 0 },
  activity: {},         // 'YYYY-MM-DD' -> number of actions
  settings: {
    voiceURI: '',
    rate: 0.9,
    cardFront: 'fr',    // 'fr' | 'en'
    autoplay: true,
    newPerSession: 10,
  },
};

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (!raw) return structuredClone(DEFAULTS);
    return { ...structuredClone(DEFAULTS), ...raw, settings: { ...DEFAULTS.settings, ...(raw.settings || {}) } };
  } catch {
    return structuredClone(DEFAULTS);
  }
}

export const state = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full / private mode */ }
}

export const today = (d = new Date()) => {
  const z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
};

/** Record that the user practiced today (drives the streak). */
export function recordActivity(n = 1) {
  const t = today();
  state.activity[t] = (state.activity[t] || 0) + n;
  if (state.streak.last !== t) {
    const y = new Date(); y.setDate(y.getDate() - 1);
    state.streak.count = state.streak.last === today(y) ? state.streak.count + 1 : 1;
    state.streak.last = t;
  }
  save();
}

/** Streak still counts if you practiced today or yesterday. */
export function currentStreak() {
  const y = new Date(); y.setDate(y.getDate() - 1);
  if (state.streak.last === today() || state.streak.last === today(y)) return state.streak.count;
  return 0;
}

export function markLessonDone(id) {
  if (!state.lessonsDone[id]) {
    state.lessonsDone[id] = today();
    recordActivity();
  }
  save();
}

export function setQuizScore(key, pct) {
  if ((state.quizBest[key] ?? -1) < pct) state.quizBest[key] = pct;
  recordActivity();
}

export function resetAll() {
  localStorage.removeItem(KEY);
  location.reload();
}

export function exportData() {
  return JSON.stringify(state, null, 2);
}

export function importData(json) {
  const data = JSON.parse(json);
  if (typeof data !== 'object' || !data.srs) throw new Error('That file doesn\'t look like a progress backup.');
  localStorage.setItem(KEY, JSON.stringify(data));
  location.reload();
}
