import { useEffect, useRef } from 'react'
import { createPrismRenderer, orientPrism } from './prismRenderer'
import './Prism.css'

const INTRO_SECONDS = 1.4
const FRAME_INTERVAL = 1000 / 30
const PIXEL_BUDGET = 300_000

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export default function Prism({ lightMode }: { lightMode: boolean }) {
  const layerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lightRef = useRef(lightMode)
  const wakeRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    lightRef.current = lightMode
    wakeRef.current?.()
  }, [lightMode])

  useEffect(() => {
    const layer = layerRef.current
    const canvas = canvasRef.current
    if (!layer || !canvas) return

    let renderer = createPrismRenderer(canvas)
    if (!renderer) return
    layer.dataset.renderer = 'webgl'

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const matrix = new Float32Array(9)
    let raf = 0
    let lastDraw = 0
    let time = 0
    let pointerX = 0
    let pointerY = 0
    let yaw = 0
    let pitch = 0

    function wake() {
      if (!raf && renderer && !document.hidden) raf = requestAnimationFrame(frame)
    }

    function stop() {
      cancelAnimationFrame(raf)
      raf = 0
      lastDraw = 0
    }

    function frame(now: number) {
      raf = 0
      if (!renderer || document.hidden) return

      const reduced = reduceMotion.matches
      if (!lastDraw || now - lastDraw >= FRAME_INTERVAL - 2 || reduced) {
        const delta = lastDraw ? Math.min((now - lastDraw) / 1000, 0.06) : 1 / 30
        lastDraw = now
        if (!reduced) time += delta

        const follow = 1 - Math.pow(0.95, delta * 60)
        yaw = reduced ? 0 : yaw + (pointerX * -0.2 - yaw) * follow
        pitch = reduced ? 0 : pitch + (pointerY * 0.17 - pitch) * follow

        const t = reduced ? 1.4 : time * 0.48
        orientPrism(matrix, yaw + t * 0.54, pitch + Math.sin(t * 0.67 + 0.6) * 0.54, Math.sin(t * 0.37 + 1.9) * 0.46)
        const intro = reduced ? 1 : Math.min(1, time / INTRO_SECONDS)
        const ignite = intro * intro * (3 - 2 * intro)
        renderer.draw(matrix, t, 0.85 * ignite * ignite, lightRef.current)
      }

      if (!reduced) wake()
    }

    function resize() {
      const width = Math.max(1, layer!.clientWidth)
      const height = Math.max(1, layer!.clientHeight)
      const scale = Math.min(Math.min(window.devicePixelRatio || 1, 1.75) * 0.5, Math.sqrt(PIXEL_BUDGET / (width * height)))
      const nextWidth = Math.max(1, Math.round(width * scale))
      const nextHeight = Math.max(1, Math.round(height * scale))
      if (canvas!.width !== nextWidth) canvas!.width = nextWidth
      if (canvas!.height !== nextHeight) canvas!.height = nextHeight
      lastDraw = 0
      wake()
    }

    function pointerMove(event: PointerEvent) {
      if (event.pointerType === 'touch' || reduceMotion.matches) return
      pointerX = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1)
      pointerY = clamp((event.clientY / window.innerHeight) * 2 - 1, -1, 1)
      wake()
    }

    function pointerLeave() {
      pointerX = 0
      pointerY = 0
    }

    function visibilityChange() {
      if (document.hidden) stop()
      else wake()
    }

    function motionChange() {
      stop()
      wake()
    }

    function contextLost(event: Event) {
      event.preventDefault()
      stop()
      renderer = null
      delete layer!.dataset.renderer
    }

    function contextRestored() {
      renderer = createPrismRenderer(canvas!)
      if (!renderer) return
      layer!.dataset.renderer = 'webgl'
      resize()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(layer)
    reduceMotion.addEventListener('change', motionChange)
    window.addEventListener('pointermove', pointerMove, { passive: true })
    window.addEventListener('blur', pointerLeave)
    document.documentElement.addEventListener('pointerleave', pointerLeave)
    document.addEventListener('visibilitychange', visibilityChange)
    canvas.addEventListener('webglcontextlost', contextLost)
    canvas.addEventListener('webglcontextrestored', contextRestored)
    wakeRef.current = wake
    resize()

    return () => {
      stop()
      wakeRef.current = null
      observer.disconnect()
      reduceMotion.removeEventListener('change', motionChange)
      window.removeEventListener('pointermove', pointerMove)
      window.removeEventListener('blur', pointerLeave)
      document.documentElement.removeEventListener('pointerleave', pointerLeave)
      document.removeEventListener('visibilitychange', visibilityChange)
      canvas.removeEventListener('webglcontextlost', contextLost)
      canvas.removeEventListener('webglcontextrestored', contextRestored)
      renderer?.dispose()
      delete layer.dataset.renderer
    }
  }, [])

  return (
    <div className="prism" ref={layerRef} aria-hidden="true">
      <canvas ref={canvasRef} className="prism-canvas" />
    </div>
  )
}
