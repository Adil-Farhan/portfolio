/* eslint-disable @next/next/no-html-link-for-pages -- Use document navigation for the static export. */
'use client'

import { usePathname } from 'next/navigation'

const links = [
  { href: '/#about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#services', label: 'Services' },
  { href: '/#stack', label: 'Stack' },
]

export default function Header() {
  const pathname = usePathname()
  return (
    <header className="site-header">
      <div className="shell site-bar">
        <a className="brand" href="/" aria-label="Adil Farhan home"><span className="brand-keyword">using</span> Adil<span>.</span>Farhan<span>;</span></a>
        <nav aria-label="Main navigation">
          {links.map(({ href, label }) => (
            <a key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="header-contact" href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined}>Contact <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  )
}
