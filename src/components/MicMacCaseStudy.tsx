import { ArrowRight, Box, CalendarDays, Check, Layers3, Megaphone, Smartphone } from 'lucide-react'
import type { Ref } from 'react'
import { micMacFocusAreas } from '../content'
import { MicMacArtwork } from './MicMacArtwork'
import { SketchMark } from './SketchMark'
import '../styles/mic-mac.css'

const contributions = [
  { icon: Smartphone, label: 'Social Media Content' },
  { icon: Box, label: 'Product Visuals' },
  { icon: Layers3, label: 'Website Creative Assets' },
  { icon: Megaphone, label: 'Brand Communication' },
]

const selectedWork = [
  { kind: 'social', title: 'Social Media Posts', description: 'Brand-aligned posts to showcase products, benefits and usage.' },
  { kind: 'website', title: 'Website Assets', description: 'Banners, section visuals and product assets for the e-commerce site.' },
  { kind: 'visuals', title: 'Product Visuals', description: 'Clean, product-focused visuals for digital platforms.' },
] as const

export function MicMacCaseStudy({ titleRef, project }: {
  titleRef: Ref<HTMLHeadingElement>
  project: { title: string; category: string; period?: string; summary: string }
}) {
  return (
    <div className="mergex-case mic-case">
      <section className="mergex-hero">
        <div>
          <p className="landing-kicker">Work Experience</p>
          <h2 id="featured-case-title" tabIndex={-1} ref={titleRef}>{project.title}</h2>
          <SketchMark />
          <p className="mergex-category">{project.category}</p>
          <p className="mergex-date"><CalendarDays aria-hidden="true" /> {project.period}</p>
          <p>{project.summary}</p>
        </div>
        <MicMacArtwork kind="products" label="Illustrated MIC & MAC body lotion, Glow Bar soap and lip balm against a yellow circle" />
      </section>

      <div className="mergex-work-grid mic-work-grid">
        <section aria-labelledby="mic-contribution">
          <h3 id="mic-contribution">My Contribution</h3>
          <SketchMark />
          <div className="mic-map">
            <MicMacArtwork kind="laptop" label="Illustrated laptop displaying the MIC & MAC skincare website" />
            <ul>
              {contributions.map(({ icon: Icon, label }) => <li key={label}><Icon aria-hidden="true" /><strong>{label}</strong></li>)}
            </ul>
          </div>
        </section>
        <section className="mergex-area-section" aria-labelledby="mic-focus">
          <h3 id="mic-focus">Creative Focus</h3>
          <SketchMark />
          <ul className="mergex-areas">
            {micMacFocusAreas.map((area) => <li key={area}><Check aria-hidden="true" /><span>{area}</span></li>)}
          </ul>
        </section>
      </div>

      <section className="mergex-section mic-selected" aria-labelledby="mic-selected-title">
        <h3 id="mic-selected-title">Selected Work</h3>
        <SketchMark />
        <div className="mergex-explorations mic-work-cards">
          {selectedWork.map(({ kind, title, description }) => (
            <article key={title}>
              <MicMacArtwork kind={kind} />
              <h4>{title} <ArrowRight aria-hidden="true" /></h4>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
