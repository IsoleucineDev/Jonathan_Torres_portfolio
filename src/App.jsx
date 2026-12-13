import { useState } from 'react'
import Loader from './components/Loader'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Works from './components/Works'

export default function App() {
  // true mientras se muestra la pantalla de carga
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Works />
      </main>
    </>
  )
}
