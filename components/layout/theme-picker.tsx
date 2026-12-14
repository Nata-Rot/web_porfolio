"use client";

import { useEffect, useState } from "react";
import { Check, Moon, Sun } from "lucide-react";
import { palettes, type Lang, type PaletteId } from "@/data";
import { save } from "@/lib/storage";

const text = {
  es: { group: "Elegir color", light: "Cambiar a modo claro", dark: "Cambiar a modo oscuro" },
  en: { group: "Choose color", light: "Switch to light mode", dark: "Switch to dark mode" },
};

interface ThemePickerProps {
  lang: Lang;
  palette: PaletteId;
  setPalette: (palette: PaletteId) => void;
}

export default function ThemePicker({ lang, palette, setPalette }: ThemePickerProps) {
  const t = text[lang];
  const [dark, setDark] = useState(false);

  // El script de app/layout.tsx ya aplicó las preferencias guardadas.
  useEffect(() => {
    const root = document.documentElement;
    const saved = palettes.find(({ id }) => id === root.dataset.palette);
    if (saved) setPalette(saved.id);
    setDark(root.classList.contains("dark"));
  }, [setPalette]);

  const choosePalette = (id: PaletteId) => {
    document.documentElement.dataset.palette = id;
    setPalette(id);
    save("palette", id);
  };

  const toggleMode = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    setDark(isDark);
    save("theme", isDark ? "dark" : "light");
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center xl:inset-x-auto xl:bottom-auto xl:right-4 xl:top-1/2 xl:-translate-y-1/2">
      <div
        role="group"
        aria-label={t.group}
        className="floating pointer-events-auto flex float-shadow rounded-full bg-field p-1.5 xl:flex-col"
      >
        {palettes.map(({ id, name, pastel, accent, ink }) => (
          <button
            key={id}
            type="button"
            aria-label={name[lang]}
            title={name[lang]}
            aria-pressed={palette === id}
            onClick={() => choosePalette(id)}
            className="group flex h-11 w-11 items-center justify-center rounded-full"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform group-hover:scale-110"
              style={{ background: pastel, borderColor: palette === id ? accent : "transparent", color: ink }}
            >
              {palette === id && <Check size={16} strokeWidth={3} aria-hidden="true" />}
            </span>
          </button>
        ))}
        <button
          type="button"
          aria-label={dark ? t.light : t.dark}
          title={dark ? t.light : t.dark}
          onClick={toggleMode}
          className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-surface"
        >
          {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
