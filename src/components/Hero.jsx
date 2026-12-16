import { useEffect, useRef } from 'react'
import Marquee from './Marquee'
import Roll from './Roll'

// ready = true cuando termina la pantalla de carga (dispara la entrada del nombre).
export default function Hero({ ready }) {
  const root = useRef(null) // la sección
  const af = useRef(null)   // el cuadro de enfoque

  useEffect(() => {
    // En pantallas táctiles o con "menos movimiento" no hay cuadro de enfoque.
    if (matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return

    const el = root.current
    const box = af.current
    let tx = 0, ty = 0 // destino (donde está el mouse)
    let x = 0, y = 0   // posición actual del cuadro (lo persigue con retraso)
    let raf

    const move = (e) => {
      const r = el.getBoundingClientRect()
      tx = e.clientX - r.left
      ty = e.clientY - r.top
      el.classList.add('aim')
      // Si el mouse está sobre una foto de la tira, el enfoque se "bloquea".
      el.classList.toggle('lock', !!e.target.closest('.track img'))
    }
    const leave = () => el.classList.remove('aim', 'lock')

    const loop = () => {
      x += (tx - x) * 0.18 // acerca el cuadro un 18% al destino en cada cuadro
      y += (ty - y) * 0.18
      box.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(loop)
    }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="home" ref={root} className={'hero corners' + (ready ? ' go' : '')}>
      <div className="af" ref={af} aria-hidden="true" />

      <h1 aria-label="Jonathan Torres">
        <span className="ln"><span>Jonathan</span></span>
        <span className="ln"><span>Torres</span></span>
      </h1>

      <div className="hero-row">
        <p>Fotografía de moda, retrato, editorial y producto.</p>
        <a className="btn" href="https://instagram.com/jonathan.ttv"
           target="_blank" rel="noopener">
          <Roll>@jonathan.ttv</Roll>
        </a>
        <a className="btn ghost" href="#works"><Roll>Ver trabajo</Roll></a>
      </div>

      <Marquee />
    </section>
  )
}
