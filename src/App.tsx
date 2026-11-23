import { useCallback, useRef, useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { ExperienceStrip } from './components/ExperienceCard'
import { Player, type PlayerHandle } from './components/Player'
import { DiscordStatus } from './components/DiscordStatus'
import { LocalTime } from './components/LocalTime'
import { Wordmark } from './components/Wordmark'
import { DISCORD_USER_ID } from './config'
import { tracks } from './tracks'

const BIO = 'Software developer with a passion for technology, the outdoors, and spending quality time with friends and family.'
const GITHUB = 'https://github.com/cendxr'

const positions = [
  {
    name: 'Fluid Compact', role: 'Team Leader',
    description: 'Fluid Compact is a design community focused on high-quality graphics, liveries, and general design work. It offers ready-made releases and custom orders, with upcoming bundles bringing together coordinated designs and packages.',
    href: 'https://discord.gg/Ze95NPg57m', logoSrc: '/fluid-compact.png',
  },
  {
    name: 'Collective', role: 'Team',
    description: 'Collective is a Discord security platform focused on helping communities guard against abuse and maintain safer, well-managed servers.',
    href: 'https://discord.gg/GT9WPxm689', logoSrc: '/collective.png',
  },
  {
    name: 'Alaska Roleplay', role: 'Owner',
    description: 'Alaska Roleplay is a community focused on delivering a high-quality roleplay experience, bringing players together to create engaging stories and meaningful interactions.',
    href: 'https://discord.gg/alaskarp', logoSrc: '/alaska-roleplay.png',
  },
]

function App() {
  const playerRef = useRef<PlayerHandle>(null)
  const [playing, setPlaying] = useState(false)
  const onPlayingChange = useCallback((value: boolean) => setPlaying(value), [])

  return (
    <div className="site">
      <header className="top">
        <span className="top-mark">yonoah</span>
        <LocalTime />
      </header>

      <main className="page">
        <section className="hero" aria-label="About">
          <p className="hello">hi, i'm</p>
          <Wordmark />
          <p className="bio">{BIO}</p>
          <div className="actions">
            <a className="btn btn-solid" href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            {tracks.length > 0 && (
              <button type="button" className="btn btn-ghost" data-on={playing || undefined} onClick={() => playerRef.current?.toggle()}>
                {playing ? (
                  <span className="eq" aria-hidden="true"><i /><i /><i /></span>
                ) : (
                  <Play size={13} strokeWidth={0} fill="currentColor" aria-hidden="true" />
                )}
                {playing ? 'Playing the soundtrack' : 'Play the soundtrack'}
              </button>
            )}
          </div>
        </section>

        <section className="block" aria-labelledby="now-title">
          <h2 className="label" id="now-title">
            <span className="label-num">01</span>
            Right now
          </h2>
          <div className="rows">
            <Player ref={playerRef} tracks={tracks} onPlayingChange={onPlayingChange} />
            <DiscordStatus userId={DISCORD_USER_ID} />
          </div>
        </section>

        <section className="block" aria-labelledby="work-title">
          <h2 className="label" id="work-title">
            <span className="label-num">02</span>
            Experience
          </h2>
          <div className="rows">
            {positions.map((position) => <ExperienceStrip key={position.name} {...position} />)}
          </div>
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Noah</span>
        <span className="foot-hint">
          <span className="hint-pointer">Move closer to the name. Or press play.</span>
          <span className="hint-touch">Press play and watch the name.</span>
        </span>
      </footer>
    </div>
  )
}

export default App
