import { useEffect, useId, useState } from 'react'

export type Status = 'online' | 'idle' | 'dnd' | 'offline'

type Presence = {
  discord_user: unknown
  discord_status: Status
}

export const STATUS_LABEL: Record<Status, string> = {
  online: 'Online',
  idle: 'Idle',
  dnd: 'Do not disturb',
  offline: 'Offline',
}

const SOCKET = 'wss://api.lanyard.rest/socket'
const REST = 'https://api.lanyard.rest/v1/users/'

function isPresence(value: unknown): value is Presence {
  return !!value && typeof value === 'object' && 'discord_user' in value && 'discord_status' in value
}

export function useLanyard(id: string) {
  const [presence, setPresence] = useState<Presence | null>(null)

  useEffect(() => {
    if (!id) return
    let closed = false
    let socket: WebSocket | null = null
    let heartbeat = 0
    let retry = 0
    let poll = 0
    let attempts = 0

    const fetchRest = () =>
      fetch(REST + id)
        .then((res) => res.json())
        .then((body) => {
          if (!closed) setPresence(body?.success && isPresence(body.data) ? body.data : null)
        })
        .catch(() => {})

    function connect() {
      if (closed || typeof WebSocket === 'undefined') return
      socket = new WebSocket(SOCKET)
      socket.onmessage = (event) => {
        let msg: { op: number; t?: string; d?: unknown }
        try {
          msg = JSON.parse(String(event.data))
        } catch {
          return
        }
        if (msg.op === 1) {
          const interval = (msg.d as { heartbeat_interval?: number })?.heartbeat_interval ?? 30000
          socket?.send(JSON.stringify({ op: 2, d: { subscribe_to_id: id } }))
          window.clearInterval(heartbeat)
          heartbeat = window.setInterval(
            () => socket?.readyState === 1 && socket.send(JSON.stringify({ op: 3 })),
            interval,
          )
        } else if (msg.op === 0 && (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE')) {
          attempts = 0
          window.clearInterval(poll)
          poll = 0
          setPresence(isPresence(msg.d) ? msg.d : null)
        }
      }
      socket.onclose = () => {
        window.clearInterval(heartbeat)
        if (closed) return
        if (!poll) poll = window.setInterval(fetchRest, 30000)
        retry = window.setTimeout(connect, Math.min(30000, 1000 * 2 ** attempts++))
      }
    }

    fetchRest()
    connect()
    return () => {
      closed = true
      window.clearInterval(heartbeat)
      window.clearInterval(poll)
      window.clearTimeout(retry)
      socket?.close()
    }
  }, [id])

  return presence
}

export function statusOf(presence: Presence | null): Status | null {
  if (!presence) return null
  return STATUS_LABEL[presence.discord_status] ? presence.discord_status : 'offline'
}

// Original vector status shapes, drawn on a 16-unit grid. The cut-outs are SVG masks, so they stay
// transparent and crisp at any size and in both themes.
export function StatusIcon({ status, size = 10 }: { status: Status; size?: number }) {
  const maskId = useId()
  return (
    <svg
      className="status-icon"
      data-status={status}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      {status === 'online' ? <circle cx="8" cy="8" r="8" fill="currentColor" /> : null}
      {status === 'idle' ? (
        <>
          <mask id={maskId}>
            <rect width="16" height="16" fill="#fff" />
            <circle cx="3.7" cy="3.7" r="5.4" fill="#000" />
          </mask>
          <circle cx="8" cy="8" r="8" fill="currentColor" mask={`url(#${maskId})`} />
        </>
      ) : null}
      {status === 'dnd' ? (
        <>
          <mask id={maskId}>
            <rect width="16" height="16" fill="#fff" />
            <rect x="3.6" y="6.4" width="8.8" height="3.2" rx="1.6" fill="#000" />
          </mask>
          <circle cx="8" cy="8" r="8" fill="currentColor" mask={`url(#${maskId})`} />
        </>
      ) : null}
      {status === 'offline' ? (
        <>
          <mask id={maskId}>
            <rect width="16" height="16" fill="#fff" />
            <circle cx="8" cy="8" r="3.6" fill="#000" />
          </mask>
          <circle cx="8" cy="8" r="8" fill="currentColor" mask={`url(#${maskId})`} />
        </>
      ) : null}
    </svg>
  )
}

export function StatusDot({ userId }: { userId: string }) {
  const presence = useLanyard(userId)
  const status = statusOf(presence)
  if (!userId || !status) return null
  return (
    <span
      className="status-badge"
      data-status={status}
      title={`Discord: ${STATUS_LABEL[status]}`}
      role="img"
      aria-label={`Discord: ${STATUS_LABEL[status]}`}
    >
      <StatusIcon status={status} size={12} />
    </span>
  )
}
