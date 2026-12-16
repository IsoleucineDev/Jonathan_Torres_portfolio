import { useEffect, useState } from 'react'
import { sessions } from '../images'

const pad = (n) => String(n).padStart(2, '0')
// Una foto suelta (sin subcarpeta) trae la extensión en su id.
const isLoose = (id) => /\.(jpe?g|png|webp)$/i.test(id)

export default function Viewer({ cat, onClose }) {
  const list = sessions[cat.key] || []
  const n = list.length      // cuántas sesiones hay
  const [s, setS] = useState(0) // sesión actual
  const [f, setF] = useState(0) // foto actual dentro de la sesión

  const session = list[s]
  const photos = session ? session.photos : []

  const go = (d) => {
    setS((v) => (v + d + n) % n)
    setF(0)
  }

  // Teclado: Escape cierra. Las flechas cambian de foto; si la sesión
  // tiene una sola foto, cambian de sesión.
  useEffect(() => {
    const count = photos.length
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (!d) return
      if (count > 1) setF((v) => (v + d + count) % count)
      else if (n > 1) { setS((v) => (v + d + n) % n); setF(0) }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [photos.length, n, onClose])

  if (!session) return null

  const prev = list[(s - 1 + n) % n].photos[0]
  const next = list[(s + 1) % n].photos[0]
  const loose = isLoose(session.id)
  const title = loose ? cat.label : session.id.replace(/[-_]/g, ' ')

  return (
    <div className="ov" role="dialog" aria-modal="true" aria-label={title}>
      <button className="ov-close" onClick={onClose}>cerrar</button>

      {/* Miniaturas de la sesión (arriba a la izquierda). */}
      <div className="ov-thumbs">
        {photos.map((src, j) => (
          <img key={src} src={src} alt="" className={j === f ? 'on' : ''}
               onClick={() => setF(j)} />
        ))}
      </div>

      {/* Foto grande con barra de título y esquinas de encuadre. */}
      <div className="ov-big">
        <div className="win-frame corners">
          <div className="win-bar">
            <span>{cat.key}_{pad(f + 1)}.jpg</span>
            <span>{f + 1} / {photos.length}</span>
          </div>
          {/* key repite la animación de entrada al cambiar de foto. */}
          <img key={photos[f]} src={photos[f]} alt="" />
        </div>
      </div>

      <div className="ov-info">
        <span className="lbl">{loose ? 'Foto' : 'Sesión'} {s + 1} de {n}</span>
        <h3>{title}</h3>
      </div>

      {n > 1 && (
        <div className="ov-nav">
          <button onClick={() => go(-1)}><img src={prev} alt="" /><span>Prev</span></button>
          <button onClick={() => go(1)}><img src={next} alt="" /><span>Next</span></button>
        </div>
      )}
    </div>
  )
}
