import React from "react";
import { ApiIllustration, AutomationIllustration, CloudIllustration, IdCardIllustration, SecurityIllustration, StackIllustration } from "@/components/ui/illustrations";
import Section from "@/components/ui/section";
import { headings, services, type Lang } from "@/data";

// Mismo orden que `services`.
const illustrations = [StackIllustration, SecurityIllustration, ApiIllustration, AutomationIllustration, CloudIllustration];

export default function Services({ lang }: { lang: Lang }) {
  return (
    <Section id="about" title={headings[lang].services} illustration={<IdCardIllustration />}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {services.map(({ title, text }, index) => {
          const Illustration = illustrations[index];
          return (
            <li key={title.en} className="flex overflow-hidden sm:last:col-span-2 lg:col-span-2 lg:[&:nth-child(n+4)]:col-span-3 rounded-[2rem] border border-line bg-page transition hover:-translate-y-1.5 sm:block hover:border-accent">
              <div className="flex w-28 shrink-0 items-center justify-center bg-hero p-4 sm:w-auto sm:py-6">
                <div className="w-full sm:w-32">
                  <Illustration />
                </div>
              </div>
              <div className="min-w-0 p-4 sm:p-5">
                <h3 className="text-xl font-bold">{title[lang]}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text[lang]}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
