# Parlons ! 🇫🇷 Learn Everyday French

An interactive website for learning **real, everyday French** from zero: the alphabet and pronunciation, the most common words and phrases, and the slang, verlan and texting abbreviations people actually use.

It runs entirely in the browser with no server, account or build step, so it works on GitHub Pages on any phone or computer.

## Features

| | |
|---|---|
| 📚 **19 lessons in 5 units** | Start Here → Numbers → Building Blocks → Everyday Life → Real-Life French. Each lesson has short explanations, reference tables and ~15–50 words/phrases. |
| 🔊 **Audio everywhere** | Tap any French word, phrase or dialogue line to hear it. 🐢 plays it slowly. Dialogues have "Play all". |
| 🗣️ **Pronunciation guides** | Every word has an English-style guide (e.g. *bonjour* → "bohn-ZHOOR"). |
| 🏷️ **Register tags** | Words are tagged *informal*, *slang*, *vulgar* or *formal* so you know when it's OK to use them. |
| 🃏 **Flashcards** | Spaced repetition: cards you know come back less often, and tricky ones come back sooner. Decks per lesson, "due today", "slang mix" and more. Keyboard: Space = flip, 1–4 = grade. |
| ✅ **Quizzes** | 10 questions mixing French→English, English→French, listening, and typing the French (with an accent keyboard; missing accents are forgiven but pointed out). |
| 🎧 **Listening drill & ✍️ Dictation** | Hear French with no text and pick the meaning, or type what you hear. |
| ⚡ **Verb trainer** | Present-tense tables (with audio) for the 22 most useful verbs, plus a drill: "nous + aller → allons". |
| 🎤 **Speaking practice** | Say a phrase out loud and your browser's speech recognition scores how close you got (Chrome, Edge, Safari). |
| 🔢 **Number trainer** | Hear a number → type digits, read French → type digits, or pick the right French for a number. Ranges include "70–99 (the tricky ones)" and years. Also a converter for any number. |
| 🔎 **Phrasebook** | Search all ~690 words and phrases in English or French (no accents needed), or filter by slang/informal/etc. |
| 📈 **Progress** | Streak, lessons completed, words learned, best quiz scores. Saved in your browser; backup/restore in Settings. |
| 📱 **Installable** | "Add to Home Screen" on your phone and it opens like an app. It also works offline after your first visit. |

## Publishing on GitHub Pages

1. In the repo on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Pick branch **`main`** and folder **`/ (root)`**, then **Save**.
4. After a minute or two the site is live at **https://cheddarbob9.github.io/french/**.

No build step is needed: GitHub Pages serves the files as-is.

### Running it locally

The site uses JavaScript modules, so opening `index.html` directly from disk won't work. Serve the folder instead:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## How the audio works (and how to make it sound better)

Audio uses the **text-to-speech voice built into your device/browser** (the Web Speech API). That means there are no audio files to host, every word has audio, and it works offline. Quality depends on the device:

- **iPhone/iPad:** Settings → Accessibility → Spoken Content → Voices → **French** → download an "Enhanced" or "Premium" voice (e.g. Thomas, Amélie). Then pick it in the app's ⚙️ Settings.
- **Android:** Settings → System → Languages → Text-to-speech → Google engine → Install voice data → **French (France)**.
- **Mac:** System Settings → Accessibility → Spoken Content → System voice → Manage voices → French.
- **Windows:** Settings → Time & Language → Speech → Add voices → French (France).
- **Chrome on desktop** usually includes a good "Google français" voice out of the box.

If no French voice is found, the app shows a banner explaining how to fix it.

> **iPhone tip:** if a page loads but auto-play stays silent, tap any 🔊 button once. iOS only allows audio after you've tapped something.

## Project structure

```
index.html              App shell (top bar, tab bar)
css/style.css           Dark theme styles
js/app.js               Router + global tap-to-speak handler
js/speech.js            Text-to-speech wrapper (voice choice, speed, dialogues)
js/store.js             Progress & settings (localStorage)
js/srs.js               Spaced-repetition scheduling (Leitner boxes)
js/numbers.js           Number → French words (e.g. 97 → quatre-vingt-dix-sept)
js/data/conjugations.js Verb tables for the verb trainer
js/util.js              Helpers (answer checking, accent keyboard, rendering)
js/views/*.js           Pages: home, lessons, cards, quiz, numbers, phrasebook, settings
js/data/*.js            ALL lesson content, one file per unit
sw.js, manifest.webmanifest, icons/   Offline support & "Add to Home Screen"
```

### Adding or editing words

All content is in `js/data/`. Each word is one line:

```js
i('bonjour', 'hello / good morning', 'bohn-ZHOOR', { n: 'a note', t: 'informal', alt: ['other accepted answer'] }),
```

- `t` (tag): `informal`, `slang`, `vulgar` or `formal`
- `say`: text to speak instead of the French shown (used for texting abbreviations: `mdr` speaks "mort de rire")
- `alt`: other spellings accepted when typing (e.g. feminine forms)

New words automatically show up in flashcards, quizzes and the phrasebook.

---

## 📝 Notes, decisions & open questions

You asked me to note questions and blockers here and pick a sensible default. Here's what I decided. Easy to change any of these:

1. **Audio = device text-to-speech, not recorded audio.** This was the only way to give every one of ~690 items audio without hosting files or paying for an API. Quality ranges from "decent" to "very good" depending on the device (see above). **Question:** if you'd like more natural audio, we could pre-generate MP3s with a neural TTS service (needs an API key) or record them. Want to go that route later?
2. **App name "Parlons !"** ("Let's talk!"). Purely a placeholder; tell me if you want something else.
3. **France French.** Content, numbers and slang follow France (Paris-style) French. Belgian/Swiss/Québécois differences are mentioned where they matter (e.g. *septante/nonante*), but there's no Québec slang. **Question:** is there a region you care about more (e.g. Québec for travel to Canada)?
4. **Swear words are included** in their own section, clearly tagged *vulgar*, because you'll hear them constantly (*putain*, *merde*). They're excluded from "Word of the day". Tell me if you'd rather hide them entirely.
5. **Progress is stored per browser** (no accounts/login, since GitHub Pages can't host a database). Your phone and computer track progress separately; use Settings → Backup/Restore to copy it across. **Question:** would cross-device sync be worth adding later (it needs a free backend like Firebase/Supabase)?
6. **Lessons are marked complete manually** with a button at the bottom, so you decide when you've got it. The "Mixed review" quiz and the "Lessons I've completed" flashcard deck use those lessons.
7. **Pronunciation guides are approximations** using English spelling. French has sounds English doesn't (the French *u*, nasal vowels, the throaty *r*), so always trust the audio over the guide. The "How French Sounds" lesson explains the notation.
8. **Speaking practice uses your browser's speech recognition.** It isn't available in Firefox. In Chrome, recognition runs on Google's servers (needs internet); on iPhone it runs through Apple's. Scoring is a simple word-match, so it's meant as encouragement, not a strict accent judge.
9. **Typing answers:** accents are optional for getting it right (you'll see "watch the accents!"), but capitalization and punctuation are ignored. Feminine forms are accepted where relevant.

### Ideas for later

- Past tense & near-future drills in the verb trainer
- More dialogues/stories with comprehension questions
- Themed vocab packs (work, dating, sports, house, weather, body/health)
- Recorded or neural-TTS audio
