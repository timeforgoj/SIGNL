import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    displayName: v.string(),
    handle: v.string(),
    avatarColor: v.string(),
    musicProvider: v.optional(v.union(v.literal("apple"), v.literal("spotify"))),
  }).index("by_handle", ["handle"]),

  groups: defineTable({
    name: v.string(),
    slug: v.string(),
    ownerId: v.id("users"),
    weeklyPrompt: v.string(),
    cadence: v.literal("weekly"),
  }).index("by_slug", ["slug"]),

  groupMembers: defineTable({
    groupId: v.id("groups"),
    userId: v.id("users"),
    role: v.union(v.literal("owner"), v.literal("member")),
    joinedAt: v.number(),
  })
    .index("by_group", ["groupId"])
    .index("by_user", ["userId"])
    .index("by_group_user", ["groupId", "userId"]),

  dropWeeks: defineTable({
    groupId: v.id("groups"),
    title: v.string(),
    theme: v.string(),
    prompt: v.string(),
    startsAt: v.number(),
    submissionsCloseAt: v.number(),
    opensAt: v.number(),
    status: v.union(v.literal("submitting"), v.literal("locked"), v.literal("open")),
    packVolume: v.number(),
  })
    .index("by_group", ["groupId"])
    .index("by_group_status", ["groupId", "status"])
    .index("by_opens_at", ["opensAt"]),

  songs: defineTable({
    provider: v.union(v.literal("apple"), v.literal("spotify"), v.literal("manual")),
    providerSongId: v.optional(v.string()),
    isrc: v.optional(v.string()),
    title: v.string(),
    artist: v.string(),
    album: v.string(),
    genre: v.optional(v.string()),
    artworkUrl: v.optional(v.string()),
    previewUrl: v.optional(v.string()),
    releaseYear: v.optional(v.number()),
    releaseDate: v.optional(v.string()),
    artistPopularity: v.optional(v.number()),
    trackPopularity: v.optional(v.number()),
  })
    .index("by_provider_song", ["provider", "providerSongId"])
    .index("by_isrc", ["isrc"])
    .searchIndex("search_songs", {
      searchField: "title",
      filterFields: ["artist", "album"],
    }),

  submissions: defineTable({
    weekId: v.id("dropWeeks"),
    groupId: v.id("groups"),
    userId: v.id("users"),
    songId: v.id("songs"),
    note: v.optional(v.string()),
    visibility: v.union(v.literal("hidden"), v.literal("revealed")),
    submittedAt: v.number(),
  })
    .index("by_week", ["weekId"])
    .index("by_week_user", ["weekId", "userId"])
    .index("by_week_song", ["weekId", "songId"]),

  cards: defineTable({
    weekId: v.id("dropWeeks"),
    groupId: v.id("groups"),
    songId: v.id("songs"),
    submittedBy: v.id("users"),
    rarity: v.union(
      v.literal("Standard"),
      v.literal("Common"),
      v.literal("Uncommon"),
      v.literal("Rare"),
      v.literal("Epic"),
      v.literal("Holographic"),
    ),
    funnyTag: v.union(
      v.literal("Hidden Standard"),
      v.literal("Main Character"),
      v.literal("Deep Cut"),
      v.literal("Gatekept"),
      v.literal("First Listen Flex"),
      v.literal("Tiny Artist Alert"),
      v.literal("Fresh Drop"),
      v.literal("Crying in Public"),
      v.literal("Aux Certified"),
      v.literal("Nobody Knows This Yet"),
      v.literal("Repeat Offender"),
      v.literal("Certified Earworm"),
      v.literal("Left Field Pick"),
    ),
    visibility: v.union(v.literal("hidden"), v.literal("revealed")),
    serialNumber: v.number(),
    printRun: v.number(),
    cardArtStyle: v.string(),
    raritySignals: v.optional(v.object({
      artistPopularity: v.optional(v.number()),
      trackPopularity: v.optional(v.number()),
      releaseDate: v.optional(v.string()),
      genreUniqueness: v.optional(v.number()),
      priorArtistSubmissions: v.optional(v.number()),
      isFreshRelease: v.optional(v.boolean()),
    })),
    assignedAt: v.optional(v.number()),
    revealedAt: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_week", ["weekId"])
    .index("by_group", ["groupId"])
    .index("by_song", ["songId"])
    .index("by_week_submitter", ["weekId", "submittedBy"])
    .index("by_week_visibility", ["weekId", "visibility"])
    .index("by_rarity", ["rarity"]),

  streamingPlaylists: defineTable({
    userId: v.id("users"),
    groupId: v.id("groups"),
    platform: v.union(v.literal("apple"), v.literal("spotify")),
    externalPlaylistId: v.string(),
    name: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user_group_platform", ["userId", "groupId", "platform"])
    .index("by_external_playlist", ["platform", "externalPlaylistId"]),

  playlistTracks: defineTable({
    playlistId: v.id("streamingPlaylists"),
    groupId: v.id("groups"),
    weekId: v.id("dropWeeks"),
    songId: v.id("songs"),
    providerTrackId: v.string(),
    appendedAt: v.number(),
  })
    .index("by_playlist", ["playlistId"])
    .index("by_playlist_track", ["playlistId", "providerTrackId"])
    .index("by_week", ["weekId"]),

  binderCards: defineTable({
    userId: v.id("users"),
    cardId: v.id("cards"),
    groupId: v.id("groups"),
    acquiredAt: v.number(),
    source: v.union(v.literal("drop"), v.literal("trade"), v.literal("gift")),
    isFavorite: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_user_group", ["userId", "groupId"])
    .index("by_card", ["cardId"]),

  reactions: defineTable({
    cardId: v.id("cards"),
    userId: v.id("users"),
    type: v.union(v.literal("heart"), v.literal("fire"), v.literal("repeat")),
    createdAt: v.number(),
  })
    .index("by_card", ["cardId"])
    .index("by_card_user", ["cardId", "userId"]),
});
