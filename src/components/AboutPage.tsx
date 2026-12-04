import { ArrowUpRight, Clapperboard, Cpu, Laptop, LaptopMinimalCheck, Layers3, Megaphone, Target, Video, Youtube } from 'lucide-react'
import { useState } from 'react'
import type { Language } from '../locales'
import { pageLink, paths } from '../routes'
import artwork from '../assets/about-page-artwork.webp'
import portraitPhoto from '../assets/about-portrait-studio.webp'
import { SketchMark } from './SketchMark'
import '../styles/about.css'

const interests = [
  { icon: Target, title: 'Marketing', text: 'People, brands and decisions.' },
  { icon: Youtube, title: 'Content & Storytelling', text: 'Ideas into meaningful stories.' },
  { icon: Cpu, title: 'AI & Technology', text: 'Exploring tools for creative work.' },
]

const approaches = [
  'Understand before I execute.',
  'Ask questions and explore angles.',
  'Focus on the context, not just the process.',
  'Learn by doing and keep improving.',
]

const areas = [
  { icon: Megaphone, title: 'Marketing' },
  { icon: Clapperboard, title: 'Content' },
  { icon: Laptop, title: 'Technology' },
  { icon: Layers3, title: 'Storytelling' },
]

const work = [
  { icon: LaptopMinimalCheck, title: 'Pixel Draft', text: 'Building websites for businesses.' },
  { icon: Megaphone, title: 'Digital Marketing', text: 'Social media, content and brand growth.' },
  { icon: Video, title: 'AI Video Production', text: 'Experimenting High budget advertisements' },
  { icon: Clapperboard, title: 'Content Creation', text: 'Stories on marketing, people and everyday ideas.' },
]

function AboutArtwork({ kind, label }: { kind: 'portrait' | 'books' | 'sign'; label: string }) {
  return (
    <span className={`about-art about-art--${kind}`} role="img" aria-label={label}>
      <img src={artwork} alt="" width={1024} height={1536} loading={kind === 'portrait' ? 'eager' : 'lazy'} />
    </span>
  )
}

function AboutPortrait() {
  const [showPhoto, setShowPhoto] = useState(false)
  const [photoRequested, setPhotoRequested] = useState(false)
  const [photoReady, setPhotoReady] = useState(false)
  const flipped = showPhoto && photoReady

  return (
    <button
      type="button"
      className="about-portrait"
      aria-label="Show Muralidharan’s photo"
      aria-pressed={flipped}
      title={flipped ? 'Show illustration' : 'Show photo'}
      onClick={() => {
        setPhotoRequested(true)
        setShowPhoto((current) => !current)
      }}
    >
      <span className="about-portrait-flipper">
        <span className="about-portrait-face" aria-hidden={flipped}>
          <AboutArtwork kind="portrait" label="Hand-drawn portrait of Muralidharan in front of a yellow circle" />
        </span>
        <span className="about-portrait-face about-portrait-face--photo" aria-hidden={!flipped}>
          {photoRequested && <span className="about-photo-outline"><img src={portraitPhoto} alt="Muralidharan with his hands clasped" width={1536} height={1024} onLoad={() => setPhotoReady(true)} /></span>}
        </span>
      </span>
    </button>
  )
}

export function AboutPage({ language }: { language: Language }) {
  const link = (path: string) => pageLink(path, language)

  return (
    <div className="about-page" lang="en">
      <div className="about-wrap">
        <main id="main">
          <section className="about-hero" aria-labelledby="about-title">
            <AboutPortrait />
            <div className="about-intro">
              <div className="about-intro-copy">
                <p className="about-kicker">A little about me.</p>
                <h1 id="about-title">Curious by Nature,<br />A Creator by Choice.</h1>
                <SketchMark />
                <p>I'm <strong><mark className="about-name">Muralidharan.</mark></strong> I enjoy exploring ideas, understanding how things work and finding interesting perspectives in everyday things.</p>
              </div>
              <aside className="about-thoughts" aria-label="Things I’m curious about">
                <ul>{['Ideas', 'People', 'Stories', 'Business', 'Technology'].map((word) => <li key={word}>{word}</li>)}</ul>
              </aside>
              <ul className="about-areas" aria-label="Areas of focus">
                {areas.map(({ icon: Icon, title }) => <li key={title}><Icon aria-hidden="true" /><span>{title}</span></li>)}
              </ul>
            </div>
          </section>

          <div className="about-process">
            <section className="about-interests" aria-labelledby="interests-title">
              <h2 id="interests-title">What I’m<br />Interested In</h2>
              <SketchMark />
              <ul>
                {interests.map(({ icon: Icon, title, text }) => (
                  <li key={title}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>
                ))}
              </ul>
            </section>
            <AboutArtwork kind="books" label="A lightbulb above books labeled Research, Ideate, Create, Test, and Learn" />
            <section className="about-approach" aria-labelledby="approach-title">
              <h2 id="approach-title">How I Approach Things</h2>
              <SketchMark />
              <ul>
                {approaches.map((item) => (
                  <li key={item}>
                    <label className="about-check"><input type="checkbox" defaultChecked />{item}</label>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="about-work" aria-labelledby="about-work-title">
            <div className="about-work-heading">
              <div><h2 id="about-work-title">Worked On</h2><SketchMark /></div>
              <p>A few areas where I’ve turned my curiosity into real work.</p>
            </div>
            <div className="about-card-grid">
              {work.map(({ icon: Icon, title, text }) => (
                <article className="about-card" key={title}>
                  <span className="about-card-art"><Icon aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-closing" aria-labelledby="closing-title">
            <AboutArtwork kind="sign" label="A signpost pointing toward Explore, Learn, Create, and Build" />
            <div><h2 id="closing-title">Still Figuring<br />Things Out.</h2><SketchMark /></div>
            <div>
              <p>I’m enjoying the process of learning, creating, working on real projects and understanding the world from different perspectives.</p>
              <a className="about-button about-button--ink" href={link(paths.contact)}>Always curious. Always exploring. <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
