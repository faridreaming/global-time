import { COUNTRIES, CONTINENTS, type CountryTZ } from "@/data/countries"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectItem,
  SelectGroup,
  SelectGroupLabel,
} from "@/components/ui/select"

interface SourcePickerProps {
  value: CountryTZ
  onChange: (country: CountryTZ) => void
}

export function SourcePicker({ value, onChange }: SourcePickerProps) {
  return (
    <Select
      value={value.code}
      onValueChange={(code) => {
        const found = COUNTRIES.find((c) => c.code === (code as string))
        if (found) onChange(found)
      }}
    >
      <SelectTrigger className="max-w-xs">
        <SelectValue placeholder="Pilih negara asal" />
      </SelectTrigger>
      <SelectPortal>
        {CONTINENTS.map((continent) => {
          const items = COUNTRIES.filter((c) => c.continent === continent)
          if (items.length === 0) return null
          return (
            <SelectGroup key={continent}>
              <SelectGroupLabel>{continent}</SelectGroupLabel>
              {items.map((c) => (
                <SelectItem key={c.code} value={c.code}>
                  {c.nameId}
                </SelectItem>
              ))}
            </SelectGroup>
          )
        })}
      </SelectPortal>
    </Select>
  )
}
