# Executive Interview Assistant

Guides a 60-minute leadership interview, captures barriers and root causes, and exports three tables.
All demo data is fictional.

## Run
Open `index.html` in Chrome. No install, no build step, no API key.

## Publish
1. Put these files in a GitHub repository (index.html at the top level).
2. In Vercel: Add New Project → import the repository → Framework preset "Other" → Deploy (no build command).

## Try the demo (about 2 minutes)
Load 3 samples → Barrier overview. Then, with DEMO-01 selected: Barriers → Summary & export → Use prepared sample AI result → tick "Replace fields that already have text" → Add draft to fields →
review → approve → download Tables A, B, C.
The sample AI result is prepared in advance. It is not a live AI call.

## Barrier overview
A one-page view of approved interviews, recalculated each time it opens. Fictional and other interviews are shown separately.
Only hypotheses with evidence "ano" or "částečně" appear as root-cause hypotheses.

## Data
Interviews are saved in this browser's storage, without encryption. Download backups regularly;
clearing browser data deletes the interviews. A backup file contains everything, so store it securely.
Copying the AI prompt into Claude sends interview text outside the browser.
Dictation tools process audio under their own terms. The app itself records no audio.

## Czech version
Translate `js/lang.en.js`, then move the remaining English interface text in `js/app.js` into it.
Export column names and codes already follow the Czech table schema.
