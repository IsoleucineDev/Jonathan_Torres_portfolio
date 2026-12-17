import moda from '../assets/thumbs/moda-editorial/gyaru 43.jpg.webp'
import producto from '../assets/thumbs/producto/Jonathan_HAMBURGUESA_web.jpg.webp'
import inmobiliario from '../assets/thumbs/inmobiliario/gym 52.jpg.webp'
import eventos from '../assets/thumbs/eventos/desfile_5.jpg.webp'
import conciertos from '../assets/thumbs/conciertos/merkadita_120.jpg.webp'
import cosplay from '../assets/thumbs/cosplay/boom_mania_30.jpg.webp'

const FEATURED = [moda, producto, inmobiliario, eventos, conciertos, cosplay]

export default function Marquee() {
  // Repetimos la selección para llenar pantallas anchas y hacer loop sin salto.
  const half = [...FEATURED, ...FEATURED]

  return (
    <div className="viewport">
      <div className="track">
        {[...half, ...half].map((src, i) => (
          <img key={i} src={src} alt="" decoding="async" />
        ))}
      </div>
    </div>
  )
}
