import { portfolio } from '../content'
import { languages, translations } from '../locales'
import type { Language } from '../locales'
import { Header } from './Header'
import { PortfolioPage } from './PortfolioPage'
import Prism from './Prism'
import { Spotlight } from './Spotlight'
import '../styles/portfolio.css'

interface DetailPageProps {
  path: string
  dark: boolean
  language: Language
  onLanguageChange: (language: Language) => void
}

export default function DetailPage({ path, dark, language, onLanguageChange }: DetailPageProps) {
  const copy = translations[language]

  return (
    <Spotlight>
      {!dark && <Prism lightMode />}
      <div className="shell">
        <Header copy={copy} language={language} path={path} />
        <PortfolioPage path={path} copy={copy} language={language} />
        <footer className="site-footer">
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <label>
            <span className="sr-only">{copy.language}</span>
            <select value={language} onChange={(event) => onLanguageChange(event.currentTarget.value as Language)}>
              {Object.entries(languages).map(([code, label]) => <option key={code} value={code} lang={code}>{label}</option>)}
            </select>
          </label>
        </footer>
      </div>
    </Spotlight>
  )
}
