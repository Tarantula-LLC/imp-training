import type { HtecMessages } from "./types";

export const htecEn: HtecMessages = {
  hero: {
    eyebrow: "Global partnership",
    titleLine1: "Haas Technical",
    titleLine2: "Education",
    titleLine3: "Community",
    description:
      "IMP Academy in Gjakovë is part of the Haas HTEC technical education network.",
    imageAlt: "CNC workshop at IMP Training",
  },
  intro: {
    watermark: "HTEC",
    eyebrow: "Partnership program",
    title: "HTEC",
    paragraphs: [
      "Haas Automation established HTEC to support schools and training centres offering practical CNC education.",
      "The network connects instructors and training centres working with the same technology.",
    ],
    card: {
      eyebrow: "World leader",
      body: "Haas Automation is the largest American machine tool builder. According to the QS World University Rankings, 21 of the top 25 universities in the world use Haas CNC machine tools.",
      stats: [
        {
          key: "universities",
          value: "21",
          label: "Top 25 universities",
          accent: "brand",
        },
        {
          key: "builder",
          value: "#1",
          label: "US machine builder",
          accent: "foreground",
        },
      ],
    },
  },
  networkStats: {
    items: [
      {
        key: "europe-centers",
        value: "102",
        label: "Training center in Europe",
        accent: "brand",
      },
      {
        key: "europe-countries",
        value: "28",
        label: "European countries",
        accent: "brand",
      },
      {
        key: "world-centers",
        value: "150",
        label: "Centers around the world",
        accent: "brand",
      },
    ],
  },
  standards: {
    watermark: "IMP",
    eyebrow: "02 — Global standards",
    titleLine1: "Standards of elite",
    titleLine2: "universities.",
    paragraphs: [
      "Through IMP Academy's partnership with HTEC, our programs align with curricula and practices used by leading technical institutions internationally.",
      "In Gjakovë, trainees learn the Haas controls and apply their knowledge during machine exercises.",
    ],
    cta: "Learn more",
  },
};
