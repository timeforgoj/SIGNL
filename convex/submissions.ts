import { v } from "convex/values";
import { internal } from "./_generated/api";
import { mutation, query } from "./_generated/server";

export const submitSong = mutation({
  args: {
    weekId: v.id("dropWeeks"),
    groupId: v.id("groups"),
    userId: v.id("users"),
    song: v.object({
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
    }),
    note: v.optional(v.string()),
  },
  handler: async (ctx, { weekId, groupId, userId, song, note }) => {
    const existingUserSubmission = await ctx.db
      .query("submissions")
      .withIndex("by_week_user", (q) => q.eq("weekId", weekId).eq("userId", userId))
      .first();

    if (existingUserSubmission) {
      throw new Error("You already submitted a song for this week.");
    }

    let songId = null;
    if (song.providerSongId) {
      const existingSong = await ctx.db
        .query("songs")
        .withIndex("by_provider_song", (q) =>
          q.eq("provider", song.provider).eq("providerSongId", song.providerSongId),
        )
        .first();
      songId = existingSong?._id ?? null;
    }

    if (!songId) {
      songId = await ctx.db.insert("songs", song);
    }

    const existingSongSubmission = await ctx.db
      .query("submissions")
      .withIndex("by_week_song", (q) => q.eq("weekId", weekId).eq("songId", songId))
      .first();

    if (existingSongSubmission) {
      throw new Error("A friend already submitted this song.");
    }

    const submissionId = await ctx.db.insert("submissions", {
      weekId,
      groupId,
      userId,
      songId,
      note,
      visibility: "hidden",
      submittedAt: Date.now(),
    });

    await ctx.db.insert("cards", {
      weekId,
      groupId,
      songId,
      submittedBy: userId,
      rarity: "Standard",
      funnyTag: "Hidden Standard",
      visibility: "hidden",
      serialNumber: 0,
      printRun: 0,
      cardArtStyle: "standard",
      createdAt: Date.now(),
    });

    await ctx.scheduler.runAfter(0, internal.drops.revealDropIfReady, { weekId });

    return submissionId;
  },
});

export const searchSongs = query({
  args: { query: v.string() },
  handler: async (ctx, { query }) => {
    if (!query.trim()) return [];

    return await ctx.db
      .query("songs")
      .withSearchIndex("search_songs", (q) => q.search("title", query))
      .take(12);
  },
});
