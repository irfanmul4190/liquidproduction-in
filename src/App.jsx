import React, { useEffect, useState } from 'react'
import { menu, contact } from './content.js'
import Home from './pages/Home.jsx'
import { About, Services, Works, Directors, Partner, Clients, Contact } from './pages/Pages.jsx'

// Simple hash router: #directors shows that page, no hash shows home.
const routes = { home: Home, about: About, services: Services, works: Works, directors: Directors, partner: Partner, clients: Clients, contact: Contact }
const titles = { about: 'About', services: 'Services', works: 'Works', directors: 'Directors', partner: 'Partner', clients: 'Clients', contact: 'Contact' }
const slugOf = () => { const h = window.location.hash.replace(/^#/, ''); return routes[h] ? h : 'home' }

function Header({ slug }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => setOpen(false), [slug])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={'hdr' + (scrolled || slug !== 'home' ? ' is-solid' : '') + (open ? ' is-open' : '')}>
      <div className="wrap hdr-row">
        <a href="#home" className="brand" aria-label="LiQuid Production India home">
          <img src="images/liquid-mark-white.png" alt="" />
          <span className="brand-text">LiQuid Production <b>India</b></span>
        </a>
        <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><span className="sr">Menu</span><i /><i /></button>
        <nav id="nav" className="nav" aria-label="Main">
          {menu.map((m) => <a key={m.href} href={m.href} className={m.href === '#' + slug ? 'is-on' : ''}>{m.label}</a>)}
          <a href="#contact" className="btn btn-green nav-cta">Start a Project</a>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <a href="https://projectq.studio" className="ftr-cross">
          <span className="label">Need a studio?</span>
          <span className="ftr-cross-name">Project Q Studio</span>
          <span aria-hidden="true">→</span>
        </a>
        <div className="ftr-grid">
          <div className="ftr-brand">
            <img src="images/liquid-logo-cities-white.png" alt="LiQuid Production. Bangkok, Jakarta, Singapore, Mumbai" />
          </div>
          {contact.offices.map((o) => (
            <div key={o.city} className="ftr-office">
              <p className="label">{o.city}</p>
              <p>{o.address}</p>
            </div>
          ))}
        </div>
        <div className="ftr-base">
          <p>© 2026 LiQuid Production India</p>
          <p className="ftr-social">
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener">WhatsApp {contact.phone}</a>
            {contact.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener">{s.label}</a>)}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [slug, setSlug] = useState(slugOf)
  useEffect(() => {
    const on = () => { setSlug(slugOf()); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  useEffect(() => { document.title = titles[slug] ? `${titles[slug]} · LiQuid Production India` : 'LiQuid Production India' }, [slug])
  const Page = routes[slug]
  return (
    <>
      <Header slug={slug} />
      <main id="main" key={slug} className="main"><Page /></main>
      <Footer />
      <a className="wa-float" href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hi LiQuid Production India, I have an enquiry.')}`} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>
      </a>
    </>
  )
}
