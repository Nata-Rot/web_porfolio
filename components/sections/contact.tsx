import React from "react";
import { Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PlaneIllustration } from "@/components/ui/illustrations";
import { contact, headings, type Lang } from "@/data";

const contactText = {
  es: { email: "Correo", location: "Ubicación" },
  en: { email: "Email", location: "Location" },
};

export default function Contact({ lang, openChat }: { lang: Lang; openChat: () => void }) {
  const t = contactText[lang];
  const items = [
    { icon: Phone, label: "WhatsApp", value: contact.phone, href: contact.whatsapp },
    { icon: Mail, label: t.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: Github, label: "GitHub", value: contact.github, href: `https://${contact.github}` },
    ...(contact.linkedin ? [{ icon: Linkedin, label: "LinkedIn", value: contact.linkedin.replace(/^https?:\/\/(www\.)?|\/$/g, ""), href: contact.linkedin }] : []),
    { icon: MapPin, label: t.location, value: contact.location },
  ];

  return (
    <footer id="contact" className="rounded-t-[2.5rem] bg-hero md:rounded-t-[5rem]">
      <div className="wrap flex flex-col items-center gap-6 pt-14 text-center md:flex-row md:gap-12 md:pt-16 md:text-left">
        <div className="w-36 shrink-0 md:w-48">
          <PlaneIllustration />
        </div>
        <div>
          <p className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">{headings[lang].ctaTitle}</p>
          <p className="mt-3 text-lg text-muted">{headings[lang].ctaText}</p>
          <button
            type="button"
            onClick={openChat}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-lg font-bold text-page transition hover:-translate-y-0.5 hover:opacity-90"
          >
            <MessageCircle size={22} aria-hidden="true" />
            {headings[lang].ctaButton}
          </button>
        </div>
      </div>
      <div className="wrap grid gap-8 pb-28 pt-12 md:grid-cols-[14rem_1fr] md:gap-12 md:pt-14 xl:pb-16">
        <h2 className="text-3xl font-extrabold tracking-tight">{headings[lang].contact}</h2>
        <ul className="grid gap-8 sm:grid-cols-2">
          {items.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex min-w-0 items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-field text-accent">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted">{label}</p>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="break-words text-lg font-semibold underline decoration-brand underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-lg font-semibold">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
