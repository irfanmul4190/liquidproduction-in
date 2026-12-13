import React, { useState } from 'react'
import { about, showreel, locations } from '../content.js'
import { VideoModal } from '../components/Video.jsx'
import { Head, Label, ServiceGrid, Films, DirectorList, Locations, PartnerBlock, Offices } from './Parts.jsx'

export default function Home() {
  const [v, setV] = useState(null)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <>
      <section className="hero">
        <img className="hero-bg" src={`https://i.ytimg.com/vi/${showreel.id}/maxresdefault.jpg`} alt="" />
        {!reduced && (
          <div className="hero-video" aria-hidden="true">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${showreel.id}?autoplay=1&mute=1&loop=1&playlist=${showreel.id}&controls=0&playsinline=1&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3`}
              title="LiQuid showreel playing in the background" allow="autoplay; encrypted-media" tabIndex={-1} />
          </div>
        )}
        <div className="wrap hero-in">
          <p className="hero-kicker"><span className="pulse" aria-hidden="true" />Now in Mumbai</p>
          <h1 className="h1 hero-h1">LiQuid Production opens its doors in <em>India.</em></h1>
          <p className="hero-sub">Quality production, VFX and a gateway to Southeast Asia.</p>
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
