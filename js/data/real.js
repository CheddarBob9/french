// Unit 5: Real-Life French — how people actually talk
import { i } from './helpers.js';

export default [
  {
    id: 'informal',
    title: 'How People Really Talk',
    icon: '🗣️',
    summary: 'Dropped words, contractions and the filler words that glue speech together.',
    intro: `<p>Textbook French and street French are pretty different. Here's what actually happens in conversation, so you can understand people (and sound less like a textbook).</p>`,
    sections: [
      {
        h: 'Shortcuts everyone uses',
        body: `<ul>
<li><strong>"ne" disappears</strong> in negatives: <em>je sais pas</em>, <em>c'est pas vrai</em>.</li>
<li><strong>on</strong> replaces <strong>nous</strong> for "we".</li>
<li><strong>tu</strong> shrinks before a vowel: <em>t'es, t'as, t'aimes</em>.</li>
<li><strong>il y a</strong> becomes <strong>y'a</strong>, <strong>je suis</strong> becomes <strong>j'suis</strong> ("shwee").</li>
<li><strong>ça</strong> replaces <em>cela</em> and <em>ceci</em> everywhere.</li>
</ul>`,
        items: [
          i('je sais pas', 'I dunno', 'zhuh seh PA', { t: 'informal' }),
          i('chais pas', 'dunno', 'shay PA', { t: 'informal', n: 'How "je sais pas" actually sounds at speed.' }),
          i('t\'es où ?', 'where are you?', 'tay OO', { t: 'informal' }),
          i('t\'as vu ?', 'did you see? / you see?', 'ta VEW', { t: 'informal' }),
          i('y\'a pas de souci', 'no worries', 'yap duh SOO-see', { t: 'informal' }),
          i('y\'a quoi ?', 'what\'s up? / what is it?', 'ya KWA', { t: 'informal' }),
          i('on fait quoi ce soir ?', 'what are we doing tonight?', 'ohn feh kwa suh SWAHR', { t: 'informal' }),
          i('c\'est pas vrai !', 'no way! / you\'re kidding!', 'seh pa VREH', { t: 'informal' }),
          i('j\'suis pas sûr', 'I\'m not sure', 'shwee pa SEWR', { t: 'informal' }),
          i('il faut que j\'y aille', 'I need to get going', 'eel foh kuh zhee AI', { n: 'Usually squashed to "faut qu\'j\'y aille".' }),
        ],
      },
      {
        h: 'Filler words',
        body: `<p>These little words are <em>everywhere</em>. Sprinkle a few in and you'll instantly sound more natural.</p>`,
        items: [
          i('du coup', 'so / as a result', 'dew KOO', { t: 'informal', n: 'Possibly the most overused phrase in modern French. "Du coup, on fait quoi ?" = So, what are we doing?' }),
          i('en fait', 'actually / in fact', 'ahn FET', { t: 'informal', n: 'The t is pronounced.' }),
          i('bah', 'well / uh', 'BA', { t: 'informal', n: '"Bah oui !" = Well, yeah! (obviously)' }),
          i('ben', 'well', 'BAN', { t: 'informal', n: 'Same as bah. "Ben non." = Well, no.' }),
          i('genre', 'like', 'ZHAHNR', { t: 'informal', n: 'Exactly like English "like": "Il était genre super énervé."' }),
          i('quoi', '(end-of-sentence filler, like "you know")', 'KWA', { t: 'informal', n: '"C\'était bizarre, quoi." = It was weird, y\'know.' }),
          i('bref', 'anyway / long story short', 'BREF'),
          i('voilà', 'there you go / that\'s it / exactly', 'vwa-LA', { n: 'Also used to wrap up: "...et voilà."' }),
          i('enfin', 'well / I mean / finally', 'ahn-FAN'),
          i('bon', 'right / OK then', 'BOHN', { n: '"Bon, on y va ?" = Right, shall we go?' }),
          i('euh', 'um / uh', 'UH', { n: 'The French "um". Using it instead of English "um" makes a big difference!' }),
          i('tu vois', 'you see / you know', 'tew VWA', { t: 'informal' }),
          i('en vrai', 'honestly / for real', 'ahn VREH', { t: 'slang', n: 'Very popular with younger people.' }),
          i('carrément', 'totally / absolutely', 'ka-ray-MAHN', { t: 'informal', n: 'As an answer: "Tu viens ?" "Carrément !"' }),
          i('c\'est clair', 'for sure / totally', 'seh KLEHR', { t: 'informal' }),
          i('n\'importe quoi', 'nonsense / whatever', 'nan-port KWA', { n: '"C\'est n\'importe quoi !" = That\'s ridiculous!' }),
          i('allez', 'come on / OK, bye', 'a-LAY', { n: '"Allez, à plus !" = OK, see ya! Also cheering: "Allez les Bleus !"' }),
          i('au fait', 'by the way', 'oh FET'),
        ],
      },
      {
        h: 'Real conversation',
        dialogue: [
          { who: 'A', fr: 'Bah alors, t\'es où ?', en: 'Well then, where are you?' },
          { who: 'B', fr: 'J\'arrive, j\'suis dans le métro. Y\'a une grève, du coup c\'est la galère.', en: 'I\'m coming, I\'m on the metro. There\'s a strike, so it\'s a nightmare.' },
          { who: 'A', fr: 'Ah bon ? Bon, pas de souci, on t\'attend.', en: 'Really? OK, no worries, we\'ll wait for you.' },
          { who: 'B', fr: 'En vrai, je sais pas quand j\'arrive, genre vingt minutes ?', en: 'Honestly, I don\'t know when I\'ll get there, like twenty minutes?' },
          { who: 'A', fr: 'Carrément. On prend l\'apéro en attendant, quoi.', en: 'Sure. We\'ll have drinks while we wait, y\'know.' },
        ],
      },
    ],
  },

  {
    id: 'slang',
    title: 'Everyday Slang',
    icon: '😎',
    summary: 'The slang words you\'ll hear daily from friends, TV and social media.',
    intro: `<p>This is <em>argot</em> (slang) that's genuinely in everyday use, not obscure stuff. Most of it is fine with friends; tags tell you which words are rude.</p>
<p class="tip">💡 Tags: <span class="tag informal">informal</span> = casual but fine almost anywhere. <span class="tag slang">slang</span> = with friends. <span class="tag vulgar">vulgar</span> = know it, use carefully.</p>`,
    sections: [
      {
        h: 'People',
        items: [
          i('un mec', 'a guy / a dude', 'uhn MEK', { t: 'slang', n: '"Mon mec" = my boyfriend.' }),
          i('un gars', 'a guy', 'uhn GA', { t: 'informal', n: 'The r and s are silent.' }),
          i('une meuf', 'a woman / a girl', 'ewn MUHF', { t: 'slang', n: 'Verlan of "femme". "Ma meuf" = my girlfriend.' }),
          i('un pote', 'a buddy / a mate', 'uhn POT', { t: 'informal', n: 'Super common. "C\'est mon pote" = he\'s my buddy.' }),
          i('frérot', 'bro', 'fray-ROH', { t: 'slang', n: 'Also "frère" (bro) or "frangin".' }),
          i('un gamin', 'a kid', 'uhn ga-MAN', { t: 'informal', n: 'Also "un gosse".' }),
          i('un flic', 'a cop', 'uhn FLEEK', { t: 'informal' }),
          i('un bg', 'a hottie / a good-looking guy', 'uhn bay-ZHAY', { t: 'slang', n: 'Short for "beau gosse". Also used as "nice one!"' }),
        ],
      },
      {
        h: 'Things',
        items: [
          i('un truc', 'a thing / a thingy', 'uhn TREWK', { t: 'informal', n: 'When you don\'t know the word, say "truc". Lifesaver.' }),
          i('le boulot', 'work / job', 'luh boo-LOH', { t: 'informal' }),
          i('le taf', 'work / job', 'luh TAF', { t: 'slang' }),
          i('bosser', 'to work', 'bo-SAY', { t: 'informal', n: '"Je bosse demain" = I\'m working tomorrow.' }),
          i('le fric', 'money / cash', 'luh FREEK', { t: 'informal' }),
          i('la thune', 'money / dough', 'la TEWN', { t: 'slang' }),
          i('dix balles', 'ten bucks (euros)', 'dee BAL', { t: 'informal', n: '"balle" = euro in slang.' }),
          i('une bagnole', 'a car', 'ewn ba-NYOL', { t: 'informal', n: 'Also "une caisse".' }),
          i('les fringues', 'clothes', 'lay FRANG', { t: 'informal' }),
          i('un bouquin', 'a book', 'uhn boo-KAN', { t: 'informal' }),
          i('une clope', 'a cigarette', 'ewn KLOP', { t: 'informal' }),
          i('le ciné', 'the movies', 'luh see-NAY', { t: 'informal' }),
          i('une soirée', 'a party / evening out', 'ewn swa-RAY'),
          i('la fac', 'college / university', 'la FAK', { t: 'informal' }),
        ],
      },
      {
        h: 'Verbs',
        items: [
          i('kiffer', 'to love / to be into', 'kee-FAY', { t: 'slang', n: '"Je kiffe cette chanson" = I love this song.' }),
          i('bouffer', 'to eat', 'boo-FAY', { t: 'informal', n: '"la bouffe" = food / grub.' }),
          i('se casser', 'to leave / to split', 'suh ka-SAY', { t: 'slang', n: '"Je me casse" = I\'m outta here. "Casse-toi !" = Get lost! (rude)' }),
          i('se marrer', 'to have a laugh / have fun', 'suh ma-RAY', { t: 'informal', n: '"On s\'est bien marrés" = we had a great laugh.' }),
          i('mater', 'to watch / to check out', 'ma-TAY', { t: 'slang', n: '"On mate un film ?" = Watch a movie?' }),
          i('capter', 'to get it / to have signal', 'kap-TAY', { t: 'slang', n: '"J\'ai pas capté" = I didn\'t get it. "Ça capte pas" = no signal.' }),
          i('galérer', 'to struggle', 'ga-lay-RAY', { t: 'informal', n: '"Je galère avec mon français" = I\'m struggling with my French.' }),
        ],
      },
      {
        h: 'Expressions',
        items: [
          i('trop', 'so / really', 'TROH', { t: 'informal', n: 'Means "too much" in standard French, but "trop bien" = really good.' }),
          i('grave', 'totally / seriously', 'GRAV', { t: 'slang', n: '"T\'as faim ?" "Grave !" = "Hungry?" "Totally!" Also: "il est grave" = he\'s nuts.' }),
          i('j\'ai la flemme', 'I can\'t be bothered', 'zhay la FLEM', { t: 'informal', n: 'Peak French. "La flemme" = laziness/can\'t-be-bothered feeling.' }),
          i('c\'est la galère', 'it\'s a pain / a nightmare', 'seh la ga-LEHR', { t: 'informal' }),
          i('nickel', 'perfect / spotless', 'nee-KEL', { t: 'informal', n: '"C\'est nickel !" = Perfect!' }),
          i('c\'est ouf', 'it\'s crazy / insane', 'seh OOF', { t: 'slang', n: 'Verlan of "fou". "Un truc de ouf" = something crazy.' }),
          i('stylé', 'cool / stylish', 'stee-LAY', { t: 'slang' }),
          i('ça roule', 'all good / sounds good', 'sa ROOL', { t: 'informal', n: '"Ça roule ?" = All good?' }),
          i('t\'inquiète', 'don\'t worry about it', 'tan-KYET', { t: 'informal', n: 'Short for "ne t\'inquiète pas". Also "no problem".' }),
          i('c\'est mort', 'no way / it\'s not happening', 'seh MOR', { t: 'slang', n: 'Literally "it\'s dead".' }),
          i('c\'est abusé', 'that\'s too much / that\'s outrageous', 'seh-ta-bew-ZAY', { t: 'slang' }),
          i('avoir le seum', 'to be gutted / bitter', 'a-vwar luh SUHM', { t: 'slang', n: '"J\'ai le seum" = I\'m so annoyed/bummed.' }),
          i('ça craint', 'that sucks / that\'s sketchy', 'sa KRAN', { t: 'informal' }),
          i('ça me saoule', 'that\'s annoying me / I\'m sick of it', 'sa muh SOOL', { t: 'informal' }),
          i('la vache !', 'wow! / holy cow!', 'la VASH', { t: 'informal', n: 'Literally "the cow!"' }),
          i('chaud', 'up for it / intense', 'SHOH', { t: 'slang', n: '"T\'es chaud pour un ciné ?" = You up for a movie? "C\'était chaud" = that was intense/close.' }),
          i('askip', 'apparently / word is', 'as-KEEP', { t: 'slang', n: 'From "à ce qu\'il paraît".' }),
          i('bourré', 'drunk', 'boo-RAY', { t: 'informal' }),
          i('mytho', 'liar / that\'s a lie', 'mee-TOH', { t: 'slang', n: 'From "mythomane". "Arrête de mytho !" = Stop lying!' }),
        ],
      },
      {
        h: 'Swear words (recognise, use carefully)',
        body: `<p>You'll hear these constantly, so you should recognise them. <strong>Putain</strong> in particular is used like "f***" or "damn" as all-purpose punctuation.</p>`,
        items: [
          i('putain', 'f*** / damn', 'pew-TAN', { t: 'vulgar', n: 'Extremely common as an exclamation. Not for polite company.' }),
          i('merde', 's*** / damn', 'MEHRD', { t: 'vulgar', n: 'Also used to wish actors luck, like "break a leg".' }),
          i('c\'est chiant', 'it\'s a pain / so annoying', 'seh SHYAHN', { t: 'vulgar', n: 'Mildly vulgar, very common.' }),
          i('je m\'en fous', 'I don\'t give a damn', 'zhuh mahn FOO', { t: 'vulgar', n: 'Ruder than "je m\'en fiche".' }),
          i('on s\'en fout', 'who cares', 'ohn sahn FOO', { t: 'vulgar' }),
          i('mince !', 'darn! / shoot!', 'MANSS', { t: 'informal', n: 'The polite substitute for merde.' }),
        ],
      },
    ],
  },

  {
    id: 'verlan',
    title: 'Verlan: Backwards Slang',
    icon: '🔁',
    summary: 'French slang made by flipping syllables backwards. Many words are fully mainstream now.',
    intro: `<p><strong>Verlan</strong> is a slang game where you flip the syllables of a word. The name itself is verlan: <em>l'envers</em> (the reverse) → "vers-l'en" → <strong>verlan</strong>.</p>
<p>Some verlan words (like <em>ouf</em>, <em>relou</em>, <em>chelou</em>, <em>meuf</em>) are so common now that even parents use them.</p>`,
    sections: [
      {
        h: 'How it works',
        body: `<table class="ref">
<tr><th>Original</th><th>Flip</th><th>Verlan</th></tr>
<tr><td>fou (crazy)</td><td>ou-f</td><td><strong>ouf</strong></td></tr>
<tr><td>louche (shady)</td><td>che-lou</td><td><strong>chelou</strong></td></tr>
<tr><td>lourd (heavy)</td><td>re-lou</td><td><strong>relou</strong></td></tr>
<tr><td>femme (woman)</td><td>me-fa → meuf</td><td><strong>meuf</strong></td></tr>
</table>
<p>Vowels often shift a bit to make it easier to say, so don't expect perfectly mechanical flips.</p>`,
      },
      {
        h: 'Common verlan words',
        items: [
          i('ouf', 'crazy / insane', 'OOF', { t: 'slang', n: 'Verlan of fou. "C\'est ouf !" "De ouf" = crazy/really: "c\'est bon de ouf" = it\'s insanely good.' }),
          i('chelou', 'weird / sketchy', 'shuh-LOO', { t: 'slang', n: 'Verlan of louche. Very common.' }),
          i('relou', 'annoying / a pain', 'ruh-LOO', { t: 'slang', n: 'Verlan of lourd (heavy). "Il est relou" = he\'s annoying.' }),
          i('meuf', 'woman / girlfriend', 'MUHF', { t: 'slang', n: 'Verlan of femme.' }),
          i('keum', 'guy / boyfriend', 'KUHM', { t: 'slang', n: 'Verlan of mec.' }),
          i('vénère', 'pissed off / angry', 'vay-NEHR', { t: 'slang', n: 'Verlan of énervé.' }),
          i('zarbi', 'weird', 'zar-BEE', { t: 'slang', n: 'Verlan of bizarre.' }),
          i('teuf', 'party', 'TUHF', { t: 'slang', n: 'Verlan of fête. "Faire la teuf" = to party.' }),
          i('chanmé', 'awesome / sick', 'shahn-MAY', { t: 'slang', n: 'Verlan of méchant (mean), which also means "awesome" in slang.' }),
          i('cheum', 'ugly', 'SHUHM', { t: 'slang', n: 'Verlan of moche.' }),
          i('reuch', 'expensive', 'RUHSH', { t: 'slang', n: 'Verlan of cher.' }),
          i('pécho', 'to hook up with / to get', 'pay-SHOH', { t: 'slang', n: 'Verlan of choper (to catch).' }),
          i('tromé', 'metro / subway', 'troh-MAY', { t: 'slang', n: 'Verlan of métro.' }),
          i('laisse béton', 'forget it / drop it', 'less bay-TOHN', { t: 'slang', n: 'Verlan of "laisse tomber" (forget it). A bit old-school now, but famous from a 70s song.' }),
          i('céfran', 'French', 'say-FRAHN', { t: 'slang', n: 'Verlan of français.' }),
        ],
      },
      {
        h: 'Overheard',
        dialogue: [
          { who: 'A', fr: 'T\'as vu le keum de Sarah ? Il est chelou, non ?', en: 'Did you see Sarah\'s boyfriend? He\'s weird, right?' },
          { who: 'B', fr: 'Grave. Et un peu relou aussi.', en: 'Totally. And a bit annoying too.' },
          { who: 'A', fr: 'Bref, tu viens à la teuf ce soir ?', en: 'Anyway, are you coming to the party tonight?' },
          { who: 'B', fr: 'Ouais, ça va être de ouf !', en: 'Yeah, it\'s gonna be crazy!' },
        ],
      },
    ],
  },

  {
    id: 'texting',
    title: 'Texting & Online French',
    icon: '📱',
    summary: 'mdr, jsp, tkt, slt... decode French texts and social media.',
    intro: `<p>French texting uses lots of abbreviations, often based on how words <em>sound</em>. Tapping a word plays the full phrase it stands for.</p>`,
    sections: [
      {
        h: 'Must-know abbreviations',
        items: [
          i('mdr', 'LOL (mort de rire: dying of laughter)', 'em-day-EHR', { t: 'slang', say: 'mort de rire', n: 'THE French "lol". People sometimes say "MDR" out loud too.' }),
          i('ptdr', 'ROFL (pété de rire)', 'pay-tay-day-EHR', { t: 'slang', say: 'pété de rire', n: 'Stronger than mdr.' }),
          i('slt', 'hi (salut)', '', { t: 'slang', say: 'salut' }),
          i('cc', 'hey (coucou)', '', { t: 'slang', say: 'coucou' }),
          i('bjr', 'hello (bonjour)', '', { t: 'slang', say: 'bonjour' }),
          i('jsp', 'dunno (je sais pas)', '', { t: 'slang', say: 'je sais pas' }),
          i('tkt', 'don\'t worry (t\'inquiète)', '', { t: 'slang', say: 't\'inquiète' }),
          i('stp', 'please (s\'il te plaît)', '', { t: 'informal', say: 's\'il te plaît' }),
          i('svp', 'please, formal (s\'il vous plaît)', '', { say: 's\'il vous plaît' }),
          i('dsl', 'sorry (désolé)', '', { t: 'slang', say: 'désolé' }),
          i('pk', 'why (pourquoi)', '', { t: 'slang', say: 'pourquoi', alt: ['pq'] }),
          i('pcq', 'because (parce que)', '', { t: 'slang', say: 'parce que', alt: ['pck'] }),
          i('bcp', 'a lot (beaucoup)', '', { t: 'informal', say: 'beaucoup' }),
          i('mtn', 'now (maintenant)', '', { t: 'slang', say: 'maintenant' }),
          i('qqn', 'someone (quelqu\'un)', '', { t: 'informal', say: 'quelqu\'un' }),
          i('qqch', 'something (quelque chose)', '', { t: 'informal', say: 'quelque chose' }),
          i('a+', 'see ya (à plus)', '', { t: 'slang', say: 'à plus' }),
          i('dac', 'OK (d\'accord)', 'DAK', { t: 'slang', say: 'dac', alt: ['dacc', 'dak'] }),
          i('jtm', 'ILY (je t\'aime)', '', { t: 'slang', say: 'je t\'aime' }),
          i('bisous', 'kisses / xoxo', 'bee-ZOO', { t: 'informal', n: 'How people sign off texts to friends & family. Also "bises" or "bsx".' }),
          i('re', 'hi again / I\'m back', 'RUH', { t: 'slang', n: 'Sent when you return to a chat.' }),
          i('osef', 'who cares (on s\'en fout)', 'o-ZEF', { t: 'vulgar', say: 'on s\'en fout' }),
          i('jpp', 'I can\'t even / I can\'t take it (j\'en peux plus)', '', { t: 'slang', say: 'j\'en peux plus' }),
          i('vrmt', 'really (vraiment)', '', { t: 'slang', say: 'vraiment' }),
        ],
      },
      {
        h: 'Sound-alike spellings',
        body: `<p>Texters also spell words by sound, using letters as syllables, like English "c u l8r":</p>`,
        items: [
          i('c', 'it\'s (c\'est)', '', { t: 'slang', say: 'c\'est', n: 'The letter C sounds like "c\'est".' }),
          i('g', 'I have (j\'ai)', '', { t: 'slang', say: 'j\'ai', n: 'The letter G sounds like "j\'ai".' }),
          i('koi', 'what (quoi)', '', { t: 'slang', say: 'quoi' }),
          i('tt', 'all (tout)', '', { t: 'slang', say: 'tout' }),
          i('auj', 'today (aujourd\'hui)', '', { t: 'slang', say: 'aujourd\'hui' }),
          i('kan', 'when (quand)', '', { t: 'slang', say: 'quand' }),
        ],
      },
      {
        h: 'Group chat',
        dialogue: [
          { who: 'A', fr: 'cc ! vs faites koi ce soir ?', say: 'coucou ! vous faites quoi ce soir ?', en: 'hey! what are you all doing tonight?' },
          { who: 'B', fr: 'jsp, g la flemme mdr', say: 'je sais pas, j\'ai la flemme, mort de rire', en: 'dunno, can\'t be bothered lol' },
          { who: 'A', fr: 'allez, resto à 20h ? tkt c pas reuch', say: 'allez, resto à vingt heures ? t\'inquiète, c\'est pas reuch', en: 'come on, restaurant at 8? don\'t worry it\'s not expensive' },
          { who: 'B', fr: 'dac, a+ !', say: 'd\'accord, à plus !', en: 'OK, see ya!' },
        ],
      },
    ],
  },
];
