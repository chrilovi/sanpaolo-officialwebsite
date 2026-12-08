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
async function ultimiPost(quanti: number): Promise<Post[]> {
  const feed = process.env.INSTAGRAM_FEED_URL;
  const token = process.env.INSTAGRAM_TOKEN;
  try {
    if (feed) {
      const r = await fetch(feed, { next: { revalidate: 3600 } });
      if (!r.ok) return [];
      const dati = await r.json();
      const posts: Record<string, any>[] = Array.isArray(dati) ? dati : (dati.posts ?? []);
      return posts.slice(0, quanti).map((p) => ({
        id: String(p.id),
        link: p.permalink,
        immagine: p.sizes?.medium?.mediaUrl ?? (p.mediaType === "VIDEO" ? p.thumbnailUrl : p.mediaUrl),
        didascalia: p.prunedCaption ?? p.caption ?? "",
      }));
    }
    if (token) {
      const url = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=${quanti}&access_token=${token}`;
      const r = await fetch(url, { next: { revalidate: 3600 } });
      if (!r.ok) return [];
      const dati = await r.json();
      return (dati.data ?? []).map((p: Record<string, any>) => ({
        id: String(p.id),
        link: p.permalink,
        immagine: p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url,
        didascalia: p.caption ?? "",
      }));
    }
  } catch {
    return [];
  }
  return [];
}

export async function Instagram() {
  const { instagram } = club.contatti;
  const posts = (await ultimiPost(8)).filter((p) => p.immagine && p.link);

  return (
    <section aria-label="Instagram" className={SPAZIO_SEZIONE}>
      <Contenitore>
        <TitoloSezione titolo="Instagram" className="mb-3" />
        <p data-rivela className="mb-6 md:mb-10">
          <a href={instagram.url} target="_blank" rel="noreferrer" className="link-oro md:text-xs">
            {instagram.nome} →
          </a>
        </p>
        {posts.length > 0 ? (
          <div className="grid grid-cols-2 gap-1.5 md:grid-cols-4 md:gap-3">
            {posts.map((p, i) => (
              <a
                key={p.id}
                href={p.link}
                target="_blank"
                rel="noreferrer"
                data-rivela
                style={{ "--r": i % 4 } as React.CSSProperties}
                className="group relative block aspect-[4/5] overflow-hidden bg-carta"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.immagine} alt={p.didascalia.slice(0, 120) || "Post Instagram del San Paolo"} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.04]" />
              </a>
            ))}
          </div>
        ) : (
          <p data-rivela className="max-w-[520px] text-[15px] font-light leading-[1.8] text-white/85">
            Risultati, formazioni e dietro le quinte di ogni partita: seguici su Instagram.
          </p>
        )}
      </Contenitore>
    </section>
  );
}
