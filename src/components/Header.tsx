import type { Copy, Language } from '../locales'
import { pageLink, paths } from '../routes'

interface HeaderProps {
  copy: Copy
  language: Language
  path: string
}

export function Header({ copy, language, path }: HeaderProps) {
  const links = [
    { label: copy.works, path: paths.work, active: path.startsWith(paths.work) },
    { label: copy.expertise, path: paths.expertise, active: path === paths.expertise },
    { label: copy.about, path: paths.about, active: path === paths.about },
  ]

  return (
    <header className="site-header">
      <a className="brand" href={pageLink(paths.home, language)} aria-label={copy.portfolio + ' – Home'}>
        <span className="brand-mark" aria-hidden="true">MD</span>
        <span>{copy.name}</span>
      </a>
      <nav className="header-links" aria-label={copy.navigation}>
        {links.map((link) => (
          <a key={link.path} href={pageLink(link.path, language)} aria-current={link.active ? 'page' : undefined}>{link.label}</a>
        ))}
      </nav>
    </header>
  )
}
