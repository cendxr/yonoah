import { Elsewhere } from './components/Elsewhere'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ABOUT, LINKS, NAME, TAGLINE } from './content'

function App() {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>

      <Nav />

      <main id="main">
        <section className="hero" id="top">
          <h1 className="wordmark">
            <span className="sr-only">{NAME}</span>
            <span className="ch" aria-hidden="true">n</span>
            <span className="photo" aria-hidden="true">
              <img src="/img/avatar-720.webp" alt="" width={720} height={720} fetchPriority="high" />
            </span>
            <span className="ch" aria-hidden="true">a</span>
            <span className="ch" aria-hidden="true">h</span>
          </h1>
          <p className="tagline">{TAGLINE}</p>
          <p className="about">{ABOUT}</p>
        </section>

        <section className="elsewhere" aria-labelledby="elsewhere-title">
          <h2 id="elsewhere-title" className="section-title">
            Elsewhere.
          </h2>
          <Elsewhere items={LINKS} />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
