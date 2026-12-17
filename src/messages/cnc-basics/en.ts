import type { CncBasicsMessages } from "./types";

export const cncBasicsEn: CncBasicsMessages = {
  hero: {
    eyebrow: "Professional training",
    titleLine1: "CNC operation basics",
    titleLine2: "Level 1",
    price: "600€",
    paymentNote: "Total cost / payment in installments",
    cta: "Register now",
    imageAlt: "CNC machine components in a training workshop",
  },
  intro: {
    title: "Getting started with CNC machining",
    paragraphs: [
      "This course combines theory with hands-on exercises on Haas machines. You learn about controls, cutting tools and programming basics.",
      "The course is designed for beginners and career changers.",
    ],
  },
  curriculum: {
    eyebrow: "Training curriculum",
    title: "The four course modules",
    moduleLabel: "Module",
    modules: [
      {
        number: "01",
        title: "Introduction to CNC and safety at work",
        description:
          "History and evolution of CNC technology, workshop rules, and personal protective equipment standards for safe daily operation.",
      },
      {
        number: "02",
        title: "Components and basic operations",
        description:
          "Haas CNC machine parts, preventive maintenance routines, and the X, Y, and Z coordinate systems used in setup and operation.",
      },
      {
        number: "03",
        title: "Geometry and G-code programming",
        description:
          "Measurement units, coordinate geometry, and practical exercises with G-code and M-code for controlled machining cycles.",
      },
      {
        number: "04",
        title: "CNC materials and tools",
        description:
          "Common materials such as aluminum and steel, tool selection, holder assembly, and techniques aligned with production requirements.",
      },
    ],
  },
  finalCta: {
    title: "Ready to apply?",
    lines: [
      "Choose your preferred course format on the application form.",
      "Secure your place today.",
    ],
    cta: "Register now",
  },
};
