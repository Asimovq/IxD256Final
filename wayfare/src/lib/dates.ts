export function todayIso(): string {
  return toIsoDate(new Date())
}

export function toIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseIsoDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, (month ?? 1) - 1, day ?? 1)
}

export function addDays(value: string, amount: number): string {
  const date = parseIsoDate(value)
  date.setDate(date.getDate() + amount)
  return toIsoDate(date)
}

export function eachDate(start: string, end: string): string[] {
  if (!start || !end || start > end) return []
  const dates: string[] = []
  let current = start
  while (current <= end) {
    dates.push(current)
    current = addDays(current, 1)
    if (dates.length > 21) break
  }
  return dates
}

export function formatRange(start: string, end: string): string {
  const startDate = parseIsoDate(start)
  const endDate = parseIsoDate(end)
  const sameYear = startDate.getFullYear() === endDate.getFullYear()
  const startLabel = startDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: sameYear ? undefined : 'numeric',
  })
  const endLabel = endDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  return `${startLabel} – ${endLabel}`
}

export function formatDay(value: string): string {
  return parseIsoDate(value).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function nightCount(start: string, end: string): number {
  const startDate = parseIsoDate(start)
  const endDate = parseIsoDate(end)
  return Math.max(0, Math.round((endDate.getTime() - startDate.getTime()) / 86_400_000))
}

export function nightLabel(nights: number): string {
  if (nights === 0) return 'day trip'
  if (nights === 1) return '1 night'
  return `${nights} nights`
}

export function travelerLabel(travelers: number): string {
  return travelers === 1 ? '1 traveler' : `${travelers} travelers`
}

export function staySummary(start: string, end: string, travelers: number): string {
  return `${formatRange(start, end)} · ${nightLabel(nightCount(start, end))} · ${travelerLabel(travelers)}`
}
