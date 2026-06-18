import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval(
  "reveal due Friday packs",
  { minutes: 5 },
  internal.drops.revealDueDrops,
);

export default crons;
