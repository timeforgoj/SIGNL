import { v } from "convex/values";
import { internalMutation, mutation, query } from "./_generated/server";
import { assignFunnyRarity } from "./rarity";

export const getCurrentDrop = query({
  args: { groupId: v.id("groups") },
  handler: async (ctx, { groupId }) => {
    const week = await ctx.db
      .query("dropWeeks")
      .withIndex("by_group", (q) => q.eq("groupId", groupId))
      .order("desc")
      .first();

    if (!week) return null;

    const submissions = await ctx.db
      .query("submissions")
      .withIndex("by_week", (q) => q.eq("weekId", week._id))
      .collect();

    const isRevealed = week.status === "open";
    const enrichedSubmissions = await Promise.all(
      submissions.map(async (submission) => {
        const [song, user] = await Promise.all([
          isRevealed ? ctx.db.get(submission.songId) : Promise.resolve(null),
          ctx.db.get(submission.userId),
        ]);

        return {
          ...submission,
          song,
          user,
        };
      }),
    );

    const members = await ctx.db
      .query("groupMembers")
      .withIndex("by_group", (q) => q.eq("groupId", groupId))
      .collect();

    return {
      week,
      submissions: enrichedSubmissions,
      submittedCount: submissions.length,
      memberCount: members.length,
    };
  },
});

export const createWeek = mutation({
  args: {
    groupId: v.id("groups"),
    title: v.string(),
    theme: v.string(),
    prompt: v.string(),
    startsAt: v.number(),
    submissionsCloseAt: v.number(),
    opensAt: v.number(),
    packVolume: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("dropWeeks", {
      ...args,
      status: "submitting",
    });
  },
});

export const openDrop = mutation({
  args: { weekId: v.id("dropWeeks") },
  handler: async (ctx, { weekId }) => {
    await ctx.db.patch(weekId, { status: "open" });
    return weekId;
  },
});

export const revealDrop = mutation({
  args: { weekId: v.id("dropWeeks") },
  handler: async (ctx, { weekId }) => {
    return await revealDropById(ctx, weekId, { requireReady: true });
  },
});

export const revealDueDrops = internalMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    const dueWeeks = await ctx.db
      .query("dropWeeks")
      .withIndex("by_opens_at", (q) => q.lte("opensAt", now))
      .collect();

    const revealed = [];
    for (const week of dueWeeks) {
      if (week.status === "open") continue;
      revealed.push(await revealDropById(ctx, week._id, { requireReady: false }));
    }

    return revealed;
  },
});

export const revealDropIfReady = internalMutation({
  args: { weekId: v.id("dropWeeks") },
  handler: async (ctx, { weekId }) => {
    try {
      return await revealDropById(ctx, weekId, { requireReady: true });
    } catch (error) {
      if (error instanceof Error && error.message.includes("Drop cannot reveal")) {
        return null;
      }
      throw error;
    }
  },
});

async function revealDropById(ctx: any, weekId: any, options: { requireReady: boolean }) {
    const week = await ctx.db.get(weekId);
    if (!week) throw new Error("Drop week not found.");

    const [members, submissions] = await Promise.all([
      ctx.db
        .query("groupMembers")
        .withIndex("by_group", (q) => q.eq("groupId", week.groupId))
        .collect(),
      ctx.db
        .query("submissions")
        .withIndex("by_week", (q) => q.eq("weekId", weekId))
        .collect(),
    ]);

    const now = Date.now();
    const allSubmitted = members.length > 0 && submissions.length >= members.length;
    const revealTimeArrived = now >= week.opensAt;
    if (options.requireReady && !allSubmitted && !revealTimeArrived) {
      throw new Error("Drop cannot reveal until every member submits or the Friday reveal time arrives.");
    }

    const songs = await Promise.all(submissions.map((submission) => ctx.db.get(submission.songId)));
    const visibleSongs = songs.filter((song) => song !== null);
    const genreCounts = new Map<string, number>();
    for (const song of visibleSongs) {
      const genre = normalize(song.genre);
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
    }

    const priorCards = await ctx.db
      .query("cards")
      .withIndex("by_group", (q) => q.eq("groupId", week.groupId))
      .collect();
    const priorSongIds = priorCards
      .filter((card) => card.weekId !== weekId)
      .map((card) => card.songId);
    const priorSongs = await Promise.all(priorSongIds.map((songId) => ctx.db.get(songId)));
    const priorArtistCounts = new Map<string, number>();
    for (const song of priorSongs) {
      if (!song) continue;
      const artist = normalize(song.artist);
      priorArtistCounts.set(artist, (priorArtistCounts.get(artist) ?? 0) + 1);
    }

    const revealedCards = [];
    for (const submission of submissions) {
      const song = await ctx.db.get(submission.songId);
      if (!song) continue;

      const existingCard = await ctx.db
        .query("cards")
        .withIndex("by_week_submitter", (q) =>
          q.eq("weekId", weekId).eq("submittedBy", submission.userId),
        )
        .first();

      const genre = normalize(song.genre);
      const artist = normalize(song.artist);
      const genreUniqueness = 1 - ((genreCounts.get(genre) ?? 1) - 1) / Math.max(1, visibleSongs.length - 1);
      const assignment = assignFunnyRarity({
        song,
        genreUniqueness,
        priorArtistSubmissions: priorArtistCounts.get(artist) ?? 0,
      }, now);

      const cardPatch = {
        rarity: assignment.rarity,
        funnyTag: assignment.funnyTag,
        visibility: "revealed" as const,
        serialNumber: serialFor(submission._creationTime, submissions.length),
        printRun: printRunFor(assignment.rarity),
        cardArtStyle: cardStyleFor(assignment.funnyTag),
        raritySignals: assignment.signals,
        assignedAt: now,
        revealedAt: now,
      };

      const cardId = existingCard?._id ?? await ctx.db.insert("cards", {
        weekId,
        groupId: week.groupId,
        songId: submission.songId,
        submittedBy: submission.userId,
        createdAt: now,
        ...cardPatch,
      });

      if (existingCard) {
        await ctx.db.patch(existingCard._id, cardPatch);
      }

      await ctx.db.patch(submission._id, { visibility: "revealed" });
      revealedCards.push(cardId);
    }

    await ctx.db.patch(weekId, { status: "open" });
    return { weekId, revealedCards };
}

function normalize(value: string | undefined) {
  return (value ?? "unknown").trim().toLowerCase();
}

function printRunFor(rarity: string) {
  if (rarity === "Holographic") return 50;
  if (rarity === "Epic") return 100;
  if (rarity === "Rare") return 250;
  if (rarity === "Uncommon") return 500;
  return 900;
}

function serialFor(seed: number, total: number) {
  return Math.max(1, Math.round(seed % Math.max(10, total * 37)));
}

function cardStyleFor(funnyTag: string) {
  return funnyTag.toLowerCase().replaceAll(" ", "-");
}
