import { useEffect, useState } from 'react'
import { useLang } from '../i18n'
import Roll from './Roll'

const EMAIL = 'tvjonathan42@gmail.com'

// 52 = código de México. Va sin espacios ni signo +.
const WA_NUMBER = '525568833579'

export default function Contact() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [form, setForm] = useState({
    name: '',
    reply: '',
    type: 'moda-editorial',
    when: '',
    message: '',
    'bot-field': '',
  })

  // encodeURIComponent convierte espacios y acentos a un formato válido para la URL.
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.contact.waText)}`

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      // Fallback para navegadores sin permiso de portapapeles.
      const input = document.createElement('input')
      input.value = EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
    }
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const body = new URLSearchParams({
        'form-name': 'cotizacion',
        ...form,
      }).toString()
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      if (!res.ok) throw new Error('Form submission failed')
      setStatus('sent')
      setForm({
        name: '',
        reply: '',
        type: 'moda-editorial',
        when: '',
        message: '',
        'bot-field': '',
      })
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section id="contact">
        <h2>{t.contact.heading}</h2>
        <p className="lead">{t.contact.lead}</p>

        <div className="mail-row">
          <a className="mail" href={`mailto:${EMAIL}`}><Roll>{EMAIL}</Roll></a>
          <button
            type="button"
            className="btn ghost copy-btn"
            onClick={copyEmail}
            aria-live="polite"
          >
            {copied ? t.contact.copiedEmail : t.contact.copyEmail}
          </button>
        </div>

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

        <form
          name="cotizacion"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          className="quote-form corners"
          onSubmit={onSubmit}
        >
          <input type="hidden" name="form-name" value="cotizacion" />
          <p className="sr-only">
            <label>
              No llenar: <input name="bot-field" value={form['bot-field']} onChange={onChange} />
            </label>
          </p>

          <h3 className="lbl quote-title">{t.contact.form.heading}</h3>

          <div className="quote-grid">
            <label className="field">
              <span>{t.contact.form.nameLabel}</span>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={onChange}
                placeholder={t.contact.form.namePlaceholder}
                autoComplete="name"
              />
            </label>

            <label className="field">
              <span>{t.contact.form.replyLabel}</span>
              <input
                type="text"
                name="reply"
                required
                value={form.reply}
                onChange={onChange}
                placeholder={t.contact.form.replyPlaceholder}
                autoComplete="email"
              />
            </label>

            <label className="field">
              <span>{t.contact.form.typeLabel}</span>
              <select name="type" value={form.type} onChange={onChange}>
                {Object.entries(t.works.categories).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
                <option value="otro">{t.contact.form.typeOther}</option>
              </select>
            </label>

            <label className="field">
              <span>{t.contact.form.whenLabel}</span>
              <input
                type="text"
                name="when"
                value={form.when}
                onChange={onChange}
                placeholder={t.contact.form.whenPlaceholder}
              />
            </label>

            <label className="field field-full">
              <span>{t.contact.form.messageLabel}</span>
              <textarea
                name="message"
                rows="3"
                required
                value={form.message}
                onChange={onChange}
                placeholder={t.contact.form.messagePlaceholder}
              />
            </label>
          </div>

          <div className="quote-actions">
            <button type="submit" className="btn" disabled={status === 'sending'}>
              {status === 'sending' ? t.contact.form.sending : t.contact.form.submit}
            </button>
            {status === 'sent' && (
              <p className="quote-msg ok" role="status">{t.contact.form.success}</p>
            )}
            {status === 'error' && (
              <p className="quote-msg err" role="alert">{t.contact.form.error}</p>
            )}
          </div>
        </form>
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
