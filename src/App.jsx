import { useState } from 'react'
import LogoIntro from './components/LogoIntro/LogoIntro'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home'

function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <>
      {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />}
      <Navbar />
      <Home />
    </>
  )
}

export default App
