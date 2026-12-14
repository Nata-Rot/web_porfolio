"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Linkedin, Mail, MessageCircle, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { RobotIllustration } from "@/components/ui/illustrations";
import { contact, type Lang } from "@/data";

type Channel = "whatsapp" | "email" | "linkedin";

// El chat no envía nada por sí mismo: abre cada aplicación con el mensaje ya escrito.
const text = {
  es: {
    open: "Abrir chat",
    close: "Cerrar chat",
    title: "Asistente virtual",
    hello: "¡Hola! Soy el asistente de este portafolio. Escribe tu mensaje y elige por dónde quieres enviarlo.",
    topicsLabel: "¿Sobre qué quieres hablar?",
    topics: [
      ["Oferta laboral", "Hola Natali, vi tu portafolio y me gustaría hablarte de una oferta laboral."],
      ["Proyecto", "Hola Natali, vi tu portafolio y me gustaría contarte sobre un proyecto."],
      ["Otra consulta", "Hola Natali, vi tu portafolio y tengo una consulta: "],
    ],
    placeholder: "Escribe tu mensaje",
    fallback: "Hola Natali, vi tu portafolio y me gustaría hablar contigo.",
    subject: "Contacto desde tu portafolio",
    sendBy: "Enviar por",
    email: "Correo",
    copy: "Copiar correo",
    copied: "Correo copiado",
    reply: {
      whatsapp: "Abrí WhatsApp con tu mensaje listo. Solo falta que pulses enviar allí.",
      email: "Abrí tu aplicación de correo con el mensaje listo. Si no se abrió, copia la dirección y escríbele directamente.",
      linkedin: "Abrí LinkedIn y copié tu mensaje. Pégalo en el chat de su perfil.",
    },
  },
  en: {
    open: "Open chat",
    close: "Close chat",
    title: "Virtual assistant",
    hello: "Hi! I'm this portfolio's assistant. Write your message and choose how you want to send it.",
    topicsLabel: "What would you like to talk about?",
    topics: [
      ["Job offer", "Hi Natali, I saw your portfolio and would like to talk to you about a job offer."],
      ["Project", "Hi Natali, I saw your portfolio and would like to tell you about a project."],
      ["Something else", "Hi Natali, I saw your portfolio and have a question: "],
    ],
    placeholder: "Write your message",
    fallback: "Hi Natali, I saw your portfolio and would like to talk to you.",
    subject: "Contact from your portfolio",
    sendBy: "Send by",
    email: "Email",
    copy: "Copy email address",
    copied: "Address copied",
    reply: {
      whatsapp: "I opened WhatsApp with your message ready. You just need to press send there.",
      email: "I opened your email app with the message ready. If it didn't open, copy the address and write directly.",
      linkedin: "I opened LinkedIn and copied your message. Paste it into a chat from the profile.",
    },
  },
};

interface ChatProps {
  lang: Lang;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const channelClass =
  "flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 font-bold text-page transition-opacity hover:opacity-90";

export default function Chat({ lang, open, setOpen }: ChatProps) {
  const t = text[lang];
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<{ message: string; channel: Channel }[]>([]);
  const [copied, setCopied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [sent]);

  const close = () => {
    setOpen(false);
    bubble.current?.focus();
  };

  const message = draft.trim() || t.fallback;

  const onSend = (channel: Channel) => {
    // Se espera a que el navegador siga el enlace antes de vaciar el mensaje.
    setTimeout(() => {
      setSent((previous) => [...previous, { message, channel }]);
      setDraft("");
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <>
      <button
        ref={bubble}
        type="button"
        aria-label={open ? t.close : t.open}
        title={open ? t.close : t.open}
        aria-expanded={open}
        aria-controls="chat"
        onClick={() => (open ? close() : setOpen(true))}
        className="float-shadow fixed bottom-24 right-4 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-page transition-transform hover:scale-105 xl:bottom-6"
      >
        {open ? <X size={28} aria-hidden="true" /> : <MessageCircle size={30} aria-hidden="true" className="a-pop" />}
      </button>

      <div
        ref={panel}
        id="chat"
        role="dialog"
        aria-label={t.title}
        tabIndex={-1}
        hidden={!open}
        onKeyDown={(event) => event.key === "Escape" && close()}
        className="float-shadow fixed inset-x-3 bottom-3 z-50 overflow-hidden rounded-[2rem] bg-field outline-none sm:inset-x-auto sm:bottom-44 sm:right-4 sm:w-96 xl:bottom-28"
      >
        <div className="flex max-h-[calc(100dvh-6.5rem)] flex-col sm:max-h-[min(36rem,calc(100dvh-12rem))]">
          <div className="flex items-center gap-3 bg-hero px-5 py-3">
            <div className="w-12 shrink-0">
              <RobotIllustration />
            </div>
            <p className="flex-1 text-lg font-extrabold">{t.title}</p>
            <button type="button" aria-label={t.close} onClick={close} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-field">
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div ref={log} aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
            <p className="mr-8 rounded-3xl rounded-bl-md bg-surface px-4 py-3">{t.hello}</p>
            {sent.map((item, index) => (
              <div key={index} className="space-y-3">
                <p className="ml-8 break-words rounded-3xl rounded-br-md bg-accent px-4 py-3 text-page">{item.message}</p>
                <div className="mr-8 rounded-3xl rounded-bl-md bg-surface px-4 py-3">
                  {t.reply[item.channel]}
                  {item.channel === "email" && (
                    <button type="button" onClick={copyEmail} className="mt-2 flex min-h-11 items-center gap-2 font-bold text-accent">
                      {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                      {copied ? t.copied : t.copy}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-line p-4">
            <div role="group" aria-label={t.topicsLabel} className="flex flex-wrap gap-2">
              {t.topics.map(([label, template]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setDraft(template);
                    input.current?.focus();
                  }}
                  className="min-h-10 rounded-full border border-line px-3.5 text-sm font-semibold text-accent transition-colors hover:border-accent"
                >
                  {label}
                </button>
              ))}
            </div>
            <textarea
              ref={input}
              rows={3}
              aria-label={t.placeholder}
              placeholder={t.placeholder}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="mt-3 block w-full resize-none rounded-3xl border border-line bg-page px-4 py-3 text-base placeholder:text-muted"
            />
            <p className="mb-2 mt-3 pl-1 text-sm font-semibold text-muted">{t.sendBy}</p>
            <div className="flex flex-wrap gap-2">
              <a href={`${contact.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={() => onSend("whatsapp")} className={channelClass}>
                <FaWhatsapp size={20} aria-hidden="true" />
                WhatsApp
              </a>
              <a href={`mailto:${contact.email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(message)}`} onClick={() => onSend("email")} className={channelClass}>
                <Mail size={20} aria-hidden="true" />
                {t.email}
              </a>
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    // LinkedIn no permite abrir un chat con el texto ya escrito
                    navigator.clipboard?.writeText(message).catch(() => {});
                    onSend("linkedin");
                  }}
                  className={channelClass}
                >
                  <Linkedin size={20} aria-hidden="true" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
