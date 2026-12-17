import { cats } from '../images'
import { useLang } from '../i18n'
import Roll from './Roll'

export default function Profile() {
  const { t } = useLang()
  const photo = (cats.yo || [])[1] || (cats.yo || [])[0]

  return (
    <section id="profile">
      <h2>{t.profile.heading}</h2>
      <div className="profile">
        {photo && (
          <div className="profile-photo corners">
            <img src={photo} alt={t.profile.photoAlt} loading="lazy" />
          </div>
        )}
        <div>
          {t.profile.paragraphs.map((p) => <p key={p}>{p}</p>)}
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
