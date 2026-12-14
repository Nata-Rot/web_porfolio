import React from "react";

// Ilustraciones propias en SVG. Usan los colores del tema y las animaciones "a-*" de app/globals.css.

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="h-auto w-full overflow-visible">
      {children}
    </svg>
  );
}

export function IdCardIllustration() {
  return (
    <Svg>
      <g className="a-bob">
        <rect x="10" y="28" width="100" height="68" rx="18" className="fill-hero stroke-accent" strokeWidth="3" />
        <circle cx="38" cy="54" r="10" className="fill-brand" />
        <path d="M22 82a16 14 0 0 1 32 0z" className="fill-brand" />
        <rect x="64" y="46" width="34" height="7" rx="3.5" className="a-draw fill-accent" />
        <rect x="64" y="60" width="26" height="7" rx="3.5" className="a-draw fill-accent" style={delay(0.3)} />
        <rect x="64" y="74" width="31" height="7" rx="3.5" className="a-draw fill-accent" style={delay(0.6)} />
      </g>
      <g className="a-pop">
        <circle cx="104" cy="28" r="14" className="fill-accent" />
        <path d="m97.5 28.5 4.5 4.5 8.5-9" fill="none" className="stroke-page" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Svg>
  );
}

export function LaptopIllustration() {
  return (
    <Svg>
      <rect x="20" y="24" width="80" height="58" rx="12" className="fill-hero stroke-accent" strokeWidth="3" />
      <rect x="31" y="36" width="30" height="6" rx="3" className="a-draw fill-accent" />
      <rect x="39" y="47" width="44" height="6" rx="3" className="a-draw fill-brand" style={delay(0.4)} />
      <rect x="39" y="58" width="26" height="6" rx="3" className="a-draw fill-accent" style={delay(0.8)} />
      <rect x="31" y="69" width="18" height="6" rx="3" className="a-draw fill-brand" style={delay(1.2)} />
      <rect x="6" y="84" width="108" height="11" rx="5.5" className="fill-accent" />
      <g className="a-bob">
        <circle cx="99" cy="24" r="15" className="fill-brand" />
        <path d="m95 18-6 6 6 6m8-12 6 6-6 6" fill="none" className="stroke-page" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Svg>
  );
}

export function GearsIllustration() {
  // Los dientes son el trazo discontinuo de un círculo: 8 y 6 dientes exactos.
  return (
    <Svg>
      <g className="a-spin">
        <circle cx="48" cy="66" r="28" fill="none" className="stroke-accent" strokeWidth="13" strokeDasharray="10.996 10.996" />
        <circle cx="48" cy="66" r="26" className="fill-accent" />
        <circle cx="48" cy="66" r="11" className="fill-field" />
      </g>
      <g className="a-spin-reverse">
        <circle cx="91" cy="33" r="17" fill="none" className="stroke-brand" strokeWidth="11" strokeDasharray="8.901 8.901" />
        <circle cx="91" cy="33" r="16" className="fill-brand" />
        <circle cx="91" cy="33" r="7" className="fill-field" />
      </g>
    </Svg>
  );
}

export function GraduationIllustration() {
  return (
    <Svg>
      <rect x="22" y="84" width="76" height="13" rx="6.5" className="fill-brand" />
      <rect x="30" y="99" width="66" height="13" rx="6.5" className="fill-hero stroke-accent" strokeWidth="2" />
      <g className="a-bob">
        <path d="M34 48v18c0 14 52 14 52 0V48z" className="fill-accent" />
        <path d="M56 21q4-2 8 0l44 18q5 2 0 4L64 61q-4 2-8 0L12 43q-5-2 0-4z" className="fill-hero stroke-accent" strokeWidth="3" strokeLinejoin="round" />
        <g className="a-swing">
          <path d="M102 42v22" className="stroke-accent" strokeWidth="3" strokeLinecap="round" />
          <circle cx="102" cy="69" r="6" className="fill-brand" />
        </g>
      </g>
    </Svg>
  );
}

