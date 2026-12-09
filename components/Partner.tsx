import type { Partner } from "@/lib/dati";

/**
 * Logo a colori scontornato (versione per fondo scuro), senza riquadro. La dimensione è "ottica": ogni logo occupa più o meno
 * la stessa area, così quelli lunghi non sembrano enormi e quelli quadrati non spariscono.
 * Le misure sono in em: il contenitore decide la scala (più piccola da telefono).
 */
function misure(rapporto: number, area = 36, altezzaMax = 5.6, larghezzaMax = 9) {
  // i loghi molto lunghi (solo scritta) si fermano a una larghezza massima, se no pesano più degli altri
  const altezza = Math.min(altezzaMax, Math.sqrt(area / rapporto), larghezzaMax / rapporto);
  return { height: `${altezza.toFixed(2)}em`, width: `${(altezza * rapporto).toFixed(2)}em` };
}

export function LogoPartner({ p, className = "" }: { p: Partner; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.colore} alt={p.nome} loading="lazy" style={misure(p.rapporto)} className={`block max-w-none object-contain ${className}`} />
  );
}

/** Nastro di loghi che scorre da solo; si ferma al passaggio del mouse */
export function NastroPartner({ partner }: { partner: Partner[] }) {
  const giro = [...partner, ...partner];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="nastro flex w-max items-center gap-16 text-[12px] md:gap-28 md:text-[16px]">
        {giro.map((p, i) => (
          <LogoPartner key={i} p={p} className="opacity-95 transition-opacity duration-300 hover:opacity-100" />
        ))}
      </div>
    </div>
  );
}
