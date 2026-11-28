interface StoredItems<T> {
  items: T[]
  unavailable: boolean
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function readItems<T>(key: string, isItem: (value: unknown) => value is T): StoredItems<T> {
  let raw: string | null

  try {
    raw = localStorage.getItem(key)
  } catch {
    return { items: [], unavailable: true }
  }

  try {
    const data: unknown = raw === null ? null : JSON.parse(raw)
    const items = isRecord(data) && data.schemaVersion === 1 && Array.isArray(data.items)
      ? data.items.filter(isItem)
      : []

    return { items, unavailable: false }
  } catch {
    return { items: [], unavailable: false }
  }
}

export function writeItems<T>(key: string, items: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify({ schemaVersion: 1, items }))
    return true
  } catch {
    return false
  }
}
