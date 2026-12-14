import type { Text } from "./i18n";

/** Proyecto personal destacado. Captura de 1280 × 800 en public/proyectos. */
export const project: { name: string; url: string; image: string; text: Text } = {
  name: "Bitandes",
  url: "https://bitandes-solutions.vercel.app/",
  image: "/proyectos/bitandes.jpg",
  text: {
    es: "Soluciones de software para clientes: desarrollo de aplicaciones, integración de sistemas y automatización de tareas.",
    en: "Software solutions for clients: application development, system integration, and task automation.",
  },
};
