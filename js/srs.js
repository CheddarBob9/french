// Simple spaced-repetition (Leitner boxes). Each card sits in a box 0–6;
// the higher the box, the longer until it's shown again.
import { state, save, recordActivity } from './store.js';

const DAY = 86_400_000;
const INTERVALS = [0, 1, 2, 4, 8, 16, 35]; // days per box

export const MAX_BOX = INTERVALS.length - 1;

export const cardState = (id) => state.srs[id];
export const isNew = (id) => !state.srs[id];
export const isDue = (id, now = Date.now()) => !!state.srs[id] && state.srs[id].due <= now;
export const isLearned = (id) => (state.srs[id]?.box ?? 0) >= 3;

/** grade: 'again' | 'hard' | 'good' | 'easy' */
export function review(id, grade) {
  const c = state.srs[id] || { box: 0, due: 0, seen: 0 };
  if (grade === 'again') c.box = 0;
  else if (grade === 'hard') c.box = Math.max(1, c.box);
  else if (grade === 'good') c.box = Math.min(MAX_BOX, c.box + 1);
  else if (grade === 'easy') c.box = Math.min(MAX_BOX, c.box + 2);
  c.seen = (c.seen || 0) + 1;
  // "again" cards come back in 10 minutes; everything else waits its interval.
  c.due = Date.now() + (grade === 'again' ? 10 * 60_000 : INTERVALS[c.box] * DAY);
  state.srs[id] = c;
  save();
  recordActivity();
}

/** Build a study session from a list of items: due cards first, then some new ones. */
export function buildSession(items, newLimit) {
  const now = Date.now();
  const due = items.filter((it) => isDue(it.id, now)).sort((a, b) => state.srs[a.id].due - state.srs[b.id].due);
  const fresh = items.filter((it) => isNew(it.id)).slice(0, newLimit);
  return [...due, ...fresh];
}

export function deckStats(items) {
  const now = Date.now();
  let due = 0, fresh = 0, learned = 0;
  for (const it of items) {
    if (isNew(it.id)) fresh++;
    else {
      if (state.srs[it.id].due <= now) due++;
      if (isLearned(it.id)) learned++;
    }
  }
  return { total: items.length, due, fresh, learned };
}

export function nextDueTime(items) {
  const times = items.map((it) => state.srs[it.id]?.due).filter((t) => t && t > Date.now());
  return times.length ? Math.min(...times) : null;
}
