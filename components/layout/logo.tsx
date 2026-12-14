import React from "react";

/** Monograma "NP" entre corchetes de código. Toma los colores del tema. */
export default function Logo() {
  return (
    <svg viewBox="0 0 92 44" aria-hidden="true" className="h-11 w-auto" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect width="92" height="44" rx="22" className="fill-accent" />
      <g className="stroke-page" opacity="0.65" strokeWidth="3.5">
        <path d="m20 15-7 7 7 7" />
        <path d="m72 15 7 7-7 7" />
      </g>
      <g className="stroke-page" strokeWidth="4">
        <path d="M29 30V14l13 16V14" />
        <path d="M51 30V14h6a5.5 5.5 0 0 1 0 11h-6" />
      </g>
    </svg>
  );
}
