import { useEffect, useState } from 'react'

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

export function StatusDot({ userId }: { userId: string }) {
  const presence = useLanyard(userId)
  const status = statusOf(presence)
  if (!userId || !status) return null
  return <span className="status-dot" data-status={status} title={`Discord: ${STATUS_LABEL[status]}`} role="img" aria-label={`Discord: ${STATUS_LABEL[status]}`} />
}
