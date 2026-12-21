/* Identidade 2027: a estrela aberta por uma barra + a palavra-marca
   "MiguelBerlese" (Outfit 600, pingo do i em menta). Vem dos arquivos oficiais
   da marca, em SVG, para ficar nítido em qualquer tela. Nunca redesenhar. */
export function Mark({ className = '' }: { className?: string }) {
  return <img src="/simbolo.svg" alt="" aria-hidden width={512} height={512} className={className} />;
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/logo.svg"
      alt="MiguelBerlese"
      width={793}
      height={200}
      className={`h-9 w-auto ${className}`}
    />
  );
}
