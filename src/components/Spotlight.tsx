import { useRef } from 'react'
import type { PointerEvent, ReactNode } from 'react'

export function Spotlight({ children }: { children: ReactNode }) {
  const currentCard = useRef<HTMLElement | null>(null)

  function clearCard() {
    if (!currentCard.current) return
    currentCard.current.removeAttribute('data-lit')
    currentCard.current = null
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return

    const stage = event.currentTarget
    stage.style.setProperty('--cursor-x', event.clientX + 'px')
    stage.style.setProperty('--cursor-y', event.clientY + 'px')
    stage.setAttribute('data-pointer', '')

    const card = event.target instanceof Element ? event.target.closest<HTMLElement>('.glass') : null
    if (card !== currentCard.current) {
      clearCard()
      currentCard.current = card
      card?.setAttribute('data-lit', '')
    }
    if (!card) return

    const bounds = card.getBoundingClientRect()
    card.style.setProperty('--shine-x', event.clientX - bounds.left + 'px')
    card.style.setProperty('--shine-y', event.clientY - bounds.top + 'px')
  }

  function leave(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.removeAttribute('data-pointer')
    clearCard()
  }

  return <div className="spotlight-stage" onPointerMove={move} onPointerLeave={leave} onPointerCancel={leave}>{children}</div>
}
