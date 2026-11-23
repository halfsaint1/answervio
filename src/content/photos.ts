import type { Photo } from "./types";

/** Every photo is licensed under the Unsplash License; credits live in docs/asset-inventory.md. */
export const photos = {
  heroPlumber: {
    src: "/images/photos/hero-plumber-bathroom.jpg",
    alt: "A plumber in overalls works on exposed pipework in a bathroom cupboard, toolbox beside him.",
    width: 2000,
    height: 1333,
  },
  plumberPipework: {
    src: "/images/photos/plumber-pipework.jpg",
    alt: "A plumber reaches into a cabinet to work on waste pipes under a basin.",
    width: 2000,
    height: 1500,
  },
  plumberUnderSink: {
    src: "/images/photos/plumber-under-sink.jpg",
    alt: "Close-up of a plumber's hands tightening a fitting under a sink.",
    width: 2000,
    height: 1500,
  },
  heatingPlantRoom: {
    src: "/images/photos/heating-plant-room.jpg",
    alt: "A domestic heating system with pumps, valves and copper pipework on a wall.",
    width: 2000,
    height: 1330,
  },
  electrician: {
    src: "/images/photos/electrician-wiring.jpg",
    alt: "An electrician in a hard hat and gloves works on wiring at a wall-mounted unit.",
    width: 2000,
    height: 1335,
  },
  roofer: {
    src: "/images/photos/roofer-drill.jpg",
    alt: "A roofer kneels on a pitched roof using a cordless drill, an extension lead trailing behind.",
    width: 2000,
    height: 1333,
  },
  roofShingles: {
    src: "/images/photos/roof-shingles.jpg",
    alt: "A roofer carries a bundle of roofing materials across a roof.",
    width: 2000,
    height: 1333,
  },
  builder: {
    src: "/images/photos/builder-brickwork.jpg",
    alt: "A bricklayer's hand sets a red brick onto a fresh mortar bed.",
    width: 1400,
    height: 2100,
  },
  deckBuild: {
    src: "/images/photos/deck-build.jpg",
    alt: "A small team of builders frames a timber deck outside a house.",
    width: 1400,
    height: 2491,
  },
  maintenance: {
    src: "/images/photos/maintenance-ladder.jpg",
    alt: "A maintenance worker on a stepladder fixes something above a doorway in an empty flat.",
    width: 2000,
    height: 1333,
  },
  siteBreakPhone: {
    src: "/images/photos/site-break-phone.jpg",
    alt: "A tradesperson in a hard hat sits on an upturned bucket on site, looking at his phone.",
    width: 2000,
    height: 1576,
  },
  checkingPhone: {
    src: "/images/photos/checking-phone.jpg",
    alt: "A tradesperson in a hard hat and safety glasses reads something on his phone.",
    width: 1400,
    height: 2097,
  },
  workwearWindow: {
    src: "/images/photos/workwear-window.jpg",
    alt: "A tradesperson in blue workwear pauses by a window at the end of a job.",
    width: 1400,
    height: 1867,
  },
  plansReview: {
    src: "/images/photos/plans-review.jpg",
    alt: "A tradesperson holds up a printed plan to check it against the room.",
    width: 1400,
    height: 1867,
  },
} satisfies Record<string, Photo>;
