import ProjectDemo from '@/components/ProjectDemo'
import { projectDemos } from '@/data/project-demos'
import { projects } from '@/data/projects'

const orderedProjects = [
  ...Object.keys(projectDemos).flatMap((slug) => projects.filter((project) => project.slug === slug)),
  ...projects.filter((project) => !projectDemos[project.slug]),
]
const projectEntries = orderedProjects.map((project) => ({ project, demo: projectDemos[project.slug] }))

export default function ProjectsPage() {
  return (
    <div className="shell page-content">
      <header className="page-intro">
        <p className="eyebrow"><span aria-hidden="true">{'//'}</span> project index</p>
        <h1>Selected projects</h1>
        <p className="intro-copy">Explore projects through step-by-step animated walkthroughs, from enterprise .NET systems to Android apps and local AI.</p>
      </header>
      <nav className="jump-links" aria-label="Jump to a project">
        {orderedProjects.map((project) => <a key={project.slug} href={`#${project.slug}`}>{project.title}</a>)}
      </nav>
      <div className="case-list">
        {projectEntries.map(({ project, demo }) => (
          <article className="panel case-study" key={project.slug} id={project.slug} data-reveal>
            <header className="case-intro">
              <p className="eyebrow">{project.company}{project.period && ' · ' + project.period}</p>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
            </header>
            {demo && <ProjectDemo project={project.title} spec={demo} />}
            <div>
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
