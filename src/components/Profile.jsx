import { cats } from '../images'
import FloatingWindow from './FloatingWindow'
import Reveal from './Reveal'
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
      <Reveal>
        <span className="lbl">(profile)</span>
        <h2>profile.jpg</h2>
        <div className="profile">
          {photo && (
            <FloatingWindow name="profile.jpg" src={photo}
              style={{ position: 'relative', width: '100%' }} />
          )}
          <div>
            {TEXT.map((t) => <p key={t}>{t}</p>)}
            <a className="btn pink" href="https://instagram.com/jonathan.ttv"
               target="_blank" rel="noopener">
              <Roll>@jonathan.ttv ↗</Roll>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
