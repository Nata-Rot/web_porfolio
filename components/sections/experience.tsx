"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Bot, ChevronDown, Landmark, Linkedin, Palette, Rocket } from "lucide-react";
import Field from "@/components/ui/field";
import { LaptopIllustration } from "@/components/ui/illustrations";
import Section from "@/components/ui/section";
import { contact, headings, jobs, type Lang } from "@/data";
import { formatDuration, formatPeriod } from "@/lib/dates";

/** En el mismo orden que jobs: finanzas, diseño web, automatización e inicio de carrera */
const icons = [Landmark, Palette, Bot, Rocket];

export default function Experience({ lang }: { lang: Lang }) {
  const t = headings[lang];
  // La página se genera al publicar: la duración del empleo actual se calcula al visitarla.
  const [today, setToday] = useState<string>();
  useEffect(() => {
    const now = new Date();
    setToday(`${now.getFullYear()}-${now.getMonth() + 1}`);
  }, []);

  return (
    <Section id="experience" title={t.experience} illustration={<LaptopIllustration />}>
      <ol className="space-y-4">
        {jobs.map((job, index) => {
          const end = job.end ?? today;
          const Icon = icons[index] ?? Rocket;
          return (
            <li key={job.start}>
              {/* El empleo actual empieza abierto; los demás se despliegan al pulsarlos */}
              <details open={index === 0} className="group rounded-[2rem] border border-line bg-page open:border-brand">
                <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[2rem] px-5 py-4 transition-colors hover:bg-surface sm:px-7 [&::-webkit-details-marker]:hidden">
                  <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-page sm:flex">
                    <Icon size={26} aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-6">
                    <div>
                      <h3 className="text-xl font-bold">{job.role}</h3>
                      <p className="font-bold text-accent">{job.company}</p>
                    </div>
                    <p className="text-sm text-muted md:text-right">
                      <span className="block text-base font-semibold text-ink">{formatPeriod(job, lang)}</span>
                      {end && formatDuration(job.start, end, lang)}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-hero text-accent transition-transform group-open:rotate-180">
                    <ChevronDown size={22} aria-hidden="true" />
                  </span>
                </summary>

                <div className="px-5 pb-6 pt-1 sm:px-7">
                  <p className="text-muted">
                    {job.mode[lang]} · {job.location}
                  </p>
                  <ul className="mt-4 list-disc gap-x-12 pl-5 leading-relaxed marker:text-accent lg:columns-2">
                    {job.tasks[lang].map((task) => (
                      <li key={task} className="mb-2 break-inside-avoid">{task}</li>
                    ))}
                  </ul>
                  <dl className="mt-4 grid gap-4">
                    {job.clients && (
                      <Field label={t.clients}>
                        {job.clients.join(", ")}, {t.others}
                      </Field>
                    )}
                    <Field label={t.stack}>{job.stack[lang]}</Field>
                  </dl>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
      {contact.linkedin && (
        <div className="mt-6 flex justify-center">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-page transition hover:-translate-y-0.5 hover:opacity-90"
          >
            <Linkedin size={20} aria-hidden="true" className="shrink-0" />
            {t.moreExperience}
            <ArrowUpRight size={20} aria-hidden="true" className="shrink-0" />
          </a>
        </div>
      )}
    </Section>
  );
}
