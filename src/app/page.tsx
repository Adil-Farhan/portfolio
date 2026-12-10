import Image from 'next/image'
import CareerTimeline from '@/components/CareerTimeline'
import CodePreview from '@/components/CodePreview'
import { stack } from '@/data/experience'
import { projects } from '@/data/projects'
import { linkedInUrl, pageMetadata, siteUrl } from './site-metadata'

export const metadata = pageMetadata(
  '/',
  'Adil Farhan | Senior .NET Engineer & Technical Lead',
  'Adil Farhan builds enterprise .NET systems, modernizes legacy applications, and prototypes RAG with ASP.NET Core, Ollama, and Qdrant.',
)

const profile = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl + '/',
  mainEntity: {
    '@type': 'Person',
    name: 'Adil Farhan',
    jobTitle: 'Senior .NET Engineer and Technical Lead',
    url: siteUrl + '/',
    image: siteUrl + '/adil-farhan-hero.jpg',
    sameAs: [linkedInUrl],
  },
}

const capabilities = [
  { name: 'Backend architecture', description: 'Design ASP.NET Core APIs and distributed services with clear boundaries, identity, and audit trails.', tools: ['C#', 'ASP.NET Core', '.NET Aspire'] },
  { name: 'Legacy modernization', description: 'Move .NET Framework applications and manual workflows toward modern .NET services and API integrations.', tools: ['REST APIs', 'PostgreSQL', 'Keycloak'] },
  { name: 'Document search with AI', description: 'Prototype document retrieval in .NET, from ingesting and chunking source material to ranking passages with embeddings.', tools: ['RAG', 'Qdrant', 'Ollama'] },
]

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
      <div className="hero-surface">
        <section className="shell hero" aria-labelledby="hero-name">
          <div className="hero-copy">
            <p className="eyebrow prompt"><span aria-hidden="true">&gt;_</span> Senior .NET Engineer &amp; Technical Lead</p>
            <h1 id="hero-name">Adil <span>Farhan</span></h1>
            <p className="hero-lead">Enterprise .NET systems, from legacy code to modern services.</p>
            <p className="intro-copy">I design C# and ASP.NET Core backends, lead modernization work, and build RAG prototypes that retrieve relevant passages from your documents.</p>
            <p className="hero-terminal" aria-hidden="true"><span className="terminal-prompt">$</span> <span className="typing-line">focus: .NET · RAG</span></p>
            <div className="actions">
              <a className="primary-action" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
              <a className="secondary-action" href="/contact">Get in touch <span aria-hidden="true">↗</span></a>
              <a className="secondary-action" href="/adil-farhan-resume.pdf" download="Adil-Farhan-Senior-DotNet-Resume.pdf">Download résumé <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-frame">
              <Image
                src="/adil-farhan-cinematic-hero.png"
                alt="Portrait of Adil Farhan"
                width={1672}
                height={941}
                sizes="(max-width: 780px) 90vw, 420px"
                preload
              />
            </div>
            <figcaption><span aria-hidden="true">{'//'}</span> Lahore, Pakistan</figcaption>
          </figure>
        </section>
        <dl className="shell proof-strip">
          <div><dt>Enterprise software</dt><dd>Since 2017</dd></div>
          <div><dt>Promotion data integration</dt><dd>40% less manual effort</dd></div>
          <div><dt>SalesAssist reporting</dt><dd>50% less manual effort</dd></div>
        </dl>
      </div>

      <section className="shell section-block" id="about" aria-labelledby="about-title">
        <div className="about-grid" data-reveal>
          <div>
            <p className="eyebrow"><span aria-hidden="true">{'//'}</span> about</p>
            <h2 id="about-title">The work behind the systems</h2>
          </div>
          <div className="body-copy">
            <p>I’m a senior .NET engineer in Lahore, Pakistan. I’ve worked on distributed ERP, hotel booking, and sales and distribution systems. Much of that work starts with an existing system that has to keep serving users while its architecture changes.</p>
            <p>I work across API design, data integration, and delivery, and help teams make decisions they can maintain. My applied AI work is hands-on prototyping, including a .NET knowledge assistant that retrieves passages from training documents.</p>
          </div>
        </div>
        <div className="about-code" data-reveal><CodePreview /></div>
      </section>

      <section className="shell section-block" id="projects" aria-labelledby="selected-work">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow"><span aria-hidden="true">{'//'}</span> projects</p><h2 id="selected-work">Selected work</h2></div>
          <a className="text-action" href="/projects">All 9 case studies <span aria-hidden="true">↗</span></a>
        </div>
        <div className="project-grid">
          {projects.slice(0, 4).map((project) => (
            <article className="panel project-card featured-project" key={project.slug} data-reveal>
              <p className="project-label"><span aria-hidden="true">[</span> {project.company} <span aria-hidden="true">]</span></p>
              <h3><a href={`/projects#${project.slug}`}>{project.title}<span aria-hidden="true">↗</span></a></h3>
              <p>{project.summary}</p>
              <p className="outcome">{project.outcome}</p>
              <ul className="tags" aria-label="Technologies">{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section-block" id="experience" aria-labelledby="experience-title">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow"><span aria-hidden="true">{'//'}</span> experience</p><h2 id="experience-title">Where I’ve built software</h2></div>
          <a className="text-action" href="/about">Skills and education <span aria-hidden="true">↗</span></a>
        </div>
        <CareerTimeline />
      </section>

      <section className="shell section-block" id="services" aria-labelledby="services-title">
        <div data-reveal><p className="eyebrow"><span aria-hidden="true">{'//'}</span> services</p><h2 id="services-title">What I can help you build</h2></div>
        <div className="capability-grid">
          {capabilities.map(({ name, description, tools }) => (
            <article className="panel project-card" key={name} data-reveal>
              <h3>{name}</h3><p>{description}</p>
              <ul className="tags" aria-label="Technologies">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section-block" id="stack" aria-labelledby="stack-title">
        <div data-reveal><p className="eyebrow"><span aria-hidden="true">{'//'}</span> stack</p><h2 id="stack-title">Tools I work with</h2></div>
        <div className="stack-list">
          {stack.map(({ name, tools }) => (
            <div className="stack-row" key={name} data-reveal>
              <h3>{name}</h3>
              <ul className="tags">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section-block" id="contact" aria-labelledby="contact-title">
        <div className="closing panel" data-reveal>
          <div>
            <p className="eyebrow"><span aria-hidden="true">{'//'}</span> contact</p>
            <h2 id="contact-title">Let’s talk about your .NET project.</h2>
            <p className="intro-copy">Reach out about a senior engineering role, a backend modernization, or a document retrieval prototype.</p>
          </div>
          <a className="primary-action" href="/contact">Send a message <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  )
}
