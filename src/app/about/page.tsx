import CareerTimeline from '@/components/CareerTimeline'
import { stack } from '@/data/experience'

export default function AboutPage() {
  return (
    <div className="shell page-content">
      <header className="page-intro">
        <p className="eyebrow"><span aria-hidden="true">{'//'}</span> experience</p>
        <h1>Engineering experience</h1>
        <p className="intro-copy">I’m Adil Farhan, a senior .NET engineer and technical lead in Lahore, Pakistan. I’ve worked on enterprise software since 2017, designing backend systems, guiding modernization, and mentoring engineers through delivery.</p>
      </header>
      <section className="about-section" id="work-experience">
        <h2>Career history</h2>
        <CareerTimeline />
      </section>
      <section className="about-section">
        <p className="eyebrow"><span aria-hidden="true">{'//'}</span> stack</p>
        <h2>Technical skills</h2>
        <div className="stack-list">
          {stack.map(({ name, tools }) => (
            <div className="stack-row" key={name} data-reveal>
              <h3>{name}</h3>
              <ul className="tags">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="about-section">
        <p className="eyebrow"><span aria-hidden="true">{'//'}</span> education</p>
        <h2>Education &amp; training</h2>
        <div className="project-grid">
          <article className="panel project-card" data-reveal>
            <h3>Bachelor of Computer Science</h3>
            <p>Punjab University College of Information Technology · 2017</p>
            <p>GPA 3.5 · Dean’s List for four semesters</p>
          </article>
          <article className="panel project-card" data-reveal>
            <h3>Udemy courses</h3>
            <ul className="training-list">
              <li>GenAI for .NET with OpenAI and Ollama · 2026</li>
              <li>.NET Microservices Architecture · 2024</li>
              <li>Solution Architecture · 2024</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}
