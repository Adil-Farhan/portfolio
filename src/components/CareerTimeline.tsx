import { experience } from '@/data/experience'

export default function CareerTimeline() {
  return (
    <ol className="career-log">
      {experience.map(({ role, company, dates, work, project }) => (
        <li className="career-entry" key={dates} data-reveal>
          <div className="career-meta"><p>{dates}</p><strong>{company}</strong></div>
          <article>
            <h3>{role}</h3>
            <ul>{work.map((item) => <li key={item}>{item}</li>)}</ul>
            <a href={`/projects#${project}`}>Related project <span aria-hidden="true">↗</span></a>
          </article>
        </li>
      ))}
    </ol>
  )
}
