import { same, type Text } from "./i18n";

export const schools: { name: string; degrees: { name: Text; date?: Text }[] }[] = [
  {
    name: "Universidad ECCI",
    degrees: [
      { name: { es: "Ingeniería de Sistemas", en: "Systems Engineering" }, date: same("2019 - 2024") },
      { name: { es: "Tecnología en Desarrollo de Software", en: "Software Development Technology" }, date: same("2014 - 2017") },
    ],
  },
  {
    name: "SENA",
    degrees: [
      { name: { es: "Tecnología en Redes", en: "Network Technology" }, date: same("2014 - 2017") },
      { name: { es: "Técnico en Sistemas", en: "Systems Technician" }, date: same("2012 - 2013") },
    ],
  },
  {
    name: "Universidad Politécnica de Tulancingo (UPT)",
    degrees: [
      {
        name: {
          es: "Seminario Internacional en Liderazgo, Estrategia y Sostenibilidad en la Industria 4.0",
          en: "International Seminar on Leadership, Strategy, and Sustainability in Industry 4.0",
        },
        date: { es: "dic. 2022 - feb. 2023", en: "Dec 2022 - Feb 2023" },
      },
    ],
  },
];

export const languages: { name: Text; level: Text }[] = [
  { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" } },
  { name: { es: "Inglés", en: "English" }, level: { es: "Intermedio (B1)", en: "Intermediate (B1)" } },
];
