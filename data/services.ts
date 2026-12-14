import { multisponsorClients } from "./clients";
import type { Text } from "./i18n";

/** Cifras de la portada. Si cambias empleos, clientes o tecnologías, actualízalas. */
export const stats: { value: number; plus?: boolean; label: Text }[] = [
  { value: 6, plus: true, label: { es: "años de experiencia", en: "years of experience" } },
  { value: multisponsorClients.length, plus: true, label: { es: "marcas en proyectos", en: "brands in projects" } },
  { value: 30, plus: true, label: { es: "tecnologías y herramientas", en: "technologies and tools" } },
  { value: 3, plus: true, label: { es: "empresas", en: "companies" } },
];

/** Resumen visual del perfil en la web; el texto completo va en el PDF. */
export const services: { title: Text; text: Text }[] = [
  {
    title: { es: "Desarrollo Full Stack", en: "Full Stack development" },
    text: { es: "Sistemas completos, del diseño de la interfaz al backend, fáciles de probar y mantener.", en: "Complete systems, from interface design to backend, easy to test and maintain." },
  },
  {
    title: { es: "Integración de APIs", en: "API integration" },
    text: { es: "Conecto tus sistemas y servicios para que intercambien datos entre ellos.", en: "I connect your systems and services so they can exchange data." },
  },
  {
    title: { es: "IA y automatización", en: "AI and automation" },
    text: { es: "Flujos que reducen tareas manuales y repetitivas y mejoran la eficiencia del equipo.", en: "Workflows that cut manual, repetitive tasks and improve team efficiency." },
  },
  {
    title: { es: "Nube y datos", en: "Cloud and data" },
    text: { es: "Bases de datos ordenadas según tu negocio, y despliegue y monitoreo en la nube.", en: "Databases modeled around your business, plus cloud deployment and monitoring." },
  },
];
