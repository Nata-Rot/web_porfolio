// Temas pastel. Estos colores los usan el selector flotante y los PDF;
// los de la web (claro y oscuro) están en app/globals.css: si cambias uno, cambia el otro.
export const palettes = [
  { id: "lavender", name: { es: "Lavanda", en: "Lavender" }, pastel: "#ddd2f7", line: "#cbbdec", accent: "#6245a8", ink: "#2b2440" },
  { id: "mint", name: { es: "Menta", en: "Mint" }, pastel: "#c9eedd", line: "#a9d8c2", accent: "#1f6b4f", ink: "#17332a" },
  { id: "peach", name: { es: "Durazno", en: "Peach" }, pastel: "#ffdcc6", line: "#efc3a6", accent: "#9c4a1d", ink: "#3d261a" },
  { id: "sky", name: { es: "Cielo", en: "Sky" }, pastel: "#cbe4f8", line: "#a9cde9", accent: "#22608f", ink: "#172c40" },
  { id: "rose", name: { es: "Rosa", en: "Rose" }, pastel: "#fbd3df", line: "#eeb4c5", accent: "#a03560", ink: "#3d1c29" },
] as const;

export type Palette = (typeof palettes)[number];
export type PaletteId = Palette["id"];
