# Prototype Instructions

Run the local server yourself and open the preview in the in-app browser. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

## SGNL Visual Language

SGNL should be designed as a weekly music ritual, not a music player or dashboard. Durable visual references: Superfan friendliness, Pokemon TCG Pocket collectibility, Letterboxd social identity, music zines, record sleeves, festival posters, ticket stubs, collectible packaging, and fan communities.

Avoid drifting toward Notion, Linear, Airbnb, Spotify settings, productivity software, generic dashboards, or beige-heavy minimalism.

Design system primitives come before individual screen redesigns:

- Typography should use oversized condensed campaign slogans, editorial section heads, calm body copy, and stamped uppercase labels.
- Stickers and badges should feel like physical collectible objects, not generic UI pills.
- Rarity treatments must have distinct visual identities, not only different text.
- Packs should be tactile foil merchandise with crimping, volume numbers, group branding, print grain, shine, and micro details.
- Cards should feel like collectible music archive objects with week numbers, pack origins, friend attribution, rarity treatment, and collector metadata.
- Backgrounds should feel printed with color blocks, poster black, grid paper, grain, and imperfections.
- Motion should reinforce anticipation and collecting: pack shake, foil shimmer, pack opening, card flip, card tilt, rarity pop, reaction pop, and playlist celebration.

## SGNL Music-First Correction

Latest durable direction: stop adding stickers, tape, labels, textures, badges, or decorative clutter as the primary identity. SGNL should not feel like a dashboard that has been decorated.

Rebuild around four core objects:

- Friend Groups
- Weekly Packs
- Song Cards
- Music Identity Profiles

Album artwork should be the dominant visual asset throughout the product. Music and people carry the visual language: album covers, artist imagery, friend submissions, music discoveries, friend attribution, week history, reactions, and profile taste.

Keep bold typography, strong hierarchy, bright colors, and playful energy. Reduce fake decoration. Song cards should be valuable because of the music attached to them, with large album art first, then title/artist/submitted-by, then rarity, likes, and week number.

## SGNL Current Prototype Milestone

Focus current build work on Pack Opening V1 and the end-to-end Friday ritual: Home to Drop to Pack Available to Tap Pack to Pack Opening to Card Back to Card Flip to Song Reveal to Friend Attribution to Rarity Tag to Reactions to Add to Playlist to Save to Binder.

Do not broaden this milestone into Profile redesign, Friends redesign, full Binder redesign, new design-system work, or decorative sticker passes. The pack opening should feel slower, more suspenseful, and more rewarding, with album artwork as the reveal's visual star and each card feeling tied to a friend, group, week, and collector number.

Reveal Experience V2 direction: the product loop works, but the reveal must carry more emotional payoff. Keep future iteration focused on suspense and ceremony in the pack flow: delayed pack opening, collectible card backs, user-triggered flip, staged album-art/song/friend/rarity entrance, reaction delight, multi-card sequencing, and a final end screen with Export Playlist, View Binder, Share Pack, and Replay Opening. Do not solve this by redesigning unrelated screens.

Pack Opening Animation V3 direction: SGNL pack opening should feel like a premium collectible pack-opening moment, inspired by the emotional structure of collectible card pack openings but adapted for music and friends. Prioritize tactile multi-stage motion over app-like state swaps: living idle pack, tap bounce, foil shimmer, visible top tear, crinkle seam, card slide-out, card-back suspense, user-initiated 3D flip, staged friend/art/song/artist/rarity/reaction reveal, multi-card sequence, and celebratory pack summary. Before reveal, do not show song titles, artists, rarity, or genre.

Cinematic reveal mode direction: when a weekly pack is opened, temporarily leave normal app navigation. Hide tab bar, status/page chrome, progress chrome, state/debug panels, and surrounding desktop context. Treat the pack reveal as a short interactive animation sequence with object focus and pauses, not as information revealed inside a normal app screen. Friend attribution should come before metadata: "Jordan's Pick" is the story; the song is the discovery.

Pack choreography direction: follow collectible pack-opening pacing, not normal app pacing. The reveal should intentionally isolate objects and wait: pack alone, touch response, physical opening, card back, forced pause, user flip, friend attribution, pause, album art, pause, song title, artist, pause, rarity, reactions, then next card. Do not optimize this flow for speed or fewer clicks; anticipation is the product behavior.

Deck progression correction: use the card-back suspense only to establish the first deck reveal. After the full deck flips to the first revealed card, tapping the top revealed card should quickly move through the remaining stack without repeated card-back holds or repeated tap-to-flip prompts. Subsequent cards should reveal quickly while preserving friend-first, album-art-first, rarity-after-metadata order.
