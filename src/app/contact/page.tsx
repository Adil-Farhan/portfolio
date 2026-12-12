import { linkedInUrl } from '../site-metadata'

const formRecipient = process.env.FORMSUBMIT_RECIPIENT || 'adilfarhan28@gmail.com'

export default function ContactPage() {
  return (
    <div className="shell page-content">
      <header className="page-intro">
        <p className="eyebrow"><span aria-hidden="true">{'//'}</span> contact</p>
        <h1>Contact Adil Farhan</h1>
        <p className="intro-copy">Based in Lahore, Pakistan. Reach out about senior .NET roles, ERP projects, backend modernization, or a document retrieval prototype.</p>
      </header>
      <div className="contact-grid">
        <section className="panel contact-panel" aria-labelledby="message-title" data-reveal>
          <h2 id="message-title">Send a message</h2>
          <form className="contact-form" action={`https://formsubmit.co/${encodeURIComponent(formRecipient)}`} method="post">
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" required maxLength={4000} rows={6} />
            <input type="hidden" name="_subject" value="New message from adilfarhan.com" />
            <input type="text" name="_honey" hidden autoComplete="off" />
            <button className="primary-action" type="submit">Send message</button>
          </form>
        </section>
        <section className="panel contact-panel" aria-labelledby="linkedin-title" data-reveal>
          <h2 id="linkedin-title">Connect on LinkedIn</h2>
          <p>For project inquiries, share a brief overview of the system, the work you need, and your timeline.</p>
          <div className="actions">
            <a className="secondary-action" href={linkedInUrl}>Open LinkedIn profile <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </div>
    </div>
  )
}
