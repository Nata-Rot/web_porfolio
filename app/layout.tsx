import React from "react";
import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({ subsets: ["latin"] });

const title = "Natali Pacheco | Desarrolladora Full Stack";
const description =
  "Portafolio de Natali Pacheco, desarrolladora Full Stack en Bogotá, Colombia: .NET, C#, Angular, React, SQL Server y Azure.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "profile", locale: "es_CO" },
};

// Se ejecuta antes de pintar la página para evitar un destello del tema equivocado.
const themeScript = `try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark");var p=localStorage.getItem("palette");if(p)document.documentElement.dataset.palette=p}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={urbanist.className}>{children}</body>
    </html>
  );
}
