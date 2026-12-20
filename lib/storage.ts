const PREFIX = 'fudrun.'

export function get(key: string): string | null {
  if (typeof window === 'undefined') return null
  try {
    return localStorage.getItem(PREFIX + key)
  } catch {
    return null
  }
}

export function put(key: string, value: string | number | boolean): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(PREFIX + key, String(value))
  } catch {
    // ignore quota errors
  }
}

export function remove(key: string): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    // ignore
  }
}
