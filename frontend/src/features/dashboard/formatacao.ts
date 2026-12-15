const formatadorRelativo = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" })

/** "ha 2 horas", "ontem"... Datas com mais de uma semana viram dd/mm/aaaa. */
export function tempoRelativo(iso: string, agora: number = Date.now()): string {
  // Relogio do servidor ligeiramente adiantado nunca vira "em X minutos"
  const segundos = Math.min(0, Math.round((new Date(iso).getTime() - agora) / 1000))
  const modulo = Math.abs(segundos)

  if (modulo < 60) return "agora há pouco"
  if (modulo < 3600) return formatadorRelativo.format(Math.round(segundos / 60), "minute")
  if (modulo < 86400) return formatadorRelativo.format(Math.round(segundos / 3600), "hour")
  if (modulo < 7 * 86400) return formatadorRelativo.format(Math.round(segundos / 86400), "day")
  return new Date(iso).toLocaleDateString("pt-BR")
}

export function percentual(parte: number, total: number): number {
  return total === 0 ? 0 : Math.round((100 * parte) / total)
}