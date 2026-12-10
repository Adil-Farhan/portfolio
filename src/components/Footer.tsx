import { linkedInUrl } from '@/app/site-metadata'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-bar">
        <p className="footer-signature"><span aria-hidden="true">{'//'}</span> Adil Farhan · Lahore, Pakistan</p>
        <a href={linkedInUrl}>LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  )
}
