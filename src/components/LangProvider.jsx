import { useEffect, useState } from 'react'
import { LangContext, TRANSLATIONS } from '../i18n'

const STORAGE_KEY = 'jt-lang'

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && TRANSLATIONS[saved]) return saved
  } catch {
    // Ignorar errores de almacenamiento (modo privado o restringido).
  }
  return 'es'
}

export default function LangProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignorar errores de almacenamiento.
    }
  }, [lang, t.meta.title, t.meta.description])

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}
