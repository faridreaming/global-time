import { useState, useMemo } from "react"
import { COUNTRIES, CONTINENTS, type CountryTZ } from "@/data/countries"
import { TimeCard } from "@/components/time-card"
import { Tabs, TabsList, TabsTab, TabsIndicator, TabsPanel } from "@/components/ui/tabs"

interface WorldGridProps {
  now: Date
  source: CountryTZ
}

const ALL = "Semua"

export function WorldGrid({ now, source }: WorldGridProps) {
  const [tab, setTab] = useState<string>(ALL)

  const filtered = useMemo(() => {
    const list = COUNTRIES.filter((c) => c.code !== source.code)
    if (tab === ALL) return list
    return list.filter((c) => c.continent === tab)
  }, [tab, source.code])

  return (
    <Tabs value={tab} onValueChange={(v) => setTab(v as string)}>
      <TabsList>
        <TabsIndicator />
        <TabsTab value={ALL}>{ALL}</TabsTab>
        {CONTINENTS.map((c) => (
          <TabsTab key={c} value={c}>
            {c}
          </TabsTab>
        ))}
      </TabsList>

      <TabsPanel value={tab}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((country) => (
            <TimeCard key={country.code} country={country} now={now} referenceTimeZone={source.timeZone} />
          ))}
        </div>
      </TabsPanel>
    </Tabs>
  )
}
