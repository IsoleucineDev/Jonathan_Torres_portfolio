import { LANGS, useLang } from '../i18n'
import Roll from './Roll'

// id = destino del enlace
const LINK_IDS = ['home', 'works', 'profile', 'contact']

export default function Header() {
  const { lang, setLang, t } = useLang()

  return (
    <header className="hd">
      {/* Logo: las iniciales dentro de las esquinas del visor. */}
      <a className="logo corners" href="#home" aria-label={t.header.logoAria}>JT</a>

      <nav className="hd-nav">
        {LINK_IDS.map((id) => (
          <a key={id} href={`#${id}`}><Roll>{t.header.nav[id]}</Roll></a>
        ))}
      </nav>

      <div className="lang-sw" role="group" aria-label={t.header.langAria}>
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            className={lang === l.code ? 'on' : ''}
            onClick={() => setLang(l.code)}
            aria-pressed={lang === l.code}
            title={l.name}
          >
            {l.label}
          </button>
        ))}
      </div>

      <a className="btn" href="https://instagram.com/jonathan.ttv"
         target="_blank" rel="noopener">
        <Roll>Instagram</Roll>
      </a>
    </header>
  )
}
