// Unit 1: Start Here — alphabet, sounds, greetings, survival phrases.
// Item fields: fr, en, p (pronunciation guide), n (note), t (tag: informal|slang|formal|vulgar),
// say (text to speak instead of fr), alt (other accepted answers), nocard (skip in flashcards).
import { i } from './helpers.js';

export default [
  {
    id: 'alphabet',
    title: 'The Alphabet & Accents',
    icon: '🔤',
    summary: 'Letter names, and what all those little marks on letters do.',
    intro: `<p>French uses the same 26 letters as English. Most of the <em>names</em> of the letters are different, though, and you'll need them to spell your name, an email address or a booking reference.</p>
<p>Tap any word or letter to hear it. 🐢 plays it slowly.</p>`,
    sections: [
      {
        h: 'Letter names',
        body: `<p>Watch out for <strong>G</strong> and <strong>J</strong>: their sounds are basically swapped compared to English. <strong>E</strong> ("uh") and <strong>I</strong> ("ee") trip people up too.</p>
<p class="tip">💡 In the guides, <strong>zh</strong> is the "s" in "mea<strong>s</strong>ure", and <strong>ew</strong> means: round your lips to say "oo", but say "ee" instead.</p>`,
        items: [
          i('A', '"ah"', 'ah', { say: 'a' }),
          i('B', '"bay"', 'bay'),
          i('C', '"say"', 'say'),
          i('D', '"day"', 'day'),
          i('E', '"uh"', 'uh', { n: 'Not "ee"! This is the classic beginner mix-up.' }),
          i('F', '"ef"', 'ef'),
          i('G', '"zhay"', 'zhay', { n: 'Sounds like English J-ish. Swapped with J!' }),
          i('H', '"ahsh"', 'ahsh', { n: 'The letter H is almost always silent inside words.' }),
          i('I', '"ee"', 'ee'),
          i('J', '"zhee"', 'zhee', { n: 'Sounds a bit like English G. Swapped with G!' }),
          i('K', '"kah"', 'kah'),
          i('L', '"el"', 'el'),
          i('M', '"em"', 'em'),
          i('N', '"en"', 'en'),
          i('O', '"oh"', 'oh'),
          i('P', '"pay"', 'pay'),
          i('Q', '"kew"', 'kew'),
          i('R', '"air" (throaty)', 'air', { n: 'The French R is made in the back of the throat, a bit like a soft gargle.' }),
          i('S', '"es"', 'es'),
          i('T', '"tay"', 'tay'),
          i('U', '"ew"', 'ew', { n: 'Lips rounded like "oo", tongue saying "ee". No English equivalent.' }),
          i('V', '"vay"', 'vay'),
          i('W', '"doo-bluh-vay" (double V)', 'doo-bluh-VAY', { say: 'double vé' }),
          i('X', '"eeks"', 'eeks'),
          i('Y', '"ee-grek" (Greek I)', 'ee-GREK', { say: 'i grec' }),
          i('Z', '"zed"', 'zed'),
        ],
      },
      {
        h: 'Accent marks',
        body: `<p>Accents aren't decoration. They change how a letter sounds, or tell apart two words that are spelled the same.</p>
<table class="ref">
<tr><th>Mark</th><th>Name</th><th>What it does</th></tr>
<tr><td>é</td><td>accent aigu</td><td>Always "ay" as in "s<strong>ay</strong>". The most common accent.</td></tr>
<tr><td>è</td><td>accent grave</td><td>On e: open "eh" as in "b<strong>e</strong>d". On a / u: no sound change, just tells words apart.</td></tr>
<tr><td>ê â î ô û</td><td>accent circonflexe</td><td>ê = "eh". Often marks a lost "s" (forêt = forest, hôpital = hospital).</td></tr>
<tr><td>ç</td><td>cédille</td><td>Makes c sound like "s" before a, o, u (ça = "sa").</td></tr>
<tr><td>ë ï ü</td><td>tréma</td><td>Pronounce this vowel separately from the one before it (Noël = "no-EL").</td></tr>
<tr><td>œ</td><td>e dans l'o</td><td>o and e joined; sounds like "uh" (cœur = heart).</td></tr>
</table>
<p class="tip">💡 Capital letters often lose their accents in casual writing. Nobody will judge you for that.</p>`,
        items: [
          i('café', 'coffee / café', 'ka-FAY', { n: 'é = "ay"' }),
          i('été', 'summer / been', 'ay-TAY', { n: 'Two é, two "ay" sounds.' }),
          i('très', 'very', 'treh', { n: 'è = "eh"' }),
          i('mère', 'mother', 'mehr'),
          i('fête', 'party / celebration', 'fet', { n: 'ê = "eh". Think "feast".' }),
          i('forêt', 'forest', 'fo-REH', { n: 'The ^ replaced an old "s": forest → forêt.' }),
          i('à', 'to / at / in', 'ah', { n: 'à (to) vs a (has): same sound, different word.' }),
          i('là', 'there', 'lah', { n: 'là (there) vs la (the).' }),
          i('où', 'where', 'oo', { n: 'où (where) vs ou (or). Same sound.' }),
          i('ça', 'that / it', 'sa', { n: 'ç = "s". You will say "ça" constantly.' }),
          i('garçon', 'boy', 'gar-SOHN'),
          i('français', 'French', 'frahn-SEH'),
          i('sûr', 'sure', 'sewr', { n: 'sûr (sure) vs sur (on).' }),
          i('hôtel', 'hotel', 'oh-TEL', { n: 'H silent, ô = "oh".' }),
          i('Noël', 'Christmas', 'no-EL', { n: 'ë: say the o and the e separately.' }),
          i('cœur', 'heart', 'kuhr', { n: 'œ = "uh"-ish.' }),
          i('sœur', 'sister', 'suhr'),
        ],
      },
    ],
  },

  {
    id: 'sounds',
    title: 'How French Sounds',
    icon: '👄',
    summary: 'Silent letters, the key vowel sounds, nasal sounds and the French R.',
    intro: `<p>French spelling looks scary but it's actually <em>more</em> consistent than English. Once you know a dozen rules, you can pronounce nearly any word you see.</p>
<p><strong>About the pronunciation guides:</strong> they're English-style spellings, like "bohn-ZHOOR". <strong>CAPS</strong> marks the syllable that gets a tiny bit of stress, and in French that's almost always the last one. "zh" = the s in "measure". "ew" = the French u (see below). In "ahn / ohn / an" sounds, the n is <em>not</em> really pronounced. It just tells you to send the vowel through your nose.</p>`,
    sections: [
      {
        h: 'Rule 1: Most final consonants are silent',
        body: `<p>The last consonant of a word is usually <strong>not pronounced</strong>. The big exceptions are <strong>C, R, F, L</strong>. Remember "<strong>CaReFuL</strong>": those are often pronounced at the end.</p>
<p>A final <strong>-e</strong> with no accent is silent too, but it makes the consonant before it come alive: <em>petit</em> ("puh-TEE") vs <em>petite</em> ("puh-TEET").</p>
<p>Verb endings <strong>-ent</strong> (ils parl<strong>ent</strong>) are completely silent. Infinitives ending in <strong>-er</strong> sound like "ay".</p>`,
        items: [
          i('petit', 'small (m)', 'puh-TEE', { n: 'Final t silent.' }),
          i('petite', 'small (f)', 'puh-TEET', { n: 'The -e makes the t audible.' }),
          i('beaucoup', 'a lot / very much', 'boh-KOO', { n: 'Final p silent.' }),
          i('Paris', 'Paris', 'pa-REE', { n: 'Final s silent.' }),
          i('avec', 'with', 'a-VEK', { n: 'CaReFuL: final C is pronounced.' }),
          i('bonjour', 'hello', 'bohn-ZHOOR', { n: 'CaReFuL: final R is pronounced.' }),
          i('neuf', 'nine / new', 'nuhf', { n: 'CaReFuL: final F is pronounced.' }),
          i('parler', 'to speak', 'par-LAY', { n: 'Verb -er = "ay". The r is silent here.' }),
          i('ils parlent', 'they speak', 'eel PARL', { n: 'Verb ending -ent is totally silent.' }),
        ],
      },
      {
        h: 'Rule 2: Vowel combos',
        body: `<p>Letter combinations make one sound. Learn these and spelling stops being mysterious:</p>
<table class="ref">
<tr><th>Spelling</th><th>Sounds like</th><th>Example</th></tr>
<tr><td>ou</td><td>"oo" (food)</td><td>vous, nous</td></tr>
<tr><td>u</td><td>"ew" (no English match)</td><td>tu, rue</td></tr>
<tr><td>oi</td><td>"wa"</td><td>moi, trois</td></tr>
<tr><td>ai / ei</td><td>"eh"</td><td>lait, neige</td></tr>
<tr><td>au / eau</td><td>"oh"</td><td>eau, beau</td></tr>
<tr><td>eu / œu</td><td>"uh"</td><td>deux, sœur</td></tr>
<tr><td>é / er / ez</td><td>"ay"</td><td>café, parler, chez</td></tr>
</table>
<p class="tip">💡 <strong>ou</strong> vs <strong>u</strong> matters: <em>roue</em> (wheel) vs <em>rue</em> (street), <em>dessous</em> (under) vs <em>dessus</em> (on top). For "u", say "ee" and round your lips like you're whistling.</p>`,
        items: [
          i('vous', 'you (formal / plural)', 'voo', { n: 'ou = "oo"' }),
          i('tu', 'you (casual)', 'tew', { n: 'u = "ew"' }),
          i('rue', 'street', 'rew'),
          i('roue', 'wheel', 'roo'),
          i('moi', 'me', 'mwa', { n: 'oi = "wa"' }),
          i('trois', 'three', 'trwa'),
          i('lait', 'milk', 'leh', { n: 'ai = "eh"' }),
          i('eau', 'water', 'oh', { n: 'Three letters, one sound: "oh".' }),
          i('beau', 'beautiful / handsome', 'boh'),
          i('deux', 'two', 'duh', { n: 'eu = "uh"' }),
          i('chez moi', 'at my place / home', 'shay MWA', { n: 'ez = "ay", ch = "sh".' }),
        ],
      },
      {
        h: 'Rule 3: Consonant combos',
        body: `<table class="ref">
<tr><th>Spelling</th><th>Sounds like</th><th>Example</th></tr>
<tr><td>ch</td><td>"sh"</td><td>chat (cat)</td></tr>
<tr><td>qu</td><td>"k"</td><td>qui (who)</td></tr>
<tr><td>th</td><td>"t"</td><td>thé (tea)</td></tr>
<tr><td>gn</td><td>"ny" (canyon)</td><td>montagne</td></tr>
<tr><td>ill</td><td>usually "ee-y"</td><td>fille, travailler</td></tr>
<tr><td>h</td><td>silent</td><td>hôtel, homme</td></tr>
<tr><td>j / g+e,i</td><td>"zh"</td><td>je, manger</td></tr>
<tr><td>c+e,i / ç</td><td>"s"</td><td>merci, ça</td></tr>
<tr><td>s between vowels</td><td>"z"</td><td>maison</td></tr>
</table>`,
        items: [
          i('chat', 'cat', 'sha', { n: 'ch = "sh", final t silent.' }),
          i('qui', 'who', 'kee', { n: 'qu = "k"' }),
          i('thé', 'tea', 'tay', { n: 'th = just "t"' }),
          i('montagne', 'mountain', 'mohn-TAN-yuh', { n: 'gn = "ny"' }),
          i('fille', 'girl / daughter', 'FEE-y', { n: 'ill = "ee-y". Not "feel"!' }),
          i('homme', 'man', 'um', { n: 'H silent.' }),
          i('maison', 'house', 'meh-ZOHN', { n: 'Single s between vowels = "z".' }),
          i('je', 'I', 'zhuh'),
        ],
      },
      {
        h: 'Rule 4: Nasal vowels',
        body: `<p>When a vowel is followed by <strong>n</strong> or <strong>m</strong> (and no vowel after that), the vowel goes through your nose and the n/m <em>disappears</em>. Try saying "on" while holding your nose: that buzz is it.</p>
<table class="ref">
<tr><th>Spelling</th><th>Guide</th><th>Example</th></tr>
<tr><td>an / en / am / em</td><td>"ahn"</td><td>enfant, France</td></tr>
<tr><td>on / om</td><td>"ohn"</td><td>bon, nom</td></tr>
<tr><td>in / ain / ein / un</td><td>"an" (like "sang" without the g)</td><td>vin, pain, un</td></tr>
</table>`,
        items: [
          i('enfant', 'child', 'ahn-FAHN'),
          i('France', 'France', 'FRAHNS'),
          i('bon', 'good', 'bohn'),
          i('vin', 'wine', 'van'),
          i('pain', 'bread', 'pan'),
          i('bonne', 'good (f)', 'bun', { n: 'Vowel after the n, so it\'s NOT nasal: "bun".' }),
        ],
      },
      {
        h: 'Rule 5: The French R',
        body: `<p>The R is made at the back of the throat, close to where you'd make a "g", with a little friction, like a very soft gargle. Don't stress: people will understand an English R, but it's a fun one to practice.</p>`,
        items: [
          i('rouge', 'red', 'roozh'),
          i('merci', 'thank you', 'mehr-SEE'),
          i('Paris', 'Paris', 'pa-REE'),
          i('très bien', 'very good / very well', 'treh bee-AN'),
        ],
      },
      {
        h: 'Rule 6: Words blend together',
        body: `<p><strong>Liaison:</strong> a normally silent final consonant gets pronounced when the next word starts with a vowel: <em>les amis</em> = "lay-za-MEE". That's why spoken French sounds like one long word.</p>
<p><strong>Elision:</strong> small words lose their vowel before another vowel and take an apostrophe: <em>je aime</em> → <strong>j'aime</strong>, <em>le eau</em> → <strong>l'eau</strong>, <em>ce est</em> → <strong>c'est</strong>.</p>`,
        items: [
          i('les amis', 'the friends', 'lay-za-MEE', { n: 'Liaison: the s becomes a z sound.' }),
          i('vous avez', 'you have', 'voo-za-VAY'),
          i('j\'aime', 'I like / I love', 'zhem', { n: 'Elision: je + aime.' }),
          i('l\'eau', 'the water', 'loh'),
          i('c\'est', 'it is / that\'s', 'seh', { n: 'Elision: ce + est. Super common.' }),
        ],
      },
    ],
  },

  {
    id: 'greetings',
    title: 'Greetings & Goodbyes',
    icon: '👋',
    summary: 'Hello, how are you, nice to meet you, see you later.',
    intro: `<p>In France, <strong>always say "bonjour"</strong> when you walk into a shop, café, or even an elevator. Skipping it comes across as rude. It's the single most useful word you'll learn.</p>`,
    sections: [
      {
        h: 'Hello',
        items: [
          i('bonjour', 'hello / good morning / good day', 'bohn-ZHOOR', { n: 'Use until about 6pm. Safe with anyone.' }),
          i('bonsoir', 'good evening', 'bohn-SWAHR', { n: 'Hello in the evening.' }),
          i('salut', 'hi / bye', 'sa-LEW', { t: 'informal', n: 'Friends, coworkers, people your age. Works for hello AND goodbye.' }),
          i('coucou', 'hey there / hiya', 'koo-KOO', { t: 'informal', n: 'Very friendly: close friends, family, texts.' }),
          i('wesh', 'yo / hey', 'wesh', { t: 'slang', n: 'Young, street slang. Fine to recognise, careful using it.' }),
        ],
      },
      {
        h: 'How are you?',
        body: `<p>"Ça va ?" literally means "it goes?" and it's both the question <em>and</em> the answer.</p>`,
        items: [
          i('ça va ?', 'how\'s it going? / you OK?', 'sa VA', { n: 'The everyday "how are you".' }),
          i('ça va', 'I\'m fine / it\'s going OK', 'sa va'),
          i('ça va bien', 'I\'m doing well', 'sa va bee-AN'),
          i('comment ça va ?', 'how are you doing?', 'ko-MAHN sa VA'),
          i('comment allez-vous ?', 'how are you? (formal)', 'ko-mahn-ta-lay-VOO', { t: 'formal' }),
          i('et toi ?', 'and you? (casual)', 'ay TWA'),
          i('et vous ?', 'and you? (formal / plural)', 'ay VOO'),
          i('bien, merci', 'good, thanks', 'bee-AN mehr-SEE'),
          i('pas mal', 'not bad', 'pa MAL'),
          i('bof', 'meh / so-so', 'bof', { t: 'informal', n: 'Usually with a shrug.' }),
          i('quoi de neuf ?', 'what\'s new? / what\'s up?', 'kwa duh NUHF', { t: 'informal' }),
          i('rien de spécial', 'nothing special', 'ree-AN duh spay-SYAL'),
        ],
      },
      {
        h: 'Introductions',
        items: [
          i('je m\'appelle...', 'my name is...', 'zhuh ma-PEL', { n: 'Literally "I call myself".' }),
          i('moi, c\'est...', 'I\'m... (casual intro)', 'mwa seh', { t: 'informal', n: '"Moi, c\'est Alex." This is how most people actually say it.' }),
          i('tu t\'appelles comment ?', 'what\'s your name? (casual)', 'tew ta-PEL ko-MAHN', { t: 'informal' }),
          i('comment vous appelez-vous ?', 'what is your name? (formal)', 'ko-mahn voo-za-play VOO', { t: 'formal' }),
          i('enchanté', 'nice to meet you', 'ahn-shahn-TAY', { n: 'Written "enchantée" if you\'re a woman; sounds the same.', alt: ['enchantée'] }),
          i('bienvenue', 'welcome', 'bee-an-vuh-NEW'),
          i('faire la bise', 'to greet with cheek kisses', 'fehr la BEEZ', { n: 'Friends greet with light kisses on each cheek (usually 2). A handshake is fine in formal settings.' }),
        ],
      },
      {
        h: 'Goodbye',
        items: [
          i('au revoir', 'goodbye', 'oh ruh-VWAHR', { n: 'Often squashed to "o\'vwar" in speech.' }),
          i('à plus', 'see you later', 'a PLEWS', { t: 'informal', n: 'Written "à+" in texts. The s IS pronounced.' }),
          i('à tout à l\'heure', 'see you in a bit (today)', 'a too-ta LUHR'),
          i('à toute', 'see ya in a bit', 'a TOOT', { t: 'slang', n: 'Short for à tout à l\'heure.' }),
          i('à bientôt', 'see you soon', 'a bee-an-TOH'),
          i('à demain', 'see you tomorrow', 'a duh-MAN'),
          i('bonne journée', 'have a good day', 'bun zhoor-NAY', { n: 'What you say leaving a shop.' }),
          i('bonne soirée', 'have a good evening', 'bun swa-RAY'),
          i('bonne nuit', 'good night (going to bed)', 'bun NWEE', { n: 'Only when someone\'s going to sleep. Otherwise use bonsoir / bonne soirée.' }),
          i('bon week-end', 'have a good weekend', 'bohn week-END'),
        ],
      },
      {
        h: 'Conversation',
        dialogue: [
          { who: 'A', fr: 'Salut ! Ça va ?', en: 'Hi! How\'s it going?' },
          { who: 'B', fr: 'Ça va bien, et toi ?', en: 'Good, and you?' },
          { who: 'A', fr: 'Bof, je suis un peu fatigué. Au fait, moi c\'est Léa.', en: 'Meh, I\'m a bit tired. By the way, I\'m Léa.' },
          { who: 'B', fr: 'Enchanté ! Moi, c\'est Sam.', en: 'Nice to meet you! I\'m Sam.' },
          { who: 'A', fr: 'Bon, je dois y aller. À plus !', en: 'OK, I\'ve got to go. See you later!' },
          { who: 'B', fr: 'Ciao, à demain !', en: 'Bye, see you tomorrow!' },
        ],
      },
    ],
  },

  {
    id: 'survival',
    title: 'Survival Phrases',
    icon: '🛟',
    summary: 'Please, thank you, sorry, "I don\'t understand", tu vs vous.',
    intro: `<p>With just this lesson you can get through a day in France politely.</p>`,
    sections: [
      {
        h: 'Tu vs. vous: the "you" question',
        body: `<p>French has two words for "you":</p>
<ul>
<li><strong>tu</strong>: one person you know well: friends, family, kids, people your age in casual settings, and pretty much everyone online.</li>
<li><strong>vous</strong>: strangers, shop staff, older people, your boss, and anyone you'd call "sir/ma'am". Also the plural "you all", whatever the situation.</li>
</ul>
<p class="tip">💡 When in doubt use <strong>vous</strong>. If they want <em>tu</em>, they'll say "<em>on peut se tutoyer</em>" (we can use tu) or just switch.</p>`,
      },
      {
        h: 'Magic words',
        items: [
          i('s\'il vous plaît', 'please (formal)', 'seel voo PLEH', { t: 'formal', n: 'Written "SVP" in texts and signs.' }),
          i('s\'il te plaît', 'please (casual)', 'seel tuh PLEH', { n: '"STP" in texts.' }),
          i('merci', 'thank you', 'mehr-SEE'),
          i('merci beaucoup', 'thanks a lot', 'mehr-SEE boh-KOO'),
          i('de rien', 'you\'re welcome / no problem', 'duh ree-AN', { n: 'Literally "of nothing".' }),
          i('je vous en prie', 'you\'re welcome (formal) / go ahead', 'zhuh voo-zahn PREE', { t: 'formal' }),
          i('pas de souci', 'no worries / no problem', 'pad SOO-see', { t: 'informal', n: 'Everywhere in modern French.' }),
          i('avec plaisir', 'with pleasure', 'a-vek pleh-ZEER'),
        ],
      },
      {
        h: 'Yes, no, sorry',
        items: [
          i('oui', 'yes', 'wee'),
          i('ouais', 'yeah', 'weh', { t: 'informal' }),
          i('non', 'no', 'nohn'),
          i('d\'accord', 'OK / agreed', 'da-KOR', { n: 'Shortened to "d\'acc" (dak) casually.' }),
          i('ça marche', 'sounds good / that works', 'sa MARSH', { t: 'informal', n: 'Waiters say this a lot.' }),
          i('bien sûr', 'of course', 'bee-an SEWR'),
          i('pardon', 'sorry / excuse me', 'par-DOHN', { n: 'Bumping into someone, getting past, or "what?" when you didn\'t hear.' }),
          i('excusez-moi', 'excuse me (formal)', 'ek-skew-zay-MWA', { n: 'To get attention or apologize.' }),
          i('désolé', 'sorry', 'day-zo-LAY', { n: 'Written "désolée" if you\'re a woman.', alt: ['désolée'] }),
          i('ce n\'est pas grave', 'it\'s no big deal / it\'s fine', 'suh neh pa GRAV', { n: 'Usually "c\'est pas grave" in speech.', alt: ['c\'est pas grave'] }),
        ],
      },
      {
        h: 'When you\'re lost in the conversation',
        items: [
          i('je ne comprends pas', 'I don\'t understand', 'zhuh nuh kohm-prahn PA', { n: 'Casual: "je comprends pas".', alt: ['je comprends pas'] }),
          i('je ne sais pas', 'I don\'t know', 'zhuh nuh seh PA', { n: 'Casual: "je sais pas", often slurred to "chais pas" (shay-PA).', alt: ['je sais pas'] }),
          i('vous parlez anglais ?', 'do you speak English?', 'voo par-lay ahn-GLEH'),
          i('je parle un peu français', 'I speak a little French', 'zhuh parl uhn puh frahn-SEH'),
          i('vous pouvez répéter ?', 'can you repeat that?', 'voo poo-vay ray-pay-TAY'),
          i('plus lentement, s\'il vous plaît', 'more slowly, please', 'plew lahnt-MAHN seel voo PLEH'),
          i('ça veut dire quoi ?', 'what does that mean?', 'sa vuh deer KWA'),
          i('comment on dit... en français ?', 'how do you say... in French?', 'ko-mahn-tohn DEE... ahn frahn-SEH'),
        ],
      },
      {
        h: 'Getting things done',
        items: [
          i('c\'est combien ?', 'how much is it?', 'seh kohm-BYAN'),
          i('où sont les toilettes ?', 'where is the bathroom?', 'oo sohn lay twa-LET'),
          i('l\'addition, s\'il vous plaît', 'the check, please', 'la-dee-SYOHN seel voo PLEH'),
          i('je voudrais...', 'I would like...', 'zhuh voo-DREH', { n: 'The polite way to ask for anything.' }),
          i('attendez', 'wait (formal)', 'a-tahn-DAY'),
          i('attends', 'wait (casual)', 'a-TAHN'),
          i('au secours !', 'help!', 'oh suh-KOOR', { n: 'Emergencies. Emergency number in Europe: 112.' }),
        ],
      },
    ],
  },
];
