import { useEffect, useState } from 'react'
import { cats } from '../images'
import { useLang } from '../i18n'

export default function Loader({ onDone }) {
  const { t } = useLang()
  const [p, setP] = useState(0)         // porcentaje de 0 a 100
  const [out, setOut] = useState(false) // true = desvanecer

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone()
      return
    }
    const t0 = performance.now()
    let raf
    const tick = (t) => {
      const v = Math.min(1, (t - t0) / 1800)
      setP(Math.round(v * 100))
      if (v < 1) raf = requestAnimationFrame(tick)
      else {
        setTimeout(() => setOut(true), 250)
        setTimeout(onDone, 750)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <div className={'ld' + (out ? ' out' : '')}>
      <div className="ld-box corners">
        <img
          src={cats.yo?.[0]}
          alt=""
          aria-hidden="true"
          style={{ clipPath: `inset(${100 - p}% 0 ${100 - p}% 0)` }}
        />
        <p>{t.loader.loading(p)}</p>
      </div>
    </div>
  )
}
