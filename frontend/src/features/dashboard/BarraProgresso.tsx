interface BarraProgressoProps {
  percentual: number
  rotulo: string
}

export function BarraProgresso({ percentual, rotulo }: BarraProgressoProps) {
  const valor = Math.min(100, Math.max(0, percentual))
  return (
    <div
      role="progressbar"
      aria-label={rotulo}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={valor}
      className="h-2 w-full overflow-hidden rounded-full bg-muted"
    >
      <div
        className="h-full rounded-full bg-primary transition-all"
        style={{ width: `${valor}%` }}
      />
    </div>
  )
}