import { mutation } from "./_generated/server";

export const createDemoData = mutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();

    const userIds = [];
    for (const user of [
      { displayName: "Avery", handle: "avery", avatarColor: "pink" },
      { displayName: "Jordan", handle: "jordan", avatarColor: "silver" },
      { displayName: "Riley", handle: "riley", avatarColor: "copper" },
      { displayName: "Sam", handle: "sam", avatarColor: "blue" },
      { displayName: "Taylor", handle: "taylor", avatarColor: "mono" },
      { displayName: "You", handle: "you", avatarColor: "violet", musicProvider: "apple" as const },
    ]) {
      const existing = await ctx.db
        .query("users")
        .withIndex("by_handle", (q) => q.eq("handle", user.handle))
        .first();
      userIds.push(existing?._id ?? (await ctx.db.insert("users", user)));
    }

    const existingGroup = await ctx.db
      .query("groups")
      .withIndex("by_slug", (q) => q.eq("slug", "velvet-collective"))
      .first();

    const groupId =
      existingGroup?._id ??
      (await ctx.db.insert("groups", {
        name: "Velvet Collective",
        slug: "velvet-collective",
        ownerId: userIds[0],
        weeklyPrompt: "Submit your repeat song.",
        cadence: "weekly",
      }));

    for (const userId of userIds) {
      const existingMember = await ctx.db
        .query("groupMembers")
        .withIndex("by_group_user", (q) => q.eq("groupId", groupId).eq("userId", userId))
        .first();

      if (!existingMember) {
        await ctx.db.insert("groupMembers", {
          groupId,
          userId,
          role: userId === userIds[0] ? "owner" : "member",
          joinedAt: now,
        });
      }
    }

    const weekId = await ctx.db.insert("dropWeeks", {
      groupId,
      title: "Vol. 07 Friday Edition",
      theme: "Dream Pop",
      prompt: "Submit your repeat song.",
      startsAt: now,
      submissionsCloseAt: now + 2 * 24 * 60 * 60 * 1000,
      opensAt: now + 3 * 24 * 60 * 60 * 1000,
      status: "submitting",
      packVolume: 7,
    });

    return { groupId, weekId, userIds };
  },
});
