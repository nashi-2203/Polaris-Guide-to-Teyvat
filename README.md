# Polaris Guide to Teyvat

A spoiler-aware, story-first Genshin Impact quest guide. The goal is to help a player experience the narrative in a sensible order, including Archon Quests, Interludes, Story Quests, World Quests, hidden quest chains, and important unlock prerequisites.

## Current build

- Responsive static website (HTML, CSS, and vanilla JavaScript)
- Search and region / quest-type filters
- Per-device progress tracking using browser local storage
- A next story gate panel for the next unchecked step
- No build tools or framework required

## Run locally

Open `index.html` in a browser. For GitHub Pages, publish the repository root from the `main` branch.

## Content accuracy

Quest order is the core feature. Do not add guessed quest names, unlock conditions, or chronology. Each entry should be verified against in-game quest text and reliable references. Clearly distinguish hard prerequisites, recommended narrative order, optional context, and time-gated unlocks.

The initial quest list is only a starting slice and is not yet a complete chronological guide. It will be expanded and cross-checked before being presented as complete.

## Progress and privacy

Progress is stored in the current browser on the current device. It is not synced between devices or accounts.

## Credits

Genshin Impact is a game by HoYoverse. Polaris Guide to Teyvat is an independent fan-made project and is not affiliated with or endorsed by HoYoverse.

## Cloudflare deployment

Deploy this repository as a Cloudflare Pages project (not a regular Worker) so the root-level static site and `functions/api/paimon.js` are deployed together.

- Build command: `echo "No build step required"`
- Build output directory: `.`
- Deploy command: `npx wrangler pages deploy . --project-name polaris-guide-to-teyvat`
- Preview deploy command: `npx wrangler pages deploy . --project-name polaris-guide-to-teyvat --branch "$WORKERS_CI_BRANCH"`

The Pages project must already exist in the Cloudflare account, and the `GEMINI_API_KEY` secret must be configured for that Pages project for Paimon API requests to work.
