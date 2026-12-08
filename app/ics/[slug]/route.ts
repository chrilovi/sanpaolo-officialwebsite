import { partita, partite, squadra } from "@/lib/dati";

/** File .ics della partita: aprendolo dal telefono la si aggiunge al calendario */
export const dynamic = "force-static";

export function generateStaticParams() {
  return partite.map((p) => ({ slug: p.slug }));
}

const utc = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const testo = (s: string) => s.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const p = partita((await params).slug);
  if (!p) return new Response("Partita non trovata", { status: 404 });
  const inizio = new Date(p.data);
  const fine = new Date(inizio.getTime() + 2 * 60 * 60 * 1000);
  const titolo = `${squadra(p.casa).nome} - ${squadra(p.ospite).nome}`;
  const descrizione = p.competizione ? `${p.competizione}${p.fase ? `, ${p.fase}` : ""}` : `Terza Categoria, ${p.giornata}ª giornata`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ASD Atletico San Paolo//Calendario//IT",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${p.slug}@atleticosanpaolo`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(inizio)}`,
    `DTEND:${utc(fine)}`,
    `SUMMARY:${testo(titolo)}`,
    `DESCRIPTION:${testo(descrizione)}`,
    `LOCATION:${testo(`${p.campo.nome.replace(/[“”]/g, '"')}, ${p.campo.citta}`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${testo(titolo)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="${p.slug}.ics"`,
    },
  });
}
