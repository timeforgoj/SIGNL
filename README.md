# SGNL App

SGNL is a social music trading-card app. Friends submit one song per week into a shared group pack, open the pack every Friday, react to each other's cards, export the pack as a playlist, and build a personal music identity profile.

## What is built

- React + Vite app shell with a bright, social SGNL design system.
- Home with "Drop your repeat.", multiple groups, group cards, and submission CTA.
- Drop with countdown, bright foil pack preview, submission progress, member rows, and sticky CTA.
- Binder with My Cards / Group Binder tabs, filters, funny rarity tags, social counts, and submitter avatars.
- Friends screen with add friend action and profile-preview cards.
- Profile screen as a music identity page with social links, genre tags, stats, badges, and recent cards.
- Submit flow with search results, duration metadata, selected song preview, and "Submit this song."
- Card detail with bright collectible card presentation, audio preview, like/share/save, metadata, and playlist export.
- Convex schema and functions for users, groups, drop weeks, submissions, songs, cards, binder ownership, and reactions.
- Rolling playlist records per user, group, and platform, with append tracking to prevent duplicate tracks.
- Hidden standard submission cards that receive algorithmic funny/social rarity tags at reveal time.

## Design System

The app uses SGNL palette tokens in `src/styles.css`:

- Strawberry Red `#F94144`
- Atomic Tangerine `#F3722C`
- Carrot Orange `#F8961E`
- Coral Glow `#F9844A`
- Tuscan Sun `#F9C74F`
- Willow Green `#90BE6D`
- Seagrass `#43AA8B`
- Dark Cyan `#4D908E`
- Blue Slate `#577590`
- Cerulean `#277DA1`

The UI favors light backgrounds, bold black type, rounded cards, sticker-like badges, warm shadows, colorful CTAs, friend avatars, album art, and social/funny rarity tags.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`.

## Convex

Start the Convex dev deployment:

```bash
npm run convex
```

Set the deployment URL in `.env.local`:

```bash
VITE_CONVEX_URL=https://your-deployment.convex.cloud
```

Backend files:

- `convex/schema.ts`
- `convex/drops.ts`
- `convex/submissions.ts`
- `convex/binder.ts`
- `convex/playlists.ts`
- `convex/rarity.ts`
- `convex/crons.ts`
- `convex/seed.ts`

## Playlist and Rarity Logic

- Each connected user/group/platform stores one external playlist ID named like `SGNL: Velvet Collective`.
- Songs are not exposed to playlist export before reveal.
- At reveal, `getTracksToAppendForWeek` returns only revealed songs that are not already recorded in `playlistTracks`.
- `recordPlaylistTrackAppend` records successful external appends and is idempotent per playlist/track.
- Submissions create hidden standard cards immediately.
- `revealDrop` and the internal scheduled reveal path assign public funny rarity tags from artist popularity, track popularity, release date, genre uniqueness, repeated artist history, and fresh-release status.
