# Design QA

final result: blocked

## Target

Updated SGNL prototype to match the attached bright, social, Superfan-inspired brief.

## Completed Checks

- `npm run build` passed.
- Vite dev server started at `http://127.0.0.1:5173/`.
- Terminal smoke check returned `HTTP/1.1 200 OK`.
- Playlist and rarity backend source was added.
- Latest `npm run build` passed after playlist/rarity updates.
- `npx convex codegen` was attempted but blocked because local `CONVEX_DEPLOYMENT` is not configured.

## Implemented Design Coverage

- Bright SGNL palette tokens and supporting neutrals.
- Light app shell with warm paper surfaces, colorful CTAs, rounded cards, sticker badges, soft shadows, and playful pack/card treatments.
- Home with SGNL header, "Drop your repeat.", group switcher, group cards, primary submission CTA, pack opening teaser, and battle coming-soon card.
- Drop with group metadata, countdown, bright foil pack, submission progress, member status rows, and sticky submission CTA.
- Binder with My Cards / Group Binder tabs, filter pills, funny rarity labels, social counts, submitter avatars, and bright card grid.
- Friends with add friend action and profile-preview cards.
- Profile as music identity page with social link pills, genre tags, stats, recent cards, favorite-style badges, and share action.
- Submit flow with search, results, selected card preview, and "Submit this song" CTA.
- Card detail with bright trading card, funny rarity tag, genre/related/vibe metadata, audio preview, like/share/save, and playlist export.
- Rolling playlist module explaining one playlist per user/group/platform, reveal-only appends, and duplicate prevention.
- Hidden standard submission copy before reveal.
- Reference-driven poster/pack redesign pass:
  - Home hero now treats "One song. One pack. No skips." as a dominant poster slogan.
  - Pack styling now uses foil streaks, crimped wrapper edges, doodles, stickers, shimmer, hover shake, and confetti hooks.
  - Drop pre-reveal submission rows only show submitted/not submitted sealed-card states.
  - Binder cards are larger and more collectible, with scrapbook-like week/origin details.
  - Friends/Profile use music-community and music-identity poster cues.

## Blocker

Visual screenshot comparison is blocked in this tool environment:

- Browser screenshot tooling is not available in this turn.
- Playwright is not installed, so the Node screenshot attempt failed with `Module not found: playwright`.
- Computer Use cannot inspect the Codex in-app browser window because the app is protected.

## Next QA Pass

1. Use the in-app browser currently pointed at `http://127.0.0.1:5173/`.
2. Visually check Home, Drop, Binder, Friends, Profile, Submit, and Card Detail.
3. Capture screenshots when browser tooling is available.
4. Update this file to `final result: passed` only after visual inspection confirms the bright social direction matches the brief.
