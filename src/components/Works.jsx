import { useState } from 'react'
import { cats } from '../images'
import Viewer from './Viewer'

<<<<<<< HEAD
=======
// n = número, key = carpeta, t = título, d = descripción (2 líneas)
>>>>>>> hero-windows
const CATS = [
  { n: '01', key: 'moda-editorial', t: 'fashion_editorial', d: ['Moda y editorial.', 'Sesiones de estudio y locación.'] },
  { n: '02', key: 'producto', t: 'product', d: ['Producto para marcas.', 'Comida, bebidas y objetos.'] },
  { n: '03', key: 'inmobiliario', t: 'real_estate', d: ['Espacios y propiedades.', 'Interiores y exteriores.'] },
  { n: '04', key: 'eventos', t: 'events', d: ['Cobertura de eventos.', 'Desfiles, lucha libre y más.'] },
  { n: '05', key: 'conciertos', t: 'concerts', d: ['Música en vivo.', 'Escenario y público.'] },
  { n: '06', key: 'cosplay', t: 'cosplay', d: ['Retrato de personajes.', 'Convenciones y sesiones.'] },
]

export default function Works() {
<<<<<<< HEAD
  const [open, setOpen] = useState(null)
=======
  // open = categoría abierta en el visor (null = ninguna)
  const [open, setOpen] = useState(null)

>>>>>>> hero-windows
  return (
    <section id="works">
      <span className="lbl">(works)</span>
      <h2>works.webp</h2>
<<<<<<< HEAD
=======

>>>>>>> hero-windows
      {CATS.map((c) => {
        const list = cats[c.key] || []
        return (
          <div className="row" key={c.key}>
            <span className="n">{c.n}</span>
            <div>
              <h3>{c.t}</h3>
              <p>{c.d[0]}<br />{c.d[1]}</p>
              {list.length
                ? <button className="lk" onClick={() => setOpen(c)}>ver lista</button>
                : <span className="lbl">(sin fotos todavía)</span>}
            </div>
            <div className="th">
              {list.length ? <img src={list[0]} alt="" loading="lazy" /> : 'espacio libre'}
            </div>
          </div>
        )
      })}
<<<<<<< HEAD
=======

>>>>>>> hero-windows
      {open && <Viewer cat={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
