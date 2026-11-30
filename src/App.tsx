import { Elsewhere } from './components/Elsewhere'
import { StatusDot } from './components/StatusDot'
import { ThemeToggle } from './components/ThemeToggle'
import { DISCORD_USER_ID } from './config'
import { ABOUT, HANDLE, LINKS, NAME, TAGLINE } from './content'

function App() {
  const year = new Date().getFullYear()

  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="nav-inner">
          <a className="who" href="#top" aria-label={`${NAME}, @${HANDLE}`}>
            <span className="who-icon">
              <img src="/img/avatar-160.webp" alt="" width={24} height={24} />
              <StatusDot userId={DISCORD_USER_ID} />
            </span>
            <b className="handle">@{HANDLE}</b>
          </a>
          <ThemeToggle />
        </div>
      </header>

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

      <footer className="foot">
        <span>© {year} {NAME}</span>
        <span>yonoah.xyz</span>
      </footer>
    </div>
  )
}

export default App
