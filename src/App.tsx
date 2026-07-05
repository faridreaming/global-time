import { useState, useEffect } from "react"
import { Globe2 } from "lucide-react"
import { useNow } from "@/hooks/use-now"
import { useDetectedCountry } from "@/hooks/use-detected-country"
import { COUNTRIES, type CountryTZ } from "@/data/countries"
import { Hero } from "@/components/hero"
import { SourcePicker } from "@/components/source-picker"
import { WorldGrid } from "@/components/world-grid"

const FALLBACK_SOURCE = COUNTRIES.find((c) => c.code === "ID")!

function App() {
  const now = useNow(1000)
  const detected = useDetectedCountry()
  const [source, setSource] = useState<CountryTZ>(FALLBACK_SOURCE)
  const [userOverrode, setUserOverrode] = useState(false)

  useEffect(() => {
    if (!userOverrode && detected.status === "success" && detected.country) {
      setSource(detected.country)
    }
  }, [detected.status, detected.country, userOverrode])

  return (
    <div className="bg-noise min-h-screen bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
        <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-surface-2 text-accent">
              <Globe2 className="size-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold text-ink">Jam Dunia</h1>
              <p className="text-xs text-ink-muted">Bandingkan waktu dari negaramu ke seluruh dunia</p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-1.5 sm:w-auto">
            <label className="text-xs font-medium text-ink-faint">Negara asal</label>
            <SourcePicker
              value={source}
              onChange={(c) => {
                setSource(c)
                setUserOverrode(true)
              }}
            />
          </div>
        </header>

        <Hero country={source} now={now} status={detected.status} />

        <section className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-base font-semibold text-ink">Waktu di negara lain</h2>
            <p className="text-xs text-ink-faint">{COUNTRIES.length - 1} lokasi</p>
          </div>
          <WorldGrid now={now} source={source} />
        </section>

        <footer className="pt-4 text-center text-xs text-ink-faint">
          Zona waktu dihitung otomatis mengikuti aturan DST tiap negara.
        </footer>
      </div>
    </div>
  )
}

export default App
