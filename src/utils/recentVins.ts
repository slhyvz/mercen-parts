const STORAGE_KEY = 'mercen-parts.recent-vins'
const MAX_RECENT = 8

export type RecentVinEntry = {
  vin: string
  title: string
  timestamp: number
}

export function loadRecentVins(): RecentVinEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as RecentVinEntry[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter((e) => e?.vin?.length === 17).slice(0, MAX_RECENT)
  } catch {
    return []
  }
}

export function saveRecentVin(entry: Omit<RecentVinEntry, 'timestamp'> & { timestamp?: number }) {
  const normalized: RecentVinEntry = {
    vin: entry.vin.toUpperCase(),
    title: entry.title.trim() || entry.vin.toUpperCase(),
    timestamp: entry.timestamp ?? Date.now(),
  }
  const rest = loadRecentVins().filter((e) => e.vin !== normalized.vin)
  const next = [normalized, ...rest].slice(0, MAX_RECENT)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}