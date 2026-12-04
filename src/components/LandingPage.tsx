import { ArrowUpRight, ChevronLeft, ChevronRight, FileText, Mail, MousePointer2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import { portfolio, projects } from '../content'
import type { Language } from '../locales'
import { pageLink, paths, projectPath } from '../routes'
import aboutArtwork from '../assets/portfolio-about.webp'
import heroArtwork from '../assets/portfolio-hero.webp'
import heroArtworkSmall from '../assets/portfolio-hero-small.webp'
import CurvedLoop from './CurvedLoop'
import { FeaturedCaseStudyDialog } from './FeaturedCaseStudyDialog'
import { SketchMark } from './SketchMark'
import { VariableProximity } from './VariableProximity'
import { WorkSketch } from './WorkSketch'
import '../styles/landing.css'
import '../styles/work-showcase.css'

const strengths = [
  'Digital Marketing',
  'Content Creation',
  'AI Video Production',
  'Brand & Creative Strategy',
  'Website Development',
  'Social Media Management',
]

const selectedProjects = [
  { project: projects[0], art: 'dgard', tag: 'AI-Video Production', title: 'DGARD Campaign Videos', detail: '14 AI-generated videos used in live Meta campaigns.' },
  { project: projects[1], art: 'bridal', tag: 'Personal Branding', title: 'Bridal Social Media Campaign', detail: 'Content planning and Meta ads helped double Instagram followers.' },
  { project: projects[5], art: 'mic-mac', tag: 'Brand Assets', title: 'MIC & MAC', detail: 'Social media content, product visuals and creative assets for an e-commerce website.' },
] as const

const workExperience = [
  { project: projects[4], art: 'xlt', title: 'XLT Engineers', role: 'Digital Marketer', detail: 'Handled digital marketing, SEO and product visibility for a construction equipment supplier.' },
  { project: projects[2], art: 'mergex', title: 'Mergex', role: 'Marketing & Operations', detail: 'Market research, service positioning and creative support.' },
] as const

const featured = [...selectedProjects, ...workExperience]
const showcaseInterval = 3000

function nextShowcaseIndex(current: number, step: number) {
  return (current + step + selectedProjects.length) % selectedProjects.length
}

export function LandingPage({ language }: { language: Language }) {
  const link = (path: string) => pageLink(path, language)
  const caseDialog = useRef<HTMLDialogElement>(null)
  const aboutSection = useRef<HTMLElement>(null)
  const showcaseGrid = useRef<HTMLDivElement>(null)
  const swipe = useRef<{ id: number; x: number; y: number; dragging: boolean } | null>(null)
  const ignoreClickUntil = useRef(0)
  const [swiping, setSwiping] = useState(false)
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [showcaseIndex, setShowcaseIndex] = useState(0)
  const [showcaseVisible, setShowcaseVisible] = useState(false)
  const [showcaseHovered, setShowcaseHovered] = useState(false)
  const [showcaseFocused, setShowcaseFocused] = useState(false)
  const nextIndex = (featuredIndex + 1) % featured.length
  const showcase = [...selectedProjects.slice(showcaseIndex), ...selectedProjects.slice(0, showcaseIndex)]

  useEffect(() => {
    if (window.location.hash === '#selected-work') {
      document.getElementById('selected-work')?.scrollIntoView()
    }
  }, [])

  useEffect(() => {
    const grid = showcaseGrid.current
    if (!grid) return
    const observer = new IntersectionObserver(([entry]) => setShowcaseVisible(entry.isIntersecting))
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!showcaseVisible || showcaseHovered || showcaseFocused || swiping) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timer = window.setInterval(() => {
      if (!reducedMotion.matches && !document.hidden && !caseDialog.current?.open) {
        setShowcaseIndex(current => nextShowcaseIndex(current, 1))
      }
    }, showcaseInterval)
    return () => window.clearInterval(timer)
  }, [showcaseIndex, showcaseVisible, showcaseHovered, showcaseFocused, swiping])

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    ignoreClickUntil.current = 0
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false }
    setSwiping(true)
  }

  function moveSwipe(event: PointerEvent<HTMLDivElement>) {
    const gesture = swipe.current
    if (!gesture || gesture.id !== event.pointerId) return
    const dx = event.clientX - gesture.x
    if (!gesture.dragging) {
      if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(event.clientY - gesture.y)) return
      gesture.dragging = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    event.currentTarget.style.setProperty('--swipe-offset', `${Math.max(-88, Math.min(88, dx * 0.55))}px`)
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const gesture = swipe.current
    if (!gesture || gesture.id !== event.pointerId) return
    swipe.current = null
    setSwiping(false)
    event.currentTarget.style.removeProperty('--swipe-offset')
    if (!gesture.dragging) return
    ignoreClickUntil.current = performance.now() + 350
    const dx = event.clientX - gesture.x
    if (event.type === 'pointerup' && Math.abs(dx) >= 38) rotateShowcase(dx < 0 ? 1 : -1)
  }

  function openCase(event: MouseEvent<HTMLAnchorElement>, projectId: (typeof featured)[number]['project']['id']) {
    const dialog = caseDialog.current
    if (!dialog?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    event.currentTarget.focus({ preventScroll: true })
    setFeaturedIndex(featured.findIndex((item) => item.project.id === projectId))
    dialog.showModal()
    dialog.scrollTop = 0
  }

  function rotateShowcase(step: number) {
    setShowcaseIndex(current => nextShowcaseIndex(current, step))
  }

  return (
    <div className="landing" lang="en">
      <a className="landing-skip" href="#main">Skip to content</a>
      <div className="landing-wrap">
        <main id="main">
          <section className="landing-hero" aria-labelledby="landing-title">
            <div className="landing-hero-art">
              <img
                src={heroArtwork}
                srcSet={`${heroArtworkSmall} 712w, ${heroArtwork} 1247w`}
                sizes="(max-width: 640px) min(90vw, 400px), (max-width: 1280px) 44vw, 555px"
                alt="Illustrated portrait of Murali Dharan with clasped hands in front of a yellow circle"
                width={1247}
                height={1261}
                fetchPriority="high"
                draggable={false}
              />
            </div>
            <div className="landing-intro">
              <p className="landing-kicker"><span lang="fr">Bonjour</span>, I’m</p>
              <h1 id="landing-title">Murali<br />Dharan</h1>
              <div className="landing-hero-decoration" aria-hidden="true">
                <div className="hero-mark"><SketchMark double /></div>
                <svg className="landing-swoop" viewBox="0 0 48 42">
                  <path d="M29 4c17 16 8 28-18 32m6-10-8 10 12 2" />
                </svg>
              </div>
              <p className="landing-role">A Digital Marketing &amp; Content Professional</p>
              <p className="landing-summary">I help brands grow through strategic marketing, compelling content and data-driven decisions.</p>
              <div className="landing-actions">
                <a className="landing-button filled" href="#selected-work">View My Work <ArrowUpRight aria-hidden="true" /></a>
                <a className="landing-button" href={link(paths.contact)}><Mail aria-hidden="true" /> Let’s Connect</a>
              </div>
            </div>
          </section>
          <CurvedLoop items={strengths} speed={2} curveAmount={400} direction="left" fontSize={96} fontWeight={700} interactive pauseOnHover={false} />
          <section className="landing-work work-showcase" id="selected-work" aria-labelledby="work-title">
            <div className="work-showcase-header">
              <div><h2 id="work-title">Works on my own</h2><SketchMark /></div>
            </div>
            <div
              className="work-showcase-grid"
              ref={showcaseGrid}
              onPointerDown={startSwipe}
              onPointerMove={moveSwipe}
              onPointerUp={finishSwipe}
              onPointerCancel={finishSwipe}
              onLostPointerCapture={finishSwipe}
              onDragStart={event => event.preventDefault()}
              onClickCapture={event => {
                if (event.detail > 0 && performance.now() < ignoreClickUntil.current) {
                  event.preventDefault()
                  event.stopPropagation()
                }
              }}
              onPointerEnter={event => { if (event.pointerType !== 'touch') setShowcaseHovered(true) }}
              onPointerLeave={event => {
                setShowcaseHovered(false)
                if (!swipe.current?.dragging) finishSwipe(event)
              }}
              onFocus={() => setShowcaseFocused(true)}
              onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setShowcaseFocused(false)
              }}
            >
              {showcase.map(({ project, art, tag, title, detail }) => (
                <a className="work-showcase-card" key={project.id} href={link(projectPath(project.id))} aria-haspopup="dialog" onClick={(event) => openCase(event, project.id)}>
                  <div className="work-showcase-top"><span>{tag}</span><ArrowUpRight aria-hidden="true" /></div>
                  <WorkSketch kind={art} />
                  <div className="work-showcase-copy"><h3>{title}</h3><SketchMark /><p>{detail}</p><span className="work-card-open"><MousePointer2 aria-hidden="true" /> Click me</span></div>
                </a>
              ))}
            </div>
            <div className="work-showcase-controls" role="group" aria-label="Featured project order">
              <button type="button" aria-label="Previous featured project" onClick={() => rotateShowcase(-1)}><ChevronLeft aria-hidden="true" /></button>
              {selectedProjects.map(({ title }, index) => <button type="button" className="work-showcase-dot" key={title} aria-label={title} aria-pressed={index === showcaseIndex} onClick={() => setShowcaseIndex(index)} />)}
              <button type="button" aria-label="Next featured project" onClick={() => rotateShowcase(1)}><ChevronRight aria-hidden="true" /></button>
            </div>
          </section>
          <section className="landing-work landing-experience" id="work-experience" aria-labelledby="experience-title">
            <div className="work-journey-header">
              <div><p className="landing-kicker">Work Experience</p><h2 id="experience-title">My Professional Journey</h2><SketchMark /></div>
              <WorkSketch kind="mountain" />
            </div>
            <ol className="work-journey">
              {workExperience.map(({ project, art, title, role, detail }) => (
                <li key={project.id}>
                  <a className="work-journey-link" href={link(projectPath(project.id))} aria-haspopup="dialog" onClick={(event) => openCase(event, project.id)}>
                    <span className="work-journey-date">{project.period}</span>
                    <div className="work-journey-card">
                      <div><h3>{title}</h3><SketchMark /><strong>{role}</strong><p>{detail}</p><span className="work-card-open"><MousePointer2 aria-hidden="true" /> Click me</span></div>
                      <WorkSketch kind={art} />
                    </div>
                  </a>
                </li>
              ))}
            </ol>
          </section>
          <section className="landing-about" aria-labelledby="about-title" ref={aboutSection}>
            <div>
              <p className="landing-kicker">About Me</p>
              <h2 id="about-title">More Than Marketing</h2>
              <SketchMark />
              <p>I’m a curious marketer who enjoys the intersection of strategy, content and data. I’m always exploring, learning and building things that make a difference.</p>
              <a className="landing-about-link" href={link(paths.about)} aria-label="Click here to Know More About Me">
                <span>Click here to <VariableProximity label="Know More About Me" containerRef={aboutSection} /></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <img className="landing-about-art" src={aboutArtwork} alt="Books labeled Marketing, Content, and Analytics beside a coffee mug and plant" width={1024} height={687} loading="lazy" />
          </section>
          <nav className="landing-profile-links" aria-label="Professional links">
            <a className="landing-button" href={portfolio.linkedin} target="_blank" rel="noreferrer">
              <span className="landing-profile-icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 4.5c4.2-.3 11.6-.7 17.5-.2 1.1.1 1.8.9 1.8 2.1l-.2 15.4c0 1.2-.8 2-2 2.1l-15.8.2c-1.2 0-2.1-.5-2.2-1.8L4 6.6c0-1.1.3-1.8 1-2.1Z" />
                  <path d="M9.4 9.6h.1m0 4v6.1m5.1-6.1v6.1m0-3.9c1.1-2.9 5-3 5 .6v3.3" />
                </svg>
              </span>
              LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="landing-button filled" href="https://drive.google.com/file/d/1QRZ22JvN-myZRZEuNnY2Ua-aLF2NdlFc/view?usp=sharing" target="_blank" rel="noreferrer">
              <span className="landing-profile-icon" aria-hidden="true"><FileText /></span>
              View Resume <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
          <section className="landing-journal" aria-labelledby="landing-journal-title">
            <div>
              <p className="landing-kicker">Journal</p>
              <h2 id="landing-journal-title">My Space for Ideas</h2>
              <p>Thoughts, learnings and practical insights on marketing, content and tools I use.</p>
            </div>
            <a className="landing-button" href={link(paths.journal)}>Explore Journal <ArrowUpRight aria-hidden="true" /></a>
          </section>
        </main>
      </div>
      <FeaturedCaseStudyDialog
        project={featured[featuredIndex].project}
        nextTitle={featured[nextIndex].project.title}
        onNext={() => setFeaturedIndex(nextIndex)}
        dialogRef={caseDialog}
      />
    </div>
  )
}
