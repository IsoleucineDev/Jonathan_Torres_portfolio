import { useEffect, useState } from 'react'
import { cats, covers } from '../images'
import { useLang } from '../i18n'

const SESSION_KEY = 'jt-loaded'

function shouldSkipLoader() {
  if (typeof window === 'undefined') return true
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  if (new URLSearchParams(window.location.search).has('cat')) return true
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export default function Loader({ onDone }) {
  const { t } = useLang()
  const [p, setP] = useState(0)         // porcentaje de 0 a 100
  const [out, setOut] = useState(false) // true = desvanecer

  useEffect(() => {
    if (shouldSkipLoader()) {
      onDone()
      return
    }
    const t0 = performance.now()
    let raf
    let t1
    let t2
    const tick = (now) => {
      const v = Math.min(1, (now - t0) / 950)
      setP(Math.round(v * 100))
      if (v < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        try {
          sessionStorage.setItem(SESSION_KEY, '1')
        } catch {
          // Ignorar errores de almacenamiento.
        }
        t1 = setTimeout(() => setOut(true), 150)
        t2 = setTimeout(onDone, 550)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [onDone])

  if (shouldSkipLoader()) return null

  return (
    <div className={'ld' + (out ? ' out' : '')} aria-hidden="true">
      <div className="ld-box corners">
        <img
          src={covers.yo?.thumb || cats.yo?.[0]}
          alt=""
          fetchPriority="high"
          style={{ clipPath: `inset(${100 - p}% 0 ${100 - p}% 0)` }}
        />
        <p>{t.loader.loading(p)}</p>
      </div>
    </div>
  )
}
