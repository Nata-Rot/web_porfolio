import { readFileSync } from "node:fs";
import path from "node:path";
import React from "react";
import { Document, Font, Image, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { contact, headings, jobs, languages, profile, project, schools, skillGroups, type Lang, type Palette } from "@/data";
import { formatPeriod } from "@/lib/dates";

// No partir palabras con guion: los lectores automáticos de hojas de vida las leerían mal.
Font.registerHyphenationCallback((word) => [word]);

// Se pasa el contenido y no la ruta: react-pdf no carga rutas de Windows ("C:\\...").
const photo = { data: readFileSync(path.join(process.cwd(), "public", "natali-pacheco.png")), format: "png" as const };

// Formato de formulario: cada bloque es una ficha redondeada con su título en una etiqueta.
function createStyles({ pastel, line, accent, ink }: Palette) {
  const bold = "Helvetica-Bold";
  return StyleSheet.create({
    page: { paddingVertical: 24, paddingHorizontal: 36, fontFamily: "Helvetica", fontSize: 9, lineHeight: 1.35, color: ink },
    header: { flexDirection: "row", alignItems: "center", gap: 16, backgroundColor: pastel, borderRadius: 30, paddingVertical: 10, paddingHorizontal: 22 },
    photo: { width: 62, height: 62, borderRadius: 31 },
    name: { fontFamily: bold, fontSize: 24, lineHeight: 1.15 },
    role: { fontFamily: bold, fontSize: 9.5, color: accent, marginTop: 3 },
    heading: { fontFamily: bold, fontSize: 11, backgroundColor: pastel, borderRadius: 11, paddingVertical: 3.5, paddingHorizontal: 12, marginTop: 7, marginBottom: 4, alignSelf: "flex-start" },
    card: { borderWidth: 1, borderColor: line, borderRadius: 12, paddingVertical: 6, paddingHorizontal: 12, marginBottom: 5 },
    row: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
    tableRow: { flexDirection: "row", gap: 12, marginVertical: 1.5 },
    cell: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
    label: { fontFamily: bold, fontSize: 7.5, color: accent },
    jobTitle: { fontFamily: bold, fontSize: 11 },
    accent: { fontFamily: bold, color: accent },
    right: { alignItems: "flex-end" },
    bold: { fontFamily: bold },
    link: { color: ink, textDecoration: "none" },
    paragraph: { marginVertical: 1.5 },
    tasks: { marginVertical: 3 },
    bullet: { flexDirection: "row", marginTop: 1 },
    dot: { width: 9, color: accent },
    flex: { flex: 1 },
  });
}

export default function CvDocument({ lang, palette }: { lang: Lang; palette: Palette }) {
  const t = headings[lang];
  const s = createStyles(palette);

  // Función y no componente: la ruta llama a CvDocument directamente para obtener el <Document>.
  const field = (label: string, value: string, href?: string, grow = 1) => (
    <View style={[s.cell, { flexGrow: grow }]}>
      <Text style={s.label}>{label}</Text>
      {href ? <Link src={href} style={s.link}>{value}</Link> : <Text>{value}</Text>}
    </View>
  );

  return (
    <Document title={`${contact.name} - ${profile[lang].roles[0]}`} author={contact.name} language={lang}>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          {/* En inglés va sin foto: en EE. UU. y Reino Unido se prefiere no incluirla */}
          {/* eslint-disable-next-line jsx-a11y/alt-text -- Image de react-pdf no admite alt */}
          {lang === "es" && <Image src={photo} style={s.photo} />}
          <View style={s.flex}>
            <Text style={s.name}>{contact.name}</Text>
            <Text style={s.role}>{profile[lang].roles.join(" · ")}</Text>
          </View>
        </View>

        <Text style={s.heading}>{t.personal}</Text>
        <View style={s.card}>
          <View style={s.tableRow}>
            {field(t.phone, contact.phone, contact.whatsapp)}
            {field(t.email, contact.email, `mailto:${contact.email}`)}
            {field(t.location, contact.location)}
          </View>
          <View style={s.tableRow}>
            {field("GitHub", contact.github, `https://${contact.github}`)}
            {field("LinkedIn", contact.linkedin.replace(/^https?:\/\/(www\.)?|\/$/g, ""), contact.linkedin, 2.1)}
          </View>
        </View>

        <Text style={s.heading}>{t.summary}</Text>
        <View style={s.card}>
          {profile[lang].summary.map((paragraph) => (
            <Text key={paragraph} style={s.paragraph}>{paragraph}</Text>
          ))}
        </View>

        {jobs.map((job, index) => (
          <View key={job.start} wrap={false}>
            {index === 0 && <Text style={s.heading}>{t.experience}</Text>}
            <View style={s.card}>
              <View style={s.row}>
                <View>
                  <Text style={s.jobTitle}>{job.role}</Text>
                  <Text style={s.accent}>{job.company}</Text>
                </View>
                <View style={s.right}>
                  <Text style={s.bold}>{formatPeriod(job, lang)}</Text>
                  <Text>{`${job.mode[lang]} · ${job.location}`}</Text>
                </View>
              </View>
              <View style={s.tasks}>
                {job.tasks[lang].map((task) => (
                  <View key={task} style={s.bullet}>
                    <Text style={s.dot}>•</Text>
                    <Text style={s.flex}>{task}</Text>
                  </View>
                ))}
              </View>
              {job.clients && (
                <Text>
                  <Text style={s.accent}>{t.clients}: </Text>
                  {job.clients.join(", ")}, {t.others}
                </Text>
              )}
              <Text>
                <Text style={s.accent}>{t.stack}: </Text>
                {job.stack[lang]}
              </Text>
            </View>
          </View>
        ))}

        <View wrap={false}>
          <Text style={s.heading}>{t.project}</Text>
          <View style={s.card}>
            <View style={s.row}>
              <Text style={s.bold}>{project.name}</Text>
              <Link src={project.url} style={[s.accent, { textDecoration: "none" }]}>{new URL(project.url).hostname}</Link>
            </View>
            <Text>{project.text[lang]}</Text>
          </View>
        </View>

        <View wrap={false}>
          <Text style={s.heading}>{t.education}</Text>
          <View style={s.card}>
            {schools.flatMap((school) =>
              school.degrees.map((degree) => (
                <View key={degree.name.en} style={s.tableRow}>
                  <View style={s.flex}>
                    <Text style={s.bold}>{degree.name[lang]}</Text>
                    <Text>{school.name}</Text>
                  </View>
                  {degree.date && <Text style={s.accent}>{degree.date[lang]}</Text>}
                </View>
              )),
            )}
          </View>
        </View>

        <View wrap={false}>
          <Text style={s.heading}>{t.skills}</Text>
          <View style={s.card}>
            {skillGroups.map((group) => (
              <View key={group.title.en} style={s.tableRow}>
                <Text style={[s.accent, { width: 120 }]}>{group.title[lang]}</Text>
                <Text style={s.flex}>{group.skills.map((skill) => skill[lang]).join(", ")}</Text>
              </View>
            ))}
          </View>
        </View>

        <View wrap={false}>
          <Text style={s.heading}>{t.languages}</Text>
          <View style={[s.card, { flexDirection: "row" }]}>
            {languages.map(({ name, level }) => (
              <Text key={name.en} style={s.flex}>
                <Text style={s.accent}>{name[lang]}: </Text>
                {level[lang]}
              </Text>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
}
