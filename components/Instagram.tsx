import { club } from "@/lib/dati";
import { Contenitore, LinkFreccia, SPAZIO_SEZIONE, TitoloSezione } from "./blocchi";

type Post = { id: string; link: string; immagine: string; didascalia: string };

/**
 * Ultimi post Instagram del club.
 * Fonte, in ordine di preferenza (variabili d'ambiente su Vercel):
 *  - INSTAGRAM_FEED_URL: feed JSON di Behold (behold.so), che rinnova da solo il collegamento
 *  - INSTAGRAM_TOKEN: token dell'API di Instagram (va rinnovato ogni 60 giorni)
 * I post vengono riletti al massimo una volta all'ora.
 * Senza feed la sezione non compare: meglio niente che un riquadro vuoto.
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

export async function Instagram() {
  const feed = await ultimiPost(6);
  const posts = feed.posts.filter((p) => p.immagine && p.link);
  if (posts.length < 3) return null;
  // Nome dell'account: quello del feed, se c'è, altrimenti quello in data/club.json
  const profilo = feed.utente ? `https://www.instagram.com/${feed.utente}/` : club.contatti.instagram.url;
  // da telefono tre post in fila (o sei su due righe), su PC sei in fila
  const mostrati = posts.slice(0, posts.length >= 6 ? 6 : 3);

  return (
    <section aria-label="Instagram" className={SPAZIO_SEZIONE}>
      <Contenitore>
        <TitoloSezione titolo="Sui social" link={profilo ? (feed.utente ? `@${feed.utente}` : "Instagram") : undefined} href={profilo} className="mb-7 md:mb-10" />
        <ul className={`grid grid-cols-3 gap-1.5 md:gap-2.5 ${mostrati.length === 6 ? "md:grid-cols-6" : ""}`}>
          {mostrati.map((p) => (
            <li key={p.id}>
              <a href={p.link} target="_blank" rel="noreferrer" className="relative block aspect-[4/5] overflow-hidden rounded-md bg-blu">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.immagine} alt={p.didascalia.slice(0, 120) || "Post Instagram del San Paolo"} loading="lazy" className="size-full object-cover" />
              </a>
            </li>
          ))}
        </ul>
        {!profilo && <LinkFreccia href={mostrati[0].link}>Apri su Instagram</LinkFreccia>}
      </Contenitore>
    </section>
  );
}
