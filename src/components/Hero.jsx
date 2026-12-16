import Marquee from './Marquee'
import Roll from './Roll'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <span className="lbl">(portfolio)</span>
      <h1>Jonathan<br /><span>Torres</span></h1>

      <div className="hero-row">
        <p>Fotografía de moda, retrato, editorial y producto.</p>
        <a className="btn pink" href="https://instagram.com/jonathan.ttv"
           target="_blank" rel="noopener">
          <Roll>@jonathan.ttv</Roll>
        </a>
        <a className="btn" href="#works"><Roll>ver works ↓</Roll></a>
      </div>

      <Marquee />
    </section>
  )
}
