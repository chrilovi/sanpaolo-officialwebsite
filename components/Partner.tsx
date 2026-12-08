import type { Partner } from "@/lib/dati";

/** Il logo così come lo usa lo sponsor, su una targhetta chiara: come nel post dei partner */
export function TarghettaPartner({ p, grande = false }: { p: Partner; grande?: boolean }) {
  const targhetta = (
    <span className={`flex aspect-[5/3] items-center justify-center overflow-hidden rounded-md ${grande ? "p-3 md:p-5" : "p-1.5 md:p-3"}`} style={{ background: p.sfondo }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.logo} alt={p.nome} loading="lazy" className="max-h-full max-w-full object-contain" />
    </span>
  );
  return p.url ? (
    <a href={p.url} target="_blank" rel="noreferrer" className="block transition-transform hover:-translate-y-0.5">
      {targhetta}
    </a>
  ) : (
    targhetta
  );
}

/** Tutte le targhette in griglia */
export function GrigliaPartner({ partner, className = "" }: { partner: Partner[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-4 gap-1.5 md:gap-3 lg:grid-cols-8 ${className}`}>
      {partner.map((p) => (
        <li key={p.nome}>
          <TarghettaPartner p={p} />
        </li>
      ))}
    </ul>
  );
}

/** Nastro di parole che scorre, come i fondi dei post: una parola a contorno, una piena */
export function Nastro({ parole = ["I nostri", "partner"], className = "" }: { parole?: [string, string]; className?: string }) {
  const giro = Array.from({ length: 8 }, (_, i) => i);
  return (
    <div aria-hidden="true" className={`overflow-hidden ${className}`}>
      <div className="nastro titolo text-[52px] md:text-[96px]">
        {[0, 1].map((meta) => (
          <span key={meta} className="flex shrink-0">
            {giro.map((i) => (
              <span key={i} className="flex shrink-0">
                <span className="vuoto !mr-[.28em] !inline-block">{parole[0]}</span>
                <span className="pieno !mr-[.28em] !inline-block">{parole[1]}</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
