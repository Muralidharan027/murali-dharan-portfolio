import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import artwork from '../assets/not-found-artwork.webp'
import type { Language } from '../locales'
import { pageLink, paths } from '../routes'
import { SketchMark } from './SketchMark'
import '../styles/not-found.css'

export default function NotFoundPage({ language }: { language: Language }) {
  useEffect(() => {
    document.title = '404 | Page not found | Murali Dharan'
  }, [])

  return (
    <main id="main" className="not-found" lang="en" aria-labelledby="not-found-title">
      <div className="not-found-layout">
        <div className="not-found-art">
          <img src={artwork} width="1446" height="1087" alt="Sketch of Murali looking up from a laptop with a pen in hand" />
        </div>
        <div className="not-found-copy">
          <p className="not-found-kicker">Oops!</p>
          <h1 id="not-found-title"><span className="sr-only">Page not found. </span>404</h1>
          <SketchMark />
          <p className="not-found-lead">Looks like you’ve wandered off the right path.</p>
          <p>The page you’re looking for doesn’t exist or might have been moved.</p>
          <a href={pageLink(paths.home, language)}><ArrowLeft size={19} aria-hidden="true" /> Back to home</a>
        </div>
      </div>
    </main>
  )
}
