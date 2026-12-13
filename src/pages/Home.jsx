import React, { useState } from 'react'
import { about, showreel, locations } from '../content.js'
import { VideoModal } from '../components/Video.jsx'
import { Head, Label, ServiceGrid, Films, DirectorList, Locations, PartnerBlock, ClientWall, Offices } from './Parts.jsx'

export default function Home() {
  const [v, setV] = useState(null)
  return (
    <>
      <section className="hero">
        <img className="hero-bg" src={`https://i.ytimg.com/vi/${showreel.id}/maxresdefault.jpg`} alt="" />
        <img className="hero-ring" src="images/liquid-mark-green.png" alt="" aria-hidden="true" />
        <div className="wrap hero-in">
          <p className="hero-kicker"><span className="pulse" aria-hidden="true" />LiQuid Production India</p>
          <h1 className="h1 hero-h1">Now in <em>Mumbai.</em></h1>
          <p className="lead">Southeast Asia's production network now makes films from Mumbai. End to end TVCs, films, documentaries and AI films, with our teams in Jakarta, Bangkok and Singapore behind every shoot.</p>
          <p className="hero-cities"><b>Mumbai</b><span>Jakarta</span><span>Bangkok</span><span>Singapore</span></p>
          <div className="btns">
            <button type="button" className="btn btn-green" onClick={() => setV(showreel)}><span aria-hidden="true">▶</span> Play Showreel</button>
            <a className="btn btn-line" href="#contact">Start a Project</a>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <Label>About us</Label>
            <h2 className="h2">From concept to <em>final cut.</em></h2>
          </div>
          <div>
            <p className="lead">{about.long[1]}</p>
            <p className="p">{about.long[2]}</p>
            <a className="more" href="#about">More about us <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Head label="Services" title="What we make." link={['All services', '#services']} />
          <ServiceGrid />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head label="Works" title="Recent films." link={['See all works', '#works']} />
          <Films limit={6} />
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Head label="Directors" title="Directors across Asia and beyond." link={['See all directors', '#directors']} />
          <DirectorList preview />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head label={locations.title} title="Indonesia on tap.">{locations.text}</Head>
          <Locations />
        </div>
      </section>

      <section className="sec sec-green">
        <div className="wrap"><PartnerBlock /></div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head label="Our clients" title="Trusted by brands across the region." link={['All clients', '#clients']} />
          <ClientWall limit={24} />
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap split">
          <div>
            <Label>Contact</Label>
            <h2 className="h2">Have a brief? <em>Let it flow.</em></h2>
            <div className="btns"><a className="btn btn-green" href="#contact">Start a Project</a></div>
          </div>
          <Offices />
        </div>
      </section>
      <VideoModal v={v} onClose={() => setV(null)} />
    </>
  )
}
