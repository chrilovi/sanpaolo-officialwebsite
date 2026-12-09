import Link from "next/link";
import { club, mappa } from "@/lib/dati";
import { VOCI } from "@/lib/navigazione";

export function PiePagina() {
  const { contatti, campo, credito } = club;
  return (
    <footer className="border-t border-white/12">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-9 px-5 pb-9 pt-12 text-sm font-light leading-relaxed text-white/85 md:gap-12 md:px-8 md:pt-16">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <Link href="/" className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/stemmi/san-paolo.svg" alt="" className="h-[72px] w-auto md:h-24" />
            <span className="squadra flex flex-col text-[17px] leading-[1.1] text-white md:text-[22px]">
              <span className="text-[12px] text-white/70 md:text-[14px]">ASD</span>
              Atletico San Paolo
            </span>
          </Link>
          <div className="grid w-full grid-cols-2 gap-x-5 gap-y-7 md:flex md:w-auto md:gap-16">
            <nav aria-label="Menu del sito" className="flex flex-col gap-2.5">
              <p className="etichetta mb-1">Sito</p>
              {VOCI.map((v) => (
                <Link key={v.href} href={v.href} className="squadra text-sm text-white hover:text-oro">
                  {v.nome}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-2.5">
              <p className="etichetta mb-1">Il campo</p>
              <span>
                {campo.nome}
                <br />
                {campo.citta}
              </span>
              <a href={mappa(campo.nome, campo.citta)} target="_blank" rel="noreferrer" className="link-oro">
                Come arrivare
              </a>
            </div>
            {(contatti.instagram.url || contatti.facebook.url) && (
              <div className="flex flex-col gap-2.5">
                <p className="etichetta mb-1">Seguici</p>
                {contatti.instagram.url && <a href={contatti.instagram.url} target="_blank" rel="noreferrer" className="text-white hover:text-oro">Instagram</a>}
                {contatti.facebook.url && <a href={contatti.facebook.url} target="_blank" rel="noreferrer" className="text-white hover:text-oro">Facebook</a>}
              </div>
            )}
            {contatti.email && (
              <div className="flex flex-col gap-2.5">
                <p className="etichetta mb-1">Contatti</p>
                <a href={`mailto:${contatti.email}`} className="break-all text-white hover:text-oro">{contatti.email}</a>
              </div>
            )}
          </div>
        </div>
        {/* il campionato: logo della Terza Categoria e della LND Sicilia */}
        <div className="flex items-center gap-5 md:gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/federazione/terza.png" alt="Terza Categoria LND" className="h-9 w-auto md:h-11" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/federazione/lnd.png" alt="FIGC LND Sicilia" className="h-8 w-auto opacity-90 md:h-10" />
          <span className="max-w-[220px] text-[12px] leading-snug text-white/65 md:max-w-none md:text-[13px]">Terza Categoria Siracusa, Girone A · FIGC LND Sicilia</span>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 text-xs font-normal text-white/70 md:text-[13px]">
          <span>© {new Date().getFullYear()} ASD Atletico San Paolo</span>
          {credito &&
            (credito.url && credito.url !== "#" ? (
              <a href={credito.url} target="_blank" rel="author noreferrer" className="text-white/80 hover:text-oro">
                Sito sviluppato da <span className="text-white">{credito.nome}</span>
              </a>
            ) : (
              <span>
                Sito sviluppato da <span className="text-white">{credito.nome}</span>
              </span>
            ))}
        </div>
      </div>
    </footer>
  );
}
