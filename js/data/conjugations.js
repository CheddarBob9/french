// Present-tense conjugations of the most common verbs.
// forms: [je, tu, il/elle/on, nous, vous, ils/elles]
export const PRONOUNS = ['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'];

export const VERBS = [
  { inf: 'être', en: 'to be', forms: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'] },
  { inf: 'avoir', en: 'to have', forms: ['ai', 'as', 'a', 'avons', 'avez', 'ont'] },
  { inf: 'aller', en: 'to go', forms: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'] },
  { inf: 'faire', en: 'to do / make', forms: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'] },
  { inf: 'vouloir', en: 'to want', forms: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'] },
  { inf: 'pouvoir', en: 'can / to be able', forms: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'] },
  { inf: 'savoir', en: 'to know (facts)', forms: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'] },
  { inf: 'venir', en: 'to come', forms: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'] },
  { inf: 'prendre', en: 'to take', forms: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'] },
  { inf: 'dire', en: 'to say', forms: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'] },
  { inf: 'voir', en: 'to see', forms: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'] },
  { inf: 'devoir', en: 'must / to have to', forms: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'] },
  { inf: 'parler', en: 'to speak', forms: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], regular: '-er' },
  { inf: 'aimer', en: 'to like / love', forms: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], regular: '-er' },
  { inf: 'manger', en: 'to eat', forms: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'], regular: '-er' },
  { inf: 'habiter', en: 'to live (somewhere)', forms: ['habite', 'habites', 'habite', 'habitons', 'habitez', 'habitent'], regular: '-er' },
  { inf: 'finir', en: 'to finish', forms: ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'], regular: '-ir' },
  { inf: 'partir', en: 'to leave', forms: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'] },
  { inf: 'mettre', en: 'to put / put on', forms: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'] },
  { inf: 'comprendre', en: 'to understand', forms: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'] },
  { inf: 'connaître', en: 'to know (people/places)', forms: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'] },
  { inf: 'attendre', en: 'to wait', forms: ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'], regular: '-re' },
];

const startsWithVowelSound = (w) => /^[aeiouyhéèêâîôûœ]/i.test(w);

/** "je" + "ai" → "j'ai"; for display, il/elle/on → pick one at random if asked. */
export function withPronoun(pronounIndex, form, pick = null) {
  let p = PRONOUNS[pronounIndex];
  if (p.includes('/')) p = pick ?? p.split('/')[0];
  if (p === 'je' && startsWithVowelSound(form)) return `j'${form}`;
  return `${p} ${form}`;
}
