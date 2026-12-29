# Nirig: Somali for children aged 4 to 7

A baby camel (*nirig*) travels home across ten places. Each place teaches a topic in two ways: **Sheeko** (story) or **Ciyaar** (a game that is different in every place). A sentence test opens the next place.

It is a plain web app: no accounts, no tracking, works offline after the first visit, and can be installed on Android, iPhone and computers.

## Run it on a computer
`npx http-server -c-1 -p 8080 .` and open http://localhost:8080

## Change the Somali
All words, stories and sentences are in `js/content.js`. After a change:
1. raise `VERSION` in `sw.js`, so installed apps update
2. run the **Make the voice** action, which only makes the clips that are missing

## Voice
- **Everything except letters:** Actions > Make the voice > Run workflow. It needs two repository secrets, `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION`. Never put the key in a file or a chat.
- **Short clips are joined:** "Kani waa" and "Geel" are two clips, and the app plays them as one sentence. If the whole sentence has its own clip, the app uses that instead (`node tools/make-voice.mjs --full` makes them all).
- **Any other voice, or a person reading:** `node tools/voice-lists.mjs write lists` writes numbered lists of the lines still needed. Record each list as one file with a pause of about 1.5 seconds after every line, then run `node tools/voice-lists.mjs cut lists/01-lines.json recording.mp3`.
- **Letters:** `node tools/cut-letters.mjs recording.m4a` cuts one recording into 26 clips.

## Files
| File | What it does |
|---|---|
| `js/content.js` | every word, story and sentence |
| `js/letters.js` | the letter lessons: learn, then find |
| `js/story.js`, `js/games.js`, `js/test.js` | Sheeko, the nine Ciyaar games, the test |
| `js/tale.js` | the sample moving story (Animals, lesson 1) |
| `js/app.js` | map, screens, the pages for parents |
| `js/store.js` | progress of each child, on the device only |
| `js/camel.js`, `people.js`, `bodyfig.js`, `scenes.js`, `art.js` | the drawings |
| `sw.js` | offline use |
