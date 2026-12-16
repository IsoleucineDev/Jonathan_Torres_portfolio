import Roll from './Roll'

const EMAIL = 'tvjonathan42@gmail.com'

// 52 = código de México. Va sin espacios ni signo +.
const WA_NUMBER = '525568833579'
// Mensaje que aparece escrito en el chat; la persona puede editarlo antes de enviar.
const WA_TEXT = 'Hola Jonathan, vi tu portafolio y me gustaría cotizar una sesión.'
// encodeURIComponent convierte espacios y acentos a un formato válido para la URL.
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`

export default function Contact() {
  return (
    <>
      <section id="contact">
        <h2>Contacto</h2>
        <p className="lead">Cuéntame qué quieres fotografiar y para cuándo.</p>

        <a className="mail" href={`mailto:${EMAIL}`}><Roll>{EMAIL}</Roll></a>

        <div className="links">
          <a className="btn" href={WA_LINK} target="_blank" rel="noopener">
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
          Desarrollado por{' '}
          <a href="https://isoleucinedev.netlify.app/" target="_blank" rel="noopener">
            IsoleucineDev
          </a>
        </span>
      </footer>
    </>
  )
}
