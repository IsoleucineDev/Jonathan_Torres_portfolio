import { useEffect, useState } from 'react'
import { sessions } from '../images'

const pad = (n) => String(n).padStart(2, '0')

export default function Viewer({ cat, onClose }) {
  const list = sessions[cat.key] || []
  const n = list.length      // cuántas sesiones hay
  const [s, setS] = useState(0) // sesión actual
  const [f, setF] = useState(0) // foto actual dentro de la sesión

  const session = list[s]
  const photos = session ? session.photos : []

  // Cambia de sesión (+1 siguiente, -1 anterior) y vuelve a la primera foto.
  const go = (d) => {
    setS((v) => (v + d + n) % n)
    setF(0)
  }

  // Teclado: Escape cierra, flechas cambian de foto.
  useEffect(() => {
    const count = photos.length
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (count && e.key === 'ArrowLeft') setF((v) => (v - 1 + count) % count)
      if (count && e.key === 'ArrowRight') setF((v) => (v + 1) % count)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [photos.length, onClose])

  if (!session) return null

  const prev = list[(s - 1 + n) % n].photos[0]
  const next = list[(s + 1) % n].photos[0]
  const title = session.id.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ')

  return (
    <div className="ov" role="dialog" aria-modal="true" aria-label={title}>
      <button className="ov-close" onClick={onClose} aria-label="cerrar">x</button>

      {/* Miniaturas de la sesión (arriba a la izquierda). */}
      <div className="ov-thumbs">
        {photos.map((src, j) => (
          <img key={src} src={src} alt="" className={j === f ? 'on' : ''}
               onClick={() => setF(j)} />
        ))}
      </div>

      {/* Foto grande dentro de una ventana con barra de título. */}
      <div className="ov-big">
        <div className="win-frame">
          <div className="win-bar">
            <span>{cat.t}_{pad(f + 1)}.jpg</span>
            <span>{f + 1} / {photos.length}</span>
          </div>
          {/* key hace que la animación de entrada se repita al cambiar de foto. */}
          <img key={photos[f]} src={photos[f]} alt="" />
        </div>
      </div>

      <div className="ov-info">
        <span className="lbl">#{cat.t}</span>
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
