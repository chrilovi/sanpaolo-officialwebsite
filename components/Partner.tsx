import type { Partner } from "@/lib/dati";

export function LogoPartner({ p, className = "" }: { p: Partner; className?: string }) {
  return (
    <span className={`flex items-center justify-center rounded-md p-2.5 md:p-4 ${className}`} style={{ background: p.sfondo }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.logo} alt={p.nome} loading="lazy" className="max-h-full max-w-full object-contain" />
    </span>
  );
}

/** Nastro di loghi che scorre da solo; si ferma al passaggio del mouse */
export function NastroPartner({ partner }: { partner: Partner[] }) {
  const giro = [...partner, ...partner];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="nastro flex w-max gap-3 md:gap-4">
        {giro.map((p, i) => (
          <LogoPartner key={i} p={p} className="h-[84px] w-[150px] md:h-[120px] md:w-[220px]" />
        ))}
      </div>
    </div>
  );
}
