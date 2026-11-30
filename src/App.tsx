import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Inventory from './components/Inventory'
import Contact from './components/Contact'
import WriteUp from './components/WriteUp'
import { writeups } from './writeups'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const writeup = writeups.find((w) => hash === `#/writeup/${w.slug}`)
  const slug = writeup?.slug
  const previousSlug = useRef(slug)

  useLayoutEffect(() => {
    if (slug) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (previousSlug.current) {
      // The main site wasn't in the DOM when the hash changed, so the browser couldn't jump to the anchor itself.
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
    previousSlug.current = slug
  }, [slug])

  return (
    <div className="page">
      {writeup ? (
        <WriteUp key={writeup.slug} writeup={writeup} />
      ) : (
        <>
          <Nav />
          <Hero />
          <About />
          <Projects />
          <Inventory />
          <Contact />
        </>
      )}
    </div>
  )
}
