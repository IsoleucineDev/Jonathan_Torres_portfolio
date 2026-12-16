import Roll from './Roll'

const LINKS = ['home', 'works', 'profile', 'contact']

export default function Header() {
  return (
    <header className="hd">
      <b className="hd-logo">jt:ttv</b>

      {/* Menú en píldora, centrado. */}
      <nav className="pill-nav">
        {LINKS.map((l) => (
          <a key={l} href={`#${l}`}><Roll>{l}</Roll></a>
        ))}
      </nav>

      <a className="btn hd-right" href="https://instagram.com/jonathan.ttv"
         target="_blank" rel="noopener">
        <Roll>Instagram ↗</Roll>
      </a>
    </header>
  )
}
