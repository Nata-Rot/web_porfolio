# Portafolio de Natali Pacheco

Portafolio web bilingüe (español e inglés) con temas de color y hoja de vida descargable en PDF.
Hecho con Next.js, React, TypeScript y Tailwind CSS.

## Uso

```bash
npm install
npm run dev     # desarrollo en http://localhost:3000
npm run build   # compila la página y genera los PDF
npm run start   # sirve la versión compilada
npm run lint    # revisa el código
```

## Estructura

```text
app/                    Rutas: la página y los PDF (/cv/[color]/[archivo])
components/
  layout/               Menú, logo, chat, selector de color y burbuja de scroll
  sections/             Una por sección de la página, de hero a contact
  ui/                   Piezas reutilizables: tarjeta, casilla e ilustraciones
  pdf/                  Diseño de la hoja de vida en PDF
data/                   Todo el contenido, en los dos idiomas
lib/                    Funciones de apoyo: fechas y almacenamiento
public/clientes/        Capturas de los sitios web (1280 × 800)
```

## Cambiar el contenido

La web y los PDF leen los mismos datos, así que cada cosa se edita una sola vez.

| Para cambiar | Archivo |
| --- | --- |
| Contacto, roles y perfil | `data/profile.ts` |
| Empleos | `data/jobs.ts` |
| Empresas y clientes | `data/clients.ts` |
| Cifras y tarjetas "Cómo te ayudo" | `data/services.ts` |
| Otras habilidades | `data/skills.ts` |
| Estudios e idiomas | `data/education.ts` |
| Títulos y etiquetas | `data/labels.ts` |
| Colores | `data/palettes.ts` y `app/globals.css` |
