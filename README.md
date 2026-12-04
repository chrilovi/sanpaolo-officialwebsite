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
| `data/partite.json` | Calendario e risultati. Per una partita giocata si compila `gol: [casa, ospite]`; marcatori, racconto, copertina e galleria sono facoltativi. La prossima partita è la prima senza risultato. |
| `data/classifica.json` | Classifica del girone (punti, partite, V/N/P, differenza reti) e zone promozione/playoff. |
| `data/squadre.json` | Squadre del girone: nome, nome breve, stemma (in `public/img/stemmi/`). |
| `data/rosa.json` | Giocatori (numero, cognome, ruolo, foto), allenatore e staff. |
| `data/partner.json` | Sponsor: nome, logo, colore di sfondo della card, link. |
| `data/club.json` | Storia, organigramma, campo, contatti e credito del sito. |

Le immagini stanno in `public/img/`.

## Da sistemare prima della pubblicazione

- Vanguard CF è la versione demo: serve la licenza (e il demo non ha le maiuscole accentate).
- Josefin Sans sostituisce Zolina finché non c'è il file del font.
- Testi tra parentesi quadre `[...]` da completare.
