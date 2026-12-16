import Roll from './Roll'

// CAMBIA este correo por el real.
const EMAIL = 'hola@ejemplo.com'

export default function Contact() {
  return (
    <>
      <section id="contact">
        <h2>Contacto</h2>
        <p className="lead">Escribe con la fecha, el lugar y el tipo de sesión.</p>
        <a className="mail" href={`mailto:${EMAIL}`}><Roll>{EMAIL}</Roll></a>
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
