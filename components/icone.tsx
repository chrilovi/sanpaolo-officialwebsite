type Props = { className?: string; size?: number };

/** La freccia dei post: in alto a destra, piena */
export function IconaSu({ className = "", size = 13 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true" className={className}>
      <path d="M3 1h10v10h-2.6V5.4L2.8 13 1 11.2 8.6 3.6H3z" fill="currentColor" />
    </svg>
  );
}

/** In casa: la casetta del post "Calendario" */
export function IconaCasa({ className = "", size = 14 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path d="M8 1.2 1 7.4h2V14.5h3.8v-4.2h2.4v4.2H13V7.4h2z" fill="currentColor" />
    </svg>
  );
}

/** In trasferta: l'aereo del post "Calendario" */
export function IconaAereo({ className = "", size = 14 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path d="M15.2.8c-.9-.9-2.6-.3-3.6.7L9.3 3.8 2.2 2 .9 3.3l5.6 3.3-2.3 2.6-2.3-.4-.9.9 2.8 1.5 1.5 2.8.9-.9-.4-2.3 2.6-2.3 3.3 5.6 1.3-1.3-1.8-7.1 2.3-2.3c1-1 1.6-2.7.7-3.6z" fill="currentColor" />
    </svg>
  );
}

export function IconaChiudi({ className = "", size = 18 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function IconaFreccia({ verso = "destra" }: { verso?: "destra" | "sinistra" }) {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" className={verso === "sinistra" ? "rotate-180" : ""}>
      <path d="M11 1l6 6-6 6M17 7H1" stroke="currentColor" strokeWidth="1.8" fill="none" />
    </svg>
  );
}
