export type Lang = "es" | "en";

/** Texto en los dos idiomas de la página */
export type Text = Record<Lang, string>;

/** Texto igual en ambos idiomas */
export const same = (text: string): Text => ({ es: text, en: text });
