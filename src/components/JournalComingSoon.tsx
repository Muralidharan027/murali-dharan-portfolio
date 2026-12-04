import { ArrowLeft } from 'lucide-react'
import type { Language } from '../locales'
import { pageLink, paths } from '../routes'
import '../styles/landing.css'

export default function JournalComingSoon({ language }: { language: Language }) {
  return (
    <main id="main" className="landing journal-coming-soon" lang="en">
      <section aria-labelledby="journal-soon-title">
        <p className="landing-kicker">Journal</p>
        <h1 id="journal-soon-title">Coming soon</h1>
        <p>I’m working on this space. Soon I’ll share my workflows, the tools I use, and what I’ve learned along the way.</p>
        <a className="landing-button filled" href={pageLink(paths.home, language)}><ArrowLeft aria-hidden="true" /> Back to home</a>
      </section>
    </main>
  )
}
