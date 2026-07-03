import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Scoring from './components/Scoring.jsx'
import Clubs from './components/Clubs.jsx'
import Venues from './components/Venues.jsx'
import Rules from './components/Rules.jsx'
import Footer from './components/Footer.jsx'
import useScrollReveal from './hooks/useScrollReveal.js'

export default function App() {
  useScrollReveal()

  return (
    <>
      <Nav />
      <Hero />
      <Scoring />
      <Clubs />
      <Venues />
      <Rules />
      <Footer />
    </>
  )
}
