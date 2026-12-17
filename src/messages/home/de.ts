import type { HomeMessages } from "./types";

export const homeDe: HomeMessages = {
  hero: {
    line1: {
      before: "",
      highlight: "CNC-Maschinen",
      after: "",
    },
    line2: {
      before: "bedienen ",
      highlight: "lernen",
    },
    cta: "Jetzt registrieren",
    imageAlt: "CNC-Maschinen in der IMP Training Werkstatt",
  },
  intro: {
    eyebrow: "Was ist die IMP Academy?",
    titleLine1: "Praxis",
    titleLine2: "an Industrie-",
    titleLine3: "maschinen",
    partnerTagline:
      "CNC-Schulung in Gjakovë",
    paragraphs: [
      "IMP gründete die Akademie 2023 in Gjakovë, um CNC-Fachkräfte für die Fertigung auszubilden.",
      "In der Werkstatt setzen die Teilnehmenden das Gelernte an Haas-Maschinen in die Praxis um.",
    ],
  },
  academy: {
    videoLabel: "Einweihung",
    placeholderAriaLabel: "Video-Platzhalter — Einweihung",
    title: "IMP Academy",
    cta: "Mehr erfahren",
    description:
      "Sehen Sie die Eröffnung unseres Schulungszentrums in Gjakovë.",
  },
  currentTraining: {
    eyebrow: "Aktuelle Ausbildung",
    titleLine1: "CNC-Betrieb",
    titleLine2: "Grundlagen",
    level: "Stufe eins — Intensiv",
    description:
      "Lerne Arbeitssicherheit, Steuerung und Grundlagen der Wartung an Haas-CNC-Maschinen kennen.",
    stats: [
      { key: "duration", label: "Dauer", value: "Je nach Kursmodell" },
      { key: "age", label: "Alter", value: "18+" },
      { key: "intensity", label: "Intensität", value: "Nach Gruppenplan" },
    ],
    cta: "Mehr erfahren",
    imageAlt: "Teilnehmer an einer Haas-CNC-Maschine in der IMP Training Werkstatt",
  },
  highlights: {
    items: [
      {
        key: "inauguration",
        title: "Eröffnung der IMP Academy in Gjakovë",
        excerpt:
          "Im Zentrum sammeln Teilnehmende praktische Erfahrung an Haas-CNC-Maschinen.",
      },
      {
        key: "certified",
        title: "Was lernst du im Kurs?",
        excerpt:
          "Vom Zeichnungslesen bis zur Werkzeugauswahl bereitet dich der Kurs auf die Fertigung vor.",
      },
      {
        key: "htec",
        title: "Haas Technical Education Community",
        excerpt:
          "HTEC vernetzt Bildungseinrichtungen, die Haas-CNC-Technik für die praktische Ausbildung nutzen.",
      },
    ],
  },
  programs: {
    eyebrow: "IMP Academy",
    title: "Programme für echte Fertigung.",
    description:
      "Strukturierte Kurse zu CNC-Fräsen, Drehen, Qualitätsprüfung und Produktionsabläufen — von Praktikern, nicht von Theoretikern.",
    guarantee: "Lernen, was die Produktion wirklich verlangt.",
    cards: [
      {
        titleLines: ["CNC", "Grundlagen"],
        description:
          "Maschineneinrichtung, Werkzeuge, Nullpunkte und sicherer Betrieb an 3- und 4-Achs-CNC-Anlagen bei IMP.",
        imageAlt: "CNC-Maschinenbauschulung",
      },
      {
        titleLines: ["Drehmaschine", "& Drehen"],
        description:
          "Programmierung und Bedienung von CNC-Drehmaschinen — von einfachen Drehoperationen bis zu komplexen Bauteilen.",
        imageAlt: "CNC-Drehschulung",
      },
      {
        titleLines: ["Qualität", "& Workflow"],
        description:
          "Prüfmethoden, Dokumentation und End-to-End-Fertigungsabläufe nach ISO-Qualitätspraxis.",
        imageAlt: "Qualitätskontroll-Schulung",
      },
    ],
  },
  advantages: {
    panels: [
      {
        title: "Echte Umgebung",
        lead: "Trainieren, wo Teile produziert werden.",
        body: [
          "Anders als reine Kursräume findet IMP Training in einer aktiven Präzisionsfertigung mit 17 CNC-Maschinen und über 30 Fachkräften statt.",
          "Sie erleben echte Toleranzen, Materialien und Fristen — Kontext, den Lehrbücher nicht bieten.",
        ],
      },
      {
        title: "Experten als Dozenten",
        lead: "Unterricht von Produktionsprofis.",
        body: [
          "Jedes Modul wird von Ingenieuren und Zerspanern mit jahrelanger IMP-Parts-Erfahrung geleitet.",
          "Sie lernen Kniffe, Fallstricke und Standards, die auf dem Shopfloor zählen.",
        ],
      },
      {
        title: "Flexible Wege",
        lead: "Von Grundlagen bis Fortgeschritten.",
        body: [
          "Einzelpersonen, Auszubildende und Teams können individuelle Lernpfade wählen.",
          "Programme passen sich Ihrem Niveau und Ihren Zielen an.",
        ],
      },
      {
        title: "Branchennetzwerk",
        lead: "Direkter Zugang zu Fertigungskarrieren.",
        body: [
          "IMP Training profitiert vom Netzwerk von IMP Parts in Luftfahrt, Automation, Bau und Industrie.",
          "Absolventen erhalten Qualifikationen und Kontakte, die Arbeitgeber schätzen.",
        ],
      },
      {
        title: "Qualitätsstandards",
        lead: "ISO-konforme Praxis von Anfang an.",
        body: [
          "Qualitätskontrolle und Prozessdisziplin sind in jeden Kurs integriert — wie bei IMP Parts in der Produktion.",
          "Sie entwickeln Gewohnheiten nach internationalen Fertigungsstandards.",
        ],
      },
    ],
    swipeLabel: "Wischen zum Erkunden",
    prevLabel: "Vorheriges Panel",
    nextLabel: "Nächstes Panel",
  },
  location: {
    eyebrow: "Besuchen Sie uns",
    title: "So finden Sie uns.",
    descriptionSuffix:
      "Besichtigen Sie unsere Anlage und besprechen Sie Anmeldemöglichkeiten für Ihr Team oder Ihre Karriere.",
    openInMaps: "In Karten öffnen",
    mapTitle: "IMP Training auf OpenStreetMap",
  },
};
