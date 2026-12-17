import { useState } from 'react'
import LangProvider from './components/LangProvider'
import Loader from './components/Loader'
import Header from './components/Header'
import Hero from './components/Hero'
import Works from './components/Works'
import Profile from './components/Profile'
import Contact from './components/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <LangProvider>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <Header />
      <main>
        {/* ready avisa al hero cuándo animar la entrada del nombre. */}
        <Hero ready={!loading} />
        <Works />
        <Profile />
        <Contact />
      </main>
    </LangProvider>
  )
}
