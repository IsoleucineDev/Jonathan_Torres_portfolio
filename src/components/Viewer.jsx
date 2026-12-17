import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { sessions } from '../images'
import { useLang } from '../i18n'

function getInitialSubIndex(list, initialSub) {
  if (!initialSub) return 0
  const idx = list.findIndex((item) => item.id === initialSub)
  return idx >= 0 ? idx : 0
}

export default function Viewer({ cat, initialSub, onSubsectionChange, onClose }) {
  const { t } = useLang()
  const list = sessions[cat.key] || []
  const n = list.length        // cuántas subsecciones hay
  const [s, setS] = useState(() => getInitialSubIndex(list, initialSub)) // subsección actual
  const [f, setF] = useState(0) // foto actual dentro de la subsección
  const [loadedUrl, setLoadedUrl] = useState(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const thumbsRef = useRef(null)
  const touchStart = useRef(null)

  const session = list[s]
  const photos = useMemo(() => (session ? session.photos : []), [session])
  const count = photos.length
  const current = photos[f] || photos[0]

  const go = useCallback((d) => {
    setS((v) => (v + d + n) % n)
    setF(0)
  }, [n])

  const step = useCallback((d) => {
    if (count > 1) setF((v) => (v + d + count) % count)
    else if (n > 1) go(d)
  }, [count, n, go])

  // Sincroniza la subsección actual en la URL para poder compartir el enlace.
  useEffect(() => {
    if (session?.id && onSubsectionChange) {
      onSubsectionChange(cat.key, session.id)
    }
  }, [cat.key, session?.id, onSubsectionChange])

  // Bloquea el scroll del fondo mientras el visor está abierto.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prevOverflow }
  }, [])

  // Mueve el foco al abrir el visor y atrapa Tab dentro del diálogo.
  useEffect(() => {
    closeBtnRef.current?.focus()
    const onTrap = (e) => {
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusables = dialogRef.current.querySelectorAll(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    addEventListener('keydown', onTrap)
    return () => removeEventListener('keydown', onTrap)
  }, [])

  // Mantiene visible la miniatura activa al deslizar o usar flechas.
  useEffect(() => {
    const el = thumbsRef.current?.querySelector('.on')
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [s, f])

  // Precarga la foto siguiente y anterior para que navegar sea instantáneo.
  useEffect(() => {
    if (count <= 1) return
    const preload = (idx) => {
      const target = photos[idx]
      if (!target) return
      const img = new Image()
      img.src = target.url
    }
    preload((f + 1) % count)
    preload((f - 1 + count) % count)
  }, [photos, count, f])

  useEffect(() => {
    if (!copiedLink) return
    const timer = setTimeout(() => setCopiedLink(false), 2000)
    return () => clearTimeout(timer)
  }, [copiedLink])

  // Teclado: Escape cierra. Las flechas cambian de foto; si la subsección
  // tiene una sola foto, cambian de subsección.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (d) step(d)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [step, onClose])

  if (!session || !photos.length || !current) return null

  const imgLoading = loadedUrl !== current.url
  const prevIdx = (s - 1 + n) % n
  const nextIdx = (s + 1) % n
  const prevSession = list[prevIdx]
  const nextSession = list[nextIdx]
  const prevThumb = prevSession.photos[0].thumb
  const nextThumb = nextSession.photos[0].thumb
  const prevTitle = t.viewer.subsections[prevSession.id]?.title || prevSession.id.replace(/[-_]/g, ' ')
  const nextTitle = t.viewer.subsections[nextSession.id]?.title || nextSession.id.replace(/[-_]/g, ' ')
  const sub = t.viewer.subsections[session.id]
  const title = sub?.title || session.id.replace(/[-_]/g, ' ')
  const desc = sub?.desc

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
    } catch {
      setCopiedLink(false)
    }
  }

  const onTouchStart = (e) => {
    if (e.touches.length !== 1) return
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }

  const onTouchEnd = (e) => {
    if (!touchStart.current || e.changedTouches.length !== 1) return
    const dx = e.changedTouches[0].clientX - touchStart.current.x
    const dy = e.changedTouches[0].clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1)
    }
  }

  return (
    <div className="ov" ref={dialogRef} role="dialog" aria-modal="true" aria-label={title}>
      <div className="ov-top-actions">
        <button type="button" className="ov-copy" onClick={copyShareUrl} aria-live="polite">
          {copiedLink ? t.viewer.copiedLink : t.viewer.copyLink}
        </button>
        <button type="button" ref={closeBtnRef} className="ov-close" onClick={onClose}>
          {t.viewer.close}
        </button>
      </div>

      {/* Miniaturas de la subsección (barra izquierda en escritorio, tira horizontal en celular). */}
      <div className="ov-thumbs" ref={thumbsRef}>
        {photos.map((p, j) => {
          const photoAlt = t.viewer.photoAlt(title, cat.label, j + 1, photos.length)
          return (
            <button
              type="button"
              key={p.url}
              className={'ov-thumb-btn' + (j === f ? ' on' : '')}
              aria-label={photoAlt}
              aria-pressed={j === f}
              onClick={() => setF(j)}
            >
              <img
                src={p.thumb}
                alt={photoAlt}
                title={photoAlt}
                loading="lazy"
                decoding="async"
              />
            </button>
          )
        })}
      </div>

      {/* Foto grande en alta resolución con soporte de swipe y controles en la barra. */}
      <div className="ov-big">
        <div
          className={'win-frame corners' + (imgLoading ? ' is-loading' : '')}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="win-bar">
            <span>{current.name}</span>
            <span className="win-ctrl">
              {count > 1 && (
                <button type="button" onClick={() => step(-1)} aria-label={t.viewer.prevPhoto}>‹</button>
              )}
              <span>{f + 1} / {photos.length}</span>
              {count > 1 && (
                <button type="button" onClick={() => step(1)} aria-label={t.viewer.nextPhoto}>›</button>
              )}
            </span>
          </div>
          {imgLoading && <span className="ov-img-status">{t.viewer.loadingPhoto}</span>}
          {/* key repite la animación de entrada al cambiar de foto. */}
          <img
            key={current.url}
            src={current.url}
            alt={t.viewer.photoAlt(title, cat.label, f + 1, photos.length)}
            decoding="async"
            onLoad={() => setLoadedUrl(current.url)}
            onError={() => setLoadedUrl(current.url)}
          />
        </div>
      </div>

      <div className="ov-info">
        <span className="lbl">
          {cat.label}{n > 1 ? ` · ${t.viewer.subsectionLabel(s + 1, n)}` : ''}
        </span>
        {n > 1 && (
          <div className="ov-subs">
            {list.map((item, idx) => {
              const label = t.viewer.subsections[item.id]?.title || item.id.replace(/[-_]/g, ' ')
              return (
                <button
                  key={item.id}
                  type="button"
                  className={idx === s ? 'on' : ''}
                  onClick={() => { setS(idx); setF(0) }}
                >
                  {label}
                </button>
              )
            })}
          </div>
        )}
        <h3>{title}</h3>
        {desc && <p className="ov-desc">{desc}</p>}
      </div>

      {n > 1 && (
        <div className="ov-nav">
          <button type="button" onClick={() => go(-1)} aria-label={`${t.viewer.prev}: ${prevTitle}`}>
            <img src={prevThumb} alt="" decoding="async" />
            <span>{t.viewer.prev}</span>
          </button>
          <button type="button" onClick={() => go(1)} aria-label={`${t.viewer.next}: ${nextTitle}`}>
            <img src={nextThumb} alt="" decoding="async" />
            <span>{t.viewer.next}</span>
          </button>
        </div>
      )}
    </div>
  )
}
