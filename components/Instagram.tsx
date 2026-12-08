import { club } from "@/lib/dati";
import { Contenitore, SPAZIO_SEZIONE, TitoloSezione } from "./blocchi";

type Post = { id: string; link: string; immagine: string; didascalia: string };

/**
 * Ultimi post Instagram del club.
 * Fonte, in ordine di preferenza (variabili d'ambiente su Vercel):
 *  - INSTAGRAM_FEED_URL: feed JSON di Behold (behold.so), che rinnova da solo il collegamento
 *  - INSTAGRAM_TOKEN: token dell'API di Instagram (va rinnovato ogni 60 giorni)
 * I post vengono riletti al massimo una volta all'ora.
 */
async function ultimiPost(quanti: number): Promise<{ posts: Post[]; utente?: string }> {
  const feed = process.env.INSTAGRAM_FEED_URL;
  const token = process.env.INSTAGRAM_TOKEN;
  try {
    if (feed) {
      const r = await fetch(feed, { next: { revalidate: 3600 } });
      if (!r.ok) return { posts: [] };
      const dati = await r.json();
      const posts: Record<string, any>[] = Array.isArray(dati) ? dati : (dati.posts ?? []);
      const utente: string | undefined = Array.isArray(dati) ? undefined : dati.username;
      return { utente, posts: posts.slice(0, quanti).map((p) => ({
        id: String(p.id),
        link: p.permalink,
        immagine: p.sizes?.medium?.mediaUrl ?? (p.mediaType === "VIDEO" ? p.thumbnailUrl : p.mediaUrl),
        didascalia: p.prunedCaption ?? p.caption ?? "",
      })) };
    }
    if (token) {
      const url = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=${quanti}&access_token=${token}`;
      const r = await fetch(url, { next: { revalidate: 3600 } });
      if (!r.ok) return { posts: [] };
      const dati = await r.json();
      return { posts: (dati.data ?? []).map((p: Record<string, any>) => ({
        id: String(p.id),
        link: p.permalink,
        immagine: p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url,
        didascalia: p.caption ?? "",
      })) };
    }
  } catch {
    return { posts: [] };
  }
  return { posts: [] };
}

/**
 * Quanti post mostrare per riempire la griglia senza buchi:
 * su PC 4 colonne (o 3 se i post sono 6 o 9), al massimo 2 righe; da telefono 2 colonne.
 */
function impagina(n: number) {
  if (n >= 8) return { colonne: 4, quanti: 8 };
  if (n >= 6) return { colonne: 3, quanti: 6 };
  if (n >= 4) return { colonne: 4, quanti: 4 };
  if (n >= 3) return { colonne: 3, quanti: 3 };
  return { colonne: 2, quanti: n };
}

export async function Instagram() {
  const feed = await ultimiPost(12);
  // Nome dell'account: quello del feed, se c'è, altrimenti quello in data/club.json
  const instagram = feed.utente
    ? { nome: `@${feed.utente}`, url: `https://www.instagram.com/${feed.utente}/` }
    : club.contatti.instagram;
  const tutti = feed.posts.filter((p) => p.immagine && p.link);
  const { colonne, quanti } = impagina(tutti.length);
  const posts = tutti.slice(0, quanti);
  const pari = posts.length - (posts.length % 2);
  const griglia = colonne === 4 ? "md:grid-cols-4" : colonne === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section aria-label="Instagram" className={SPAZIO_SEZIONE}>
      <Contenitore>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-12">
          <TitoloSezione titolo="Instagram" />
          <a data-rivela href={instagram.url} target="_blank" rel="noreferrer" className="link-oro pb-1.5 md:text-xs">
            {instagram.nome} →
          </a>
        </div>
      </Contenitore>
      {posts.length > 0 ? (
        /* Griglia a tutta larghezza, senza margini: cambia ritmo rispetto alle altre sezioni */
        <div className={`grid grid-cols-2 gap-0.5 ${griglia}`}>
          {posts.map((p, i) => (
            <a
              key={p.id}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              data-rivela
              style={{ "--r": i % colonne } as React.CSSProperties}
              className={`group relative block aspect-[4/5] overflow-hidden bg-carta ${i >= pari ? "max-md:hidden" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.immagine} alt={p.didascalia.slice(0, 120) || "Post Instagram del San Paolo"} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-[1.05]" />
              <span aria-hidden="true" className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/85 via-navy/10 to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100">
                <span className="line-clamp-3 text-xs font-light leading-relaxed text-white">{p.didascalia}</span>
              </span>
            </a>
          ))}
        </div>
      ) : (
        <Contenitore>
          <p data-rivela className="max-w-[520px] text-[15px] font-light leading-[1.8] text-white/85">
            Risultati, formazioni e dietro le quinte di ogni partita: seguici su Instagram.
          </p>
        </Contenitore>
      )}
    </section>
  );
}
