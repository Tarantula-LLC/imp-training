import type { CncBasicsMessages } from "./types";

export const cncBasicsAl: CncBasicsMessages = {
  hero: {
    eyebrow: "Trajnim profesional",
    titleLine1: "Bazat e operimit CNC",
    titleLine2: "Niveli 1",
    price: "600€",
    paymentNote: "Kostoja totale / pagesa me këste",
    cta: "Regjistrohu tani",
    imageAlt: "Komponentë makinerie CNC në punëtori trajnimi",
  },
  intro: {
    title: "Hapat e parë në përpunimin CNC",
    paragraphs: [
      "Kursi ndërthur teorinë me ushtrime praktike në makinat Haas. Njihesh me komandat, mjetet prerëse dhe bazat e programimit.",
      "Kursi u drejtohet fillestarëve dhe personave që duan të ndërrojnë profesion.",
    ],
  },
  curriculum: {
    eyebrow: "Kurrikula e trajnimit",
    title: "Katër modulet e kursit",
    moduleLabel: "Moduli",
    modules: [
      {
        number: "01",
        title: "Hyrje në CNC dhe siguria në punë",
        description:
          "Historia dhe evolucioni i teknologjisë CNC, rregullat e punësorisë dhe standardet e pajisjeve mbrojtëse për operim të sigurt çdo ditë.",
      },
      {
        number: "02",
        title: "Komponentët dhe operimet bazë",
        description:
          "Pjesët e makinës Haas CNC, rutinat e mirëmbajtjes parandaluese dhe sistemet e koordinatave X, Y dhe Z në instalim dhe operim.",
      },
      {
        number: "03",
        title: "Gjeometria dhe programimi G-code",
        description:
          "Njësitë matëse, gjeometria e koordinatave dhe ushtrime praktike me G-code dhe M-code për cikle kontrolluar të përpunimit.",
      },
      {
        number: "04",
        title: "Materialet dhe mjetet CNC",
        description:
          "Materiale të zakonshme si alumini dhe çeliku, zgjedhja e mjeteve, montimi i mbajtësve dhe teknikat sipas kërkesave të prodhimit.",
      },
    ],
  },
  finalCta: {
    title: "Dëshiron të regjistrohesh?",
    lines: [
      "Zgjidh programin që të përshtatet në formularin e aplikimit.",
      "Rezervoni vendin tuaj sot.",
    ],
    cta: "Regjistrohu tani",
  },
};