export function PlaneIllustration() {
  return (
    <Svg>
      <path d="M6 104c22 8 40-2 34-16s-24-4-14 8 30 4 40-12" fill="none" className="a-trail stroke-accent" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" />
      <g className="a-fly">
        <path d="M110 14 44 48l20 10z" className="fill-field stroke-accent" strokeWidth="3" strokeLinejoin="round" />
        <path d="M110 14 64 58l26 18z" className="fill-brand stroke-accent" strokeWidth="3" strokeLinejoin="round" />
        <path d="M64 58v22l11-14" className="fill-accent stroke-accent" strokeWidth="3" strokeLinejoin="round" />
      </g>
    </Svg>
  );
}

export function RobotIllustration() {
  return (
    <Svg>
      <path d="M60 30V14" className="stroke-accent" strokeWidth="6" strokeLinecap="round" />
      <circle cx="60" cy="12" r="8" className="a-pop fill-brand" />
      <rect x="2" y="54" width="14" height="28" rx="7" className="fill-brand" />
      <rect x="104" y="54" width="14" height="28" rx="7" className="fill-brand" />
      <rect x="12" y="28" width="96" height="80" rx="34" className="fill-accent" />
      <rect x="24" y="44" width="72" height="46" rx="23" className="fill-field" />
      <g className="a-blink fill-accent">
        <circle cx="45" cy="63" r="7" />
        <circle cx="75" cy="63" r="7" />
      </g>
      <path d="M50 77q10 8 20 0" fill="none" className="stroke-accent" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  );
}

export function BrowserIllustration() {
  return (
    <Svg>
      <rect x="10" y="22" width="100" height="78" rx="16" className="fill-hero stroke-accent" strokeWidth="3" />
      <path d="M10 42h100" className="stroke-accent" strokeWidth="3" />
      <circle cx="23" cy="32" r="3.5" className="fill-accent" />
      <circle cx="34" cy="32" r="3.5" className="fill-brand" />
      <rect x="22" y="53" width="34" height="34" rx="10" className="fill-brand" />
      <rect x="64" y="55" width="34" height="7" rx="3.5" className="a-draw fill-accent" />
      <rect x="64" y="68" width="24" height="7" rx="3.5" className="a-draw fill-accent" style={delay(0.4)} />
      <path d="m88 74 22 10-10 4-4 10z" className="a-fly fill-accent stroke-field" strokeWidth="3" strokeLinejoin="round" />
    </Svg>
  );
}

export function MountainIllustration() {
  return (
    <Svg>
      <circle cx="92" cy="28" r="13" className="a-pop fill-brand" />
      <path d="M8 102 48 34q5-7 10 0l40 68z" className="fill-hero stroke-accent" strokeWidth="3" strokeLinejoin="round" />
      <path d="m37 53 16-26 16 26-8 7-8-7-8 7z" className="fill-accent" />
      <path d="M58 102 82 66q4-5 8 0l24 36z" className="fill-brand stroke-accent" strokeWidth="3" strokeLinejoin="round" />
      <g className="a-bob">
        <path d="M53 28V6" className="stroke-accent" strokeWidth="3" strokeLinecap="round" />
        <path d="m54 6 18 6-18 7z" className="fill-accent" />
      </g>
    </Svg>
  );
}

// Las cinco siguientes van sobre fondo "hero", por eso usan "field" para las piezas claras.

export function StackIllustration() {
  return (
    <Svg>
      <g className="a-bob">
        <rect x="14" y="10" width="92" height="62" rx="14" className="fill-field stroke-accent" strokeWidth="3" />
        <path d="M14 27h92" className="stroke-accent" strokeWidth="3" />
        <circle cx="26" cy="19" r="3" className="fill-accent" />
        <circle cx="36" cy="19" r="3" className="fill-brand" />
        <path d="m42 40-9 9 9 9M78 40l9 9-9 9M64 37l-8 24" fill="none" className="stroke-accent" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g>
        <rect x="26" y="82" width="68" height="15" rx="7.5" className="fill-accent" />
        <rect x="26" y="100" width="68" height="15" rx="7.5" className="fill-brand" />
        <circle cx="37" cy="89.5" r="3" className="a-blink fill-field" />
        <circle cx="37" cy="107.5" r="3" className="a-blink fill-field" style={delay(-1.5)} />
        <path d="M50 89.5h32M50 107.5h32" className="stroke-field" strokeWidth="3" strokeLinecap="round" />
      </g>
    </Svg>
  );
}

