# THIS & THAT

There's So Much to Explore.

A responsive, dependency-free Korean-language discovery website. Open `index.html` in a browser or serve this directory with any static web server.

## What works

- A 12-question, one-at-a-time onboarding survey with single/multiple choice, skip, back, answer editing, and local draft saving.
- Five weighted preference scores normalized to 100%, with a personalized greeting, category order, content mix, and discovery sections.
- Content search and category filters, random discovery, details, saved items, and “not interested” exclusions.
- Personal space with profile scores, interests, saved content, discovery history, goals, retaking the survey, and data reset.
- Per-option selection counts for the current personal survey response (not cross-user analytics).
- A profile-aware local demo assistant, plus light/dark theme persistence and system-theme detection.

## Data and limitations

All profile, survey, theme, saved-content, discovery, and goal data is stored in this browser's `localStorage` under `this-that:v1`; there is no account service or cross-device synchronization. A visitor ID is generated locally. The assistant uses simple local response rules and does not call a generative AI service. Content is a small built-in sample catalog; there is no external recommendation feed or live content provider. The visual cards use emoji and color rather than remote imagery.

Run the smoke tests with `node --test tests/smoke.test.js`.