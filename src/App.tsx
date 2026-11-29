import { Elsewhere } from './components/Elsewhere'
import { StatusDot } from './components/StatusDot'
import { ThemeToggle } from './components/ThemeToggle'
import { DISCORD_USER_ID } from './config'
import { HANDLE, LINKS, NAME, TAGLINE } from './content'

function App() {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>

      <header className="top">
        <a className="who" href="#top" aria-label={`${NAME}, @${HANDLE}`}>
          <span className="who-icon">
            <img src="/img/avatar-160.webp" alt="" width={22} height={22} />
            <StatusDot userId={DISCORD_USER_ID} />
          </span>
          <b className="handle">@{HANDLE}</b>
        </a>
        <div className="top-right">
          <ThemeToggle />
          <Elsewhere items={LINKS} />
        </div>
      </header>

      <main id="main" className="hero">
        <div className="mark">
          <h1 className="wordmark">
            <span className="sr-only">{NAME}</span>
            <span className="ch" aria-hidden="true">n</span>
            <span className="photo" aria-hidden="true">
              <img
                src="/img/avatar-720.webp"
                alt=""
                width={720}
                height={720}
                fetchPriority="high"
              />
            </span>
            <span className="ch" aria-hidden="true">a</span>
            <span className="ch" aria-hidden="true">h</span>
          </h1>
          <p className="bio">{TAGLINE}</p>
        </div>
      </main>

    </div>
  )
}

export default App
