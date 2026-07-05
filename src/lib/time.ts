/**
 * Time utilities built entirely on the native Intl API so DST and
 * historical zone-rule changes are always correct without a heavy
 * timezone database dependency.
 */

export interface ZoneSnapshot {
  timeZone: string
  /** 0-23, fractional (e.g. 14.5 = 14:30) */
  hourFraction: number
  hour: number
  minute: number
  second: number
  /** ISO-like label, e.g. "Mon, 14:32" */
  weekday: string
  dateLabel: string
  /** UTC offset in minutes, e.g. 420 for UTC+7 */
  offsetMinutes: number
  offsetLabel: string
  /** -1 = yesterday, 0 = same day, 1 = tomorrow, relative to reference zone */
  dayDelta: number
  isDaytime: boolean
}

const partsCache = new Map<string, Intl.DateTimeFormat>()

function getFormatter(timeZone: string) {
  let f = partsCache.get(timeZone)
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    partsCache.set(timeZone, f)
  }
  return f
}

function getOffsetMinutes(date: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "shortOffset",
    hour: "2-digit",
  })
  const parts = dtf.formatToParts(date)
  const tzPart = parts.find((p) => p.type === "timeZoneName")?.value ?? "GMT+0"
  const match = tzPart.match(/GMT([+-]?)(\d{1,2})(?::(\d{2}))?/)
  if (!match) return 0
  const sign = match[1] === "-" ? -1 : 1
  const hours = Number(match[2] ?? 0)
  const minutes = Number(match[3] ?? 0)
  return sign * (hours * 60 + minutes)
}

export function getZoneSnapshot(date: Date, timeZone: string, referenceTimeZone: string): ZoneSnapshot {
  const dtf = getFormatter(timeZone)
  const parts = dtf.formatToParts(date)
  const map: Record<string, string> = {}
  for (const p of parts) map[p.type] = p.value

  const hour = Number(map.hour)
  const minute = Number(map.minute)
  const second = Number(map.second)
  const hourFraction = hour + minute / 60

  const offsetMinutes = getOffsetMinutes(date, timeZone)
  const refOffsetMinutes = getOffsetMinutes(date, referenceTimeZone)
  const diffMinutes = offsetMinutes - refOffsetMinutes

  // Determine day delta by comparing the actual calendar day-of-year components
  const dayFormatter = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" })
  const refDayFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: referenceTimeZone, year: "numeric", month: "2-digit", day: "2-digit" })
  const targetYmd = dayFormatter.format(date)
  const refYmd = refDayFormatter.format(date)
  const targetDate = new Date(targetYmd + "T00:00:00Z")
  const refDate = new Date(refYmd + "T00:00:00Z")
  const dayDelta = Math.round((targetDate.getTime() - refDate.getTime()) / 86400000)

  const offsetLabel = formatOffsetLabel(offsetMinutes)

  // simple daytime heuristic: 06:00–18:00 local
  const isDaytime = hourFraction >= 6 && hourFraction < 18

  void diffMinutes

  return {
    timeZone,
    hourFraction,
    hour,
    minute,
    second,
    weekday: map.weekday ?? "",
    dateLabel: `${map.weekday}, ${map.day} ${map.month} ${map.year}`,
    offsetMinutes,
    offsetLabel,
    dayDelta,
    isDaytime,
  }
}

export function formatOffsetLabel(offsetMinutes: number): string {
  const sign = offsetMinutes >= 0 ? "+" : "-"
  const abs = Math.abs(offsetMinutes)
  const h = Math.floor(abs / 60)
  const m = abs % 60
  return `UTC${sign}${h}${m ? `:${String(m).padStart(2, "0")}` : ""}`
}

/**
 * Maps a fractional hour (0-24) to a hue on the color wheel.
 * Midnight (0h) sits in deep indigo, dawn (6h) in warm gold,
 * noon (12h) in bright cyan, dusk (18h) in coral/orange —
 * mirroring how a day actually *feels* rather than an arbitrary rotation.
 */
export function hueFromHour(hourFraction: number): number {
  // Anchor points (hour -> hue), interpolated smoothly
  const anchors: [number, number][] = [
    [0, 245],   // midnight - indigo
    [5, 260],   // pre-dawn - violet
    [7, 35],    // sunrise - warm gold
    [12, 195],  // noon - bright cyan/blue
    [17, 25],   // sunset - coral orange
    [19, 300],  // dusk - magenta
    [22, 250],  // night - indigo
    [24, 245],
  ]
  for (let i = 0; i < anchors.length - 1; i++) {
    const [h0, hue0] = anchors[i]
    const [h1, hue1] = anchors[i + 1]
    if (hourFraction >= h0 && hourFraction <= h1) {
      const t = (hourFraction - h0) / (h1 - h0)
      // shortest-path hue interpolation
      let delta = hue1 - hue0
      if (delta > 180) delta -= 360
      if (delta < -180) delta += 360
      return (hue0 + delta * t + 360) % 360
    }
  }
  return 245
}

export function dayDeltaLabel(delta: number): string | null {
  if (delta === 0) return null
  if (delta === -1 || delta <= -1) return "Kemarin"
  if (delta === 1 || delta >= 1) return "Besok"
  return null
}
