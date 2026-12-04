import { Fragment, useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import '../styles/variable-proximity.css'

interface VariableProximityProps {
  label: string
  containerRef: RefObject<HTMLElement | null>
  radius?: number
}

const gaussianEdge = Math.exp(-2)

export function VariableProximity({ label, containerRef, radius = 96 }: VariableProximityProps) {
  const rootRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const root = rootRef.current
    if (!container || !root) return

    const letters = Array.from(root.querySelectorAll<HTMLElement>('.variable-proximity-letter'))
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const levels = letters.map(() => 0)
    let target = levels.slice()
    let pointer: PointerEvent | null = null
    let frame = 0

    function animate() {
      frame = 0
      let settling = false
      letters.forEach((letter, index) => {
        const difference = target[index] - levels[index]
        const level = Math.abs(difference) < 0.005 ? target[index] : levels[index] + difference * 0.23
        if (level === levels[index]) return
        levels[index] = level
        letter.style.setProperty('--proximity', level.toFixed(3))
        settling ||= level !== target[index]
      })
      if (settling) frame = requestAnimationFrame(animate)
    }

    function updateTargets() {
      const position = motion.matches ? null : pointer
      target = letters.map(letter => {
        if (!position) return 0
        const { x, y, width, height } = letter.getBoundingClientRect()
        const distance = Math.hypot(position.clientX - x - width / 2, position.clientY - y - height / 2)
        return distance >= radius ? 0 : (Math.exp(-2 * (distance / radius) ** 2) - gaussianEdge) / (1 - gaussianEdge)
      })
      if (!frame) frame = requestAnimationFrame(animate)
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      pointer = event
      updateTargets()
    }

    function leave() {
      pointer = null
      updateTargets()
    }

    container.addEventListener('pointermove', move, { passive: true })
    container.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', leave, { passive: true })
    window.addEventListener('resize', leave)
    motion.addEventListener('change', leave)
    return () => {
      cancelAnimationFrame(frame)
      container.removeEventListener('pointermove', move)
      container.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', leave)
      window.removeEventListener('resize', leave)
      motion.removeEventListener('change', leave)
      letters.forEach(letter => letter.style.removeProperty('--proximity'))
    }
  }, [containerRef, label, radius])

  return (
    <span ref={rootRef} className="variable-proximity">
      <span aria-hidden="true">
        {label.split(' ').map((word, wordIndex) => (
          <Fragment key={wordIndex}>
            {wordIndex > 0 && ' '}
            <span className="variable-proximity-word">
              {Array.from(word, (letter, index) => (
                <span className="variable-proximity-letter" key={index}>{letter}</span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  )
}
