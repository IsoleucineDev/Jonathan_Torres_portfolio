import { cats } from '../images'
import Roll from './Roll'

const TEXT = [
  'Soy Jonathan, fotógrafo. Busco la luz, el momento y el gesto que hacen que una foto se quede.',
  'Moda, editorial, producto, inmuebles, eventos, conciertos y cosplay. Si tienes una idea, cuéntamela y la convertimos en fotos.',
]

export default function Profile() {
  const photo = (cats.yo || [])[1] || (cats.yo || [])[0]

  return (
    <section id="profile">
      <h2>Perfil</h2>
      <div className="profile">
        {photo && (
          <div className="profile-photo corners">
            <img src={photo} alt="Retrato de Jonathan Torres" loading="lazy" />
          </div>
        )}
        <div>
          {TEXT.map((t) => <p key={t}>{t}</p>)}
          <div className="links">
            <a className="btn" href="https://instagram.com/jonathan.ttv"
               target="_blank" rel="noopener">
              <Roll>@jonathan.ttv</Roll>
            </a>
            <a className="btn ghost" href="https://www.behance.net/torreshctor1"
               target="_blank" rel="noopener">
              <Roll>Behance</Roll>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
