/**
 * Ilustracao decorativa propria do DevStudy (sol, colinas e pinheiros).
 * Usa as cores do tema, entao funciona nos modos claro e escuro.
 */
export function IlustracaoColinas({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 160"
      preserveAspectRatio="xMaxYMax slice"
      className={className}
      aria-hidden="true"
    >
      <circle cx="310" cy="44" r="22" className="fill-ocre opacity-80" />
      <path d="M0 160V108C60 78 120 84 180 104C240 124 310 94 400 68V160Z" className="fill-primary opacity-20" />
      <path d="M0 160V128C70 104 140 112 210 130C270 145 340 120 400 106V160Z" className="fill-primary opacity-40" />
      <path d="M0 160V146C80 133 160 139 240 149C300 156 360 146 400 141V160Z" className="fill-primary opacity-70" />
      <g className="fill-primary opacity-80">
        <path d="M232 132 L244 100 L256 132 Z" />
        <path d="M250 134 L260 108 L270 134 Z" />
        <path d="M326 124 L340 88 L354 124 Z" />
        <path d="M348 128 L358 102 L368 128 Z" />
      </g>
    </svg>
  )
}