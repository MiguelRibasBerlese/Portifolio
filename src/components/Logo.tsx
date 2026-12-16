/* Identidade: monograma MB em traço único. A perna direita do M é a haste do B,
   então as duas letras viram um símbolo só. Mesmo desenho do favicon. */
export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="10 14 47 36" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 47V17l14 17 14-17v30" />
        <path d="M40 17h5a7 7 0 0 1 0 14h-5" />
        <path d="M40 31h7a8 8 0 0 1 0 16h-7" />
      </g>
    </svg>
  );
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="h-[18px] w-auto text-accent" />
      <span className="font-display text-[15px] font-medium tracking-[-0.02em] text-ink">
        Miguel Berlese
      </span>
    </span>
  );
}
