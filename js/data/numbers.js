// Unit 2: Numbers
import { i } from './helpers.js';

export default [
  {
    id: 'numbers1',
    title: 'Numbers 0–20',
    icon: '🔢',
    summary: 'Count to twenty. These are the building blocks for every other number.',
    intro: `<p>Learn these cold: every bigger number is built from them. Once you've got them, practice in the <a href="#/numbers">Number Trainer</a>.</p>`,
    sections: [
      {
        h: '0 to 10',
        body: `<p class="tip">💡 <strong>Six</strong>, <strong>huit</strong> and <strong>dix</strong> lose their final sound before a consonant: <em>six</em> alone = "sees", but <em>six livres</em> = "see LEEVR".</p>`,
        items: [
          i('zéro', '0', 'zay-ROH'),
          i('un', '1', 'uhn', { n: '"une" (ewn) before feminine nouns: une pomme.', alt: ['une'] }),
          i('deux', '2', 'duh'),
          i('trois', '3', 'trwa'),
          i('quatre', '4', 'KAT-ruh', { n: 'Often just "kat" in fast speech.' }),
          i('cinq', '5', 'sank'),
          i('six', '6', 'sees'),
          i('sept', '7', 'set', { n: 'The p is silent.' }),
          i('huit', '8', 'weet'),
          i('neuf', '9', 'nuhf'),
          i('dix', '10', 'dees'),
        ],
      },
      {
        h: '11 to 20',
        body: `<p>11–16 have their own names. From 17 it's logical: <em>dix-sept</em> = ten-seven.</p>`,
        items: [
          i('onze', '11', 'ohnz'),
          i('douze', '12', 'dooz'),
          i('treize', '13', 'trez'),
          i('quatorze', '14', 'ka-TORZ'),
          i('quinze', '15', 'kanz'),
          i('seize', '16', 'sez'),
          i('dix-sept', '17', 'dee-SET'),
          i('dix-huit', '18', 'deez-WEET'),
          i('dix-neuf', '19', 'deez-NUHF'),
          i('vingt', '20', 'van', { n: 'g and t both silent.' }),
        ],
      },
      {
        h: 'Using small numbers',
        items: [
          i('j\'ai deux enfants', 'I have two kids', 'zhay duh-zahn-FAHN', { n: 'Liaison: deux‿enfants = "duh-zahn-FAHN".' }),
          i('trois cafés, s\'il vous plaît', 'three coffees, please', 'trwa ka-FAY seel voo PLEH'),
          i('j\'ai vingt ans', 'I\'m twenty (years old)', 'zhay van-TAHN', { n: 'French says "I HAVE 20 years".' }),
          i('le numéro', 'the number', 'luh new-may-ROH'),
        ],
      },
    ],
  },

  {
    id: 'numbers2',
    title: 'Numbers 21 and Up',
    icon: '💯',
    summary: 'The famous French "60+10" and "4×20" system, hundreds, thousands, prices.',
    intro: `<p>21–69 work just like English. Then France does something funny: <strong>70 is "sixty-ten"</strong>, <strong>80 is "four-twenties"</strong> and <strong>90 is "four-twenty-ten"</strong>. Once you've got that, there's nothing else weird.</p>
<p class="tip">💡 In Belgium and Switzerland they say <em>septante</em> (70) and <em>nonante</em> (90), and the Swiss also say <em>huitante</em> (80). Much easier!</p>`,
    sections: [
      {
        h: 'Tens',
        items: [
          i('vingt', '20', 'van'),
          i('trente', '30', 'trahnt'),
          i('quarante', '40', 'ka-RAHNT'),
          i('cinquante', '50', 'san-KAHNT'),
          i('soixante', '60', 'swa-SAHNT'),
          i('soixante-dix', '70', 'swa-sahnt-DEES', { n: 'Literally 60 + 10.' }),
          i('quatre-vingts', '80', 'kat-ruh-VAN', { n: 'Literally 4 × 20.' }),
          i('quatre-vingt-dix', '90', 'kat-ruh-van-DEES', { n: '4 × 20 + 10.' }),
          i('cent', '100', 'sahn'),
        ],
      },
      {
        h: 'In-between numbers',
        body: `<ul>
<li>21, 31, 41, 51, 61 use <strong>et un</strong>: <em>vingt et un</em>. Everything else gets a hyphen: <em>vingt-deux</em>.</li>
<li>71 is <em>soixante et onze</em>, 72 is <em>soixante-douze</em> (60+12)… up to 79 <em>soixante-dix-neuf</em>.</li>
<li>81 is <em>quatre-vingt-un</em> (no "et"), and 91 is <em>quatre-vingt-onze</em>.</li>
</ul>`,
        items: [
          i('vingt et un', '21', 'van-tay-UHN'),
          i('vingt-deux', '22', 'vant-DUH'),
          i('trente-cinq', '35', 'trahnt-SANK'),
          i('quarante-huit', '48', 'ka-rahnt-WEET'),
          i('soixante et onze', '71', 'swa-sahn-tay-OHNZ', { n: '60 + 11' }),
          i('soixante-quinze', '75', 'swa-sahnt-KANZ', { n: '60 + 15' }),
          i('quatre-vingt-un', '81', 'kat-ruh-van-UHN', { n: '4×20 + 1' }),
          i('quatre-vingt-quinze', '95', 'kat-ruh-van-KANZ', { n: '4×20 + 15' }),
          i('quatre-vingt-dix-neuf', '99', 'kat-ruh-van-deez-NUHF', { n: '4×20 + 10 + 9. Phew.' }),
        ],
      },
      {
        h: 'Big numbers',
        body: `<p>"Cent" takes an <strong>s</strong> when it's a round multiple (<em>deux cents</em>) but not when followed by another number (<em>deux cent dix</em>). "Mille" never changes. You don't say "un" before cent or mille: 100 is just <em>cent</em>.</p>`,
        items: [
          i('cent', '100', 'sahn'),
          i('cent un', '101', 'sahn UHN'),
          i('deux cents', '200', 'duh SAHN'),
          i('cinq cent cinquante', '550', 'sank sahn san-KAHNT'),
          i('mille', '1,000', 'meel'),
          i('deux mille', '2,000', 'duh MEEL'),
          i('deux mille vingt-six', '2026', 'duh meel vant-SEES', { n: 'Years are said like regular numbers.' }),
          i('un million', '1,000,000', 'uhn mee-LYOHN'),
        ],
      },
      {
        h: 'Order, money & phone numbers',
        body: `<p>Prices: <strong>2,50 €</strong> is said "<em>deux euros cinquante</em>". France uses a comma for decimals and a space (or dot) for thousands: <em>1 000,50</em>.</p>
<p>Phone numbers are read in pairs: 06 12 34 56 78 = "<em>zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit</em>".</p>`,
        items: [
          i('premier', 'first', 'pruh-MYAY', { n: '"première" for feminine: la première fois (the first time).', alt: ['première'] }),
          i('deuxième', 'second', 'duh-ZYEM'),
          i('troisième', 'third', 'trwa-ZYEM', { n: 'Just add -ième to most numbers.' }),
          i('dernier', 'last', 'dehr-NYAY'),
          i('un euro', 'one euro', 'uh-nuh-ROH'),
          i('deux euros cinquante', '€2.50', 'duh-zuh-roh san-KAHNT'),
          i('la moitié', 'half', 'la mwa-TYAY'),
          i('le double', 'double / twice as much', 'luh DOO-bluh'),
        ],
      },
    ],
  },
];
