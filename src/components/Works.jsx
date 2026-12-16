import { useState } from 'react'
import { cats } from '../images'
import Viewer from './Viewer'
import Reveal from './Reveal'

// n = número, key = carpeta, t = título
const CATS = [
  { n: '01', key: 'moda-editorial', t: 'fashion_editorial' },
  { n: '02', key: 'producto', t: 'product' },
  { n: '03', key: 'inmobiliario', t: 'real_estate' },
  { n: '04', key: 'eventos', t: 'events' },
  { n: '05', key: 'conciertos', t: 'concerts' },
  { n: '06', key: 'cosplay', t: 'cosplay' },
]

export default function Works() {
  const [open, setOpen] = useState(null) // categoría abierta en el visor

  return (
    <section id="works">
      <Reveal>
        <span className="lbl">(works)</span>
        <h2>works.webp</h2>
      </Reveal>

      <Reveal>
        <div className="cards">
          {CATS.map((c) => {
            const list = cats[c.key] || []
            if (!list.length) {
              return <div className="card empty" key={c.key}>{c.n}: {c.t} (espacio libre)</div>
            }
            return (
              <button className="card" key={c.key} onClick={() => setOpen(c)}>
                <img src={list[0]} alt="" loading="lazy" />
                <span className="card-count">{list.length} fotos</span>
                <span className="card-info">
                  <span className="card-n">{c.n}</span>
                  <span className="card-t">{c.t}</span>
                </span>
              </button>
            )
          })}
        </div>
      </Reveal>

      {open && <Viewer cat={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
