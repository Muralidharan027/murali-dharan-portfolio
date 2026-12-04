import { projects } from './content'
import type { ProjectId } from './content'
import type { Language } from './locales'

export const paths = {
  home: '/',
  work: '/case-studies/',
  expertise: '/marketing-research/',
  production: '/creative-production/',
  journal: '/journal/',
  about: '/about/',
  contact: '/connect/',
} as const

export const projectPath = (id: ProjectId) => paths.work + id + '/'

export const pagePaths = [
  ...Object.values(paths),
  ...projects.map((project) => projectPath(project.id)),
]

export function pageLink(path: string, language: Language) {
  const url = import.meta.env.BASE_URL.replace(/\/$/, '') + path
  return language === 'en' ? url : url + '?lang=' + language
}

export function getPath(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const insideBase = pathname === base || pathname.startsWith(base + '/')
  const page = insideBase ? pathname.slice(base.length) : pathname
  const cleanPath = page.replace(/\/index\.html$/, '').replace(/\/+$/, '')
  return cleanPath ? cleanPath + '/' : '/'
}
