import heroArtwork from '../assets/dgard-hero.webp'
import videoArtwork from '../assets/dgard-video-artwork.webp'

const videoFrames = [
  { x: 47, width: 292 },
  { x: 373, width: 279 },
  { x: 683, width: 297 },
] as const

const sheetWidth = 1024
const sheetHeight = 396
const frameTop = 34
const frameHeight = 319

export function DgardArtwork() {
  return (
    <img
      className="dgard-art"
      src={heroArtwork}
      alt="DGARD Naturals Turmeric Mix tin beside turmeric roots and a bowl of turmeric powder"
      width={644}
      height={591}
      loading="lazy"
    />
  )
}

export function DgardVideoArtwork({ index }: { index: number }) {
  const frame = videoFrames[index]
  if (!frame) return null

  return (
    <span className="dgard-video-art" style={{ aspectRatio: frame.width / frameHeight }} aria-hidden="true">
      <img
        src={videoArtwork}
        alt=""
        width={sheetWidth}
        height={sheetHeight}
        loading="lazy"
        style={{
          inlineSize: `${100 * sheetWidth / frame.width}%`,
          insetInlineStart: `${-100 * frame.x / frame.width}%`,
          insetBlockStart: `${-100 * frameTop / frameHeight}%`,
        }}
      />
    </span>
  )
}
