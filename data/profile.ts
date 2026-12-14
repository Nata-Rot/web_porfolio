import type { Text } from "./i18n";

export const contact = {
  name: "Natali Pacheco",
  phone: "+57 312 387 8521",
  whatsapp: "https://wa.me/573123878521",
  email: "natalipacheco2012@gmail.com",
  github: "github.com/Nata-Rot",
  /** Enlace completo del perfil. Mientras esté vacío, LinkedIn no se muestra en la web ni en el PDF. */
  linkedin: "https://www.linkedin.com/in/yarid-natali-pacheco-moreno-573071130/",
  location: "Bogotá, Colombia",
};

export const pdfFile: Text = {
  es: "Natali-Pacheco-Hoja-de-Vida.pdf",
  en: "Natali-Pacheco-Resume.pdf",
};

export const profile = {
  es: {
    roles: ["Desarrolladora Full Stack", "Líder de desarrollo", "IA y automatización", "Integración de APIs"],
    /** Resumen para el PDF */
    brief: "Más de 6 años de experiencia en soluciones de software para el sector financiero y empresarial. Desarrollo sistemas completos, seguros y fáciles de mantener, automatizo procesos con IA, integro aplicaciones con APIs, n8n y Make, y administro servidores en Azure y AWS.",
    summary: [
      "Más de 6 años de experiencia diseñando e implementando soluciones tecnológicas escalables para el sector financiero y empresarial.",
      "Especializada en el desarrollo de sistemas backend y frontend bajo Clean Architecture y arquitectura hexagonal, aplicando principios SOLID para construir software desacoplado, testeable y fácil de mantener a largo plazo. Trabajo de extremo a extremo: desde la interfaz y las APIs hasta la base de datos y la infraestructura en la nube.",
      "Mi enfoque combina desarrollo de software tradicional con automatización de procesos e IA/RPA, buscando siempre reducir tareas manuales y mejorar la eficiencia operativa de los equipos con los que trabajo. Incorporo seguridad y autenticación de accesos en el software, automatizo integraciones entre aplicaciones internas y externas con APIs, n8n y Make, y administro servidores en Azure y AWS. Trabajo bajo metodologías ágiles (Scrum), con control de versiones en Git y flujos de CI/CD.",
    ],
  },
  en: {
    roles: ["Full Stack Developer", "Developer Leader", "AI & Automation", "API Integration"],
    /** Resumen para el PDF */
    brief: "Over 6 years of experience in software solutions for the financial and business sectors. I build complete, secure, and maintainable systems, automate processes with AI, integrate applications through APIs, n8n, and Make, and manage Azure and AWS servers.",
    summary: [
      "Over 6 years of experience designing and implementing scalable technology solutions for the financial and business sectors.",
      "Specialized in building backend and frontend systems with Clean Architecture and hexagonal architecture, applying SOLID principles to create software that is decoupled, testable, and easy to maintain over the long term. I work end to end, from the interface and APIs to the database and cloud infrastructure.",
      "My approach combines traditional software development with process automation and AI/RPA, always aiming to reduce manual tasks and improve the operational efficiency of the teams I work with. I build security and access authentication into software, automate integrations between internal and external applications with APIs, n8n, and Make, and manage Azure and AWS servers. I work with agile methodologies (Scrum), Git version control, and CI/CD workflows.",
    ],
  },
};
