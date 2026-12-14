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
    title: { es: "Seguridad y autenticación", en: "Security and authentication" },
    text: { es: "Inicio de sesión seguro y protección de la información, para que solo entren las personas autorizadas.", en: "Secure sign-in and data protection, so only authorized people get in." },
  },
  {
    title: { es: "Integración de sistemas", en: "System integration" },
    text: { es: "Automatizo la conexión entre tus aplicaciones internas y externas con APIs, n8n y Make, sin copiar datos a mano.", en: "I automate the connection between your internal and external apps with APIs, n8n, and Make, with no manual copying." },
  },
  {
    title: { es: "IA y automatización", en: "AI and automation" },
    text: { es: "Flujos que reducen tareas manuales y repetitivas y mejoran la eficiencia del equipo.", en: "Workflows that cut manual, repetitive tasks and improve team efficiency." },
  },
  {
    title: { es: "Servidores y datos", en: "Servers and data" },
    text: { es: "Administro tus servidores en Azure y AWS, y organizo tus bases de datos según tu negocio.", en: "I manage your Azure and AWS servers and organize your databases around your business." },
  },
];
