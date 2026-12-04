import artwork from '../assets/mic-mac-work-art.webp'

const crops = {
  products: { x: 491, y: 23, width: 592, height: 447 },
  laptop: { x: 178, y: 590, width: 328, height: 302 },
  social: { x: 29, y: 1034, width: 327, height: 294 },
  website: { x: 380, y: 1034, width: 325, height: 286 },
  visuals: { x: 731, y: 1034, width: 325, height: 286 },
} as const

export function MicMacArtwork({ kind, label, card = false }: { kind: keyof typeof crops; label?: string; card?: boolean }) {
  const { x, y, width, height } = crops[kind]
  return (
    <span className={`mic-art mic-art--${kind}${card ? ' mic-art--card' : ''}`} style={{ aspectRatio: card ? '2.08' : width / height }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={!label || undefined}>
      <img
        src={artwork}
        alt=""
        width={1086}
        height={1448}
        loading="lazy"
        style={{ inlineSize: `${108600 / width}%`, insetInlineStart: `${-100 * x / width}%`, insetBlockStart: `${-100 * (card ? y + 90 : y) / (card ? width / 2.08 : height)}%` }}
      />
    </span>
  )
}
