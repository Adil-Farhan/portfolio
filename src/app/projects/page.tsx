import { projects } from '@/data/projects'

export default function ProjectsPage() {
  return (
    <div className="shell page-content">
      <header className="page-intro">
        <p className="eyebrow"><span aria-hidden="true">{'//'}</span> project index</p>
        <h1>Selected projects</h1>
        <p className="intro-copy">Enterprise .NET delivery, personal Android apps, and a prototype for document retrieval with local AI models.</p>
      </header>
      <nav className="jump-links" aria-label="Jump to a project">
        {projects.map((project) => <a key={project.slug} href={`#${project.slug}`}>{project.title}</a>)}
      </nav>
      <div className="case-list">
        {projects.map((project) => (
          <article className="panel case-study" key={project.slug} id={project.slug} data-reveal>
            <div>
              <p className="eyebrow">{project.company}{project.period && ' · ' + project.period}</p>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <h3>My contribution</h3>
              <p>{project.contribution}</p>
              <ul className="tags" aria-label="Technologies">
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
            <aside className="result" aria-label="Project outcome">
              <p className="outcome">{project.outcome}</p>
              <p>{project.context}</p>
            </aside>
          </article>
        ))}
      </div>
      <div className="actions"><a href="/about">View career history <span aria-hidden="true">→</span></a></div>
    </div>
  )
}
