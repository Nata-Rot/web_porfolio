"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import type { Lang } from "@/data";

const text = { es: "Volver arriba", en: "Back to top" };

/** Burbuja que muestra cuánto se ha recorrido de la página y sube al inicio al pulsarla. */
export default function ScrollBubble({ lang }: { lang: Lang }) {
  const ring = useRef<SVGCircleElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(window.scrollY / total, 1) : 0;
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - progress);
      setVisible(window.scrollY > 300);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label={text[lang]}
      title={text[lang]}
      // El foco vuelve al inicio junto con la página
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
      }}
      className={`float-shadow group fixed bottom-24 left-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-field text-accent transition duration-300 xl:bottom-6 ${visible ? "" : "invisible translate-y-6 scale-50 opacity-0"}`}
    >
      <svg viewBox="0 0 56 56" aria-hidden="true" className="absolute inset-0 -rotate-90">
        <circle cx="28" cy="28" r="25" fill="none" strokeWidth="4" className="stroke-surface" />
        <circle ref={ring} cx="28" cy="28" r="25" fill="none" strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1} className="stroke-accent" />
      </svg>
      <ArrowUp size={22} aria-hidden="true" className="transition-transform group-hover:-translate-y-1" />
    </button>
  );
}
