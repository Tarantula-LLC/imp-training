import type { HtecMessages } from "./types";

export const htecDe: HtecMessages = {
  hero: {
    eyebrow: "Globale Partnerschaft",
    titleLine1: "Haas Technical",
    titleLine2: "Education",
    titleLine3: "Community",
    description:
      "Die IMP Academy in Gjakovë gehört zum Bildungsnetzwerk Haas HTEC.",
    imageAlt: "CNC-Werkstatt bei IMP Training",
  },
  intro: {
    watermark: "HTEC",
    eyebrow: "Partnerschaftsprogramm",
    title: "HTEC",
    paragraphs: [
      "Haas Automation gründete HTEC zur Unterstützung von Schulen und Zentren mit praxisnaher CNC-Ausbildung.",
      "Das Netzwerk verbindet Lehrkräfte und Ausbildungszentren, die mit derselben Technik arbeiten.",
    ],
    card: {
      eyebrow: "Weltmarktführer",
      body: "Haas Automation ist der größte amerikanische Werkzeugmaschinenbauer. Laut QS World University Rankings nutzen 21 der 25 besten Universitäten der Welt Haas-CNC-Werkzeugmaschinen.",
      stats: [
        {
          key: "universities",
          value: "21",
          label: "Top-25-Universitäten",
          accent: "brand",
        },
        {
          key: "builder",
          value: "#1",
          label: "US-Maschinenbauer",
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
        label: "Ausbildungszentren in Europa",
        accent: "brand",
      },
      {
        key: "europe-countries",
        value: "28",
        label: "Europäische Länder",
        accent: "brand",
      },
      {
        key: "world-centers",
        value: "150",
        label: "Zentren weltweit",
        accent: "brand",
      },
    ],
  },
  standards: {
    watermark: "IMP",
    eyebrow: "02 — Globale Standards",
    titleLine1: "Standards elitärer",
    titleLine2: "Universitäten.",
    paragraphs: [
      "Durch die Partnerschaft der IMP Academy mit HTEC richten sich unsere Programme an Lehrplänen und Praktiken führender internationaler Technikinstitutionen aus.",
      "In Gjakovë lernen die Teilnehmenden die Haas-Steuerung kennen und üben direkt an der Maschine.",
    ],
    cta: "Mehr erfahren",
  },
};
