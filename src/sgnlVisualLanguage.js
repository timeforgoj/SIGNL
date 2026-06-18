export const sloganStack = ["One song.", "One pack.", "No skips."];

export const stickerCatalog = [
  "Fresh Drop",
  "Hidden Picks",
  "Friday Reveal",
  "Drop Your Repeat",
  "Aux Certified",
  "Gatekept",
];

export const rarityIdentities = {
  "Main Character": {
    className: "rarity-main-character",
    motif: "spotlight sticker, black ink, hot pink flash",
    icon: "star",
  },
  "Deep Cut": {
    className: "rarity-deep-cut",
    motif: "green archive label, tiny catalog type",
    icon: "archive",
  },
  Gatekept: {
    className: "rarity-gatekept",
    motif: "warning tape, locked zine stamp",
    icon: "lock",
  },
  "Repeat Offender": {
    className: "rarity-repeat-offender",
    motif: "loop arrows, punched ticket edge",
    icon: "repeat",
  },
  "First Listen Flex": {
    className: "rarity-first-listen-flex",
    motif: "sunburst first-press sticker",
    icon: "sparkles",
  },
  "Tiny Artist Alert": {
    className: "rarity-tiny-artist-alert",
    motif: "mini label, microprint, cyan pin",
    icon: "radar",
  },
  "Aux Certified": {
    className: "rarity-aux-certified",
    motif: "speaker seal, orange ring, black vinyl center",
    icon: "music",
  },
  "Certified Earworm": {
    className: "rarity-certified-earworm",
    motif: "yellow hook sticker, chart-pop gloss",
    icon: "flame",
  },
  "Crying in Public": {
    className: "rarity-crying-in-public",
    motif: "red theater wash, glossy tear shine",
    icon: "heart",
  },
  "Nobody Knows This Yet": {
    className: "rarity-nobody-knows-this-yet",
    motif: "secret demo stamp, blue slate radio static",
    icon: "radio",
  },
  "Fresh Drop": {
    className: "sticker-fresh-drop",
    motif: "black oval launch sticker",
    icon: "music",
  },
  "Hidden Picks": {
    className: "sticker-hidden-picks",
    motif: "sealed evidence label",
    icon: "eye",
  },
};

export const rarityFilters = [
  "All",
  "Main Character",
  "Deep Cut",
  "Gatekept",
  "Aux Certified",
  "Repeat Offender",
  "First Listen Flex",
  "Tiny Artist Alert",
  "Certified Earworm",
  "Nobody Knows This Yet",
];

export const visualLanguageNotes = {
  philosophy: "SGNL is a weekly music ritual: anticipation, reveal, collecting, and friend-group identity.",
  typography: "Condensed display slogans, tabloid section heads, calm body copy, stamped all-caps labels.",
  stickers: "Physical sticker objects with rotation, ink, shadow, tape, and collectible rarity language.",
  packs: "Foil merchandise with crimped seals, volume numbers, group branding, shine, and print wear.",
  cards: "Music trading cards with week numbers, pack origins, rarity treatments, and collector marks.",
  backgrounds: "Printed surfaces: poster black, loud color blocks, grid paper, grain, and ink imperfections.",
  motion: "Pack shake, foil sweep, card tilt, card flip, rarity pop, reaction burst, playlist celebration.",
};

export const motionSystem = [
  { name: "packShake", trigger: "hover or tap on sealed pack", feeling: "anticipation before opening" },
  { name: "packLightSweep", trigger: "idle foil shimmer", feeling: "collectible shine" },
  { name: "cardTilt", trigger: "card hover/press", feeling: "physical object in hand" },
  { name: "rarityReveal", trigger: "Friday reveal", feeling: "sticker pops onto the card" },
  { name: "reactionPop", trigger: "friend reaction", feeling: "group chat energy" },
  { name: "playlistCelebrate", trigger: "append to playlist", feeling: "drop completed" },
];

export function visualClassForTag(tag = "") {
  return (
    rarityIdentities[tag]?.className ??
    `rarity-${tag.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`
  );
}
