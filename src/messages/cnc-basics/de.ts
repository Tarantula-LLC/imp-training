import type { CncBasicsMessages } from "./types";

export const cncBasicsDe: CncBasicsMessages = {
  hero: {
    eyebrow: "Professionelle Ausbildung",
    titleLine1: "Grundlagen der CNC-Bedienung",
    titleLine2: "Stufe 1",
    price: "600€",
    paymentNote: "Gesamtkosten / Ratenzahlung möglich",
    cta: "Jetzt anmelden",
    imageAlt: "CNC-Maschinenkomponenten in einer Schulungswerkstatt",
  },
  intro: {
    title: "Einstieg in die CNC-Bearbeitung",
    paragraphs: [
      "Der Kurs verbindet Theorie mit Übungen an Haas-Maschinen. Du lernst die Steuerung, Schneidwerkzeuge und Grundlagen der Programmierung kennen.",
      "Der Kurs richtet sich an Einsteiger und Menschen, die sich beruflich neu orientieren möchten.",
    ],
  },
  curriculum: {
    eyebrow: "Ausbildungsplan",
    title: "Die vier Kursmodule",
    moduleLabel: "Modul",
    modules: [
      {
        number: "01",
        title: "Einführung in CNC und Arbeitssicherheit",
        description:
          "Geschichte und Entwicklung der CNC-Technologie, Werkstattregeln und Standards für persönliche Schutzausrüstung im täglichen Betrieb.",
      },
      {
        number: "02",
        title: "Komponenten und Grundoperationen",
        description:
          "Teile der Haas-CNC-Maschine, vorbeugende Wartung und die Koordinatensysteme X, Y und Z bei Einrichtung und Betrieb.",
      },
      {
        number: "03",
        title: "Geometrie und G-Code-Programmierung",
        description:
          "Maßeinheiten, Koordinatengeometrie und praktische Übungen mit G-Code und M-Code für kontrollierte Bearbeitungszyklen.",
      },
      {
        number: "04",
        title: "CNC-Materialien und Werkzeuge",
        description:
          "Übliche Werkstoffe wie Aluminium und Stahl, Werkzeugauswahl, Spannfutter-Montage und Techniken für Produktionsanforderungen.",
      },
    ],
  },
  finalCta: {
    title: "Möchtest du dich anmelden?",
    lines: [
      "Wähle im Anmeldeformular das passende Kursmodell.",
      "Sichern Sie sich noch heute Ihren Platz.",
    ],
    cta: "Jetzt anmelden",
  },
};
