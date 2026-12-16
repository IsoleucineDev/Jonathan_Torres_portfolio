import { useState } from 'react'
import Loader from './components/Loader'
import Header from './components/Header'
<<<<<<< HEAD
import Hero from './components/Hero' 
=======
import Hero from './components/Hero'
>>>>>>> hero-windows
import Marquee from './components/Marquee'
import Works from './components/Works'

export default function App() {
<<<<<<< HEAD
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

=======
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
>>>>>>> hero-windows
