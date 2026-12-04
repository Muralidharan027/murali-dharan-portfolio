import { CalendarDays, Check, Image, Search, TrendingUp, Users } from 'lucide-react'
import type { Ref } from 'react'
import excavator from '../assets/xlt-hero.webp'
import contributionMap from '../assets/xlt-contributions.webp'
import workArtwork from '../assets/xlt-work-art.webp'
import { xltFocusAreas } from '../content'
import { SketchMark } from './SketchMark'
import '../styles/xlt.css'

const contributions = [
  'Digital Marketing & Brand Presence',
  'Social Media Management',
  'SEO Research & Visibility',
  'Product Listings (IndiaMART)',
  'Content Planning & Execution',
  'Enquiry Growth',
]

const highlights = [
  { icon: Image, label: 'Industry & Product Content' },
  { icon: Search, label: 'SEO Optimisation' },
  { icon: Users, label: 'Multi-Platform Presence' },
  { icon: TrendingUp, label: 'Enquiry Focused Strategy' },
]

const selectedWork = [
  { frame: { x: 39, y: 43, width: 311, height: 196 }, title: 'Social Media & Brand Presence', description: 'Planned and executed platform-wise content to build a consistent brand identity.' },
  { frame: { x: 389, y: 42, width: 301, height: 198 }, title: 'SEO & Product Listings', description: 'Handled SEO research and optimised product listings on IndiaMART for better visibility.' },
  { frame: { x: 726, y: 42, width: 323, height: 197 }, title: 'Content & Campaigns', description: 'Created educational, product and industry-focused content to generate awareness and enquiries.' },
]

export function XltCaseStudy({ titleRef, project }: {
  titleRef: Ref<HTMLHeadingElement>
  project: { title: string; category: string; period?: string; summary: string }
}) {
  return (
    <div className="mergex-case xlt-case">
      <section className="mergex-hero">
        <div>
          <p className="landing-kicker">Work Experience</p>
          <h2 id="featured-case-title" tabIndex={-1} ref={titleRef}>{project.title}</h2>
          <SketchMark />
          <p className="mergex-category">{project.category}</p>
          <p className="mergex-date"><CalendarDays aria-hidden="true" /> {project.period}</p>
          <p>{project.summary}</p>
        </div>
        <img className="mergex-building xlt-hero-illustration" src={excavator} width={611} height={407} alt="Illustrated XLT excavator with a hydraulic breaker against a yellow sun" loading="lazy" />
      </section>

      <div className="mergex-work-grid">
        <section aria-labelledby="xlt-contribution">
          <h3 id="xlt-contribution">My Contribution</h3>
          <SketchMark />
          <div className="mergex-contribution-art">
            <img src={contributionMap} width={619} height={363} alt="" loading="lazy" />
            <ul className="mergex-contribution-labels">
              {contributions.map(label => <li key={label}>{label}</li>)}
            </ul>
          </div>
        </section>
        <section className="mergex-area-section" aria-labelledby="xlt-focus">
          <h3 id="xlt-focus">Key Focus Areas</h3>
          <SketchMark />
          <ul className="mergex-areas">
            {xltFocusAreas.map((area) => <li key={area}><Check aria-hidden="true" /><span>{area}</span></li>)}
          </ul>
        </section>
      </div>

      <section className="mergex-section" aria-labelledby="xlt-highlights">
        <h3 id="xlt-highlights">Highlights</h3>
        <SketchMark />
        <ul className="mergex-highlights">
          {highlights.map(({ icon: Icon, label }) => <li key={label}><Icon aria-hidden="true" /><strong>{label}</strong></li>)}
        </ul>
      </section>

      <section className="mergex-section" aria-labelledby="xlt-work">
        <h3 id="xlt-work">My Work</h3>
        <SketchMark />
        <div className="mergex-explorations">
          {selectedWork.map(({ frame, title, description }) => (
            <article key={title}>
              <div className="mergex-exploration-illustration" style={{ aspectRatio: frame.width / frame.height }}>
                <img src={workArtwork} width={1086} height={366} alt="" loading="lazy" style={{
                  inlineSize: `${108600 / frame.width}%`,
                  insetInlineStart: `${-100 * frame.x / frame.width}%`,
                  insetBlockStart: `${-100 * frame.y / frame.height}%`,
                }} />
              </div>
              <h4>{title}</h4><p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
