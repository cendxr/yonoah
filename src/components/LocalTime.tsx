import { useEffect, useState } from 'react'

const ZONE = 'America/Anchorage'
const fmt = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hour: 'numeric', minute: '2-digit' })

export function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  const parts = fmt.formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return (
    <time className="local-time" dateTime={now.toISOString()} aria-label={`Local time in Alaska, ${fmt.format(now)}`}>
      <span className="lt-place">Alaska</span>
      <span className="lt-clock">
        {get('hour')}
        <span className="lt-colon" data-on={now.getSeconds() % 2 === 0 || undefined}>:</span>
        {get('minute')} {get('dayPeriod')}
      </span>
    </time>
  )
}
