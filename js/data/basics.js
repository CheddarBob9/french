// Unit 3: Building Blocks — nouns, pronouns, verbs, questions & negation
import { i } from './helpers.js';

export default [
  {
    id: 'nouns',
    title: 'Nouns: Gender & "the/a"',
    icon: '🧱',
    summary: 'Every noun is masculine or feminine. Learn le, la, un, une and "my/your".',
    intro: `<p>Every French noun is either <strong>masculine</strong> or <strong>feminine</strong>, even objects. A table is feminine (<em>la table</em>), a phone is masculine (<em>le téléphone</em>). There's often no logic, so <strong>always learn a noun together with its article</strong>.</p>`,
    sections: [
      {
        h: 'The & a',
        body: `<table class="ref">
<tr><th></th><th>masculine</th><th>feminine</th><th>plural</th></tr>
<tr><td><strong>the</strong></td><td>le</td><td>la</td><td>les</td></tr>
<tr><td><strong>a / some</strong></td><td>un</td><td>une</td><td>des</td></tr>
</table>
<p><strong>le / la</strong> become <strong>l'</strong> before a vowel or silent h: <em>l'ami, l'eau, l'hôtel</em>.</p>
<p>A final <strong>-s</strong> for plural is usually silent, so <em>le chat</em> and <em>les chats</em> sound different only through the article.</p>`,
        items: [
          i('le garçon', 'the boy', 'luh gar-SOHN'),
          i('la fille', 'the girl / the daughter', 'la FEE-y'),
          i('l\'ami', 'the friend (male)', 'la-MEE', { n: '"l\'amie" for a female friend: same sound!' }),
          i('les enfants', 'the children', 'lay-zahn-FAHN'),
          i('un livre', 'a book', 'uhn LEEV-ruh'),
          i('une voiture', 'a car', 'ewn vwa-TEWR'),
          i('des amis', 'some friends / friends', 'day-za-MEE'),
          i('le téléphone', 'the phone', 'luh tay-lay-FON'),
          i('la maison', 'the house', 'la meh-ZOHN'),
          i('l\'eau', 'the water', 'loh', { n: 'Feminine, even though it ends in -eau.' }),
        ],
      },
      {
        h: '"Some": du, de la, des',
        body: `<p>French needs an article where English often has none. "I want bread" is <em>je veux <strong>du</strong> pain</em> ("some bread").</p>
<p><strong>du</strong> (masc.), <strong>de la</strong> (fem.), <strong>de l'</strong> (before vowel), <strong>des</strong> (plural). After a negative they all become <strong>de</strong>: <em>je n'ai pas <strong>de</strong> pain</em>.</p>`,
        items: [
          i('du pain', 'some bread', 'dew PAN'),
          i('de la musique', 'some music / music', 'duh la mew-ZEEK'),
          i('de l\'eau', 'some water', 'duh LOH'),
          i('des frites', 'some fries', 'day FREET'),
          i('pas de problème', 'no problem', 'pad pro-BLEM'),
        ],
      },
      {
        h: 'My, your, his, her',
        body: `<table class="ref">
<tr><th></th><th>masc.</th><th>fem.</th><th>plural</th></tr>
<tr><td>my</td><td>mon</td><td>ma</td><td>mes</td></tr>
<tr><td>your (tu)</td><td>ton</td><td>ta</td><td>tes</td></tr>
<tr><td>his / her</td><td>son</td><td>sa</td><td>ses</td></tr>
<tr><td>our</td><td colspan="2">notre</td><td>nos</td></tr>
<tr><td>your (vous)</td><td colspan="2">votre</td><td>vos</td></tr>
<tr><td>their</td><td colspan="2">leur</td><td>leurs</td></tr>
</table>
<p class="tip">💡 It agrees with the <em>thing</em>, not the owner: <em>sa voiture</em> = his car OR her car. Before a vowel, use mon/ton/son even for feminine words: <em>mon amie</em>.</p>`,
        items: [
          i('mon téléphone', 'my phone', 'mohn tay-lay-FON'),
          i('ma mère', 'my mother', 'ma MEHR'),
          i('mes amis', 'my friends', 'may-za-MEE'),
          i('ton copain', 'your boyfriend / your buddy', 'tohn ko-PAN'),
          i('sa voiture', 'his car / her car', 'sa vwa-TEWR'),
          i('votre nom', 'your name (formal)', 'vot-ruh NOHN'),
          i('notre appart', 'our apartment', 'not-ra-PAR', { t: 'informal', n: '"appart" is short for appartement.' }),
        ],
      },
      {
        h: 'Gender hints',
        body: `<p>Not perfect, but these endings are reliable most of the time:</p>
<ul>
<li>Usually <strong>feminine</strong>: -tion, -sion, -ure, -ette, -ence, -té, -ie: <em>la nation, la voiture, la baguette, la santé</em></li>
<li>Usually <strong>masculine</strong>: -age, -ment, -eau, -isme, -oir: <em>le fromage, le moment, le bateau</em></li>
</ul>
<p>Famous exceptions: <em>la plage</em> (beach), <em>l'eau</em> (f), <em>la page</em>.</p>`,
      },
    ],
  },

  {
    id: 'pronouns',
    title: 'I am, I have: Être & Avoir',
    icon: '🙋',
    summary: 'Subject pronouns and the two most important verbs in French.',
    intro: `<p><strong>Être</strong> (to be) and <strong>avoir</strong> (to have) are the two most-used verbs, and they're irregular. Learn them as chunks rather than rules.</p>`,
    sections: [
      {
        h: 'Who: subject pronouns',
        body: `<p class="tip">💡 In everyday speech <strong>on</strong> almost always replaces <strong>nous</strong> for "we". <em>On y va</em> = let's go. <em>Nous</em> sounds formal or written.</p>`,
        items: [
          i('je', 'I', 'zhuh', { n: 'Becomes j\' before a vowel: j\'ai.' }),
          i('tu', 'you (one person, casual)', 'tew'),
          i('il', 'he / it', 'eel'),
          i('elle', 'she / it', 'el'),
          i('on', 'we (everyday) / one / people', 'ohn'),
          i('nous', 'we (formal / written)', 'noo'),
          i('vous', 'you (formal or plural)', 'voo'),
          i('ils', 'they (masc. or mixed group)', 'eel', { n: 'Same sound as "il".' }),
          i('elles', 'they (all female)', 'el'),
        ],
      },
      {
        h: 'Être: to be',
        items: [
          i('je suis', 'I am', 'zhuh SWEE', { n: 'Fast speech: "j\'suis" = "shwee".' }),
          i('tu es', 'you are', 'tew EH', { n: 'Casual speech: "t\'es" (tay).', alt: ['t\'es'] }),
          i('il est', 'he is / it is', 'ee-LEH'),
          i('elle est', 'she is', 'eh-LEH'),
          i('on est', 'we are (everyday)', 'oh-NEH'),
          i('nous sommes', 'we are (formal)', 'noo SUM'),
          i('vous êtes', 'you are (formal / plural)', 'voo-ZET'),
          i('ils sont', 'they are', 'eel SOHN'),
          i('c\'est', 'it\'s / that\'s', 'seh', { n: 'The most useful two words in French. C\'est bon, c\'est cher, c\'est moi...' }),
        ],
      },
      {
        h: 'Avoir: to have',
        items: [
          i('j\'ai', 'I have', 'zhay'),
          i('tu as', 'you have', 'tew AH', { n: 'Casual: "t\'as" (ta).', alt: ['t\'as'] }),
          i('il a', 'he has / it has', 'ee-LA'),
          i('elle a', 'she has', 'eh-LA'),
          i('on a', 'we have (everyday)', 'oh-NA'),
          i('nous avons', 'we have (formal)', 'noo-za-VOHN'),
          i('vous avez', 'you have (formal / plural)', 'voo-za-VAY'),
          i('ils ont', 'they have', 'eel-ZOHN', { n: 'Careful: ils ONT (have, z sound) vs ils SONT (are).' }),
          i('il y a', 'there is / there are', 'eel-ee-YA', { n: 'Casual: "y\'a" (ya). Also means "ago": il y a deux jours = two days ago.', alt: ['y\'a'] }),
        ],
      },
      {
        h: 'Where English uses "be", French uses "have"',
        body: `<p>For hunger, thirst, temperature, age and fear, French says you <em>have</em> it.</p>`,
        items: [
          i('j\'ai faim', 'I\'m hungry', 'zhay FAN', { n: 'Literally "I have hunger".' }),
          i('j\'ai soif', 'I\'m thirsty', 'zhay SWAF'),
          i('j\'ai froid', 'I\'m cold', 'zhay FRWA'),
          i('j\'ai chaud', 'I\'m hot', 'zhay SHOH'),
          i('j\'ai sommeil', 'I\'m sleepy', 'zhay so-MAY'),
          i('j\'ai peur', 'I\'m scared', 'zhay PUHR'),
          i('j\'ai raison', 'I\'m right', 'zhay reh-ZOHN'),
          i('tu as tort', 'you\'re wrong', 'tew a TOR'),
          i('j\'ai trente ans', 'I\'m thirty', 'zhay trahn-TAHN'),
          i('je suis fatigué', 'I\'m tired', 'zhuh swee fa-tee-GAY', { n: '"fatiguée" if you\'re a woman (same sound).', alt: ['je suis fatiguée'] }),
          i('je suis en retard', 'I\'m late', 'zhuh swee-zahn ruh-TAR'),
        ],
      },
    ],
  },

  {
    id: 'verbs',
    title: 'Top Everyday Verbs',
    icon: '⚡',
    summary: 'Go, do, want, can, know, like: the verbs in nearly every sentence.',
    intro: `<p>These verbs cover a huge share of real conversation. Learn the <strong>je</strong> and <strong>tu</strong> forms in phrases first. That's what you'll use most.</p>
<p class="tip">💡 Good news: <strong>je</strong>, <strong>tu</strong>, <strong>il/elle/on</strong> and <strong>ils</strong> usually <em>sound identical</em> in the present tense. <em>Je parle, tu parles, il parle, ils parlent</em> are all pronounced "parl".</p>`,
    sections: [
      {
        h: 'The infinitives',
        items: [
          i('aller', 'to go', 'a-LAY'),
          i('faire', 'to do / to make', 'fehr'),
          i('vouloir', 'to want', 'voo-LWAHR'),
          i('pouvoir', 'to be able to / can', 'poo-VWAHR'),
          i('savoir', 'to know (facts, how to)', 'sa-VWAHR'),
          i('connaître', 'to know (people, places)', 'ko-NET-ruh'),
          i('aimer', 'to like / to love', 'eh-MAY'),
          i('venir', 'to come', 'vuh-NEER'),
          i('prendre', 'to take / to have (food)', 'PRAHN-druh'),
          i('dire', 'to say / to tell', 'deer'),
          i('voir', 'to see', 'vwahr'),
          i('devoir', 'to have to / must', 'duh-VWAHR'),
          i('parler', 'to speak / to talk', 'par-LAY'),
          i('manger', 'to eat', 'mahn-ZHAY'),
          i('partir', 'to leave', 'par-TEER'),
          i('comprendre', 'to understand', 'kohm-PRAHN-druh'),
        ],
      },
      {
        h: 'In action',
        items: [
          i('je vais', 'I\'m going / I go', 'zhuh VEH'),
          i('tu vas où ?', 'where are you going?', 'tew va OO', { t: 'informal' }),
          i('on y va ?', 'shall we go? / let\'s go', 'oh-nee VA', { n: 'Hugely common. As a statement: "on y va !" = let\'s go!' }),
          i('je fais', 'I do / I make / I\'m doing', 'zhuh FEH'),
          i('qu\'est-ce que tu fais ?', 'what are you doing?', 'kess-kuh tew FEH', { n: 'Casual: "tu fais quoi ?"', alt: ['tu fais quoi ?'] }),
          i('il fait beau', 'the weather\'s nice', 'eel feh BOH', { n: 'Weather uses faire: il fait froid (cold), il fait chaud (hot).' }),
          i('je veux', 'I want', 'zhuh VUH'),
          i('je voudrais', 'I would like', 'zhuh voo-DREH', { n: 'More polite than je veux. Use with strangers.' }),
          i('tu veux ?', 'do you want (some)?', 'tew VUH'),
          i('je peux', 'I can', 'zhuh PUH'),
          i('tu peux m\'aider ?', 'can you help me?', 'tew puh meh-DAY'),
          i('je sais', 'I know', 'zhuh SEH'),
          i('je connais', 'I know (someone / somewhere)', 'zhuh ko-NEH'),
          i('j\'aime', 'I like / I love', 'zhem', { n: 'With things = like. "Je t\'aime" with a person = I love you.' }),
          i('j\'adore', 'I love (it)', 'zha-DOR', { n: 'For things you love: j\'adore le chocolat.' }),
          i('je n\'aime pas', 'I don\'t like', 'zhuh nem PA', { alt: ['j\'aime pas'] }),
          i('tu viens ?', 'are you coming?', 'tew VYAN'),
          i('je viens de...', 'I\'m from... / I just...', 'zhuh vyan DUH', { n: '"Je viens de Chicago" = from. "Je viens de manger" = I just ate.' }),
          i('je prends...', 'I\'ll have... / I take...', 'zhuh PRAHN', { n: 'Ordering: je prends un café.' }),
          i('je dois y aller', 'I have to go', 'zhuh dwa-zee a-LAY'),
          i('il faut...', 'you have to / it\'s necessary', 'eel FOH', { n: '"Il faut partir" = we have to leave. Very common.' }),
          i('je pars', 'I\'m leaving', 'zhuh PAR'),
          i('on verra', 'we\'ll see', 'ohn veh-RA'),
          i('tu vois ?', 'you see? / you know?', 'tew VWA'),
        ],
      },
      {
        h: 'Talking about the future & past',
        body: `<p><strong>Near future:</strong> aller + infinitive, exactly like English "going to": <em>je vais manger</em> = I'm going to eat.</p>
<p><strong>Past:</strong> avoir + past participle (-er verbs → -é): <em>j'ai mangé</em> = I ate / I have eaten. A handful of movement verbs use <em>être</em> instead: <em>je suis allé</em> (I went), <em>je suis venu</em> (I came), <em>je suis parti</em> (I left).</p>`,
        items: [
          i('je vais manger', 'I\'m going to eat', 'zhuh veh mahn-ZHAY'),
          i('on va voir', 'we\'re going to see / we\'ll see', 'ohn va VWAHR'),
          i('j\'ai mangé', 'I ate / I\'ve eaten', 'zhay mahn-ZHAY'),
          i('j\'ai fini', 'I\'m done / I finished', 'zhay fee-NEE'),
          i('j\'ai compris', 'I understood / got it', 'zhay kohm-PREE'),
          i('je suis allé', 'I went', 'zhuh swee-za-LAY', { alt: ['je suis allée'] }),
          i('tu as fait quoi ?', 'what did you do?', 'tew a feh KWA', { t: 'informal' }),
          i('c\'était super', 'it was great', 'say-teh sew-PEHR', { n: 'c\'était = it was. Very common.' }),
        ],
      },
    ],
  },

  {
    id: 'questions',
    title: 'Questions & Saying No',
    icon: '❓',
    summary: 'Who, what, where, why, plus how negatives work (and how people skip half of them).',
    intro: `<p>Good news: the easiest way to ask a question in French is to just <strong>raise your voice at the end</strong>. <em>Tu viens.</em> (You're coming.) → <em>Tu viens ?</em> (You coming?)</p>`,
    sections: [
      {
        h: 'Three ways to ask',
        body: `<table class="ref">
<tr><th>Style</th><th>Example</th><th>When</th></tr>
<tr><td>Intonation</td><td>Tu viens ?</td><td>Everyday speech. Use this.</td></tr>
<tr><td>Est-ce que</td><td>Est-ce que tu viens ?</td><td>Neutral, always correct.</td></tr>
<tr><td>Inversion</td><td>Viens-tu ?</td><td>Formal, written.</td></tr>
</table>
<p class="tip">💡 Casual French often puts the question word at the <em>end</em>: <em>Tu fais quoi ?</em> (What are you doing?), <em>Tu habites où ?</em> (Where do you live?), <em>C'est combien ?</em></p>`,
      },
      {
        h: 'Question words',
        items: [
          i('qui ?', 'who?', 'kee'),
          i('quoi ?', 'what?', 'kwa', { n: 'Alone, "quoi ?" is a bit blunt. "Pardon ?" is more polite.' }),
          i('où ?', 'where?', 'oo'),
          i('quand ?', 'when?', 'kahn'),
          i('comment ?', 'how?', 'ko-MAHN'),
          i('pourquoi ?', 'why?', 'poor-KWA'),
          i('combien ?', 'how much? / how many?', 'kohm-BYAN'),
          i('quel', 'which / what', 'kel', { n: 'quel (m), quelle (f). All four spellings sound identical.', alt: ['quelle'] }),
          i('est-ce que...', '(turns a sentence into a question)', 'ESS-kuh'),
          i('parce que', 'because', 'PARS-kuh'),
        ],
      },
      {
        h: 'Common questions',
        items: [
          i('c\'est quoi ?', 'what is it? / what\'s that?', 'seh KWA', { t: 'informal' }),
          i('qu\'est-ce que c\'est ?', 'what is it?', 'kess-kuh SEH'),
          i('c\'est qui ?', 'who is it?', 'seh KEE', { t: 'informal' }),
          i('tu habites où ?', 'where do you live?', 'tew a-beet OO', { t: 'informal' }),
          i('tu fais quoi dans la vie ?', 'what do you do for a living?', 'tew feh kwa dahn la VEE', { t: 'informal' }),
          i('il est quelle heure ?', 'what time is it?', 'ee-leh kel UHR', { t: 'informal' }),
          i('pourquoi pas ?', 'why not?', 'poor-kwa PA'),
          i('comment ça ?', 'what do you mean? / how so?', 'ko-mahn SA'),
          i('ça te dit ?', 'are you up for it? / how does that sound?', 'sa tuh DEE', { t: 'informal', n: '"Un ciné, ça te dit ?" = Fancy a movie?' }),
          i('c\'est où ?', 'where is it?', 'seh OO', { t: 'informal' }),
        ],
      },
      {
        h: 'Saying no: ne... pas',
        body: `<p>Officially, a negative wraps the verb: <strong>ne</strong> + verb + <strong>pas</strong>. <em>Je <strong>ne</strong> sais <strong>pas</strong></em>.</p>
<p>In real spoken French, <strong>people drop the "ne" almost all the time</strong>: <em>je sais pas, c'est pas grave, j'ai pas le temps</em>. Write it, but don't be surprised when you rarely hear it.</p>`,
        items: [
          i('je ne sais pas', 'I don\'t know', 'zhuh nuh seh PA', { alt: ['je sais pas'] }),
          i('c\'est pas grave', 'no big deal / don\'t worry about it', 'seh pa GRAV', { t: 'informal' }),
          i('j\'ai pas le temps', 'I don\'t have time', 'zhay pal TAHN', { t: 'informal' }),
          i('jamais', 'never', 'zha-MEH', { n: '"Je fume jamais" = I never smoke.' }),
          i('rien', 'nothing', 'ree-AN', { n: '"Je comprends rien" = I don\'t understand anything.' }),
          i('personne', 'nobody', 'pehr-SUN'),
          i('plus', 'no more / not anymore', 'plew', { n: '"Y\'a plus de pain" = there\'s no more bread. Here the s is silent.' }),
          i('pas du tout', 'not at all', 'pa dew TOO'),
          i('pas encore', 'not yet', 'pa-zahn-KOR'),
          i('moi aussi', 'me too', 'mwa oh-SEE'),
          i('moi non plus', 'me neither', 'mwa nohn PLEW'),
          i('si !', 'yes! (contradicting a negative)', 'see', { n: '"Tu viens pas ?" "Si !" = "You\'re not coming?" "Yes I am!"' }),
        ],
      },
    ],
  },
];
