# Espíritu Agave Training

Interactive self-training app for an Espíritu Cocktails (Mesa) stage shift and
agave-cocktail fundamentals, built from two one-page cheat sheets.

## What's inside

- **Study plan** — Wed/Thu/Fri checklist with countdown to the stage shift and a readiness score
- **Guide** — translator for the 3 guest questions (bright vs rich, smoke, spicy/sweet):
  pick the answers, get the spirit, build, exact line to say, what to tell the bartender,
  why it works, and what to avoid. Plus a food-order translator (oysters, ceviche, queso,
  birria, pescado, steak, spicy dishes, dessert)
- **Flashcards** — 40 cards: spirits, guiding guests, flavor words, pairings, stage scripts
- **Quiz** — 22 questions with saved best score
- **Guest scenarios** — 10 pick-the-best-response drills
- **Pacing trainer** — 8-step wave-pacing walkthrough
- **Pronunciation drill** — 12 words (mezcal, reposado, añejo, sotol, …)
- **Menu anchors** — allergy warnings and house notes
- **Videos** — 4 verified YouTube videos with watch-on-YouTube fallback links

**Live:** https://mxmdgames.github.io/espiritu/ — static GitHub Pages build
(`pages/` + `.github/workflows/pages.yml`); progress saves to localStorage there.
The original artifact build saves progress server-side.

## Cheat sheets

The app links both cheat-sheet PDFs (`client/src/assets/` in the original
workspace build). Their full text is embedded in the app's content module
(`client/src/content.ts`) and readable in-app.

## Stack

React 19 + TypeScript + Tailwind client (`client/`), server actions
(`server/src/actions.ts`), Drizzle schema/migrations (`drizzle/`).
Built as a Muse web artifact; this repo is a source snapshot.
