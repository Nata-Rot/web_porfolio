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

/** Nivel de dominio (0 a 100) de las barras del PDF, tomado de la hoja de vida anterior. */
export const competencies: { skills: string[]; level: number }[] = [
  { skills: [".NET", "C#"], level: 88 },
  { skills: ["Python"], level: 84 },
  { skills: ["Java"], level: 68 },
  { skills: ["SQL", "MySQL"], level: 83 },
  { skills: ["Azure", "AWS"], level: 92 },
  { skills: ["Scrum"], level: 93 },
  { skills: ["Angular", "React", "JavaScript"], level: 83 },
  { skills: ["CI/CD", "Git", "Docker"], level: 86 },
  { skills: ["REST APIs"], level: 92 },
  { skills: ["PHP", "Next.js"], level: 75 },
];
