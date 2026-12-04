import { ArrowRight, ArrowUpRight, Clapperboard, Film, Play, Target, Users, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Ref } from 'react'
import bridalArtwork from '../assets/bridal-profile-art.webp'
import { projects } from '../content'
import { DgardArtwork, DgardVideoArtwork } from './DgardArtwork'
import { ProjectScene } from './LandingArt'
import { MergexCaseStudy } from './MergexCaseStudy'
import { XltCaseStudy } from './XltCaseStudy'
import { MicMacCaseStudy } from './MicMacCaseStudy'
import { SketchMark } from './SketchMark'
import '../styles/dgard.css'

const contributionIcons = [Clapperboard, Target, Users]
const dgardContributionIcons = [Target, Film, Clapperboard, Play]

interface FeaturedCaseStudyDialogProps {
  project: (typeof projects)[number]
  nextTitle: string
  onNext: () => void
  dialogRef: Ref<HTMLDialogElement>
}

function playerUrl(href: string) {
  const source = new URL(href)
  if (source.hostname === 'gumlet.tv') {
    const id = source.pathname.match(/^\/watch\/([a-f\d]+)\/?$/i)?.[1]
    if (id) return `https://play.gumlet.io/embed/${id}?autoplay=true`
  }
  if (source.hostname === 'drive.google.com') {
    const id = source.pathname.match(/^\/file\/d\/([\w-]+)\/view\/?$/)?.[1]
    if (id) return `https://drive.google.com/file/d/${id}/preview`
  }
}

export function FeaturedCaseStudyDialog({ project, nextTitle, onNext, dialogRef }: FeaturedCaseStudyDialogProps) {
  const [playing, setPlaying] = useState<{ label: string; src: string } | null>(null)
  const playerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const isDgard = project.id === 'dgard'
  const links = project.links ?? []

  useEffect(() => {
    const title = titleRef.current
    const dialog = title?.closest('dialog')
    if (dialog?.open) {
      dialog.scrollTop = 0
      title?.focus({ preventScroll: true })
    }
  }, [project.id])

  useEffect(() => {
    if (!playing) return
    playerRef.current?.scrollIntoView({ block: 'nearest' })
    playerRef.current?.focus({ preventScroll: true })
  }, [playing])

  return (
    <dialog
      id="featured-case-study"
      className="dgard-modal"
      ref={dialogRef}
      aria-labelledby="featured-case-title"
      onClose={() => setPlaying(null)}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close()
      }}
    >
      <form method="dialog" className="dgard-close"><button type="submit" aria-label="Close case study"><X aria-hidden="true" /></button></form>
      <div className="dgard-content">
        {project.id === 'mic-mac' ? (
          <MicMacCaseStudy project={project} titleRef={titleRef} />
        ) : project.id === 'xlt' ? (
          <XltCaseStudy project={project} titleRef={titleRef} />
        ) : project.id === 'mergex' ? (
          <MergexCaseStudy titleRef={titleRef} />
        ) : (
          <>
            <section className="dgard-hero">
              <div>
                <p className="landing-kicker">Case Study</p>
                <h2 id="featured-case-title" className={isDgard ? 'dgard-title dgard-title--brand' : 'dgard-title'} tabIndex={-1} ref={titleRef}>{project.title}</h2>
                <SketchMark />
                <p className="dgard-category">{project.category}</p>
                {project.period && <p className="dgard-period">{project.period}</p>}
                <p>{project.summary}</p>
                {project.overview && <p className="case-overview">{project.overview}</p>}
              </div>
              {isDgard ? <DgardArtwork /> : project.id === 'bridal' ? (
                <img className="bridal-brand-art" src={bridalArtwork} width={1080} height={676} alt="Illustrated bridal stylist profile and portfolio cards featuring jasmine hairstyles" loading="lazy" />
              ) : <ProjectScene id={project.id} />}
            </section>
            <div className={project.outcome ? 'dgard-results' : 'dgard-results dgard-results--single'}>
              <section>
                <h3>My Contribution</h3>
                <SketchMark />
                <ul className="dgard-contributions">
                  {project.contributions.map((contribution, index) => {
                    const Icon = (isDgard ? dgardContributionIcons : contributionIcons)[index] ?? Clapperboard
                    if (typeof contribution === 'string') {
                      return <li key={contribution}><Icon aria-hidden="true" /><span>{contribution}</span></li>
                    }
                    return (
                      <li key={contribution.title}>
                        <Icon aria-hidden="true" />
                        <span><strong>{contribution.title}</strong>{contribution.description}</span>
                      </li>
                    )
                  })}
                </ul>
              </section>
              {project.outcome && (
                <section>
                  <h3>Outcome</h3>
                  <SketchMark />
                  <p>{project.outcome}</p>
                </section>
              )}
            </div>
            {links.length > 0 && (
              <section className="dgard-work" aria-labelledby="dgard-work-title">
                <div className="dgard-work-heading"><div><h3 id="dgard-work-title">Work Samples</h3><SketchMark /></div></div>
                {isDgard ? (
                  <>
                    <ul className="dgard-videos">
                      {links.map(({ label, href }, index) => {
                        const src = playerUrl(href)
                        if (!src) return null
                        return (
                          <li key={href}>
                            <button type="button" aria-pressed={playing?.src === src} aria-controls={playing ? 'dgard-inline-player' : undefined} onClick={() => setPlaying({ label, src })}>
                              <DgardVideoArtwork index={index} />
                              <strong>{label}</strong>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                    {playing && (
                      <div id="dgard-inline-player" className="dgard-inline-player" tabIndex={-1} ref={playerRef} aria-label={`Video player for ${playing.label}`}>
                        <iframe key={playing.src} src={playing.src} title={playing.label} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="origin" />
                      </div>
                    )}
                  </>
                ) : links.map(({ label, href }) => (
                  <a key={href} className={project.id === 'bridal' ? 'landing-button bridal-reel-link' : 'landing-button'} href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight aria-hidden="true" /></a>
                ))}
              </section>
            )}
          </>
        )}
        <div className="dgard-next">
          <button className="landing-button filled" type="button" aria-label={`Next case study: ${nextTitle}`} onClick={() => {
            setPlaying(null)
            onNext()
          }}>
            Next Case Study <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  )
}

