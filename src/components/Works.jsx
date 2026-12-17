import { useCallback, useEffect, useRef, useState } from 'react'
import { cats, covers, sessions } from '../images'
import { useLang } from '../i18n'
import Viewer from './Viewer'

// key = carpeta de fotos
const CAT_KEYS = [
  'moda-editorial',
  'retrato',
  'producto',
  'inmobiliario',
  'eventos',
  'conciertos',
  'cosplay',
]

function buildViewerUrl(catKey, subId) {
  const url = new URL(window.location.href)
  if (catKey) {
    url.searchParams.set('cat', catKey)
    if (subId) url.searchParams.set('sub', subId)
    else url.searchParams.delete('sub')
  } else {
    url.searchParams.delete('cat')
    url.searchParams.delete('sub')
  }
  return url.pathname + url.search + url.hash
}

function readViewerFromUrl() {
  if (typeof window === 'undefined') return null
  const params = new URLSearchParams(window.location.search)
  const cat = params.get('cat')
  if (!cat || !CAT_KEYS.includes(cat) || !(cats[cat] || []).length) return null
  return { key: cat, sub: params.get('sub') }
}

export default function Works() {
  const { t } = useLang()
  const [openState, setOpenState] = useState(readViewerFromUrl)
  const pushedHistory = useRef(false)
  const lastTrigger = useRef(null)

  useEffect(() => {
    const onPopState = () => {
      pushedHistory.current = false
      setOpenState(readViewerFromUrl())
    }
    addEventListener('popstate', onPopState)
    return () => removeEventListener('popstate', onPopState)
  }, [])

  const openCategory = (key, triggerEl) => {
    lastTrigger.current = triggerEl || document.activeElement
    const firstSub = sessions[key]?.[0]?.id || null
    const nextUrl = buildViewerUrl(key, firstSub)
    history.pushState({ viewer: true, cat: key }, '', nextUrl)
    pushedHistory.current = true
    setOpenState({ key, sub: firstSub })
  }

  const syncSubsection = useCallback((catKey, subId) => {
    const nextUrl = buildViewerUrl(catKey, subId)
    history.replaceState({ viewer: true, cat: catKey }, '', nextUrl)
  }, [])

  const closeViewer = useCallback(() => {
    if (pushedHistory.current) {
      pushedHistory.current = false
      history.back()
    } else {
      history.replaceState(null, '', buildViewerUrl(null, null))
      setOpenState(null)
    }
    const trigger = lastTrigger.current
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus())
    }
  }, [])

  return (
    <section id="works">
      <h2>{t.works.heading}</h2>
      <p className="lead">{t.works.lead}</p>

      <div className="cards">
        {CAT_KEYS.map((key) => {
          const label = t.works.categories[key]
          const list = cats[key] || []
          const cover = covers[key]
          if (!list.length || !cover) {
            return (
              <div className="card empty" key={key}>
                <span>{label}<br />{t.works.comingSoon}</span>
              </div>
            )
          }
          return (
            <button
              type="button"
              className="card corners"
              key={key}
              onClick={(e) => openCategory(key, e.currentTarget)}
              aria-label={t.works.cardAria(label, list.length)}
            >
              <img
                src={cover.thumb}
                srcSet={`${cover.thumb} 560w, ${cover.url} 1600w`}
                sizes="(max-width: 539px) 92vw, (max-width: 768px) 46vw, 52vw"
                alt={t.works.coverAlt(label)}
                loading="lazy"
                decoding="async"
              />
              <span className="card-info">
                <span className="card-t">{label}</span>
                <span className="card-count">{t.works.photosCount(list.length)}</span>
              </span>
            </button>
          )
        })}
      </div>

      {openState && (
        <Viewer
          cat={{ key: openState.key, label: t.works.categories[openState.key] }}
          initialSub={openState.sub}
          onSubsectionChange={syncSubsection}
          onClose={closeViewer}
        />
      )}
    </section>
  )
}
