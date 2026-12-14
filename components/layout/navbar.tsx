"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/layout/logo";
import { itemsNavbar, type Lang } from "@/data";

interface NavbarProps {
  lang: Lang;
  toggleLang: () => void;
}

const text = {
  es: { home: "Ir al inicio", nav: "Principal", lang: "Switch to English", menu: "Menú" },
  en: { home: "Go to top", nav: "Main", lang: "Cambiar a español", menu: "Menu" },
};

const buttonClass =
  "flex h-11 min-w-11 items-center justify-center rounded-full font-bold transition-colors hover:bg-surface";

export default function Navbar({ lang, toggleLang }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const t = text[lang];
  const [active, setActive] = useState("");

  // Marca en el menú la sección que está en pantalla.
  useEffect(() => {
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;
      const current = atEnd
        ? itemsNavbar.at(-1)
        : itemsNavbar.findLast(({ link }) => {
            const section = document.querySelector(link);
            return section && section.getBoundingClientRect().top < window.innerHeight * 0.45;
          });
      setActive(current?.link ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="float-shadow sticky top-3 z-40 mx-auto w-[calc(100%-1.5rem)] max-w-6xl rounded-[2rem] bg-field">
      <div className="flex h-16 items-center pl-2.5 pr-3 md:pr-6 justify-between gap-4">
        <a href="#profile" aria-label={t.home} title={t.home} className="shrink-0 rounded-full transition-transform hover:scale-105">
          <Logo />
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label={t.nav} className="mr-3 hidden gap-1 lg:flex">
            {itemsNavbar.map((item) => (
              <a
                key={item.link}
                href={item.link}
                aria-current={active === item.link ? "true" : undefined}
                className="rounded-full px-3 py-2 font-semibold text-muted transition-colors hover:text-ink aria-[current]:bg-hero aria-[current]:text-accent"
              >
                {item.title[lang]}
              </a>
            ))}
          </nav>
          <button type="button" aria-label={`${lang === "es" ? "EN" : "ES"}: ${t.lang}`} title={t.lang} onClick={toggleLang} className={buttonClass}>
            {lang === "es" ? "EN" : "ES"}
          </button>
          <button
            type="button"
            aria-label={t.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className={`${buttonClass} lg:hidden`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label={t.menu} hidden={!open} className="border-t border-line lg:hidden">
        <div className="px-6 py-2">
          {itemsNavbar.map((item) => (
            <a key={item.link} href={item.link} onClick={() => setOpen(false)} className="block py-3 text-lg font-semibold">
              {item.title[lang]}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
