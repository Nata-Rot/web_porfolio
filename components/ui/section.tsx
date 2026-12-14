import React from "react";

interface SectionProps {
  id: string;
  title: string;
  illustration: React.ReactNode;
  children: React.ReactNode;
}

/** Tarjeta flotante: el título y la ilustración sobresalen por el borde superior. */
export default function Section({ id, title, illustration, children }: SectionProps) {
  return (
    <section id={id} className="wrap pt-16 md:pt-20">
      <div className="reveal float-shadow relative rounded-[2rem] bg-field px-4 pb-6 pt-14 sm:px-8 md:rounded-[3rem] md:px-12 md:pb-10 md:pt-16">
        <h2 className="absolute -top-6 left-4 rounded-full bg-accent px-5 py-2.5 text-lg font-extrabold sm:px-6 sm:text-xl text-page sm:left-8 md:left-12 md:text-2xl">
          {title}
        </h2>
        <div className="absolute -top-10 right-5 hidden w-20 min-[390px]:block sm:right-8 md:-top-14 md:right-12 md:w-32">{illustration}</div>
        {children}
      </div>
    </section>
  );
}
