import Roll from './Roll'

const EMAIL = 'tvjonathan42@gmail.com'
const PHONE_TEXT = '55 6883 3579'
const PHONE_LINK = 'tel:+525568833579' // +52 = México, sin espacios

export default function Contact() {
  return (
    <>
      <section id="contact">
        <h2>Contacto</h2>
        <p className="lead">Escribe con la fecha, el lugar y el tipo de sesión.</p>

        <a className="mail" href={`mailto:${EMAIL}`}><Roll>{EMAIL}</Roll></a>

        <div className="links">
          <a className="btn" href={PHONE_LINK}><Roll>{PHONE_TEXT}</Roll></a>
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
          Desarrollado por{' '}
          <a href="https://isoleucinedev.netlify.app/" target="_blank" rel="noopener">
            IsoleucineDev
          </a>
        </span>
      </footer>
    </>
  )
}
