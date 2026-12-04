import journeyArtwork from '../assets/work-journey-art.webp'
import featuredArtwork from '../assets/featured-sketch-art.webp'

const artwork = {
  mountain: { source: journeyArtwork, x: 984, y: 11, width: 719, height: 214 },
  xlt: { source: journeyArtwork, x: 1115, y: 228, width: 554, height: 296 },
  mergex: { source: journeyArtwork, x: 1092, y: 566, width: 574, height: 252 },
  dgard: { source: featuredArtwork, x: 107, y: 354, width: 478, height: 320 },
  bridal: { source: featuredArtwork, x: 621, y: 281, width: 501, height: 370 },
  'mic-mac': { source: featuredArtwork, x: 1142, y: 347, width: 521, height: 310 },
} as const

export function WorkSketch({ kind }: { kind: keyof typeof artwork }) {
  const { source, x, y, width, height } = artwork[kind]
  return (
    <span className={`work-sketch work-sketch--${kind}`} style={{ aspectRatio: width / height }} aria-hidden="true">
      <img src={source} alt="" width={1746} height={901} loading="lazy" draggable={false}
        style={{ inlineSize: `${174600 / width}%`, insetInlineStart: `${-100 * x / width}%`, insetBlockStart: `${-100 * y / height}%` }} />
    </span>
  )
}
