# ASD Atletico San Paolo, sito ufficiale

Next.js (React) + Tailwind CSS. Mobile-first: le classi senza prefisso valgono per il telefono, `md:` e `lg:` per gli schermi più larghi.

## Comandi

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Dove si aggiornano i contenuti

Tutto quello che cambia durante la stagione sta in `data/`, non nel codice:

| File | Cosa contiene |
| --- | --- |
| `data/partite.json` | Calendario e risultati. Per una partita giocata si compila `gol: [casa, ospite]`; marcatori, racconto, copertina e galleria sono facoltativi. La prossima partita è la prima senza risultato. Foto: `drive` = id della cartella Google Drive (condivisa "chiunque abbia il link"), `copertinaDrive` = nome del file da usare come copertina. Video: `video: [{ "tipo": "Highlights", "titolo": "...", "youtube": "link o id" }]`. |
| `data/classifica.json` | Classifica del girone (punti, partite, V/N/P, gol fatti/subiti, differenza reti) e zone promozione/playoff. Fonte: Tuttocampo. |
| `data/squadre.json` | Squadre del girone: nome, nome breve, stemma (in `public/img/stemmi/`). |
| `data/rosa.json` | Giocatori (numero, nome, cognome, ruolo, foto), allenatore e staff. I ritratti sono scontornati su fondo trasparente, 720×900, in `public/img/rosa/`. |
| `data/partner.json` | Sponsor: nome, logo, colore di sfondo della card, link. |
| `data/club.json` | Storia, organigramma, campo, contatti e credito del sito. |

Le immagini stanno in `public/img/`.

## Da sistemare prima della pubblicazione

- Vanguard CF è la versione demo: serve la licenza (e il demo non ha le maiuscole accentate).
- Testi tra parentesi quadre `[...]` da completare. Finché in `data/club.json` mancano email e Instagram, restano nascosti l'invito «Sostieni il San Paolo» nella pagina Partner e la sezione Instagram in home (se non c'è nemmeno il feed).

## Foto da Google Drive e post Instagram

- Le gallerie delle partite leggono da sole i file della cartella Drive indicata in `drive` e si aggiornano ogni ora.
- La sezione Instagram usa la variabile d'ambiente `INSTAGRAM_FEED_URL` (feed JSON di Behold) oppure `INSTAGRAM_TOKEN` (API di Instagram).
