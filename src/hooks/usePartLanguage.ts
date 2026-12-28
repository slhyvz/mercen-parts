import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'mercen-parts.part-lang'
export type PartDisplayLang = 'tr' | 'en'

export function usePartLanguage() {
  const [partLang, setPartLangState] = useState<PartDisplayLang>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'en' ? 'en' : 'tr'
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, partLang)
  }, [partLang])

  const setPartLang = useCallback((lang: PartDisplayLang) => {
    setPartLangState(lang)
  }, [])

  const togglePartLang = useCallback(() => {
    setPartLangState((l) => (l === 'tr' ? 'en' : 'tr'))
  }, [])

  return { partLang, setPartLang, togglePartLang }
}