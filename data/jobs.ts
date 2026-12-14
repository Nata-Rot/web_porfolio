import { multisponsorClients } from "./clients";
import { same, type Lang, type Text } from "./i18n";

export interface Job {
  role: string;
  company: string;
  /** Formato AAAA-MM */
  start: string;
  /** Sin valor = empleo actual */
  end?: string;
  location: string;
  mode: Text;
  /** Resumen para el PDF, que va en una sola hoja; la web muestra todas las tareas */
  brief: Text;
  tasks: Record<Lang, string[]>;
  stack: Text;
  /** Marcas para las que se hicieron proyectos en ese empleo */
  clients?: string[];
}

export const jobs: Job[] = [
  {
    role: "Full Stack Developer",
    company: "ExpoCredit",
    start: "2023-08",
    location: "Bogotá, Colombia",
    mode: { es: "Jornada completa · Híbrido", en: "Full-time · Hybrid" },
    brief: {
      es: "Desarrollo de sistemas financieros de frontend y backend, autenticación de accesos, automatización de integraciones entre aplicaciones internas y externas, y administración de servidores en Azure y AWS.",
      en: "Frontend and backend development of financial systems, access authentication, automated integrations between internal and external applications, and Azure and AWS server management.",
    },
    tasks: {
      es: [
        "Desarrollo y mantenimiento de sistemas administrativos y de cara al cliente en el sector financiero, cubriendo el ciclo completo de frontend y backend.",
        "Diseño e implementación de módulos que separan la lógica de negocio de la infraestructura para facilitar pruebas y escalabilidad.",
        "Integración de APIs REST y microservicios entre los módulos administrativos y financieros del sistema.",
        "Implementación de la autenticación de accesos, para que solo ingresen usuarios autorizados.",
        "Automatización de integraciones entre aplicaciones internas y externas.",
        "Aplicación de principios SOLID y patrones de diseño en el desarrollo backend.",
        "Prototipado y desarrollo de las interfaces de usuario del sistema.",
        "Diseño y gestión de bases de datos relacionales, estructurando modelos alineados con la lógica de negocio.",
        "Administración de servidores en Azure y AWS (despliegue, monitoreo y gestión de recursos).",
        "Participación en las ceremonias ágiles del equipo (planning, daily, retro).",
        "Control de versiones, gestionando ramas y flujos de trabajo colaborativo.",
      ],
      en: [
        "Develop and maintain administrative and customer-facing systems for the financial sector, covering the full frontend and backend cycle.",
        "Design and implement modules that separate business logic from infrastructure to ease testing and scalability.",
        "Integrate REST APIs and microservices across the system's administrative and financial modules.",
        "Implement access authentication so only authorized users can sign in.",
        "Automate integrations between internal and external applications.",
        "Apply SOLID principles and design patterns in backend development.",
        "Prototype and build the system's user interfaces.",
        "Design and manage relational databases, structuring models aligned with business logic.",
        "Manage Azure and AWS servers (deployment, monitoring, and resource management).",
        "Take part in the team's agile ceremonies (planning, daily, retro).",
        "Manage version control, including branches and collaborative workflows.",
      ],
    },
    stack: {
      es: ".NET Core, C#, Python, React, SQL Server, Azure, AWS, Clean Architecture, arquitectura hexagonal, Git, Scrum, Figma",
      en: ".NET Core, C#, Python, React, SQL Server, Azure, AWS, Clean Architecture, hexagonal architecture, Git, Scrum, Figma",
    },
  },
  {
    role: "Frontend Developer",
    company: "Multisponsor",
    start: "2022-04",
    end: "2023-08",
    location: "Bogotá, Colombia",
    mode: { es: "Jornada completa · Remoto", en: "Full-time · Remote" },
    brief: {
      es: "Desarrollo de sitios y aplicaciones web, campañas digitales y plantillas de correo para clientes nacionales e internacionales, y migración de sitios existentes.",
      en: "Websites, web applications, digital campaigns, and email templates for local and international clients, plus migration of existing sites.",
    },
    tasks: {
      es: [
        "Desarrollo frontend enfocado en marketing digital: sitios web, aplicaciones web nuevas y piezas digitales para clientes nacionales e internacionales.",
        "Traducción de conceptos de campañas publicitarias en interfaces funcionales y responsivas, adaptadas a cada cliente.",
        "Actualización y migración de sitios web existentes sobre gestores de contenido.",
        "Creación de plantillas de correo (email marketing) personalizadas para las campañas de cada cliente.",
        "Diseño y prototipado visual, asegurando consistencia entre el diseño aprobado y el resultado final.",
        "Control de versiones en equipo con otros desarrolladores.",
      ],
      en: [
        "Developed frontends for digital marketing: websites, new web applications, and digital pieces for local and international clients.",
        "Turned advertising campaign concepts into functional, responsive interfaces tailored to each client.",
        "Updated and migrated existing websites built on content management systems.",
        "Created custom email marketing templates for each client's campaigns.",
        "Designed and prototyped visuals, keeping the final result consistent with the approved design.",
        "Managed version control while working alongside other developers.",
      ],
    },
    stack: same("HTML5, CSS, JavaScript, Bootstrap, Angular, React, Vue, WordPress, Figma, Photoshop, Illustrator, Git"),
    clients: multisponsorClients,
  },
  {
    role: "Backend Developer",
    company: "Merkaorganico Natural S.A.S.",
    start: "2021-11",
    end: "2022-04",
    location: "Colombia",
    mode: { es: "Jornada completa · Híbrido", en: "Full-time · Hybrid" },
    brief: {
      es: "Automatización de procesos con inteligencia artificial y RPA, integración de APIs y datos de distintas fuentes, y diseño de la base de datos.",
      en: "Process automation with artificial intelligence and RPA, integration of APIs and data from different sources, and database design.",
    },
    tasks: {
      es: [
        "Automatización de procesos empresariales con inteligencia artificial y RPA, diseñando flujos que redujeron tareas operativas manuales y repetitivas.",
        "Tratamiento e integración de datos provenientes de distintas fuentes, asegurando su calidad y consistencia.",
        "Integración de APIs conectando el backend con servicios externos e internos para el intercambio de datos entre sistemas.",
        "Configuración de infraestructura básica de soporte para las soluciones de automatización.",
        "Diseño y gestión de la base de datos, modelando la información para los procesos de automatización e integración.",
      ],
      en: [
        "Automated business processes with artificial intelligence and RPA, designing workflows that reduced manual, repetitive operational tasks.",
        "Processed and integrated data from different sources, ensuring its quality and consistency.",
        "Integrated APIs connecting the backend with external and internal services to exchange data between systems.",
        "Set up basic infrastructure to support the automation solutions.",
        "Designed and managed the database, modeling information for automation and integration processes.",
      ],
    },
    stack: same("Python, Java, SQL Server"),
  },
  {
    role: "Training Frontend Developer",
    company: "Multisponsor",
    start: "2021-05",
    end: "2021-11",
    location: "Colombia",
    mode: { es: "Jornada completa · Remoto", en: "Full-time · Remote" },
    brief: {
      es: "Desarrollo de sitios web, campañas publicitarias y tiendas en línea para agencias de publicidad, en conjunto con el equipo creativo.",
      en: "Websites, advertising campaigns, and online stores for advertising agencies, working with the creative team.",
    },
    tasks: {
      es: [
        "Desarrollo de sitios web y contenido digital para agencias de publicidad: campañas publicitarias y plantillas de correo.",
        "Trabajo conjunto entre desarrollo frontend y diseño visual, coordinando con el equipo creativo para traducir piezas de diseño en páginas funcionales.",
        "Configuración y gestión de sitios de e-commerce para catálogos virtuales.",
        "Diseño y prototipado visual, asegurando fidelidad entre el diseño aprobado y el resultado final.",
      ],
      en: [
        "Developed websites and digital content for advertising agencies: advertising campaigns and email templates.",
        "Worked across frontend development and visual design, coordinating with the creative team to turn design pieces into functional pages.",
        "Configured and managed e-commerce sites for virtual catalogs.",
        "Designed and prototyped visuals, keeping the final result faithful to the approved design.",
      ],
    },
    stack: same("HTML5, Bootstrap, Angular, React, Vue, Magento, Figma, Illustrator, Photoshop"),
    clients: multisponsorClients,
  },
];
