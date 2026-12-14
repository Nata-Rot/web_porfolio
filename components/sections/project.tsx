import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MountainIllustration } from "@/components/ui/illustrations";
import Section from "@/components/ui/section";
import { headings, project, type Lang } from "@/data";

export default function Project({ lang }: { lang: Lang }) {
  const t = headings[lang];
  const { name, url, image, text } = project;
  return (
    <Section id="project" title={t.project} illustration={<MountainIllustration />}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid overflow-hidden rounded-[2rem] border border-line bg-page transition hover:-translate-y-1 hover:border-accent lg:grid-cols-[3fr_2fr]"
      >
        <Image src={image} alt="" width={1280} height={800} sizes="(min-width: 1024px) 600px, 90vw" className="block h-full w-full object-cover object-left" />
        <span className="flex flex-col items-start justify-center gap-4 p-5 sm:p-8 lg:p-6">
          <span className="text-2xl font-extrabold md:text-3xl">{name}</span>
          <span className="leading-relaxed text-muted">{text[lang]}</span>
          <span className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-page">
            {t.visitSite}
            <ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </span>
      </a>
    </Section>
  );
}
