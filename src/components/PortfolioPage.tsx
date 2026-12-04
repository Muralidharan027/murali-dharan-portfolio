import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projects } from '../content'
import type { Copy, Language } from '../locales'
import { pageLink, paths, projectPath } from '../routes'
import { ProjectArt } from './ProjectArt'

const drafts = {
  [paths.expertise]: {
    title: 'Marketing & research',
    summary: 'A working outline of how audience insights can inform content and campaigns.',
    sections: [
      { title: 'Audience and market', body: 'Define who the campaign is for, what they need, and how competitors speak to them.' },
      { title: 'Campaign planning', body: 'Choose a message, channel, and creative format. Decide how the team will measure the response.' },
    ],
  },
  [paths.production]: {
    title: 'Content & video',
    summary: 'A draft page for short-form video, ad creatives, and AI-assisted production.',
    sections: [
      { title: 'From brief to storyboard', body: 'Set the objective, choose a hook, and sketch the scenes before producing assets.' },
      { title: 'From edit to delivery', body: 'Shape the cut around the audience and platform, then prepare the final formats.' },
    ],
  },
  [paths.about]: {
    title: 'About me',
    summary: 'A short introduction to my work across digital marketing and creative production.',
    sections: [
      { title: 'Background', body: 'This section will cover my experience in research, campaigns, and content, along with how I developed those skills.' },
      { title: 'What I’m looking for', body: 'This section will describe the teams, projects, and roles I’d like to contribute to next.' },
    ],
  },
}

export function PortfolioPage({ path, copy, language }: { path: string; copy: Copy; language: Language }) {
  const project = projects.find((item) => projectPath(item.id) === path)
  const draft = drafts[path as keyof typeof drafts]
  const workPage = path === paths.work
  const title = project?.title ?? draft?.title ?? (workPage ? 'Case studies' : 'Page not found')
  const summary = project?.summary ?? draft?.summary ?? (workPage ? 'A preview of selected projects in campaigns, social media, research, and production.' : 'Return to the portfolio to find the page you were looking for.')
  const backPath = project ? paths.work : paths.home

  return (
    <main id="main" className="detail-page" lang="en">
      <a className="back-link" href={pageLink(backPath, language)}>
        <ArrowLeft size={17} aria-hidden="true" />
        <span lang={language}>{project ? copy.works : copy.backHome}</span>
      </a>
      <section className="glass page-intro">
        {(draft || workPage) && <span className="draft-tag">Draft page</span>}
        <h1>{title}</h1>
        {project && <p className="project-category">{project.category}{project.period && ` · ${project.period}`}</p>}
        <p>{summary}</p>
        {project?.overview && <p className="case-overview">{project.overview}</p>}
      </section>

      {draft && draft.sections.length > 0 && (
        <div className="page-panels">
          {draft.sections.map((section) => (
            <section key={section.title} className="glass page-panel">
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      )}

      {workPage && (
        <div className="page-panels">
          {projects.map((item) => (
            <a className="glass page-panel case-link" key={item.id} href={pageLink(projectPath(item.id), language)}>
              <ProjectArt projectId={item.id} />
              <div><h2>{item.title}</h2><p>{item.category}</p></div>
              <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}

      {project && (
        <div className="page-panels">
          <section className="glass page-panel">
            <h2>My contribution</h2>
            <ul className="detail-list">
              {project.contributions.map((item) => typeof item === 'string'
                ? <li key={item}>{item}</li>
                : <li key={item.title}><strong>{item.title}</strong> – {item.description}</li>)}
            </ul>
          </section>
          {(project.outcome || project.links) && (
            <section className="glass page-panel">
              {project.outcome && <><h2>Outcome</h2><p>{project.outcome}</p></>}
              {project.links && (
                <>
                  <h2>Work samples</h2>
                  <ul className="sample-links">
                    {project.links.map(({label, href}) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={16} aria-hidden="true" /></a></li>)}
                  </ul>
                </>
              )}
            </section>
          )}
        </div>
      )}

    </main>
  )
}
