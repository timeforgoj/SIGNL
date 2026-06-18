import type { Doc } from "./_generated/dataModel";

export type AssignedRarity = {
  rarity: Doc<"cards">["rarity"];
  funnyTag: Doc<"cards">["funnyTag"];
  signals: NonNullable<Doc<"cards">["raritySignals"]>;
};

type SubmissionInput = {
  song: Doc<"songs">;
  priorArtistSubmissions: number;
  genreUniqueness: number;
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function assignFunnyRarity(input: SubmissionInput, now = Date.now()): AssignedRarity {
  const artistPopularity = input.song.artistPopularity ?? 50;
  const trackPopularity = input.song.trackPopularity ?? 50;
  const releaseDate = input.song.releaseDate;
  const releaseAgeDays = releaseDate ? Math.max(0, (now - Date.parse(releaseDate)) / MS_PER_DAY) : undefined;
  const isFreshRelease = releaseAgeDays !== undefined && releaseAgeDays <= 30;
  const genreUniqueness = input.genreUniqueness;
  const priorArtistSubmissions = input.priorArtistSubmissions;

  const signals = {
    artistPopularity,
    trackPopularity,
    releaseDate,
    genreUniqueness,
    priorArtistSubmissions,
    isFreshRelease,
  };

  if (isFreshRelease) {
    return { rarity: "Rare", funnyTag: "Fresh Drop", signals };
  }

  if (artistPopularity <= 18 && trackPopularity <= 25) {
    return { rarity: "Epic", funnyTag: "Nobody Knows This Yet", signals };
  }

  if (artistPopularity <= 28) {
    return { rarity: "Rare", funnyTag: "Tiny Artist Alert", signals };
  }

  if (trackPopularity <= 32 && artistPopularity >= 58) {
    return { rarity: "Rare", funnyTag: "Deep Cut", signals };
  }

  if (genreUniqueness >= 0.8) {
    return { rarity: "Uncommon", funnyTag: "Left Field Pick", signals };
  }

  if (priorArtistSubmissions >= 2) {
    return { rarity: "Common", funnyTag: "Repeat Offender", signals };
  }

  if (trackPopularity >= 82) {
    return { rarity: "Uncommon", funnyTag: "Certified Earworm", signals };
  }

  if (trackPopularity >= 68 && artistPopularity >= 60) {
    return { rarity: "Uncommon", funnyTag: "Aux Certified", signals };
  }

  if (artistPopularity >= 70 && trackPopularity < 55) {
    return { rarity: "Uncommon", funnyTag: "Gatekept", signals };
  }

  return { rarity: "Common", funnyTag: "Main Character", signals };
}
