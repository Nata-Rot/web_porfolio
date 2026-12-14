import React from "react";

interface FieldProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

/** Casilla de formulario redondeada: etiqueta arriba y valor dentro. Va dentro de un <dl>. */
export default function Field({ label, children, className = "" }: FieldProps) {
  return (
    <div className={`flex min-w-0 flex-col ${className}`}>
      <dt className="mb-1.5 pl-5 text-sm font-semibold text-accent">{label}</dt>
      <dd className="flex-1 break-words rounded-[1.625rem] border border-line bg-page px-5 py-3 leading-relaxed transition-colors hover:border-accent">
        {children}
      </dd>
    </div>
  );
}
