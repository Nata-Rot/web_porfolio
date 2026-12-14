import React from "react";
import type { IconType } from "react-icons";
import { FaCode, FaCogs, FaInfinity, FaPhp, FaProjectDiagram, FaServer, FaShieldAlt, FaUserLock } from "react-icons/fa";
import { SiAzuredevops, SiMysql, SiNextdotjs, SiPostgresql, SiPostman, SiPowerapps, SiPowerautomate, SiSwagger, SiTailwindcss, SiTypescript, SiVisualbasic, SiVisualstudio } from "react-icons/si";
import { GearsIllustration } from "@/components/ui/illustrations";
import Section from "@/components/ui/section";
import { headings, skillGroups, type Lang } from "@/data";

// Por nombre en inglés; si falta uno se usa un icono genérico.
const icons: Record<string, IconType> = {
  PHP: FaPhp,
  "Visual Basic": SiVisualbasic,
  TypeScript: SiTypescript,
  "Next.js": SiNextdotjs,
  Tailwind: SiTailwindcss,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  "Access authentication": FaUserLock,
  "Software security": FaShieldAlt,
  n8n: FaProjectDiagram,
  Make: FaCogs,
  "Azure and AWS servers": FaServer,
  "Azure DevOps Server": SiAzuredevops,
  "Power Automate": SiPowerautomate,
  "Power Apps": SiPowerapps,
  "CI/CD": FaInfinity,
  "Visual Studio": SiVisualstudio,
  Postman: SiPostman,
  Swagger: SiSwagger,
};

export default function Skills({ lang }: { lang: Lang }) {
  return (
    <Section id="skills" illustration={<GearsIllustration />} title={headings[lang].skills}>
      <div className="flex flex-wrap gap-x-10 gap-y-5">
        {skillGroups.map((group) => (
          <div key={group.title.en}>
            <h3 className="mb-1.5 pl-5 text-sm font-semibold text-accent">{group.title[lang]}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => {
                const Icon = icons[skill.en] ?? FaCode;
                return (
                  <li key={skill.en} className="flex items-center gap-2 rounded-full border border-line bg-page px-4 py-2.5 font-semibold transition-transform hover:-translate-y-1">
                    <Icon size={18} aria-hidden="true" className="shrink-0 text-accent" />
                    {skill[lang]}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
