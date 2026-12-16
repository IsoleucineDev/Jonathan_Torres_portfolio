<<<<<<< HEAD
// useState guarda un valor que, al cambiar, redibuja el componente.
// useEffect corre código "por fuera" del dibujo (aquí, el teclado).
import { useEffect, useState } from 'react'
import { cats } from '../images'

// Convierte 5 en "005": siempre 3 dígitos, para el contador de frames.
const pad = (n) => String(n).padStart(3, '0')

// Recibe dos props (datos que le pasa Works.jsx):
// cat = la categoría abierta, onClose = función para cerrar el visor.
export default function Viewer({ cat, onClose }) {
  // Lista de fotos de esa categoría, y cuántas son.
  const list = cats[cat.key] || []
  const n = list.length

  // i = índice de la foto actual (0 = la primera). setI lo cambia.
  const [i, setI] = useState(0)

  // Atajos de teclado: se activan al abrir el visor.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // (v - 1 + n) % n da la vuelta: de la primera pasa a la última.
      if (e.key === 'ArrowLeft') setI((v) => (v - 1 + n) % n)
      if (e.key === 'ArrowRight') setI((v) => (v + 1) % n)
    }
    addEventListener('keydown', onKey)
    // Al cerrar el visor, quita el atajo para que no se acumule.
=======
import { useEffect, useState } from 'react'
import { cats } from '../images'

// 5 -> "005"
const pad = (n) => String(n).padStart(3, '0')

export default function Viewer({ cat, onClose }) {
  const list = cats[cat.key] || []
  const n = list.length
  const [i, setI] = useState(0) // índice de la foto actual

  // Atajos de teclado: flechas y Escape.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (n && e.key === 'ArrowLeft') setI((v) => (v - 1 + n) % n)
      if (n && e.key === 'ArrowRight') setI((v) => (v + 1) % n)
    }
    addEventListener('keydown', onKey)
>>>>>>> hero-windows
    return () => removeEventListener('keydown', onKey)
  }, [n, onClose])

  return (
    <div className="ov" role="dialog" aria-modal="true" aria-label={cat.t}>
      <div className="ov-bar">
        <span>frame {pad(i + 1)} / {pad(n)}</span>
        <span className="lbl">{cat.n}: {cat.t}</span>
        <span>
          <button onClick={() => setI((i - 1 + n) % n)}>prev</button>{' '}
          <button onClick={() => setI((i + 1) % n)}>next</button>{' '}
          <button onClick={onClose}>cerrar</button>
        </span>
      </div>
<<<<<<< HEAD

      {/* La foto grande: la que está en la posición i de la lista. */}
      <div className="ov-big"><img src={list[i]} alt="" /></div>

      {/* Tira de miniaturas. La actual lleva la clase "on" (más brillante). */}
=======
      <div className="ov-big"><img src={list[i]} alt="" /></div>
>>>>>>> hero-windows
      <div className="ov-strip">
        {list.map((src, j) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            className={j === i ? 'on' : ''}
            onClick={() => setI(j)}
          />
        ))}
      </div>
    </div>
  )
}
