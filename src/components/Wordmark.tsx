import { useEffect, useRef } from 'react'
import { audioLevel } from '../level'

// The name is set in Geist's variable axis. Each letter leans heavier as the pointer
// gets close, and the whole word breathes with the music when the soundtrack plays.
const REST = 480
const NEAR = 880
const MUSIC = 220
const START = 120
const RADIUS = 260

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Wordmark() {
  const rootRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const letters = Array.from(root.querySelectorAll<HTMLElement>('[data-w]'))
    const photo = root.querySelector<HTMLElement>('.wm-photo')
    if (reducedMotion()) {
      letters.forEach((el) => (el.style.fontVariationSettings = `'wght' ${REST}`))
      return
    }

    const weights = letters.map(() => START)
    const pointer = { x: 0, y: 0, active: false }
    const born = performance.now()
    let scale = 1
    let frame = 0

    const tick = (now: number) => {
      const level = audioLevel.value
      let moving = level > 0.001
      letters.forEach((el, i) => {
        const delay = 260 + i * 110
        if (now - born < delay) {
          moving = true
          return
        }
        let near = 0
        if (pointer.active) {
          const r = el.getBoundingClientRect()
          const dx = pointer.x - (r.left + r.width / 2)
          const dy = (pointer.y - (r.top + r.height / 2)) * 1.4
          const t = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS)
          near = t * t * (3 - 2 * t)
        }
        const target = REST + (NEAR - REST) * near + MUSIC * level * (1 - near * 0.6)
        const next = weights[i] + (target - weights[i]) * (now - born < delay + 900 ? 0.06 : 0.14)
        if (Math.abs(target - next) > 0.4) moving = true
        weights[i] = next
        el.style.fontVariationSettings = `'wght' ${next.toFixed(1)}`
      })
      if (photo) {
        const target = 1 + level * 0.07
        scale += (target - scale) * 0.2
        photo.style.setProperty('--beat', scale.toFixed(4))
        if (Math.abs(target - scale) > 0.0005) moving = true
      }
      frame = moving || pointer.active ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
      wake()
    }
    const onLeave = () => {
      pointer.active = false
      wake()
    }
    const onLevel = () => wake()

    frame = requestAnimationFrame(tick)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    window.addEventListener('yonoah:level', onLevel)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      window.removeEventListener('yonoah:level', onLevel)
    }
  }, [])

  return (
    <h1 className="wordmark" aria-label="Noah" ref={rootRef}>
      <span className="wm-ch" data-w style={{ animationDelay: '120ms' }} aria-hidden="true">n</span>
      <span className="wm-photo" style={{ animationDelay: '220ms' }} aria-hidden="true">
        <img src="/noah-avatar.webp" alt="" width={384} height={384} decoding="async" />
      </span>
      <span className="wm-ch" data-w style={{ animationDelay: '320ms' }} aria-hidden="true">a</span>
      <span className="wm-ch" data-w style={{ animationDelay: '420ms' }} aria-hidden="true">h</span>
    </h1>
  )
}
