import { useState } from 'react'
import { cats } from '../images'
import Viewer from './Viewer'

// key = carpeta de fotos, label = nombre visible
const CATS = [
  { key: 'moda-editorial', label: 'Moda y editorial' },
  { key: 'producto', label: 'Producto' },
  { key: 'inmobiliario', label: 'Inmobiliario' },
  { key: 'eventos', label: 'Eventos' },
  { key: 'conciertos', label: 'Conciertos' },
  { key: 'cosplay', label: 'Cosplay' },
]

export default function Works() {
  const [open, setOpen] = useState(null) // categoría abierta en el visor

  return (
    <section id="works">
      <h2>Trabajo</h2>
      <p className="lead">Seis tipos de sesión. Abre uno para ver las fotos.</p>

      <div className="cards">
        {CATS.map((c) => {
          const list = cats[c.key] || []
          if (!list.length) {
            return (
              <div className="card empty" key={c.key}>
                <span>{c.label}<br />Próximamente</span>
              </div>
            )
          }
          return (
            <button className="card corners" key={c.key} onClick={() => setOpen(c)}
                    aria-label={`${c.label}, ${list.length} fotos`}>
              <img src={list[0]} alt="" loading="lazy" />
              <span className="card-info">
                <span className="card-t">{c.label}</span>
                <span className="card-count">{list.length} fotos</span>
              </span>
            </button>
          )
        })}
      </div>

      {open && <Viewer cat={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
