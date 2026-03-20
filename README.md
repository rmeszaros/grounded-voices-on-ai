# Grounded Voices on AI

A curated collection of citations about how AI will change our lives -- from people who are actually working with and thinking deeply about AI. Designed to lower anxiety, not raise it.

## The Problem

Most people encounter AI discourse at two extremes: breathless hype or existential doom. Both fuel anxiety. There's a missing middle -- grounded, evidence-based perspectives from economists, professors, physicians, technologists, and writers who are thinking carefully about what AI actually means for work, creativity, meaning, and identity. These voices exist, scattered across Substack posts and interviews, but nobody has brought them together in one place with the explicit goal of making the unknown feel more approachable.

## The Solution

Grounded Voices on AI is a single-page web app that presents 34 curated citations from 8 thinkers across 4 sources. Each quote is tagged by theme (work, creativity, meaning, agency, etc.) and tone (grounding, encouraging, reflective), so visitors can filter based on what they need to hear. Every citation links back to its original source. The design itself is intentionally calming -- soft colors, generous whitespace, slow breathing animations -- because the medium is part of the message.

## Demo

The app is deployed on GitHub Pages. The landing page shows a random hero quote, a search bar, and a filterable grid of citation cards. Click any card to expand it and see full source attribution. Share individual quotes via clipboard.

## How to Use

### Prerequisites

- Node.js 18+
- npm

### Setup

```bash
git clone https://github.com/rmeszaros/grounded-voices-on-ai.git
cd grounded-voices-on-ai
npm install
```

### Run

```bash
npm run dev
```

### Deploy

```bash
npm run deploy
```

This builds the project and pushes the `dist` folder to the `gh-pages` branch for GitHub Pages hosting.

## How It Works

The app is a React single-page application built with Vite and styled with Tailwind CSS v4. All citation data lives in a single JSON file (`src/data/citations.json`), making it easy to add new quotes without touching any component code. The UI is broken into six components: `Hero` (random featured quote), `SearchBar`, `FilterBar` (tone and theme toggles), `CitationCard` (expandable quote cards with source links), `ShareToast` (clipboard feedback), and `BreathingOrb` (a subtle CSS animation designed to feel calming). Filtering and search happen client-side with `useMemo` for performance.

## Tradeoffs and Decisions

- **Why a JSON file over a CMS or database:** This is a hobby project with a small, hand-curated dataset. A JSON file means zero infrastructure, instant deploys, and anyone can contribute by editing a single file. The tradeoff is that adding citations requires a code change and redeploy, but with 34 quotes that's fine -- and it keeps the editorial bar high.

- **Why tone categories instead of optimistic/pessimistic:** The original idea was to tag quotes as optimistic or pessimistic, but that framing reinforces the anxiety the app is trying to reduce. Instead, the three tones -- grounding ("here's the evidence"), encouraging ("you've got this"), and reflective ("let's think deeper") -- all serve the same calming mission from different angles. No quote in the collection is designed to scare.

- **What I'd do differently:** I'd add Open Graph meta tags from the start so shared links look good on social media. That's a high-leverage feature for a citation app and I should have prioritized it earlier.

## What I Learned

Content curation is a design decision. Choosing which quotes to include, how to tag them, and what tone categories to use shaped the entire feel of the app more than any CSS choice did. The data model was the real product decision.

Building for a specific emotional outcome (lowering anxiety) is a surprisingly useful design constraint. It ruled out flashy animations, dark color schemes, and aggressive typography -- and what remained felt much more intentional than a generic quote app would have.

The best citations aren't the most dramatic ones. Short, grounding statements like "Uncertainty is not the same as helplessness" land harder than long analytical passages, especially in a card-based UI.

## Next Steps

- [ ] Add Open Graph meta tags for social sharing (quote + author as preview card)
- [ ] URL hash-based permalinks for individual quotes (e.g. `#mollick-005`)
- [ ] An "About" page explaining the project's mission and citation criteria
- [ ] A "random quote" button for serendipitous browsing
- [ ] Accept community submissions via GitHub Issues or a simple form

## Built With

- React 19
- Vite 8
- Tailwind CSS v4
- gh-pages (deployment)

---
Built by Rita Meszaros
