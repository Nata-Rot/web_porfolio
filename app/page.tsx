"use client";

import { useEffect, useState } from "react";
import Chat from "@/components/layout/chat";
import Navbar from "@/components/layout/navbar";
import ScrollBubble from "@/components/layout/scroll-bubble";
import ThemePicker from "@/components/layout/theme-picker";
import Clients from "@/components/sections/clients";
import Contact from "@/components/sections/contact";
import Education from "@/components/sections/education";
import Experience from "@/components/sections/experience";
import Hero from "@/components/sections/hero";
import Project from "@/components/sections/project";
import Services from "@/components/sections/services";
import Skills from "@/components/sections/skills";
import Stats from "@/components/sections/stats";
import type { Lang, PaletteId } from "@/data";
import { save } from "@/lib/storage";

export default function Home() {
  const [lang, setLang] = useState<Lang>("es");
  const [palette, setPalette] = useState<PaletteId>("lavender");

  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    try {
      // Sin elección previa, se usa el idioma del navegador.
      const saved = localStorage.getItem("lang");
      if (saved ? saved === "en" : !navigator.language.startsWith("es")) setLang("en");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    const next = lang === "es" ? "en" : "es";
    setLang(next);
    save("lang", next);
  };

  return (
    <>
      <Navbar lang={lang} toggleLang={toggleLang} />
      <main className="pb-14 md:pb-20">
        <Hero lang={lang} palette={palette} openChat={() => setChatOpen(true)} />
        <Stats lang={lang} />
        <Services lang={lang} />
        <Experience lang={lang} />
        <Project lang={lang} />
        <Clients lang={lang} />
        <Skills lang={lang} />
        <Education lang={lang} />
      </main>
      <Contact lang={lang} openChat={() => setChatOpen(true)} />
      <Chat lang={lang} open={chatOpen} setOpen={setChatOpen} />
      <ScrollBubble lang={lang} />
      <ThemePicker lang={lang} palette={palette} setPalette={setPalette} />
    </>
  );
}
