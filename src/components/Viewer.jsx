import { useCallback, useEffect, useRef, useState } from 'react'
import { sessions } from '../images'
import { useLang } from '../i18n'

export default function Viewer({ cat, onClose }) {
  const { t } = useLang()
  const list = sessions[cat.key] || []
  const n = list.length        // cuántas subsecciones hay
  const [s, setS] = useState(0) // subsección actual
  const [f, setF] = useState(0) // foto actual dentro de la subsección
  const thumbsRef = useRef(null)
  const touchStart = useRef(null)

  const session = list[s]
  const photos = session ? session.photos : []
  const count = photos.length

  const go = useCallback((d) => {
    setS((v) => (v + d + n) % n)
    setF(0)
  }, [n])

  const step = useCallback((d) => {
    if (count > 1) setF((v) => (v + d + count) % count)
    else if (n > 1) go(d)
  }, [count, n, go])

  // Bloquea el scroll del fondo mientras el visor está abierto.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prevOverflow }
  }, [])

  // Mantiene visible la miniatura activa al deslizar o usar flechas.
  useEffect(() => {
    const el = thumbsRef.current?.querySelector('.on')
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [s, f])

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

  if (!session || !photos.length) return null

  const current = photos[f] || photos[0]
  const prevThumb = list[(s - 1 + n) % n].photos[0].thumb
  const nextThumb = list[(s + 1) % n].photos[0].thumb
  const sub = t.viewer.subsections[session.id]
  const title = sub?.title || session.id.replace(/[-_]/g, ' ')
  const desc = sub?.desc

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
    <div className="ov" role="dialog" aria-modal="true" aria-label={title}>
      <button className="ov-close" onClick={onClose}>{t.viewer.close}</button>

      {/* Miniaturas de la subsección (barra izquierda en escritorio, tira horizontal en celular). */}
      <div className="ov-thumbs" ref={thumbsRef}>
        {photos.map((p, j) => (
          <img
            key={p.url}
            src={p.thumb}
            alt={p.name}
            title={p.name}
            loading="lazy"
            decoding="async"
            className={j === f ? 'on' : ''}
            onClick={() => setF(j)}
          />
        ))}
      </div>

      {/* Foto grande en alta resolución con soporte de swipe y controles en la barra. */}
      <div className="ov-big">
        <div
          className="win-frame corners"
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
          {/* key repite la animación de entrada al cambiar de foto. */}
          <img key={current.url} src={current.url} alt={current.name} decoding="async" />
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
          <button onClick={() => go(-1)}><img src={prevThumb} alt="" decoding="async" /><span>{t.viewer.prev}</span></button>
          <button onClick={() => go(1)}><img src={nextThumb} alt="" decoding="async" /><span>{t.viewer.next}</span></button>
        </div>
      )}
    </div>
  )
}
