import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const platformValidator = v.union(v.literal("apple"), v.literal("spotify"));

export const upsertRollingPlaylist = mutation({
  args: {
    userId: v.id("users"),
    groupId: v.id("groups"),
    platform: platformValidator,
    externalPlaylistId: v.string(),
  },
  handler: async (ctx, { userId, groupId, platform, externalPlaylistId }) => {
    const group = await ctx.db.get(groupId);
    if (!group) throw new Error("Group not found.");

    const name = `SGNL: ${group.name}`;
    const existing = await ctx.db
      .query("streamingPlaylists")
      .withIndex("by_user_group_platform", (q) =>
        q.eq("userId", userId).eq("groupId", groupId).eq("platform", platform),
      )
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        externalPlaylistId,
        name,
        updatedAt: Date.now(),
      });
      return existing._id;
    }

    return await ctx.db.insert("streamingPlaylists", {
      userId,
      groupId,
      platform,
      externalPlaylistId,
      name,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const getTracksToAppendForWeek = query({
  args: {
    userId: v.id("users"),
    groupId: v.id("groups"),
    platform: platformValidator,
    weekId: v.id("dropWeeks"),
  },
  handler: async (ctx, { userId, groupId, platform, weekId }) => {
    const playlist = await ctx.db
      .query("streamingPlaylists")
      .withIndex("by_user_group_platform", (q) =>
        q.eq("userId", userId).eq("groupId", groupId).eq("platform", platform),
      )
      .first();

    if (!playlist) return { playlist: null, tracks: [] };

    const week = await ctx.db.get(weekId);
    if (!week || week.status !== "open") return { playlist, tracks: [] };

    const cards = await ctx.db
      .query("cards")
      .withIndex("by_week_visibility", (q) => q.eq("weekId", weekId).eq("visibility", "revealed"))
      .collect();

    const existingTracks = await ctx.db
      .query("playlistTracks")
      .withIndex("by_playlist", (q) => q.eq("playlistId", playlist._id))
      .collect();
    const appendedTrackIds = new Set(existingTracks.map((track) => track.providerTrackId));

    const tracks = [];
    for (const card of cards) {
      const song = await ctx.db.get(card.songId);
      if (!song) continue;

      const providerTrackId = getProviderTrackId(song, platform);
      if (!providerTrackId || appendedTrackIds.has(providerTrackId)) continue;

      tracks.push({
        cardId: card._id,
        songId: song._id,
        providerTrackId,
        title: song.title,
        artist: song.artist,
        album: song.album,
      });
    }

    return { playlist, tracks };
  },
});

export const recordPlaylistTrackAppend = mutation({
  args: {
    playlistId: v.id("streamingPlaylists"),
    weekId: v.id("dropWeeks"),
    songId: v.id("songs"),
    providerTrackId: v.string(),
  },
  handler: async (ctx, { playlistId, weekId, songId, providerTrackId }) => {
    const playlist = await ctx.db.get(playlistId);
    if (!playlist) throw new Error("Playlist not found.");

    const week = await ctx.db.get(weekId);
    if (!week || week.status !== "open") {
      throw new Error("Tracks can only be appended after the pack is revealed.");
    }

    const duplicate = await ctx.db
      .query("playlistTracks")
      .withIndex("by_playlist_track", (q) =>
        q.eq("playlistId", playlistId).eq("providerTrackId", providerTrackId),
      )
      .first();
    if (duplicate) return duplicate._id;

    return await ctx.db.insert("playlistTracks", {
      playlistId,
      groupId: playlist.groupId,
      weekId,
      songId,
      providerTrackId,
      appendedAt: Date.now(),
    });
  },
});

function getProviderTrackId(
  song: {
    provider: "apple" | "spotify" | "manual";
    providerSongId?: string;
    isrc?: string;
  },
  platform: "apple" | "spotify",
) {
  if (song.provider === platform) return song.providerSongId;
  return song.isrc;
}
