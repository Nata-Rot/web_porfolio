import { renderToBuffer } from "@react-pdf/renderer";
import CvDocument from "@/components/pdf/cv-document";
import { palettes, pdfFile } from "@/data";

// Los PDF (uno por idioma y color) se generan una sola vez, al compilar.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return palettes.flatMap(({ id }) => Object.values(pdfFile).map((file) => ({ palette: id, file })));
}

export async function GET(_request: Request, { params }: { params: Promise<{ palette: string; file: string }> }) {
  const { palette, file } = await params;
  // Llamada directa y no <CvDocument />: renderToBuffer espera un elemento <Document>.
  const pdf = await renderToBuffer(
    CvDocument({
      lang: file === pdfFile.en ? "en" : "es",
      palette: palettes.find(({ id }) => id === palette) ?? palettes[0],
    }),
  );
  return new Response(new Uint8Array(pdf), { headers: { "Content-Type": "application/pdf" } });
}
