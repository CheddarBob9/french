// Convert numbers to French words (standard France French, traditional spelling).
const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf',
  'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };

function below100(n) {
  if (n < 20) return UNITS[n];
  const t = Math.floor(n / 10);
  const u = n % 10;
  if (t <= 6) {
    if (u === 0) return TENS[t];
    if (u === 1) return `${TENS[t]} et un`;
    return `${TENS[t]}-${UNITS[u]}`;
  }
  if (t === 7) return n === 71 ? 'soixante et onze' : `soixante-${UNITS[n - 60]}`;
  if (n === 80) return 'quatre-vingts';
  return `quatre-vingt-${UNITS[n - 80]}`;
}

function below1000(n) {
  if (n < 100) return below100(n);
  const h = Math.floor(n / 100);
  const r = n % 100;
  const head = h === 1 ? 'cent' : `${UNITS[h]} cent`;
  if (r === 0) return h > 1 ? `${head}s` : head;
  return `${head} ${below100(r)}`;
}

export function toFrench(n) {
  n = Math.floor(Math.abs(n));
  if (n < 1000) return below1000(n);
  if (n < 1_000_000) {
    const th = Math.floor(n / 1000);
    const r = n % 1000;
    // "cents" and "vingts" lose their s before "mille": deux cent mille, quatre-vingt mille
    const head = th === 1 ? 'mille' : `${below1000(th).replace(/(cent|vingt)s$/, '$1')} mille`;
    return r ? `${head} ${below1000(r)}` : head;
  }
  const m = Math.floor(n / 1_000_000);
  const r = n % 1_000_000;
  const head = m === 1 ? 'un million' : `${below1000(m)} millions`;
  return r ? `${head} ${toFrench(r)}` : head;
}

export const RANGES = [
  { id: '20', label: '0–20', min: 0, max: 20 },
  { id: '69', label: '0–69', min: 0, max: 69 },
  { id: '100', label: '0–100', min: 0, max: 100 },
  { id: '70-99', label: '70–99 (the tricky ones)', min: 70, max: 99 },
  { id: '1000', label: '0–1,000', min: 0, max: 1000 },
  { id: 'years', label: 'Years 1950–2030', min: 1950, max: 2030 },
  { id: '9999', label: '0–9,999', min: 0, max: 9999 },
];

export const randInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
