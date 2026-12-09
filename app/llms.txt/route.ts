import { classifica, club, fmt, giocate, NOI, prossima, rosa, squadra, turno } from "@/lib/dati";
import { NOME, SITO, LUOGO, AUTORE } from "@/lib/seo";

// llms.txt: un riassunto in testo semplice del club per i motori di ricerca basati su AI (ChatGPT, Perplexity, Gemini…)
export const dynamic = "force-static";

export function GET() {
  const pos = classifica.righe.findIndex((r) => r.squadra === NOI);
  const riga = pos >= 0 ? classifica.righe[pos] : null;
  const risultato = (p: (typeof giocate)[number]) =>
    `- ${fmt.giornoMese(p.data)}, ${turno(p)}: ${squadra(p.casa).nome} ${p.gol![0]}-${p.gol![1]} ${squadra(p.ospite).nome} (${SITO}/partite/${p.slug})`;

  const testo = `# ${NOME}

> ${NOME} è la squadra di calcio di ${LUOGO.citta} (provincia di Siracusa, ${LUOGO.regione}), fondata nel ${club.fondazione}. Nella stagione 2026/2027 gioca in Terza Categoria Siracusa, Girone A (FIGC LND Sicilia) e nel Trofeo delle Province. Le partite in casa si giocano allo ${club.campo.nome.replace(/[“”"]/g, "")} di ${LUOGO.citta}.

${club.intro}

## Il club
- Nome ufficiale: ${NOME}
- Sede: ${LUOGO.citta} (${LUOGO.provincia}), Sicilia, Italia
- Fondazione: ${club.fondazione}
- Campo: ${club.campo.nome.replace(/[“”"]/g, "")}, ${LUOGO.citta}
- Campionato: Terza Categoria Siracusa, Girone A (FIGC LND Sicilia)
- Allenatore: ${rosa.allenatore}
- Colori: blu e giallo
- Motto: ${club.motto.join(" ")}
${riga ? `- Classifica: ${pos + 1}º posto con ${riga.pt} punti dopo ${classifica.dopoGiornata} giornate\n` : ""}${prossima ? `- Prossima partita: ${squadra(prossima.casa).nome} - ${squadra(prossima.ospite).nome}, ${fmt.giornoMese(prossima.data)} alle ${fmt.ora(prossima.data)}, ${prossima.campo.nome.replace(/[“”"]/g, "")} (${prossima.campo.citta})\n` : ""}
## Pagine
- [Home](${SITO}/): ultime notizie dal campo, prossima partita, highlights
- [Calendario](${SITO}/calendario): tutte le partite e i risultati della stagione
- [Classifica](${SITO}/classifica): Terza Categoria Siracusa Girone A e Trofeo delle Province
- [Rosa](${SITO}/rosa): giocatori, staff e organigramma
- [Foto](${SITO}/foto): le gallerie fotografiche delle partite
- [Partner](${SITO}/partner): le attività che sostengono il club

## Ultimi risultati
${giocate.slice(-6).reverse().map(risultato).join("\n")}

## Rosa 2026/2027
${rosa.giocatori.map((g) => `- ${[g.nome, g.cognome].filter(Boolean).join(" ")}${g.numero ? ` (n. ${g.numero})` : ""}, ${g.ruolo}`).join("\n")}

## Crediti
Sito sviluppato da ${AUTORE.nome}.
`;
  return new Response(testo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
