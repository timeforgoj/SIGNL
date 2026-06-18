import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const listForUser = query({
  args: {
    userId: v.id("users"),
    groupId: v.optional(v.id("groups")),
    rarity: v.optional(
      v.union(
        v.literal("Standard"),
        v.literal("Common"),
        v.literal("Uncommon"),
        v.literal("Rare"),
        v.literal("Epic"),
        v.literal("Holographic"),
      ),
    ),
    funnyTag: v.optional(
      v.union(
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
    ),
  },
  handler: async (ctx, { userId, groupId, rarity, funnyTag }) => {
    const ownedCards = groupId
      ? await ctx.db
          .query("binderCards")
          .withIndex("by_user_group", (q) => q.eq("userId", userId).eq("groupId", groupId))
          .collect()
      : await ctx.db
          .query("binderCards")
          .withIndex("by_user", (q) => q.eq("userId", userId))
          .collect();

    const hydrated = await Promise.all(
      ownedCards.map(async (owned) => {
        const card = await ctx.db.get(owned.cardId);
        if (!card) return null;
        if (card.visibility !== "revealed") return null;
        if (rarity && card.rarity !== rarity) return null;
        if (funnyTag && card.funnyTag !== funnyTag) return null;

        const [song, submittedBy] = await Promise.all([
          ctx.db.get(card.songId),
          ctx.db.get(card.submittedBy),
        ]);

        return {
          owned,
          card,
          song,
          submittedBy,
        };
      }),
    );

    return hydrated.filter((item) => item !== null);
  },
});

export const addCardsFromDrop = mutation({
  args: { weekId: v.id("dropWeeks"), userId: v.id("users") },
  handler: async (ctx, { weekId, userId }) => {
    const cards = await ctx.db
      .query("cards")
      .withIndex("by_week", (q) => q.eq("weekId", weekId))
      .collect();

    const existing = await ctx.db
      .query("binderCards")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
    const existingCardIds = new Set(existing.map((card) => card.cardId));

    const inserted = [];
    for (const card of cards) {
      if (existingCardIds.has(card._id)) continue;
      inserted.push(
        await ctx.db.insert("binderCards", {
          userId,
          cardId: card._id,
          groupId: card.groupId,
          acquiredAt: Date.now(),
          source: "drop",
          isFavorite: false,
        }),
      );
    }

    return inserted;
  },
});

export const toggleFavorite = mutation({
  args: { binderCardId: v.id("binderCards") },
  handler: async (ctx, { binderCardId }) => {
    const binderCard = await ctx.db.get(binderCardId);
    if (!binderCard) throw new Error("Binder card not found.");

    await ctx.db.patch(binderCardId, { isFavorite: !binderCard.isFavorite });
    return !binderCard.isFavorite;
  },
});
