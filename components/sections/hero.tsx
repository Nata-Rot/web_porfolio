import React from "react";
import Image from "next/image";
import { Cloud, CodeXml, Database, Download, MessageCircle } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { contact, pdfFile, profile, type Lang, type PaletteId } from "@/data";
import photo from "@/public/natali-pacheco.png";

const text = {
  es: {
    photo: "Foto de Natali Pacheco",
    contact: "Contáctame",
    download: "Descargar hoja de vida (PDF)",
  },
  en: {
    photo: "Photo of Natali Pacheco",
    contact: "Contact me",
    download: "Download resume (PDF)",
  },
};

const photoBubbles = [
  { icon: CodeXml, position: "left-0 top-4", delay: "0s" },
  { icon: Database, position: "-right-2 top-1/3", delay: "-1.3s" },
  { icon: Cloud, position: "bottom-0 left-6", delay: "-2.6s" },
];

interface HeroProps {
  lang: Lang;
  palette: PaletteId;
  openChat: () => void;
}

export default function Hero({ lang, palette, openChat }: HeroProps) {
  const t = text[lang];
  return (
    <section id="profile" className="relative -mt-16 overflow-hidden rounded-b-[2.5rem] bg-hero pt-16 md:rounded-b-[5rem]">
      <div aria-hidden="true" className="absolute inset-0">
        <span className="a-bob absolute left-[4%] top-[70%] h-24 w-24 rounded-full bg-brand opacity-30" />
        <span className="a-bob absolute left-[46%] top-[16%] h-12 w-12 rounded-full bg-brand opacity-40" style={{ animationDelay: "-1s" }} />
        <span className="a-bob absolute left-[58%] top-[78%] h-16 w-16 rounded-full bg-field opacity-40" style={{ animationDelay: "-2s" }} />
        <span className="a-bob absolute -right-10 top-[12%] h-40 w-40 rounded-full bg-field opacity-30" style={{ animationDelay: "-3s" }} />
      </div>
      <div className="wrap relative flex flex-col gap-10 pb-28 pt-14 md:flex-row-reverse md:items-center md:justify-between md:gap-16 md:pb-32 md:pt-20">
        {/* El marco y el tinte usan el color del tema; el centro queda sin tinte para no alterar el rostro */}
        <div className="relative w-44 shrink-0 md:w-64 lg:w-80">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="a-spin-slow absolute inset-0">
            <circle cx="50" cy="50" r="48.5" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1 5" className="stroke-accent" />
          </svg>
          <div className="relative m-[6%] overflow-hidden rounded-full border-8 border-brand">
            <Image src={photo} alt={t.photo} preload sizes="(min-width: 1024px) 320px, 256px" className="block h-auto w-full" />
            <div aria-hidden="true" className="photo-tint absolute inset-0" />
          </div>
          {photoBubbles.map(({ icon: Icon, position, delay }) => (
            <span
              key={position}
              aria-hidden="true"
              className={`a-bob float-shadow absolute flex h-11 w-11 items-center justify-center rounded-full bg-field text-accent md:h-14 md:w-14 ${position}`}
              style={{ animationDelay: delay }}
            >
              <Icon className="h-1/2 w-1/2" />
            </span>
          ))}
        </div>
        <div className="min-w-0">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl lg:text-7xl">{contact.name}</h1>
          <p className="mt-4 min-h-8 text-2xl font-bold text-accent md:min-h-9 md:text-3xl">
            <span className="sr-only motion-reduce:not-sr-only">{profile[lang].roles.join(" · ")}</span>
            {/* key: TypeAnimation no se actualiza al cambiar de idioma si no se vuelve a montar */}
            <span aria-hidden="true" className="motion-reduce:hidden">
              <TypeAnimation key={lang} sequence={profile[lang].roles.flatMap((role) => [role, 2000])} wrapper="span" speed={50} repeat={Infinity} />
            </span>
          </p>
          <p className="mt-6 max-w-2xl text-xl font-medium leading-relaxed">{profile[lang].summary[0]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`/cv/${palette}/${pdfFile[lang]}`}
              download={pdfFile[lang]}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-bold text-page transition-opacity hover:opacity-90"
            >
              <Download size={20} aria-hidden="true" />
              {t.download}
            </a>
            <button
              type="button"
              onClick={openChat}
              className="inline-flex items-center gap-2 rounded-full border border-accent px-5 py-3 font-bold transition-colors hover:bg-field"
            >
              <MessageCircle size={20} aria-hidden="true" />
              {t.contact}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
