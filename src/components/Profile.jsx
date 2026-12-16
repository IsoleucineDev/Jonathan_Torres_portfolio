import { cats } from '../images'
import Roll from './Roll'

// CAMBIA este texto por la presentación real de Jonathan.
const TEXT = [
  'Texto de ejemplo: aquí va una presentación corta de Jonathan.',
  'Segunda línea de ejemplo: qué fotografía, dónde trabaja y cómo colaborar.',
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
          <a className="btn" href="https://instagram.com/jonathan.ttv"
             target="_blank" rel="noopener">
            <Roll>@jonathan.ttv</Roll>
          </a>
        </div>
      </div>
    </section>
  )
}
