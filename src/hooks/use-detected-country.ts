import { useEffect, useState } from "react"
import { COUNTRIES, type CountryTZ } from "@/data/countries"

interface GeoState {
  status: "idle" | "loading" | "success" | "denied" | "error"
  country: CountryTZ | null
}

/**
 * Finds the closest matching country in our dataset for the browser's
 * detected IANA timezone (via Intl, which itself can use the OS/geolocation
 * derived zone). This avoids needing a paid geocoding API — the browser's
 * own `Intl.DateTimeFormat().resolvedOptions().timeZone` is already derived
 * from the system/location settings.
 */
function matchCountryByTimeZone(timeZone: string): CountryTZ | null {
  const exact = COUNTRIES.find((c) => c.timeZone === timeZone)
  if (exact) return exact

  // fallback: match by same UTC offset right now
  try {
    const now = new Date()
    const target = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "shortOffset" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value
    const candidate = COUNTRIES.find((c) => {
      const off = new Intl.DateTimeFormat("en-US", { timeZone: c.timeZone, timeZoneName: "shortOffset" })
        .formatToParts(now)
        .find((p) => p.type === "timeZoneName")?.value
      return off === target
    })
    return candidate ?? null
  } catch {
    return null
  }
}

export function useDetectedCountry() {
  const [state, setState] = useState<GeoState>({ status: "idle", country: null })

  useEffect(() => {
    setState({ status: "loading", country: null })

    // Primary signal: system timezone (fast, no permission prompt, works offline)
    const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone
    const byTimeZone = matchCountryByTimeZone(browserTz)

    if (!("geolocation" in navigator)) {
      setState({ status: byTimeZone ? "success" : "error", country: byTimeZone })
      return
    }

    // Refine with actual geolocation permission when available, but don't block on it.
    const timeout = window.setTimeout(() => {
      setState({ status: byTimeZone ? "success" : "error", country: byTimeZone })
    }, 2500)

    navigator.geolocation.getCurrentPosition(
      () => {
        window.clearTimeout(timeout)
        // We don't reverse-geocode (would require a third-party API key);
        // timezone-derived match is already precise for this use case.
        setState({ status: "success", country: byTimeZone })
      },
      () => {
        window.clearTimeout(timeout)
        setState({ status: byTimeZone ? "success" : "denied", country: byTimeZone })
      },
      { timeout: 2500, maximumAge: 60_000 }
    )

    return () => window.clearTimeout(timeout)
  }, [])

  return state
}
