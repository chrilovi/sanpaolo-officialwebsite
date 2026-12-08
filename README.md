# ASD Atletico San Paolo, sito ufficiale

Next.js (React) + Tailwind CSS. Mobile-first: le classi senza prefisso valgono per il telefono, `md:` e `lg:` per gli schermi più larghi.

## Comandi

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Lo stile

Lo stile viene dai post del club (file Figma, pagina "Brand e template"), non da un tema:

- **Titoli** in Vanguard CF, su due righe sfalsate: la prima a contorno, la seconda piena ("SI VA A / SORTINO"). Componente `Titolo` in `components/blocchi.tsx`.
- **Il biglietto** del Next Match apre la home con la prossima partita (`components/Biglietto.tsx`). Il titolo sopra cambia da solo: "SI GIOCA / IN CASA" oppure "SI VA A / <città>".
- **Partite e classifica** sono righe a barra, come nei post "Calendario" e "Classifica": casetta = in casa, aereo = fuori; bordo giallo sulla prossima partita e sulla nostra riga.
- **Testi e numeri** in Inter (numeri in grassetto corsivo giallo, come in "Squad Numbers"), **nomi di squadre e giocatori** in Zolina.
- **Giallo pieno** per il menu del telefono e per i partner; **foto "lavate" di blu** (classe `.lavata`) per gli sfondi.
- Niente animazioni allo scorrimento: si muovono solo il titolo all'apertura e il nastro dei partner (fermi per chi ha chiesto meno movimento).

Tutte le classi sono descritte in testa a `app/globals.css`.

## Dove si aggiornano i contenuti

Tutto quello che cambia durante la stagione sta in `data/`, non nel codice:

| File | Cosa contiene |
| --- | --- |
| `data/partite.json` | Calendario e risultati. Per una partita giocata si compila `gol: [casa, ospite]`; marcatori, racconto, copertina e galleria sono facoltativi. La prossima partita è la prima senza risultato. Foto: `drive` = id della cartella Google Drive (condivisa "chiunque abbia il link"), `copertinaDrive` = nome del file da usare come copertina. Video: `video: [{ "tipo": "Highlights", "titolo": "...", "youtube": "link o id" }]`. |
| `data/classifica.json` | Classifica del girone (punti, partite, V/N/P, gol fatti/subiti, differenza reti) e zone promozione/playoff. Fonte: Tuttocampo. |
| `data/squadre.json` | Squadre del girone: nome, nome breve, stemma (in `public/img/stemmi/`). |
| `data/rosa.json` | Giocatori (numero, nome, cognome, ruolo, foto), allenatore e staff. La foto è il ritratto scontornato in `public/img/rosa/` (webp trasparente 720×900, testa alla stessa altezza per tutti); senza foto la carta mostra lo stemma. |
| `data/partner.json` | Sponsor: nome, logo, colore di sfondo della targhetta (`sfondo`), link (`url`). |
| `data/club.json` | Storia, organigramma, campo, contatti e credito del sito. |

Le immagini stanno in `public/img/`.

## Da sistemare prima della pubblicazione

- Vanguard CF è la versione demo: serve la licenza. Il demo ha solo lettere senza accento, le cifre tranne il 4 e `, . : ; ?` (mancano anche `/ | - ' !`). Per questo i titoli usano solo parole senza accenti e i testi che arrivano dai dati passano da `perTitolo()` in `lib/dati.ts`; con la licenza il controllo si può togliere.
- Testi tra parentesi quadre `[...]` da completare: finché restano così, il sito non li mostra (contatti, organigramma, fotografo, indirizzo del campo).
- `NEXT_PUBLIC_SITE_URL`: indirizzo del sito, per le anteprime dei link (su Vercel non serve).

## Foto da Google Drive e post Instagram

- Le gallerie delle partite leggono da sole i file della cartella Drive indicata in `drive` e si aggiornano ogni ora.
- La sezione Instagram usa la variabile d'ambiente `INSTAGRAM_FEED_URL` (feed JSON di Behold) oppure `INSTAGRAM_TOKEN` (API di Instagram). Senza feed la sezione non compare.
