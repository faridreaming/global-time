import { useMemo } from "react"
import type { CountryTZ } from "@/data/countries"
import { getZoneSnapshot, hueFromHour } from "@/lib/time"
import { MapPin, Loader2 } from "lucide-react"

interface HeroProps {
  country: CountryTZ | null
  now: Date
  status: "idle" | "loading" | "success" | "denied" | "error"
}

export function Hero({ country, now, status }: HeroProps) {
  const snap = useMemo(
    () => (country ? getZoneSnapshot(now, country.timeZone, country.timeZone) : null),
    [now, country]
  )
  const hue = snap ? hueFromHour(snap.hourFraction) : 220

  if (status === "loading" && !country) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-ink-muted">
        <Loader2 className="size-6 animate-spin" />
        <p className="text-sm">Mendeteksi lokasimu…</p>
      </div>
    )
  }

  if (!country || !snap) {
    return null
  }

  const hh = String(snap.hour).padStart(2, "0")
  const mm = String(snap.minute).padStart(2, "0")
  const ss = String(snap.second).padStart(2, "0")

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border-soft p-8 sm:p-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(circle at 20% 20%, hsl(${hue} 70% 45% / 0.35), transparent 60%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-1">
        <div className="flex items-center gap-2 text-sm font-medium text-ink-muted">
          <MapPin className="size-4" style={{ color: `hsl(${hue} 80% 65%)` }} />
          <span>{country.nameId} · {country.capital}</span>
          {status === "denied" && (
            <span className="text-ink-faint">(berdasarkan zona waktu perangkat)</span>
          )}
        </div>

        <div className="mt-2 flex items-baseline gap-3">
          <span className="font-mono text-6xl font-bold tabular-nums text-ink sm:text-8xl">
            {hh}:{mm}
            <span className="text-3xl text-ink-muted sm:text-4xl">:{ss}</span>
          </span>
        </div>

        <p className="mt-2 text-sm text-ink-muted">
          {snap.dateLabel} · {snap.offsetLabel}
        </p>
      </div>
    </div>
  )
}
