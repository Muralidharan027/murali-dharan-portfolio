export function XltArtwork({ card = false }: { card?: boolean }) {
  return (
    <svg className={card ? 'landing-scene' : 'mergex-building'} viewBox={card ? '0 35 540 270' : '0 0 540 330'} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="352" cy="151" r="125" fill="#ffce2d" />
      <g fill="none" stroke="#171512" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="m103 75-19-12m35-4-12-15m30 7-9-19M46 297l90-95 53 35 73-84 80 77 48-43 120 111Z" fill="#fcf6eb" />
        <path d="m150 222 11 7-17 5m101-61 13 7-15 8 24 7m106 14-8 13 19 2m-344 74 493 0m-509 8h493" />
        <rect x="280" y="239" width="242" height="52" rx="23" fill="#eee3d1" />
        <rect x="291" y="248" width="221" height="33" rx="15" fill="#534f48" />
        {[309, 340, 371, 402, 433, 464, 495].map((x) => <circle key={x} cx={x} cy="264.5" r="11" fill="#e7ddcb" />)}
        <path d="M316 239v-27l37-15 116 3 41 14v25ZM368 210l7-81 63-13 44 22v78Z" fill="#fcf6eb" />
        <path d="m386 139 46-10v62l-51-3Zm56-9 26 13-1 43-25 10Z" fill="#e4dccf" />
        <path d="m388 176 31-36m-25 44 34-40m21 32 15-18m23 66h17m-16 6h17" strokeWidth="1.4" />
        <path d="M342 211 289 119 178 63l-50 93-26-13 64-113q9-16 31-5l119 63 61 112Z" fill="#fcf6eb" />
        <path d="m175 39-60 108m75-104 104 54 62 105m-96-120-42 1m103 61 22-11" strokeWidth="1.6" />
        <circle cx="180" cy="39" r="8" fill="#f1d37b" />
        <circle cx="299" cy="102" r="8" fill="#f1d37b" />
        <circle cx="354" cy="205" r="10" fill="#f1d37b" />
        <path d="m99 143 42 19-22 87-29-8-7-81Z" fill="#ffce2d" />
        <path d="m87 153 48 18m-38-9-4 67m21 18-13 34-4-37m253-12h151" />
        <path d="m56 288 13-15 20 6 10 19H51Zm63 9 14-19 29-3 15 23Zm67 0 14-12 23 1 15 12Z" fill="#eee3d1" />
        <path d="m70 273-2 15 13 9m67-21-9 15 17 7m-113-46-11-7m21-7-5-14m21 24-3-5" />
      </g>
      <text x="102" y="192" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="900" transform="rotate(19 102 192)" fill="#171512">XLT</text>
    </svg>
  )
}
