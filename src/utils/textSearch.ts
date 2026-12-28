/** Büyük/küçük harf ve Türkçe karakter uyumlu arama için normalize. */
export function normalizeForSearch(text: string): string {
  return text.toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ').trim()
}

export function matchesSearchQuery(query: string, ...haystacks: string[]): boolean {
  const q = normalizeForSearch(query)
  if (!q) return true
  return haystacks.some((h) => normalizeForSearch(h).includes(q))
}