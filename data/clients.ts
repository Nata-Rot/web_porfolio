/** Marcas de los proyectos hechos desde Multisponsor */
export const multisponsorClients = ["Claro", "Scotiabank", "Bancolombia", "Renault", "Konecta", "AKT Motos", "EPM", "DDB Latina"];

/** Capturas en public/clientes (1280 × 800). Sin image se muestra una portada con el nombre. */
export const clientSites: { name: string; url: string; image?: string; current?: boolean }[] = [
  { name: "ExpoCredit", url: "https://expocredit.com/es/", image: "/clientes/expocredit.jpg", current: true },
  { name: "Merkaorganico", url: "https://merkaorganico.com/", image: "/clientes/merkaorganico.jpg" },
  { name: "Claro", url: "https://www.claro.com.co/personas/", image: "/clientes/claro.jpg" },
  { name: "Bancolombia", url: "https://www.bancolombia.com/personas", image: "/clientes/bancolombia.jpg" },
  { name: "Renault", url: "https://www.renault.com.co/", image: "/clientes/renault.jpg" },
  { name: "Scotiabank", url: "https://www.scotiabank.com/", image: "/clientes/scotiabank.jpg" },
  { name: "Konecta", url: "https://konecta.com/es", image: "/clientes/konecta.jpg" },
  { name: "AKT Motos", url: "https://aktmotos.com/", image: "/clientes/akt.jpg" },
  { name: "EPM", url: "https://www.epm.com.co/", image: "/clientes/epm.jpg" },
];
