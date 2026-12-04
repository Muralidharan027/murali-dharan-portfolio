import { lazy, Suspense, useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { getLanguage, translations } from './locales'
import type { Language } from './locales'
import { getPath, pagePaths, paths } from './routes'

const AboutPage = lazy(() => import('./components/AboutPage').then(module => ({ default: module.AboutPage })))
const ContactPage = lazy(() => import('./components/ContactPage').then(module => ({ default: module.ContactPage })))
const JournalPage = lazy(() => import('./components/JournalPage').then(module => ({ default: module.JournalPage })))
const LandingPage = lazy(() => import('./components/LandingPage').then(module => ({ default: module.LandingPage })))
const DetailPage = lazy(() => import('./components/DetailPage'))
const NotFoundPage = lazy(() => import('./components/NotFoundPage'))

const themeKey = 'portfolio-color-theme'

export function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [language, setLanguage] = useState(getLanguage)
  const copy = translations[language]
  const path = getPath(window.location.pathname)
  const home = path === paths.home

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const root = document.getElementById('root')
    if (!root) return

    function blockImageAction(event: Event) {
      if (event.target instanceof Element && event.target.closest('img, svg[role="img"], .landing-scene, svg.mergex-building')) {
        event.preventDefault()
      }
    }

    root.addEventListener('contextmenu', blockImageAction, true)
    root.addEventListener('dragstart', blockImageAction, true)
    return () => {
      root.removeEventListener('contextmenu', blockImageAction, true)
      root.removeEventListener('dragstart', blockImageAction, true)
    }
  }, [])

  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#08090d' : '#fbf5eb')
    try {
      localStorage.setItem(themeKey, theme)
    } catch {
      // The theme can still be changed without browser storage.
    }
  }, [dark])

  function changeLanguage(next: Language) {
    const url = new URL(window.location.href)
    if (next === 'en') url.searchParams.delete('lang')
    else url.searchParams.set('lang', next)
    window.history.replaceState(null, '', url)
    setLanguage(next)
  }

  const ThemeIcon = dark ? Sun : Moon
  const page = path === paths.contact ? <ContactPage dark={dark} />
    : path === paths.about ? <AboutPage language={language} />
    : path === paths.journal ? <JournalPage language={language} />
    : home ? <LandingPage language={language} />
    : pagePaths.includes(path) ? <DetailPage path={path} dark={dark} language={language} onLanguageChange={changeLanguage} />
    : <NotFoundPage language={language} />

  return (
    <>
      <svg className="artwork-filters" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id="sharpen-case-art" colorInterpolationFilters="sRGB">
            <feConvolveMatrix order="3" kernelMatrix="0 -.12 0 -.12 1.48 -.12 0 -.12 0" preserveAlpha="true" />
          </filter>
          <filter id="remove-artwork-background" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0" />
            <feComponentTransfer result="foreground">
              <feFuncA type="linear" slope="11" intercept="-1.86" />
            </feComponentTransfer>
            <feComposite in="SourceGraphic" in2="foreground" operator="in" />
          </filter>
        </defs>
      </svg>
      <button type="button" className="theme-toggle" onClick={() => setDark(previous => !previous)} aria-label={dark ? copy.light : copy.dark}>
        <ThemeIcon aria-hidden="true" size={19} strokeWidth={1.7} />
      </button>
      <Suspense fallback={null}>{page}</Suspense>
    </>
  )
}
