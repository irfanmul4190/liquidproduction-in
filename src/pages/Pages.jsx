import React from 'react'
import { about, locations } from '../content.js'
import { Head, Label, ServiceGrid, Films, Campaigns, DirectorList, Team, PartnerBlock, ClientWall, Locations, Offices, ContactForm } from './Parts.jsx'

const Intro = ({ label, title, children }) => (
  <section className="sec intro">
    <div className="wrap">
      <Label>{label}</Label>
      <h1 className="h1 h1-page">{title}</h1>
      {children && <p className="lead">{children}</p>}
    </div>
  </section>
)
const Cta = () => (
  <section className="sec sec-green">
    <div className="wrap split">
      <h2 className="h2">Have a brief? <em>Let it flow.</em></h2>
      <div className="btns"><a className="btn btn-dark" href="#contact">Start a Project</a></div>
    </div>
  </section>
)

export function About() {
  return (
    <>
      <Intro label="About us" title={<>Be like <em>water.</em></>}>{about.long[0]}</Intro>
      <section className="sec">
        <div className="wrap split">
          <h2 className="h2">One team, <em>four cities.</em></h2>
          <div>{about.long.slice(1).map((t, i) => <p key={i} className={i ? 'p' : 'lead'}>{t}</p>)}</div>
        </div>
      </section>
      <section className="sec sec-alt">
        <div className="wrap">
          <Head label="Our people" title="The team behind the films.">Our Mumbai team works alongside the Flowmasters who run LiQuid in Jakarta and Bangkok.</Head>
          <Team />
        </div>
      </section>
      <Cta />
    </>
  )
}

export function Services() {
  return (
    <>
      <Intro label="Services" title={<>Every stage, <em>one team.</em></>}>From concept and script to filming and post production, in India and across Southeast Asia.</Intro>
      <section className="sec"><div className="wrap"><ServiceGrid full /></div></section>
      <section className="sec sec-alt">
        <div className="wrap">
          <Head label={locations.title} title="Shoot across Southeast Asia.">{locations.text}</Head>
          <Locations />
        </div>
      </section>
      <Cta />
    </>
  )
}

export function Works() {
  return (
    <>
      <Intro label="Works" title={<>Recent <em>films.</em></>}>Tap a film to play it. Our Southeast Asia campaigns open on our YouTube channel.</Intro>
      <section className="sec"><div className="wrap"><Head label="Films" title="Showreel and films." /><Films /></div></section>
      <section className="sec sec-alt"><div className="wrap"><Head label="Southeast Asia" title="Campaigns across the region." /><Campaigns /></div></section>
      <Cta />
    </>
  )
}

export function Directors() {
  return (
    <>
      <Intro label="Directors" title={<>Our <em>directors.</em></>}>Directors from India, Southeast Asia, Europe and the USA, grouped by where they're based. Pick the voice that fits your story.</Intro>
      <section className="sec"><div className="wrap"><DirectorList /></div></section>
      <Cta />
    </>
  )
}

export function Partner() {
  return (
    <>
      <Intro label="Partner" title={<>Our studio <em>partner.</em></>} />
      <section className="sec sec-green"><div className="wrap"><PartnerBlock /></div></section>
      <Cta />
    </>
  )
}

export function Clients() {
  return (
    <>
      <Intro label="Our clients" title={<>Brands we've <em>worked with.</em></>}>Across Southeast Asia, from FMCG and finance to fashion and auto.</Intro>
      <section className="sec"><div className="wrap"><ClientWall /></div></section>
      <Cta />
    </>
  )
}

export function Contact() {
  return (
    <section className="sec intro">
      <div className="wrap split split-top">
        <div>
          <Label>Contact</Label>
          <h1 className="h1 h1-page">Let's make <em>a film.</em></h1>
          <p className="lead">Send us the brief. We reply within one working day with ideas, a director match and a clear quote.</p>
          <Offices />
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
