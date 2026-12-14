import React from "react";
import { GraduationIllustration } from "@/components/ui/illustrations";
import Section from "@/components/ui/section";
import { headings, languages, schools, type Lang } from "@/data";

function Row({ children, detail }: { children: React.ReactNode; detail?: string }) {
  return (
    <li className="flex flex-wrap justify-between gap-x-4 rounded-[1.625rem] border border-line bg-page px-5 py-2.5 transition-colors hover:border-accent">
      {children}
      {detail && <span className="font-semibold text-accent">{detail}</span>}
    </li>
  );
}

export default function Education({ lang }: { lang: Lang }) {
  const t = headings[lang];
  return (
    <Section id="education" title={t.educationAndLanguages} illustration={<GraduationIllustration />}>
      <div className="grid gap-x-10 gap-y-7 lg:grid-cols-2">
        {schools.map((school) => (
          <div key={school.name}>
            <h3 className="mb-2.5 pl-5 text-lg font-bold">{school.name}</h3>
            <ul className="space-y-2.5">
              {school.degrees.map((degree) => (
                <Row key={degree.name.en} detail={degree.date?.[lang]}>{degree.name[lang]}</Row>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="mb-2.5 pl-5 text-lg font-bold">{t.languages}</h3>
          <ul className="space-y-2.5">
            {languages.map(({ name, level }) => (
              <Row key={name.en} detail={level[lang]}>{name[lang]}</Row>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
