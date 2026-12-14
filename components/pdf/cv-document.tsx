import { readFileSync } from "node:fs";
import path from "node:path";
import React from "react";
import { Circle, Document, Font, Image, Link, Page, Path, Rect, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";
import { competencies, contact, headings, jobs, languages, profile, project, schools, skillGroups, type Lang, type Palette } from "@/data";
import { formatPeriod } from "@/lib/dates";

// Se pasa el contenido y no la ruta: react-pdf no carga rutas de Windows ("C:\\...").
const photo = { data: readFileSync(path.join(process.cwd(), "public", "natali-pacheco.png")), format: "png" as const };
const font = (file: Buffer) => `data:font/ttf;base64,${file.toString("base64")}`;

Font.register({
  family: "Poppins",
  fonts: [
    { src: font(readFileSync(path.join(process.cwd(), "assets", "fonts", "Poppins-Regular.ttf"))), fontWeight: 400 },
    { src: font(readFileSync(path.join(process.cwd(), "assets", "fonts", "Poppins-Medium.ttf"))), fontWeight: 500 },
    { src: font(readFileSync(path.join(process.cwd(), "assets", "fonts", "Poppins-Bold.ttf"))), fontWeight: 700 },
  ],
});
// No partir palabras con guion: los lectores automáticos de hojas de vida las leerían mal.
Font.registerHyphenationCallback((word) => [word]);

const cream = "#f8f6ec";

// Trazos de 24 × 24 para los datos de contacto.
const icons = {
  phone: ["M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"],
  mail: ["M2 5h20v14H2z", "m2 6 10 8L22 6"],
  github: ["m8 6-6 6 6 6", "m16 6 6 6-6 6"],
  linkedin: ["M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z", "M2 9h4v12H2z", "M2.5 3.5h3v1.5h-3z"],
  location: ["M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0", "M12 8v4M10 10h4"],
};

// Encabezado claro con foto y contacto; debajo, dos columnas sobre el color del tema.
function createStyles({ pastel, accent, ink }: Palette) {
  return StyleSheet.create({
    page: { fontFamily: "Poppins", fontSize: 8, lineHeight: 1.4, color: ink, backgroundColor: pastel },
    header: { backgroundColor: cream, paddingTop: 22, paddingBottom: 10, paddingHorizontal: 34 },
    identity: { flexDirection: "row", alignItems: "center", gap: 22 },
    photo: { width: 96, height: 96, borderRadius: 48 },
    firstName: { fontWeight: 700, fontSize: 21, lineHeight: 1.1 },
    lastName: { fontWeight: 700, fontSize: 38, lineHeight: 1.1 },
    role: { fontSize: 9, lineHeight: 1.4, marginTop: 3 },
    columns: { flexDirection: "row", gap: 18 },
    main: { width: 340 },
    side: { flex: 1 },
    body: { paddingTop: 14, paddingHorizontal: 34 },
    profileTitle: { fontWeight: 500, fontSize: 11, lineHeight: 1.4, marginBottom: 4 },
    profile: { fontSize: 9, lineHeight: 1.55 },
    contactRow: { flexDirection: "row", alignItems: "center", gap: 7, marginBottom: 4 },
    small: { fontSize: 6.8 },
    link: { color: ink, textDecoration: "none" },
    heading: { backgroundColor: cream, paddingVertical: 4, fontWeight: 500, fontSize: 11, lineHeight: 1.4, textAlign: "center", marginBottom: 7 },
    block: { marginBottom: 10 },
    item: { flexDirection: "row", gap: 7, marginBottom: 8 },
    row: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
    title: { fontWeight: 700, fontSize: 9.5, lineHeight: 1.35 },
    strong: { fontWeight: 700 },
    accent: { fontWeight: 700, color: accent },
    flex: { flex: 1 },
    level: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 5 },
    track: { width: 56, height: 7, borderRadius: 3.5, backgroundColor: accent },
    fill: { height: 7, borderRadius: 3.5, backgroundColor: ink },
  });
}

