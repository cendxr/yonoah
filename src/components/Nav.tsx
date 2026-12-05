import { StatusDot } from './StatusDot'
import { ThemeToggle } from './ThemeToggle'
import { DISCORD_USER_ID } from '../config'
import { HANDLE, NAME } from '../content'

export function Nav({ current }: { current?: 'work' }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="who" href={current ? '/' : '#top'} aria-label={`${NAME}, @${HANDLE}`}>
          <span className="who-icon">
            <img src="/img/avatar-160.webp" alt="" width={24} height={24} />
            <StatusDot userId={DISCORD_USER_ID} />
          </span>
          <b className="handle">@{HANDLE}</b>
        </a>
        <div className="nav-actions">
          <a className="nav-link" href="/work" aria-current={current === 'work' ? 'page' : undefined}>
            Work
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
