export type Continent =
  | "Asia"
  | "Europe"
  | "Africa"
  | "North America"
  | "South America"
  | "Oceania"

export interface CountryTZ {
  /** ISO 3166-1 alpha-2, used for flag emoji + key */
  code: string
  name: string
  nameId: string
  capital: string
  continent: Continent
  /** IANA timezone identifier — DST-safe */
  timeZone: string
}

export const COUNTRIES: CountryTZ[] = [
  // Asia
  { code: "ID", name: "Indonesia", nameId: "Indonesia", capital: "Jakarta", continent: "Asia", timeZone: "Asia/Jakarta" },
  { code: "SG", name: "Singapore", nameId: "Singapura", capital: "Singapore", continent: "Asia", timeZone: "Asia/Singapore" },
  { code: "MY", name: "Malaysia", nameId: "Malaysia", capital: "Kuala Lumpur", continent: "Asia", timeZone: "Asia/Kuala_Lumpur" },
  { code: "TH", name: "Thailand", nameId: "Thailand", capital: "Bangkok", continent: "Asia", timeZone: "Asia/Bangkok" },
  { code: "VN", name: "Vietnam", nameId: "Vietnam", capital: "Hanoi", continent: "Asia", timeZone: "Asia/Ho_Chi_Minh" },
  { code: "PH", name: "Philippines", nameId: "Filipina", capital: "Manila", continent: "Asia", timeZone: "Asia/Manila" },
  { code: "JP", name: "Japan", nameId: "Jepang", capital: "Tokyo", continent: "Asia", timeZone: "Asia/Tokyo" },
  { code: "KR", name: "South Korea", nameId: "Korea Selatan", capital: "Seoul", continent: "Asia", timeZone: "Asia/Seoul" },
  { code: "CN", name: "China", nameId: "Tiongkok", capital: "Beijing", continent: "Asia", timeZone: "Asia/Shanghai" },
  { code: "HK", name: "Hong Kong", nameId: "Hong Kong", capital: "Hong Kong", continent: "Asia", timeZone: "Asia/Hong_Kong" },
  { code: "TW", name: "Taiwan", nameId: "Taiwan", capital: "Taipei", continent: "Asia", timeZone: "Asia/Taipei" },
  { code: "IN", name: "India", nameId: "India", capital: "New Delhi", continent: "Asia", timeZone: "Asia/Kolkata" },
  { code: "PK", name: "Pakistan", nameId: "Pakistan", capital: "Islamabad", continent: "Asia", timeZone: "Asia/Karachi" },
  { code: "BD", name: "Bangladesh", nameId: "Bangladesh", capital: "Dhaka", continent: "Asia", timeZone: "Asia/Dhaka" },
  { code: "AE", name: "United Arab Emirates", nameId: "Uni Emirat Arab", capital: "Abu Dhabi", continent: "Asia", timeZone: "Asia/Dubai" },
  { code: "SA", name: "Saudi Arabia", nameId: "Arab Saudi", capital: "Riyadh", continent: "Asia", timeZone: "Asia/Riyadh" },
  { code: "IL", name: "Israel", nameId: "Israel", capital: "Jerusalem", continent: "Asia", timeZone: "Asia/Jerusalem" },
  { code: "TR", name: "Turkey", nameId: "Turki", capital: "Ankara", continent: "Asia", timeZone: "Europe/Istanbul" },
  { code: "KZ", name: "Kazakhstan", nameId: "Kazakhstan", capital: "Astana", continent: "Asia", timeZone: "Asia/Almaty" },
  { code: "MN", name: "Mongolia", nameId: "Mongolia", capital: "Ulaanbaatar", continent: "Asia", timeZone: "Asia/Ulaanbaatar" },
  { code: "NP", name: "Nepal", nameId: "Nepal", capital: "Kathmandu", continent: "Asia", timeZone: "Asia/Kathmandu" },
  { code: "MM", name: "Myanmar", nameId: "Myanmar", capital: "Naypyidaw", continent: "Asia", timeZone: "Asia/Yangon" },
  { code: "KH", name: "Cambodia", nameId: "Kamboja", continent: "Asia", capital: "Phnom Penh", timeZone: "Asia/Phnom_Penh" },
  { code: "LA", name: "Laos", nameId: "Laos", capital: "Vientiane", continent: "Asia", timeZone: "Asia/Vientiane" },

  // Europe
  { code: "GB", name: "United Kingdom", nameId: "Inggris", capital: "London", continent: "Europe", timeZone: "Europe/London" },
  { code: "IE", name: "Ireland", nameId: "Irlandia", capital: "Dublin", continent: "Europe", timeZone: "Europe/Dublin" },
  { code: "PT", name: "Portugal", nameId: "Portugal", capital: "Lisbon", continent: "Europe", timeZone: "Europe/Lisbon" },
  { code: "FR", name: "France", nameId: "Prancis", capital: "Paris", continent: "Europe", timeZone: "Europe/Paris" },
  { code: "DE", name: "Germany", nameId: "Jerman", capital: "Berlin", continent: "Europe", timeZone: "Europe/Berlin" },
  { code: "NL", name: "Netherlands", nameId: "Belanda", capital: "Amsterdam", continent: "Europe", timeZone: "Europe/Amsterdam" },
  { code: "ES", name: "Spain", nameId: "Spanyol", capital: "Madrid", continent: "Europe", timeZone: "Europe/Madrid" },
  { code: "IT", name: "Italy", nameId: "Italia", capital: "Rome", continent: "Europe", timeZone: "Europe/Rome" },
  { code: "CH", name: "Switzerland", nameId: "Swiss", capital: "Bern", continent: "Europe", timeZone: "Europe/Zurich" },
  { code: "SE", name: "Sweden", nameId: "Swedia", capital: "Stockholm", continent: "Europe", timeZone: "Europe/Stockholm" },
  { code: "NO", name: "Norway", nameId: "Norwegia", capital: "Oslo", continent: "Europe", timeZone: "Europe/Oslo" },
  { code: "PL", name: "Poland", nameId: "Polandia", capital: "Warsaw", continent: "Europe", timeZone: "Europe/Warsaw" },
  { code: "GR", name: "Greece", nameId: "Yunani", capital: "Athens", continent: "Europe", timeZone: "Europe/Athens" },
  { code: "UA", name: "Ukraine", nameId: "Ukraina", capital: "Kyiv", continent: "Europe", timeZone: "Europe/Kyiv" },
  { code: "RU", name: "Russia (Moscow)", nameId: "Rusia (Moskow)", capital: "Moscow", continent: "Europe", timeZone: "Europe/Moscow" },
  { code: "FI", name: "Finland", nameId: "Finlandia", capital: "Helsinki", continent: "Europe", timeZone: "Europe/Helsinki" },
  { code: "AT", name: "Austria", nameId: "Austria", capital: "Vienna", continent: "Europe", timeZone: "Europe/Vienna" },
  { code: "BE", name: "Belgium", nameId: "Belgia", capital: "Brussels", continent: "Europe", timeZone: "Europe/Brussels" },
  { code: "CZ", name: "Czechia", nameId: "Ceko", capital: "Prague", continent: "Europe", timeZone: "Europe/Prague" },
  { code: "IS", name: "Iceland", nameId: "Islandia", capital: "Reykjavik", continent: "Europe", timeZone: "Atlantic/Reykjavik" },

  // Africa
  { code: "EG", name: "Egypt", nameId: "Mesir", capital: "Cairo", continent: "Africa", timeZone: "Africa/Cairo" },
  { code: "ZA", name: "South Africa", nameId: "Afrika Selatan", capital: "Pretoria", continent: "Africa", timeZone: "Africa/Johannesburg" },
  { code: "NG", name: "Nigeria", nameId: "Nigeria", capital: "Abuja", continent: "Africa", timeZone: "Africa/Lagos" },
  { code: "KE", name: "Kenya", nameId: "Kenya", capital: "Nairobi", continent: "Africa", timeZone: "Africa/Nairobi" },
  { code: "MA", name: "Morocco", nameId: "Maroko", capital: "Rabat", continent: "Africa", timeZone: "Africa/Casablanca" },
  { code: "ET", name: "Ethiopia", nameId: "Etiopia", capital: "Addis Ababa", continent: "Africa", timeZone: "Africa/Addis_Ababa" },
  { code: "GH", name: "Ghana", nameId: "Ghana", capital: "Accra", continent: "Africa", timeZone: "Africa/Accra" },
  { code: "TZ", name: "Tanzania", nameId: "Tanzania", capital: "Dodoma", continent: "Africa", timeZone: "Africa/Dar_es_Salaam" },
  { code: "DZ", name: "Algeria", nameId: "Aljazair", capital: "Algiers", continent: "Africa", timeZone: "Africa/Algiers" },
  { code: "TN", name: "Tunisia", nameId: "Tunisia", capital: "Tunis", continent: "Africa", timeZone: "Africa/Tunis" },

  // North America
  { code: "US-NY", name: "United States (New York)", nameId: "Amerika Serikat (New York)", capital: "New York", continent: "North America", timeZone: "America/New_York" },
  { code: "US-CH", name: "United States (Chicago)", nameId: "Amerika Serikat (Chicago)", capital: "Chicago", continent: "North America", timeZone: "America/Chicago" },
  { code: "US-DN", name: "United States (Denver)", nameId: "Amerika Serikat (Denver)", capital: "Denver", continent: "North America", timeZone: "America/Denver" },
  { code: "US-LA", name: "United States (Los Angeles)", nameId: "Amerika Serikat (Los Angeles)", capital: "Los Angeles", continent: "North America", timeZone: "America/Los_Angeles" },
  { code: "US-AK", name: "United States (Anchorage)", nameId: "Amerika Serikat (Anchorage)", capital: "Anchorage", continent: "North America", timeZone: "America/Anchorage" },
  { code: "US-HI", name: "United States (Honolulu)", nameId: "Amerika Serikat (Honolulu)", capital: "Honolulu", continent: "North America", timeZone: "Pacific/Honolulu" },
  { code: "CA-TO", name: "Canada (Toronto)", nameId: "Kanada (Toronto)", capital: "Toronto", continent: "North America", timeZone: "America/Toronto" },
  { code: "CA-VA", name: "Canada (Vancouver)", nameId: "Kanada (Vancouver)", capital: "Vancouver", continent: "North America", timeZone: "America/Vancouver" },
  { code: "MX", name: "Mexico", nameId: "Meksiko", capital: "Mexico City", continent: "North America", timeZone: "America/Mexico_City" },
  { code: "CU", name: "Cuba", nameId: "Kuba", capital: "Havana", continent: "North America", timeZone: "America/Havana" },
  { code: "PA", name: "Panama", nameId: "Panama", capital: "Panama City", continent: "North America", timeZone: "America/Panama" },
  { code: "JM", name: "Jamaica", nameId: "Jamaika", capital: "Kingston", continent: "North America", timeZone: "America/Jamaica" },

  // South America
  { code: "BR", name: "Brazil", nameId: "Brasil", capital: "Brasília", continent: "South America", timeZone: "America/Sao_Paulo" },
  { code: "AR", name: "Argentina", nameId: "Argentina", capital: "Buenos Aires", continent: "South America", timeZone: "America/Argentina/Buenos_Aires" },
  { code: "CL", name: "Chile", nameId: "Chili", capital: "Santiago", continent: "South America", timeZone: "America/Santiago" },
  { code: "CO", name: "Colombia", nameId: "Kolombia", capital: "Bogotá", continent: "South America", timeZone: "America/Bogota" },
  { code: "PE", name: "Peru", nameId: "Peru", capital: "Lima", continent: "South America", timeZone: "America/Lima" },
  { code: "VE", name: "Venezuela", nameId: "Venezuela", capital: "Caracas", continent: "South America", timeZone: "America/Caracas" },
  { code: "EC", name: "Ecuador", nameId: "Ekuador", capital: "Quito", continent: "South America", timeZone: "America/Guayaquil" },
  { code: "BO", name: "Bolivia", nameId: "Bolivia", capital: "La Paz", continent: "South America", timeZone: "America/La_Paz" },
  { code: "UY", name: "Uruguay", nameId: "Uruguay", capital: "Montevideo", continent: "South America", timeZone: "America/Montevideo" },
  { code: "PY", name: "Paraguay", nameId: "Paraguay", capital: "Asunción", continent: "South America", timeZone: "America/Asuncion" },

  // Oceania
  { code: "AU-SY", name: "Australia (Sydney)", nameId: "Australia (Sydney)", capital: "Sydney", continent: "Oceania", timeZone: "Australia/Sydney" },
  { code: "AU-PE", name: "Australia (Perth)", nameId: "Australia (Perth)", capital: "Perth", continent: "Oceania", timeZone: "Australia/Perth" },
  { code: "AU-DA", name: "Australia (Darwin)", nameId: "Australia (Darwin)", capital: "Darwin", continent: "Oceania", timeZone: "Australia/Darwin" },
  { code: "NZ", name: "New Zealand", nameId: "Selandia Baru", capital: "Wellington", continent: "Oceania", timeZone: "Pacific/Auckland" },
  { code: "FJ", name: "Fiji", nameId: "Fiji", capital: "Suva", continent: "Oceania", timeZone: "Pacific/Fiji" },
  { code: "PG", name: "Papua New Guinea", nameId: "Papua Nugini", capital: "Port Moresby", continent: "Oceania", timeZone: "Pacific/Port_Moresby" },
  { code: "GU", name: "Guam", nameId: "Guam", capital: "Hagåtña", continent: "Oceania", timeZone: "Pacific/Guam" },
]

export const CONTINENTS: Continent[] = [
  "Asia",
  "Europe",
  "Africa",
  "North America",
  "South America",
  "Oceania",
]
