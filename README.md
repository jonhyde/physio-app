# physio-app

An offline home-screen app for guided exercise sessions.

No build step, no framework, no dependencies. Static files only.

| File | Purpose |
|---|---|
| `index.html` | The app. All UI and logic. |
| `programme.js` | **The programme.** Every clinical detail lives here and nowhere else. |
| `sw.js` | Service worker. Network-first for the page, cache-first for assets. |
| `manifest.webmanifest` | Home-screen app metadata |
| `voices.html` | Voice audition tool |
| `test.html` | Capability test harness, kept for re-testing after iOS updates |

## Changing the programme

Edit `programme.js` only. Exercise names, reps, sets, instructions, bands and
the schedule are all there. Then **bump `CACHE` in `sw.js` and update the `programme.js` query version in both `index.html` and `sw.js`**
or devices will keep serving the old version.

## Design

Concept 1a from the Claude Design exploration: **the set is the unit, not the rep.**
The voice reads out what to do, then goes quiet. You work at your own pace and
taps once when the set is finished. Rests are timed, because that is the only part
of a session a clock is good at. Nothing is timed between exercises.

Key constraints, all learned the hard way:

- **Speech leads but never carries.** Every spoken cue is also the largest text on
  screen, because iOS speech cannot be fully relied on.
- **No beeps as a primary cue.** Web Audio respects the iOS mute switch, which is
  permanently on. Speech synthesis ignores it. That is why audio is live-synthesised
  rather than pre-generated files.
- **Voice is a user setting**, defaulting to Samantha. Downloaded Enhanced and Premium
  voices are not exposed to Safari, so the good ones are unavailable.
- **All sets on one leg before swapping.** Re-anchoring the Pilates band in the door
  is the biggest source of friction in the session.
- **Plain English only.** No anatomical jargon anywhere in the copy.

## Current programme

Rehab A and Rehab B alternate every other day, starting with Rehab A on
12 November 2026. Rest days show the next scheduled session. Starting a session
early or missing one does not change the calendar. Use the home screen to switch
sets for a workout. Each set contains four exercises. Rehab C and the August
versions of A and B are available in Settings under Archived programmes.
