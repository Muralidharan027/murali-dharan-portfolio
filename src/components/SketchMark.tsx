export function SketchMark({ double = false }: { double?: boolean }) {
  return (
    <svg className="sketch-mark" viewBox="0 0 240 32" preserveAspectRatio="none" aria-hidden="true">
      <path d="M6 20C62 6 136-2 206 8c14 2 25 5 32 8-64-10-145-6-230 12-8 2-10-6-2-8Z" />
      {double && <path d="M73 25c55-17 115-20 162-10 3 1 5 2 5 3-54-6-108-1-165 13-6 2-9-4-2-6Z" />}
    </svg>
  )
}
