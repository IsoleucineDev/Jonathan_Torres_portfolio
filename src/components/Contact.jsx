import { useLang } from '../i18n'
import Roll from './Roll'

const EMAIL = 'tvjonathan42@gmail.com'

// 52 = código de México. Va sin espacios ni signo +.
const WA_NUMBER = '525568833579'

export default function Contact() {
  const { t } = useLang()
  // encodeURIComponent convierte espacios y acentos a un formato válido para la URL.
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.contact.waText)}`

  return (
    <>
      <section id="contact">
        <h2>{t.contact.heading}</h2>
        <p className="lead">{t.contact.lead}</p>

        <a className="mail" href={`mailto:${EMAIL}`}><Roll>{EMAIL}</Roll></a>

        <div className="links">
          <a className="btn" href={waLink} target="_blank" rel="noopener">
            <Roll>WhatsApp</Roll>
          </a>
          <a className="btn ghost" href="https://instagram.com/jonathan.ttv"
             target="_blank" rel="noopener">
            <Roll>Instagram</Roll>
          </a>
          <a className="btn ghost" href="https://www.behance.net/torreshctor1"
             target="_blank" rel="noopener">
            <Roll>Behance</Roll>
          </a>
        </div>
      </section>

      <footer className="ft">
        <span>© 2026 Jonathan Torres</span>
        <span>
          {t.contact.developedBy}{' '}
          <a href="https://isoleucinedev.netlify.app/" target="_blank" rel="noopener">
            IsoleucineDev
          </a>
        </span>
      </footer>
    </>
  )
}
