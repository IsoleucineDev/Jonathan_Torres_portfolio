import { useState } from 'react'
import { cats } from '../images'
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

export default function Works() {
  const { t } = useLang()
  const [openKey, setOpenKey] = useState(null) // categoría abierta en el visor

  return (
    <section id="works">
      <h2>{t.works.heading}</h2>
      <p className="lead">{t.works.lead}</p>

      <div className="cards">
        {CAT_KEYS.map((key) => {
          const label = t.works.categories[key]
          const list = cats[key] || []
          if (!list.length) {
            return (
              <div className="card empty" key={key}>
                <span>{label}<br />{t.works.comingSoon}</span>
              </div>
            )
          }
          return (
            <button className="card corners" key={key} onClick={() => setOpenKey(key)}
                    aria-label={t.works.cardAria(label, list.length)}>
              <img src={list[0]} alt={t.works.coverAlt(label)} loading="lazy" />
              <span className="card-info">
                <span className="card-t">{label}</span>
                <span className="card-count">{t.works.photosCount(list.length)}</span>
              </span>
            </button>
          )
        })}
      </div>

      {openKey && (
        <Viewer
          cat={{ key: openKey, label: t.works.categories[openKey] }}
          onClose={() => setOpenKey(null)}
        />
      )}
    </section>
  )
}
