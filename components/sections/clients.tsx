"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Building2, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { BrowserIllustration } from "@/components/ui/illustrations";
import Section from "@/components/ui/section";
import { clientSites, headings, type Lang } from "@/data";

const INTERVAL = 3500;
/** Tras usar el carrusel a mano, espera antes de volver a avanzar solo. */
const REST = 8000;

const controlClass =
  "flex h-11 w-11 items-center justify-center rounded-full bg-hero text-accent transition-colors hover:bg-brand hover:text-ink";

export default function Clients({ lang }: { lang: Lang }) {
  const t = headings[lang];
  const list = useRef<HTMLUListElement>(null);
  const restUntil = useRef(0);
  const [playing, setPlaying] = useState(true);

  // Avanza una tarjeta y, al llegar a un extremo, sigue por el otro.
  const move = useCallback((direction: 1 | -1) => {
    const ul = list.current;
    const card = ul?.firstElementChild as HTMLElement | null;
    if (!ul || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(ul).columnGap);
    const max = ul.scrollWidth - ul.clientWidth;
    let left = (Math.round(ul.scrollLeft / step) + direction) * step;
    if (direction === 1 && ul.scrollLeft >= max - 4) left = 0;
    if (direction === -1 && ul.scrollLeft <= 4) left = max;
    ul.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);

  // Solo corre con el carrusel a la vista y mientras nadie lo está usando.
  useEffect(() => {
    const ul = list.current;
    if (!ul || !playing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (!entry.isIntersecting) return;
        timer = setInterval(() => {
          if (document.hidden || Date.now() < restUntil.current || ul.matches(":hover, :focus-within")) return;
          move(1);
        }, INTERVAL);
      },
      { threshold: 0.4 },
    );
    observer.observe(ul);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [playing, move]);

  const rest = () => {
    restUntil.current = Date.now() + REST;
  };

  return (
    <Section id="clients" title={t.clientSites} illustration={<BrowserIllustration />}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-3xl pl-5 text-muted">{t.clientSitesNote}</p>
        <div className="flex gap-2">
          <button type="button" aria-label={t.previous} title={t.previous} onClick={() => { rest(); move(-1); }} className={controlClass}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" aria-label={playing ? t.pause : t.play} title={playing ? t.pause : t.play} onClick={() => setPlaying(!playing)} className={controlClass}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
          <button type="button" aria-label={t.next} title={t.next} onClick={() => { rest(); move(1); }} className={controlClass}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul ref={list} onPointerDown={rest} onWheel={rest} onTouchMove={rest} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-1">
        {clientSites.map(({ name, url, image, current }) => (
          <li key={name} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-[2rem] border border-line bg-page transition hover:-translate-y-1 hover:border-accent"
            >
              {/* Barra de navegador: evita que la esquina redondeada recorte los logos */}
              <span aria-hidden="true" className="flex h-8 items-center gap-1.5 bg-hero px-6">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                <span className="h-2.5 w-2.5 rounded-full bg-field" />
              </span>
              {image ? (
                <Image src={image} alt="" width={1280} height={800} sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw" className="block h-auto w-full" />
              ) : (
                <span aria-hidden="true" className="flex aspect-[8/5] items-center justify-center bg-hero text-accent">
                  <Building2 strokeWidth={1.5} className="a-bob h-20 w-20" />
                </span>
              )}
              <span className="flex items-center justify-between gap-3 px-5 py-4">
                <span className="min-w-0">
                  <span className="block text-lg font-bold">{name}</span>
                  {current && <span className="block text-sm font-semibold text-accent">{t.currentCompany}</span>}
                  <span className="block truncate text-sm text-muted">{new URL(url).hostname.replace("www.", "")}</span>
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-page transition-transform group-hover:scale-110">
                  <ArrowUpRight size={20} aria-hidden="true" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
