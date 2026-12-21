import { personalSummary, restorationTagline } from '@/data/profile'
import HeroPicture from './HeroPicture'

export default function PortfolioHero({ about = false }: { about?: boolean }) {
  return (
    <section className={`portfolio-hero ${about ? 'portfolio-hero--lead' : 'portfolio-hero--engineer'}`} aria-labelledby="hero-name">
      <div className="hero-image"><HeroPicture variant={about ? 'lead' : 'engineer'} eager /></div>
      <div className="shell">
        <div className="hero-content">
          <p className="eyebrow prompt"><span aria-hidden="true">{about ? '//' : '>_'}</span> {about ? 'about' : 'Adil Farhan'}</p>
          {about ? (
            <>
              <h1 id="hero-name">Adil <span>Farhan</span></h1>
              <p className="hero-role">Senior .NET Engineer &amp; Technical Lead</p>
              <p className="hero-tagline">{restorationTagline.join(' ')}</p>
              <p className="intro-copy">I’m based in Lahore, Pakistan. I’ve worked on enterprise software since 2017, designing backend systems, guiding modernization, and mentoring engineers through delivery.</p>
              <div className="actions">
                <a className="primary-action" href="/projects">Selected work <span aria-hidden="true">↗</span></a>
                <a className="secondary-action" href="#work-experience">Career history <span aria-hidden="true">↓</span></a>
              </div>
            </>
          ) : (
            <>
              <h1 id="hero-name">{restorationTagline[0]} <span>{restorationTagline[1]}</span></h1>
              <p className="hero-role">Senior .NET Engineer &amp; Technical Lead</p>
              <p className="intro-copy hero-summary">{personalSummary}</p>
              <p className="hero-terminal"><span aria-hidden="true" className="terminal-prompt">$</span> focus: .NET · RAG</p>
              <div className="actions">
                <a className="primary-action" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
                <a className="secondary-action" href="/contact">Get in touch <span aria-hidden="true">↗</span></a>
                <a className="secondary-action" href="/adil-farhan-resume.pdf" download="Adil-Farhan-Senior-DotNet-Resume.pdf">Download résumé <span aria-hidden="true">↓</span></a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
