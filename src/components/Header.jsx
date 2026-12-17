import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LANGS, useLang } from '../i18n'

// id = destino del enlace
const LINK_IDS = ['home', 'works', 'profile', 'contact']

function ExtArrow() {
  return (
    <span className="hd-pill-arrow" aria-hidden="true">
      <svg width="11" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M7.10603 8.30204L6.19403 7.39004L7.82803 5.75604L8.77803 4.95804L8.75903 4.90104L6.93503 5.01504H0.551025V3.72304H6.93503L8.75903 3.83704L8.77803 3.78004L7.82803 2.98204L6.19403 1.34804L7.10603 0.436035L11.039 4.36904L7.10603 8.30204Z"
          fill="currentColor"
        />
      </svg>
    </span>
  )
}

export default function Header() {
  const { lang, setLang, t } = useLang()
  const [activeId, setActiveId] = useState('home')
  const [hoverId, setHoverId] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [pill, setPill] = useState({ x: 0, y: 0, w: 0, h: 0, ready: false })
  const itemRefs = useRef({})
  const listRef = useRef(null)

  const targetId = hoverId || activeId

  // Mide la posición del enlace activo/enfocado para deslizar el indicador detrás.
  const measurePill = useCallback(() => {
    const el = itemRefs.current[targetId]
    const list = listRef.current
    if (!el || !list) return
    setPill({
      x: el.offsetLeft,
      y: el.offsetTop,
      w: el.offsetWidth,
      h: el.offsetHeight,
      ready: true,
    })
  }, [targetId])

  useLayoutEffect(() => {
    measurePill()
  }, [measurePill, lang])

  useEffect(() => {
    let alive = true
    document.fonts?.ready.then(() => {
      if (alive) measurePill()
    })
    addEventListener('resize', measurePill)
    return () => {
      alive = false
      removeEventListener('resize', measurePill)
    }
  }, [measurePill])

  // Detecta qué sección está visible para actualizar la píldora activa al hacer scroll.
  useEffect(() => {
    const updateActive = () => {
      const scrollBottom = scrollY + innerHeight
      if (scrollBottom >= document.documentElement.scrollHeight - 24) {
        setActiveId('contact')
        return
      }
      const probe = scrollY + innerHeight * 0.35
      let current = LINK_IDS[0]
      for (const id of LINK_IDS) {
        const sec = document.getElementById(id)
        if (sec && sec.offsetTop <= probe) current = id
      }
      setActiveId(current)
    }

    updateActive()
    addEventListener('scroll', updateActive, { passive: true })
    addEventListener('resize', updateActive)
    return () => {
      removeEventListener('scroll', updateActive)
      removeEventListener('resize', updateActive)
    }
  }, [])

  // Cierra el menú móvil con Escape.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <header className="hd">
        {/* Logo: las iniciales dentro de las esquinas del visor. */}
        <a className="logo corners" href="#home" aria-label={t.header.logoAria}>JT</a>

        {/* Barra flotante centrada estilo 109ichiki con indicador deslizante. */}
        <nav className="hd-menu" aria-label={t.header.menuAria}>
          <ul
            ref={listRef}
            className="hd-menu-list"
            onPointerLeave={() => setHoverId(null)}
          >
            {LINK_IDS.map((id) => {
              const isCurrent = targetId === id
              return (
                <li
                  key={id}
                  ref={(node) => { itemRefs.current[id] = node }}
                  className="hd-menu-item"
                >
                  <a
                    href={`#${id}`}
                    className={'hd-menu-link' + (isCurrent ? ' on' : '')}
                    aria-current={activeId === id ? 'location' : undefined}
                    onPointerEnter={() => setHoverId(id)}
                    onFocus={() => setHoverId(id)}
                    onBlur={() => setHoverId(null)}
                  >
                    {t.header.nav[id]}
                  </a>
                </li>
              )
            })}
            <span
              className={'hd-menu-current' + (pill.ready ? ' ready' : '')}
              aria-hidden="true"
              style={{
                width: `${pill.w}px`,
                height: `${pill.h}px`,
                transform: `translate3d(${pill.x}px, ${pill.y}px, 0)`,
              }}
            />
          </ul>
        </nav>

        <div className="hd-actions">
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

          <a
            className="hd-pill"
            href="https://instagram.com/jonathan.ttv"
            target="_blank"
            rel="noopener"
          >
            <span>Instagram</span>
            <ExtArrow />
          </a>
        </div>
      </header>

      {/* Botón hamburguesa flotante arriba a la derecha y cajón superior en móvil. */}
      <button
        type="button"
        className={'hd-burger' + (menuOpen ? ' open' : '')}
        aria-expanded={menuOpen}
        aria-controls="mobile-drawer"
        aria-label={menuOpen ? t.header.menuClose : t.header.menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      {menuOpen && (
        <div
          className="hd-backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <nav
        id="mobile-drawer"
        className={'hd-drawer' + (menuOpen ? ' open' : '')}
        aria-hidden={!menuOpen}
        aria-label={t.header.menuAria}
      >
        <ul className="hd-drawer-links">
          {LINK_IDS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={activeId === id ? 'on' : ''}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                {t.header.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="hd-drawer-sep" aria-hidden="true" />

        <ul className="hd-drawer-sns">
          <li>
            <a
              href="https://instagram.com/jonathan.ttv"
              target="_blank"
              rel="noopener"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span>Instagram</span>
              <ExtArrow />
            </a>
          </li>
          <li>
            <a
              href="https://www.behance.net/torreshctor1"
              target="_blank"
              rel="noopener"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span>Behance</span>
              <ExtArrow />
            </a>
          </li>
        </ul>
      </nav>
    </>
  )
}
