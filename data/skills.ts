import { same, type Text } from "./i18n";

/** Solo lo que no aparece ya en la experiencia, para no repetir tecnologías. */
export const skillGroups: { title: Text; skills: Text[] }[] = [
  { title: same("Backend"), skills: ["PHP", "Visual Basic"].map(same) },
  { title: same("Frontend"), skills: ["TypeScript", "Next.js", "Tailwind"].map(same) },
  { title: { es: "Bases de datos", en: "Databases" }, skills: ["PostgreSQL", "MySQL"].map(same) },
  {
    title: { es: "Seguridad", en: "Security" },
    skills: [
      { es: "Autenticación de accesos", en: "Access authentication" },
      { es: "Seguridad en el software", en: "Software security" },
    ],
  },
  { title: { es: "Integración y automatización", en: "Integration and automation" }, skills: ["n8n", "Make", "Power Automate", "Power Apps"].map(same) },
  { title: { es: "Nube", en: "Cloud" }, skills: [{ es: "Servidores Azure y AWS", en: "Azure and AWS servers" }, same("Azure DevOps Server")] },
  { title: { es: "Herramientas", en: "Tools" }, skills: ["CI/CD", "Visual Studio", "Postman", "Swagger"].map(same) },
];
