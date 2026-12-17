import { useLang } from '../i18n'
import moda from '../assets/thumbs/moda-editorial/gyaru 43.jpg.webp'
import producto from '../assets/thumbs/producto/Jonathan_HAMBURGUESA_web.jpg.webp'
import inmobiliario from '../assets/thumbs/inmobiliario/gym 52.jpg.webp'
import eventos from '../assets/thumbs/eventos/desfile_5.jpg.webp'
import conciertos from '../assets/thumbs/conciertos/merkadita_120.jpg.webp'
import cosplay from '../assets/thumbs/cosplay/boom_mania_30.jpg.webp'

const FEATURED = [
  { src: moda, cat: 'moda-editorial' },
  { src: producto, cat: 'producto' },
  { src: inmobiliario, cat: 'inmobiliario' },
  { src: eventos, cat: 'eventos' },
  { src: conciertos, cat: 'conciertos' },
  { src: cosplay, cat: 'cosplay' },
]

export default function Marquee() {
  const { t } = useLang()
  // Repetimos la selección para llenar pantallas anchas y hacer loop sin salto.
  const half = [...FEATURED, ...FEATURED]

  return (
    <div className="viewport">
      <div className="track">
        {[...half, ...half].map((item, i) => {
          const isDuplicate = i >= FEATURED.length
          return (
            <img
              key={i}
              src={item.src}
              alt={isDuplicate ? '' : t.works.coverAlt(t.works.categories[item.cat])}
              aria-hidden={isDuplicate ? 'true' : undefined}
              decoding="async"
            />
          )
        })}
      </div>
    </div>
  )
}
