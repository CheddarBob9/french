// Tiny helper to keep the lesson data compact.
// i(french, english, pronunciation, { n: note, t: tag, say, alt, nocard })
export const i = (fr, en, p = '', o = {}) => ({ fr, en, p, ...o });
