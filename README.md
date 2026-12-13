# Workout Quest

A pixel-art workout tracker with Sky, a gym buddy who lifts with you.

**Open it:** https://akashdwivedi70.github.io/workout-quest/

## What it does

- A 7-question setup builds a 4-week plan for your goal, schedule, gear and any aches (full body, upper/lower or push/pull/legs), or build your own plan day by day.
- An exercise library of 76 moves with demos, plus your own exercises (weights, bodyweight, reps-only or timed).
- Log sets one move at a time, with last time's numbers and suggestions for when to add weight.
- Sky acts out the move you're on, earns XP for every set and levels up.
- Edit any day: swap, add, remove or reorder moves, change sets and reps, and add or delete days.
- Warm-up and cool-down checklists with timers, progress charts and a body weight log.
- Works offline once opened, and can be added to your Home Screen.

## Put it on your iPhone

1. Open the link above in Safari.
2. Tap **Share → Add to Home Screen**.

## Your data

Everything you log is saved in your browser on your own device. Nothing is sent to a server. To move your history to another device, use **Plan → Copy backup**, then **Restore** on the other device.

## Credits

Pixel font: [Jersey 15](https://fonts.google.com/specimen/Jersey+15) by Sarah Cadigan-Fried, SIL Open Font License 1.1.

Not medical advice. Stop and see a doctor or physio for pain that's sharp, spreads, or comes with numbness or tingling.

## Development

The app is plain HTML, CSS and JavaScript with no framework. Source lives in `src/`:

- `src/shell.html` is the page skeleton.
- `src/css/` holds the styles.
- `src/js/` holds the code, split into numbered modules that run in order inside one strict-mode block.

`node build.mjs` (or `npm run build`) assembles three outputs:

| Folder | What it is |
| --- | --- |
| `dist/` | The website: pixel font built in, offline cache, "new version" prompt. GitHub Pages serves this. |
| `dist-claude/` | A single self-contained `index.html` for the Claude artifact version. |
| `dist-test/` | The website plus a test hook used by the unit tests. |

`npm test` builds and runs the Playwright tests in `tests/`: unit tests for the plan builder, weight suggestions, plate calculator and data checks, plus end-to-end tests of the main flows at phone size. To use an installed Chrome instead of downloading Playwright's browser, run `PW_CHANNEL=chrome npm test`.

On every push, GitHub Actions builds and tests. A push to `main` that passes is published to the `gh-pages` branch, which is the live site.