export function SecurityIllustration() {
  return (
    <Svg>
      <g className="a-bob">
        <path d="M60 8 102 23v33c0 27-18 45-42 56-24-11-42-29-42-56V23z" className="fill-field stroke-accent" strokeWidth="3" strokeLinejoin="round" />
        <path d="M46 56V44a14 14 0 0 1 28 0v12" fill="none" className="stroke-accent" strokeWidth="6" strokeLinecap="round" />
        <rect x="37" y="54" width="46" height="34" rx="10" className="fill-accent" />
        <circle cx="60" cy="68" r="5" className="fill-field" />
        <path d="M60 70v9" className="stroke-field" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="a-pop">
        <circle cx="99" cy="91" r="14" className="fill-brand" />
        <path d="m92.5 91.5 4.5 4.5 8.5-9" fill="none" className="stroke-page" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Svg>
  );
}

export function ApiIllustration() {
  return (
    <Svg>
      <path d="M60 60 22 24M60 60l38-36M60 60 22 98M60 60l38 38" fill="none" className="a-trail stroke-accent" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" />
      <circle cx="22" cy="24" r="14" className="a-pop fill-field stroke-accent" strokeWidth="3" />
      <circle cx="98" cy="24" r="14" className="a-pop fill-brand" style={delay(-0.8)} />
      <circle cx="22" cy="98" r="14" className="a-pop fill-brand" style={delay(-1.6)} />
      <circle cx="98" cy="98" r="14" className="a-pop fill-field stroke-accent" strokeWidth="3" style={delay(-2.3)} />
      <circle cx="60" cy="60" r="25" className="fill-accent" />
      <text x="60" y="66" textAnchor="middle" fontSize="17" fontWeight="800" className="fill-page">API</text>
    </Svg>
  );
}

export function AutomationIllustration() {
  return (
    <Svg>
      <g className="a-spin">
        <circle cx="60" cy="60" r="44" fill="none" className="stroke-brand" strokeWidth="14" strokeDasharray="17.279 17.279" />
        <circle cx="60" cy="60" r="43" className="fill-brand" />
      </g>
      <rect x="32" y="32" width="56" height="56" rx="16" className="fill-field stroke-accent" strokeWidth="3" />
      <text x="60" y="68" textAnchor="middle" fontSize="23" fontWeight="800" className="fill-accent">AI</text>
      <path d="M44 32v-9M60 32v-9M76 32v-9M44 97v-9M60 97v-9M76 97v-9M32 44h-9M32 60h-9M32 76h-9M97 44h-9M97 60h-9M97 76h-9" className="stroke-accent" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  );
}

export function CloudIllustration() {
  return (
    <Svg>
      <g className="a-bob">
        <path d="M34 62a19 19 0 0 1 0-38 27 27 0 0 1 51-3 21 21 0 0 1 2 41z" className="fill-field stroke-accent" strokeWidth="3" strokeLinejoin="round" />
        <path d="M60 52V34m-8 8 8-8 8 8" fill="none" className="stroke-accent" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M60 68v12" className="a-trail stroke-accent" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" />
      <path d="M32 88v16c0 12 56 12 56 0V88z" className="fill-accent" />
      <ellipse cx="60" cy="88" rx="28" ry="8" className="fill-brand" />
      <path d="M32 98c0 10 56 10 56 0" fill="none" className="stroke-page" strokeWidth="2.5" />
    </Svg>
  );
}
