# FOH Training

Interactive self-training app: fall/winter 2026 menu spec (components,
allergies, substitutions), FOH test prep (mock exam, sell-the-dish drills,
service-test simulation), agave-cocktail Guide translator, flashcards, quiz,
guest scenarios, wave pacing, pronunciation, and training videos.

**Live:** static GitHub Pages build (`pages/` vite build into `docs/`,
served from main `/docs`); progress saves to localStorage there.
The original artifact build saves progress server-side.

## Stack

React 19 + TypeScript + Tailwind client (`client/`), server actions
(`server/src/actions.ts`), Drizzle schema/migrations (`drizzle/`).
Built as a Muse web artifact; this repo is a source snapshot.
