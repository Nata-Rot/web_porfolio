import React from "react";
import { BriefcaseBusiness, Building2, Code, Star } from "lucide-react";
import { stats, type Lang } from "@/data";

const icons = [BriefcaseBusiness, Star, Code, Building2];

/** Cifras clave. Flota sobre el borde inferior de la portada. */
export default function Stats({ lang }: { lang: Lang }) {
  return (
    <div className="wrap relative z-10 -mt-14 md:-mt-16">
      <ul className="float-shadow grid grid-cols-2 gap-x-4 gap-y-6 rounded-[2rem] bg-field p-6 md:rounded-[3rem] md:p-8 lg:grid-cols-4">
        {stats.map(({ value, plus, label }, index) => {
          const Icon = icons[index];
          return (
            <li key={label.en} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-hero text-accent">
                <Icon size={26} aria-hidden="true" />
              </span>
              <p>
                <span className="block text-4xl font-extrabold leading-none text-accent">
                  <span className="sr-only">{plus && "+"}{value}</span>
                  {/* El número sube desde cero con CSS (ver .count en globals.css) */}
                  <span aria-hidden="true">{plus && "+"}<span className="count" style={{ "--n": value } as React.CSSProperties} /></span>
                </span>
                <span className="mt-1 block text-sm font-semibold text-muted">{label[lang]}</span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
