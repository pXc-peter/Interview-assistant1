# Build brief: Executive Interview Assistant (48-hour build)

Approved on 28 Nov 2026. English first; Czech version the following week.

## Users and setting
One interviewer (a colleague may help, with separate browser data). Face to face, desktop computer.
The respondent sits next to the interviewer: private notes, scores and PAEI stay off the Interview screen.

## Must have
1. Interview screen: Intro, R1, R2, R3, Barriers & roots, Close; fixed questions, timer, editable answers
2. Barrier review: cause, root-cause hypothesis, evidence, category, ranking
3. Final summary, reviewed and approved by the interviewer
4. Export of Tables A, B, C (newer table schema, including importance order and workshop status)
5. Local browser saving, backup and restore
6. Fictional sample interview

## AI (option A)
The app prepares a prompt; the interviewer reviews it, pastes it into Claude and pastes the JSON reply back.
No API key in this version.

## Transcription
Text boxes accept typing, pasting or desktop dictation (to be tested with Wispr Flow in Czech).
Wispr's API docs state the API service is not currently offered (checked 28 Nov 2026).

## Later
Automated AI via a server-side API key, backup merge, AI next-question suggestions, Czech UI.

## Hosting
Code in GitHub, app published on Vercel (static site, no build step). Public demo uses fictional data only.

## Added 29 Nov 2026
Barrier overview tab: one-page view of root-cause hypotheses across approved interviews, with fictional and other interviews kept separate.
