import { useMemo } from "react"
import type { CountryTZ } from "@/data/countries"
import { getZoneSnapshot, hueFromHour, dayDeltaLabel } from "@/lib/time"
import { cn } from "@/lib/utils"

interface TimeCardProps {
  country: CountryTZ
  now: Date
  referenceTimeZone: string
  isSource?: boolean
}

/** Small orbiting dial: a sun/moon marker travels the arc based on local hour. */
function DayDial({ hourFraction, hue, isDaytime }: { hourFraction: number; hue: number; isDaytime: boolean }) {
  const angle = (hourFraction / 24) * 360 - 90
  const rad = (angle * Math.PI) / 180
  const r = 26
  const cx = 32 + r * Math.cos(rad)
  const cy = 32 + r * Math.sin(rad)

  return (
    <svg viewBox="0 0 64 64" className="size-14 shrink-0" aria-hidden="true">
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke={`hsl(${hue} 60% 30% / 0.5)`}
        strokeWidth="2"
        strokeDasharray="2 4"
      />
      <circle cx={cx} cy={cy} r={isDaytime ? 5 : 4} fill={`hsl(${hue} 85% 65%)`} />
      {isDaytime && (
        <circle cx={cx} cy={cy} r="8" fill={`hsl(${hue} 85% 65% / 0.25)`} />
      )}
    </svg>
  )
}

export function TimeCard({ country, now, referenceTimeZone, isSource }: TimeCardProps) {
  const snap = useMemo(
    () => getZoneSnapshot(now, country.timeZone, referenceTimeZone),
    [now, country.timeZone, referenceTimeZone]
  )
  const hue = hueFromHour(snap.hourFraction)
  const dayLabel = dayDeltaLabel(snap.dayDelta)

  const hh = String(snap.hour).padStart(2, "0")
  const mm = String(snap.minute).padStart(2, "0")

  return (
    <div
      className={cn(
        "group relative flex flex-col gap-3 overflow-hidden rounded-2xl border p-5 transition-all duration-300",
        "bg-surface hover:-translate-y-0.5",
        isSource ? "border-2" : "border-border-soft hover:border-ink-faint"
      )}
      style={{
        borderColor: isSource ? `hsl(${hue} 70% 55%)` : undefined,
        background: `linear-gradient(150deg, hsl(${hue} 45% 12%) 0%, var(--surface) 55%)`,
      }}
    >
      <div
        className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-30"
        style={{ background: `hsl(${hue} 80% 55%)` }}
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-lg leading-none">{flagEmoji(country.code)}</span>
            <h3 className="truncate font-display text-sm font-semibold text-ink">{country.nameId}</h3>
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">{country.capital}</p>
        </div>
        <DayDial hourFraction={snap.hourFraction} hue={hue} isDaytime={snap.isDaytime} />
      </div>

      <div className="relative flex items-end justify-between gap-2">
        <div className="font-mono text-3xl font-semibold tabular-nums text-ink">
          {hh}
          <span className="animate-pulse-soft">:</span>
          {mm}
        </div>
        <span className="mb-1 rounded-md border border-border-soft px-1.5 py-0.5 text-[10px] font-medium text-ink-faint">
          {snap.offsetLabel}
        </span>
      </div>

      <div className="relative flex items-center justify-between text-xs text-ink-muted">
        <span>{snap.weekday}</span>
        {dayLabel && (
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ background: `hsl(${hue} 70% 55% / 0.15)`, color: `hsl(${hue} 80% 70%)` }}
          >
            {dayLabel}
          </span>
        )}
        {isSource && !dayLabel && (
          <span className="rounded-full bg-ink/10 px-2 py-0.5 text-[10px] font-semibold text-ink">
            Asalmu
          </span>
        )}
      </div>
    </div>
  )
}

function flagEmoji(code: string): string {
  const iso = code.slice(0, 2).toUpperCase()
  const codePoints = [...iso].map((c) => 127397 + c.charCodeAt(0))
  return String.fromCodePoint(...codePoints)
}
