import Reveal from './Reveal'
import Roll from './Roll'

// CAMBIA este correo por el real.
const EMAIL = 'hola@ejemplo.com'

export default function Contact() {
  return (
    <>
      <section id="contact">
        <Reveal>
          <span className="lbl">(contact)</span>
          <h2>contact.txt</h2>
          <a className="mail" href={`mailto:${EMAIL}`}><Roll>{EMAIL}</Roll></a>
        </Reveal>
      </section>
      <footer className="ft">
        <span>© 2026 Jonathan Torres</span>
        <span>web: IsoleucineDev</span>
      </footer>
    </>
  )
}
