import type { HtecMessages } from "./types";

export const htecAl: HtecMessages = {
  hero: {
    eyebrow: "Partneriteti global",
    titleLine1: "Haas Technical",
    titleLine2: "Education",
    titleLine3: "Community",
    description:
      "IMP Academy në Gjakovë është pjesë e rrjetit të edukimit teknik Haas HTEC.",
    imageAlt: "Punëtori CNC në IMP Training",
  },
  intro: {
    watermark: "HTEC",
    eyebrow: "Programi i partneritetit",
    title: "HTEC",
    paragraphs: [
      "Haas Automation krijoi HTEC për të mbështetur shkollat dhe qendrat që ofrojnë trajnim praktik CNC.",
      "Rrjeti lidh instruktorët dhe qendrat e trajnimit që punojnë me të njëjtën teknologji.",
    ],
    card: {
      eyebrow: "Lider botëror",
      body: "Haas Automation është prodhuesi më i madh amerikan i makinerisë. Sipas QS World University Rankings, 21 nga 25 universitetet më të mira në botë përdorin makineri CNC Haas.",
      stats: [
        {
          key: "universities",
          value: "21",
          label: "Universitete top 25",
          accent: "brand",
        },
        {
          key: "builder",
          value: "#1",
          label: "Prodhues makinerie në SHBA",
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
        label: "Qendra trajnimi në Evropë",
        accent: "brand",
      },
      {
        key: "europe-countries",
        value: "28",
        label: "Vende evropiane",
        accent: "brand",
      },
      {
        key: "world-centers",
        value: "150",
        label: "Qendra në mbarë botën",
        accent: "brand",
      },
    ],
  },
  standards: {
    watermark: "IMP",
    eyebrow: "02 — Standardet globale",
    titleLine1: "Standardet e universiteteve",
    titleLine2: "elitare.",
    paragraphs: [
      "Përmes partneritetit të IMP Academy me HTEC, programet tona përputhen me kurrikulat dhe praktikat e institucioneve kryesore teknike ndërkombëtarisht.",
      "Në Gjakovë, pjesëmarrësit njihen me komandat Haas dhe i zbatojnë njohuritë gjatë ushtrimeve në makinë.",
    ],
    cta: "Mëso më shumë",
  },
};
