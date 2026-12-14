import { same, type Text } from "./i18n";

/** Solo lo que no aparece ya en la experiencia, para no repetir tecnologías. */
export const skillGroups: { title: Text; skills: Text[] }[] = [
  { title: same("Backend"), skills: ["PHP", "Visual Basic"].map(same) },
  { title: same("Frontend"), skills: ["TypeScript", "Next.js", "Tailwind"].map(same) },
  { title: { es: "Bases de datos", en: "Databases" }, skills: ["PostgreSQL", "MySQL"].map(same) },
  { title: { es: "Nube y automatización", en: "Cloud and automation" }, skills: ["AWS", "Azure DevOps Server", "Power Automate", "Power Apps"].map(same) },
  { title: { es: "Herramientas", en: "Tools" }, skills: ["CI/CD", "Visual Studio", "Postman", "Swagger"].map(same) },
];
