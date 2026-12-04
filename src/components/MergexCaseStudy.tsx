import { CalendarDays, Check, Code2, Layers3, ListChecks, Play, Target } from 'lucide-react'
import type { Ref } from 'react'
import building from '../assets/mergex-building.webp'
import contributionMap from '../assets/mergex-contributions.webp'
import explorationArtwork from '../assets/mergex-explorations.webp'
import { SketchMark } from './SketchMark'
import '../styles/mergex.css'

const contributions = [
  'Venture & Business Development',
  'AI Studio Development (Mergex Labs)',
  'AI Creative Projects',
  'Systems & Operations',
]

const areas = [
  'Venture strategy & business development',
  'AI creative studio development',
  'Service architecture & positioning',
  'AI content & advertising concepts',
  'Development of websites & digital systems',
  'Creative operations & workflow systems',
]

const highlights = [
  { icon: Target, label: 'Business Direction' },
  { icon: Layers3, label: 'Service Development' },
  { icon: Play, label: 'AI Content & Ads' },
  { icon: Code2, label: 'Website Development' },
  { icon: ListChecks, label: 'SOPs & Workflows' },
]

const explorations = [
  { frame: { x: 43, y: 45, width: 303, height: 187 }, title: 'Mergex Labs', description: 'AI-first creative studio concept' },
  { frame: { x: 389, y: 52, width: 300, height: 177 }, title: 'Development of Sites', description: 'Website development, product sites and digital systems' },
  { frame: { x: 726, y: 52, width: 321, height: 178 }, title: 'Creative Systems', description: 'Briefs, content calendars & production SOPs' },
]

export function MergexCaseStudy({ titleRef }: { titleRef: Ref<HTMLHeadingElement> }) {
  return (
    <div className="mergex-case">
      <section className="mergex-hero">
        <div>
          <p className="landing-kicker">Work Experience</p>
          <h2 id="featured-case-title" tabIndex={-1} ref={titleRef}>Mergex</h2>
          <SketchMark />
          <p className="mergex-category">Innovation, strategy &amp; AI creative systems</p>
          <p className="mergex-date"><CalendarDays aria-hidden="true" /> Aug 2025 – Aug 2026</p>
          <p>A digital innovation company exploring how technology, creativity and business opportunities can come together to build practical solutions for brands.</p>
        </div>
        <img className="mergex-building mergex-building-illustration" src={building} width={658} height={438} alt="Illustrated Mergex office building against a yellow sun" loading="lazy" />
      </section>

      <div className="mergex-work-grid">
        <section aria-labelledby="mergex-contribution">
          <h3 id="mergex-contribution">My Contribution</h3>
          <SketchMark />
          <div className="mergex-contribution-art">
            <img src={contributionMap} width={591} height={327} alt="" loading="lazy" />
            <ul className="mergex-contribution-labels">
              {contributions.map(label => <li key={label}>{label}</li>)}
            </ul>
          </div>
        </section>
        <section className="mergex-area-section" aria-labelledby="mergex-areas">
          <h3 id="mergex-areas">Key Areas of Work</h3>
          <SketchMark />
          <ul className="mergex-areas">
            {areas.map((area) => <li key={area}><Check aria-hidden="true" /><span>{area}</span></li>)}
          </ul>
        </section>
      </div>

      <section className="mergex-section" aria-labelledby="mergex-highlights">
        <h3 id="mergex-highlights">Highlights</h3>
        <SketchMark />
        <ul className="mergex-highlights">
          {highlights.map(({ icon: Icon, label }) => <li key={label}><Icon aria-hidden="true" /><strong>{label}</strong></li>)}
        </ul>
      </section>

      <section className="mergex-section" aria-labelledby="mergex-explorations">
        <h3 id="mergex-explorations">Selected Explorations</h3>
        <SketchMark />
        <div className="mergex-explorations">
          {explorations.map(({ frame, title, description }) => (
            <article key={title}>
              <div className="mergex-exploration-illustration" style={{ aspectRatio: frame.width / frame.height }}>
                <img src={explorationArtwork} width={1087} height={330} alt="" loading="lazy" style={{
                  inlineSize: `${108700 / frame.width}%`,
                  insetInlineStart: `${-100 * frame.x / frame.width}%`,
                  insetBlockStart: `${-100 * frame.y / frame.height}%`,
                }} />
              </div>
              <h4>{title}</h4>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
