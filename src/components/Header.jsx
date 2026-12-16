import Roll from './Roll'

// id = destino del enlace, label = texto visible
const LINKS = [
  { id: 'home', label: 'inicio' },
  { id: 'works', label: 'trabajo' },
  { id: 'profile', label: 'perfil' },
  { id: 'contact', label: 'contacto' },
]

export default function Header() {
  return (
    <header className="hd">
      {/* Logo: las iniciales dentro de las esquinas del visor. */}
      <a className="logo corners" href="#home" aria-label="Jonathan Torres, inicio">JT</a>

      <nav className="hd-nav">
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`}><Roll>{l.label}</Roll></a>
        ))}
      </nav>

      <a className="btn" href="https://instagram.com/jonathan.ttv"
         target="_blank" rel="noopener">
        <Roll>Instagram</Roll>
      </a>
    </header>
  )
}
