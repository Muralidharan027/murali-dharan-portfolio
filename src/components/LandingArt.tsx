import type { ProjectId } from '../content'
import { XltArtwork } from './XltArtwork'
import { MicMacArtwork } from './MicMacArtwork'

export function ProjectScene({ id }: { id: ProjectId }) {
  if (id === 'xlt') return <XltArtwork card />
  if (id === 'mic-mac') return <MicMacArtwork kind="products" card />

  return (
    <svg className={'landing-scene scene-' + id} viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect className="scene-wall" width="360" height="180" />
      <path className="scene-desk" d="M0 132h360v48H0z" />
      <path className="scene-shadow" d="m0 146 360-8v9L0 162Z" />
      <g className="scene-plant">
        <path d="M33 133Q38 68 7 41m25 75q5-53 41-71m-41 71q-8-44-32-42" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M25 83Q2 80 2 54q24 7 23 29ZM38 88q4-31 36-36-5 29-36 36Zm-5 12Q11 98 1 80q24-1 32 20Z" fill="currentColor" />
        <path d="M11 113h43l-6 43H18Z" fill="#c8a779" />
      </g>
      {id === 'bridal' ? (
        <g transform="translate(178 89) rotate(-10)">
          <rect x="-79" y="-59" width="151" height="132" rx="7" fill="#b59a7e" />
          <rect x="-86" y="-65" width="151" height="132" rx="7" fill="#f7e8d4" />
          <text x="-62" y="-38" fontSize="15" fill="#252018" fontWeight="700">Content Plan</text>
          {[0, 1, 2, 3].map((n) => <path key={n} d={`M-63 ${-21 + 20*n}h10v10h-10z m3 5 3 2 9-11m7 10h70`} fill="none" stroke="#8d7560" strokeWidth="1.4" />)}
          <circle cx="107" cy="-24" r="22" fill="#c3a281" /><circle cx="101" cy="-28" r="17" fill="#f3dcc5" /><circle cx="101" cy="-28" r="12" fill="#493122" />
        </g>
      ) : (
        <g>
          <path d="M98 25h200q6 0 6 7v111H98q-7 0-7-7V32q0-7 7-7Z" fill="#222421" />
          <rect x="101" y="35" width="193" height="100" rx="3" fill={id === 'dgard' ? '#1c4535' : '#f6ead6'} />
          <path d="M126 52v68h145m-144-15h145m-145-17h145m-145-17h145" stroke={id === 'dgard' ? '#547064' : '#ded0bb'} fill="none" />
          {id === 'dgard' ? (
            <path d="m129 110 21-18 17 8 22-28 17 12 22-27 14 14 28-23m-15 0h15v15" fill="none" stroke="#e0bd61" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            [17, 25, 32, 45, 54, 66].map((height, n) => <rect key={n} x={137 + n*22} y={119-height} width="12" height={height} rx="1" fill="#bd8950" />)
          )}
          <path d="M90 143h215l19 9q-3 7-20 7H91q-13 0-19-6Z" fill="#595750" />
        </g>
      )}
    </svg>
  )
}
