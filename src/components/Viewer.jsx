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
      <div className="ov-big"><img src={list[i]} alt="" /></div>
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
