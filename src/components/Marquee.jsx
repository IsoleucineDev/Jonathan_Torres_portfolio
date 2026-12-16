import { cats } from '../images'

const ORDER = ['producto', 'cosplay', 'eventos', 'moda-editorial', 'conciertos', 'inmobiliario']

export default function Marquee() {
  // Reparte: 1ª foto de cada categoría, luego la 2ª de cada una, luego la 3ª.
  const photos = [0, 1, 2]
    .flatMap((i) => ORDER.map((c) => (cats[c] || [])[i]))
    .filter(Boolean)

  if (!photos.length) return null

  return (
    <div className="viewport">
      <div className="track">
        {/* Duplicadas para que el loop no tenga salto. */}
        {[...photos, ...photos].map((src, i) => (
          <img key={i} src={src} alt="" />
        ))}
      </div>
    </div>
  )
}
