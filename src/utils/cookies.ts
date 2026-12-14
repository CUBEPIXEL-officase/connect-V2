export function getCookieJson<T>(name: string, fallback: T): T {
  try {
    const prefix = `${encodeURIComponent(name)}=`;
    const parts = document.cookie ? document.cookie.split('; ') : [];
    const found = parts.find((row) => row.startsWith(prefix));
    if (found) {
      const raw = decodeURIComponent(found.slice(prefix.length));
      return JSON.parse(raw) as T;
    }
  } catch {
    // ignore cookie parse error
  }
  return fallback;
}

export function setCookieJson<T>(name: string, value: T, days = 365): void {
  try {
    const maxAge = days * 24 * 60 * 60;
    const encodedName = encodeURIComponent(name);
    const encodedValue = encodeURIComponent(JSON.stringify(value));
    document.cookie = `${encodedName}=${encodedValue}; path=/; max-age=${maxAge}; SameSite=Lax`;
  } catch {
    // ignore cookie write error
  }
}