export default function CvDocument({ lang, palette }: { lang: Lang; palette: Palette }) {
  const t = headings[lang];
  const s = createStyles(palette);
  const { ink, accent } = palette;
  // En dos líneas para que quepa completo, también al imprimir.
  const linkedin = contact.linkedin.replace(/^https?:\/\/(www\.)?|\/$/g, "").replace("/in/", "/in/\n");
  const [firstName, ...lastName] = contact.name.split(" ");

  // Funciones y no componentes: la ruta llama a CvDocument directamente para obtener el <Document>.
  const contactRow = (icon: keyof typeof icons, text: string, href?: string, style = {}) => (
    <View style={s.contactRow}>
      <Svg width={16} height={16} viewBox="0 0 48 48">
        <Circle cx={24} cy={24} r={24} fill={ink} />
        {icons[icon].map((d) => (
          <Path key={d} d={d} transform="translate(12 12)" stroke={cream} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </Svg>
      <View style={s.flex}>{href ? <Link src={href} style={[s.link, style]}>{text}</Link> : <Text>{text}</Text>}</View>
    </View>
  );

  const checkbox = (
    <Svg width={11} height={11} viewBox="0 0 24 24" style={{ marginTop: 1.5 }}>
      <Rect x={1.5} y={1.5} width={21} height={21} rx={4} fill={cream} stroke={accent} strokeWidth={2} />
      <Path d="m7 12.5 3.5 3.5L17 9" stroke={ink} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );

  const jobItem = (job: (typeof jobs)[number]) => (
    <View key={job.start} style={s.item} wrap={false}>
      {checkbox}
      <View style={s.flex}>
        <View style={s.row}>
          <Text style={s.title}>{job.company}</Text>
          <Text style={s.strong}>{formatPeriod(job, lang)}</Text>
        </View>
        <Text style={s.accent}>{job.role}</Text>
        <Text>{job.brief[lang]}</Text>
        {/* Solo en el empleo más reciente con clientes: la lista es la misma en los dos */}
        {job === jobs.find(({ clients }) => clients) && (
          <Text>
            <Text style={s.accent}>{t.clients}: </Text>
            {job.clients?.join(", ")}, {t.others}
          </Text>
        )}
        <Text>
          <Text style={s.accent}>{t.stack}: </Text>
          {job.stack[lang]}
        </Text>
      </View>
    </View>
  );

  // Lo que ya sale en las barras de competencias no se repite en "Otras habilidades".
  const covered = competencies.flatMap(({ skills }) => skills);
  const otherSkills = skillGroups.flatMap(({ skills }) => skills.filter(({ en }) => !covered.includes(en)).map((skill) => skill[lang]));

  return (
    <Document title={`${contact.name} - ${profile[lang].roles[0]}`} author={contact.name} language={lang}>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <View style={s.identity}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- Image de react-pdf no admite alt */}
            <Image src={photo} style={s.photo} />
            <View style={s.flex}>
              <Text style={s.firstName}>{firstName}</Text>
              <Text style={s.lastName}>{lastName.join(" ")}</Text>
              <Text style={s.role}>{profile[lang].roles.join(" · ")}</Text>
            </View>
          </View>
          <View style={[s.columns, { marginTop: 10 }]}>
            <View style={s.main}>
              <Text style={s.profileTitle}>{t.summary}</Text>
              <Text style={s.profile}>{profile[lang].brief}</Text>
            </View>
            <View style={s.side}>
              <Text style={s.profileTitle}>{t.contact}</Text>
              {contactRow("phone", contact.phone, contact.whatsapp)}
              {contactRow("mail", contact.email, `mailto:${contact.email}`)}
              {contactRow("github", contact.github, `https://${contact.github}`)}
              {contactRow("linkedin", linkedin, contact.linkedin, s.small)}
              {contactRow("location", contact.location)}
            </View>
          </View>
        </View>

        <View style={[s.columns, s.body]}>
          <View style={s.main}>
            <Text style={s.heading}>{t.experience}</Text>
            <View style={s.block}>{jobs.map(jobItem)}</View>
            <Text style={s.heading}>{t.education}</Text>
            {schools.map((school) => (
              <View key={school.name} style={s.item}>
                {checkbox}
                <View style={s.flex}>
                  <Text style={s.title}>{school.name}</Text>
                  {school.degrees.map((degree) => (
                    <View key={degree.name.en} style={s.row}>
                      <Text style={s.flex}>{degree.name[lang]}</Text>
                      {degree.date && <Text style={s.accent}>{degree.date[lang]}</Text>}
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
          <View style={s.side}>
            <View style={s.block}>
              <Text style={s.heading}>{t.languages}</Text>
              {languages.map(({ name, level }) => (
                <View key={name.en} style={s.item}>
                  {checkbox}
                  <Text style={s.flex}>{`${name[lang]}: ${level[lang]}`}</Text>
                </View>
              ))}
            </View>
            <View style={s.block}>
              <Text style={s.heading}>{t.competencies}</Text>
              {competencies.map(({ skills, level }) => (
                <View key={skills[0]} style={s.level}>
                  <Text style={s.flex}>{skills.join(", ")}</Text>
                  <View style={s.track}>
                    <View style={[s.fill, { width: `${level}%` }]} />
                  </View>
                </View>
              ))}
            </View>
            <View style={s.block}>
              <Text style={s.heading}>{t.skills}</Text>
              <Text>{otherSkills.join(", ")}</Text>
            </View>
            <Text style={s.heading}>{t.project}</Text>
            <View style={s.item}>
              {checkbox}
              <View style={s.flex}>
                <Text style={s.title}>{project.name}</Text>
                <Link src={project.url} style={[s.accent, { textDecoration: "none" }]}>{new URL(project.url).hostname}</Link>
                <Text>{project.text[lang]}</Text>
              </View>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
