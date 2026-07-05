# Jam Dunia — Global Time

World clock board: bandingkan waktu negaramu (auto-detect via geolocation/timezone browser) ke seluruh negara dan benua lain, dengan aksen warna dinamis berdasarkan jam lokal tiap negara.

## Menjalankan

```bash
bun install
bun dev
```

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- shadcn/ui dengan Base UI (`@base-ui/react`) sebagai primitive engine
- Native `Intl.DateTimeFormat` untuk konversi timezone (DST-safe, tanpa dependency tambahan)

## Struktur

- `src/data/countries.ts` — dataset negara + IANA timezone per benua
- `src/lib/time.ts` — util konversi waktu, mapping hue-dari-jam, deteksi kemarin/besok
- `src/hooks/use-detected-country.ts` — deteksi negara asal dari timezone browser + geolocation
- `src/hooks/use-now.ts` — tick jam tiap detik
- `src/components/hero.tsx` — tampilan besar waktu negara asal
- `src/components/time-card.tsx` — kartu tiap negara dengan dial siang/malam
- `src/components/world-grid.tsx` — grid + filter benua (Tabs)
- `src/components/source-picker.tsx` — dropdown ganti negara asal (Select)

## Menambah negara

Tambahkan entry baru ke array `COUNTRIES` di `src/data/countries.ts`, isi `code`, `name`, `nameId`, `capital`, `continent`, dan `timeZone` (harus IANA identifier valid, cek daftar di [wikipedia tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)).
