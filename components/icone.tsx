export function IconaPin({ className = "" }: { className?: string }) {
  return (
    <svg width="9" height="12" viewBox="0 0 9 12" aria-hidden="true" className={className}>
      <path d="M4.5 0A4.5 4.5 0 0 0 0 4.5C0 8 4.5 12 4.5 12S9 8 9 4.5A4.5 4.5 0 0 0 4.5 0Zm0 6.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Z" fill="currentColor" />
    </svg>
  );
}

export function IconaMenu() {
  return (
    <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden="true">
      <path d="M0 1h20M6 6h14M0 11h20" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconaChiudi() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconaFreccia({ verso = "destra" }: { verso?: "destra" | "sinistra" }) {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" className={verso === "sinistra" ? "rotate-180" : ""}>
      <path d="M11 1l6 6-6 6M17 7H1" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

export function IconaCalendario({ className = "" }: { className?: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true" className={className}>
      <path d="M1.5 3h10v8.5h-10zM1.5 5.5h10M4 1.5V4M9 1.5V4" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function IconaScarica({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true" className={className}>
      <path d="M9 1v12M3.5 8l5.5 5.5L14.5 8M1.5 18.5h15" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
