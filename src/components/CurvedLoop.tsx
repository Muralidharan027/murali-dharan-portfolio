import { useEffect, useId, useRef, useState } from 'react'
import type { PointerEvent } from 'react'

interface CurvedLoopProps {
  items: readonly string[]
  speed?: number
  curveAmount?: number
  direction?: 'left' | 'right'
  fontSize?: number
  fontWeight?: number
  interactive?: boolean
  pauseOnHover?: boolean
}

export default function CurvedLoop({
  items,
  speed = 2,
  curveAmount = 400,
  direction = 'left',
  fontSize = 96,
  fontWeight = 700,
  interactive = true,
  pauseOnHover = false,
}: CurvedLoopProps) {
  const pathId = useId()
  const measureRef = useRef<SVGTextElement>(null)
  const textPathRef = useRef<SVGTextPathElement>(null)
  const position = useRef(0)
  const drag = useRef<{ id: number; x: number } | null>(null)
  const hovering = useRef(false)
  const [paused, setPaused] = useState(false)
  const text = items.join(' ✦ ') + ' ✦ '
  const rise = Math.min(68, Math.max(0, curveAmount / 6))

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const textPath = textPathRef.current
    const measure = measureRef.current
    const track = textPath?.ownerSVGElement
    if (!textPath || !measure || !track) return

    let frame = 0
    let last = 0
    let width = 0
    let visible = false

    function tick(now: number) {
      if (!textPath || !measure) return
      const elapsed = last ? Math.min(now - last, 34) : 0
      last = now
      if (!paused && !drag.current && !(pauseOnHover && hovering.current)) {
        position.current += (direction === 'left' ? -1 : 1) * speed * elapsed / 16
      }
      if (width > 0) {
        const offset = ((position.current % width) + width) % width - width
        textPath.setAttribute('startOffset', String(offset))
      }
      frame = requestAnimationFrame(tick)
    }

    const syncMotion = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (visible && !document.hidden && !preference.matches) {
        width = measure.getComputedTextLength()
        frame = requestAnimationFrame(tick)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncMotion()
    })
    observer.observe(track)
    document.addEventListener('visibilitychange', syncMotion)
    preference.addEventListener('change', syncMotion)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncMotion)
      preference.removeEventListener('change', syncMotion)
    }
  }, [direction, paused, pauseOnHover, speed, text])

  function beginDrag(event: PointerEvent<SVGSVGElement>) {
    if (!interactive || !event.isPrimary || event.button !== 0) return
    drag.current = { id: event.pointerId, x: event.clientX }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveDrag(event: PointerEvent<SVGSVGElement>) {
    if (drag.current?.id !== event.pointerId) return
    position.current += (event.clientX - drag.current.x) * 1440 / event.currentTarget.getBoundingClientRect().width
    drag.current.x = event.clientX
  }

  return (
    <div className="curved-loop">
      <button className="curved-loop-control" type="button" onClick={() => setPaused((current) => !current)}>
        {paused ? 'Resume ribbon' : 'Pause ribbon'}
      </button>
      <ul className="curved-loop-labels" aria-label="Areas of focus">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <svg
        className={interactive ? 'curved-loop-track is-interactive' : 'curved-loop-track'}
        viewBox="0 0 1440 175"
        aria-hidden="true"
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onLostPointerCapture={() => { drag.current = null }}
        onPointerEnter={() => { hovering.current = true }}
        onPointerLeave={() => { hovering.current = false }}
      >
        <defs><path id={pathId} d={`M-80 153 Q720 ${153 - rise * 2} 1520 153 H6100`} /></defs>
        <text fontSize={fontSize} fontWeight={fontWeight} xmlSpace="preserve" opacity="0" ref={measureRef}>{text}</text>
        <text fontSize={fontSize} fontWeight={fontWeight} xmlSpace="preserve">
          <textPath href={`#${pathId}`} ref={textPathRef}>{text.repeat(5)}</textPath>
        </text>
      </svg>
    </div>
  )
}
