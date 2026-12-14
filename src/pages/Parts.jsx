import React, { useState } from 'react'
import { services, films, campaigns, directors, team, partner, clients, contact, locations, YT_CHANNEL } from '../content.js'
import { VideoThumb, VideoModal } from '../components/Video.jsx'

export const Label = ({ children }) => <p className="label"><i className="drop" aria-hidden="true" />{children}</p>

export function Head({ label, title, children, link }) {
  return (
    <div className="head">
      <div>
        {label && <Label>{label}</Label>}
        <h2 className="h2">{title}</h2>
      </div>
      {(children || link) && (
        <div className="head-side">
          {children && <p className="lead">{children}</p>}
          {link && <a className="more" href={link[1]}>{link[0]} <span aria-hidden="true">→</span></a>}
        </div>
      )}
    </div>
  )
}

export function ServiceGrid({ full }) {
  return (
    <ol className={'svc-grid' + (full ? ' is-full' : '')}>
      {services.map((s, i) => (
        <li key={s.id} id={full ? s.id : undefined} className="svc">
          <span className="svc-n">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="h4">{s.title}</h3>
          <p className="tag">{s.tag}</p>
          <p className="p">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function Films({ limit }) {
  const [v, setV] = useState(null)
  return (
    <>
      <div className="films">
        {films.slice(0, limit || films.length).map((f, i) => <VideoThumb key={i} v={{ ...f, title: f.title === 'LiQuid Production' ? 'LiQuid Film ' + i : f.title }} onOpen={setV} />)}
      </div>
      <VideoModal v={v} onClose={() => setV(null)} />
    </>
  )
}

export function Campaigns() {
  return (
    <div className="camps">
      {campaigns.map((c, i) => (
        <a key={i} className="camp" href={YT_CHANNEL} target="_blank" rel="noopener">
          <span className="camp-img"><img src={c.img} alt="" loading="lazy" /></span>
          <span className="camp-title">{c.title}</span>
        </a>
      ))}
    </div>
  )
}

const initials = (n) => n.split(' ').map((x) => x[0]).slice(0, 2).join('')

export function DirectorCard({ d }) {
  return (
    <article className="dir">
      <figure className="dir-img">
        {d.img ? <img src={d.img} alt={d.still ? `Still from ${d.name}'s work` : d.name} loading="lazy" /> : <span className="ph-init" aria-hidden="true">{initials(d.name)}</span>}
        {d.img && d.still && <span className="still-tag">Still from their work</span>}
      </figure>
      <p className="tag">{d.country}</p>
      <h3 className="h4">{d.name}</h3>
      <p className="dir-known">{d.known}</p>
      <p className="p">{d.bio}</p>
      {d.work && <p className="chips">{d.work.map((w) => <span key={w} className="chip">{w}</span>)}</p>}
      {d.links && (
        <div className="dir-reels">
          <p className="tag">Watch the reels</p>
          <p className="chips">{d.links.reels.map(([l, h]) => <a key={h} className="chip chip-link" href={h} target="_blank" rel="noopener">{l} <span aria-hidden="true">↗</span></a>)}</p>
          <p className="dir-more">{d.links.more.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener">{l} →</a>)}</p>
        </div>
      )}
    </article>
  )
}

export function DirectorList({ preview }) {
  const order = ['India', 'Indonesia', 'Thailand', 'Malaysia', 'Europe', 'USA']
  const regions = ['All', ...order.filter((x) => directors.some((d) => d.region === x))]
  const [r, setR] = useState('All')
  if (preview) return <div className="dirs">{directors.filter((d) => d.img).slice(0, 4).map((d) => <DirectorCard key={d.name} d={d} />)}</div>
  const list = directors.filter((d) => r === 'All' || d.region === r)
  return (
    <>
      <div className="tabs" role="group" aria-label="Directors by country">
        {regions.map((x) => (
          <button key={x} type="button" aria-pressed={r === x} className={'tab' + (r === x ? ' is-on' : '')} onClick={() => setR(x)}>
            {x} <span>{x === 'All' ? directors.length : directors.filter((d) => d.region === x).length}</span>
          </button>
        ))}
      </div>
      <div className="dirs">{list.map((d) => <DirectorCard key={d.name} d={d} />)}</div>
    </>
  )
}

export function Team() {
  return (
    <div className="team">
      {team.map((p) => (
        <article key={p.name} className="member">
          <figure className="member-img">
            {p.img ? <img src={p.img} alt={`${p.name}, ${p.role}`} loading="lazy" style={{ objectPosition: p.pos }} /> : <span className="ph-init" aria-hidden="true">{initials(p.name)}</span>}
          </figure>
          <p className="tag">{p.role} · {p.city}</p>
          <h3 className="h4">{p.name}</h3>
          {p.bio && <p className="p">{p.bio}</p>}
          {p.email && <p className="p small">{p.email}</p>}
        </article>
      ))}
    </div>
  )
}

export function PartnerBlock() {
  return (
    <div className="partner">
      <div className="partner-logo"><img src={partner.logo} alt={partner.name} /></div>
      <div className="partner-body">
        <Label>Our partner</Label>
        <h2 className="h2">{partner.title}</h2>
        <p className="lead">{partner.text}</p>
        <p className="chips">{partner.points.map((x) => <span key={x} className="chip">{x}</span>)}</p>
        <a className="btn btn-green" href={partner.href}>Visit projectq.studio</a>
      </div>
    </div>
  )
}

export function ClientWall({ limit }) {
  return (
    <div className="clients">
      {clients.slice(0, limit || clients.length).map((src) => (
        <span key={src} className="client"><img src={src} alt="" loading="lazy" /></span>
      ))}
    </div>
  )
}

export function Locations() {
  return (
    <div className="locs">
      {locations.items.map((l) => (
        <article key={l.title} className="loc">
          <figure className="ph"><figcaption>Placeholder: {l.ph}</figcaption></figure>
          <h3 className="h4">{l.title}</h3>
          <p className="p">{l.text}</p>
        </article>
      ))}
    </div>
  )
}

export function Offices() {
  return (
    <dl className="offices">
      {contact.offices.map((o) => (
        <div key={o.city} className={'office' + (o.home ? ' is-home' : '')}>
          <dt><span className="label">{o.country}</span>{o.city}</dt>
          <dd>{o.address}</dd>
        </div>
      ))}
    </dl>
  )
}

// Enquiries go to contact.php on the hosting, which emails info@projectq.studio
const NEEDS = ['TVC', 'Film', 'Documentary', 'AI Film', 'Corporate Video', 'Social or Product Video', 'Post Production', 'Production Services', 'Southeast Asia Shoot', 'Something else']
const BUDGETS = ['Not sure yet', 'Under ₹10 lakh', '₹10 to 25 lakh', '₹25 to 50 lakh', 'Above ₹50 lakh']
export function ContactForm() {
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    data.append('site', 'liquidproduction.in')
    setState('sending'); setErr('')
    try {
      const r = await fetch('contact.php', { method: 'POST', body: data })
      const j = await r.json().catch(() => ({}))
      if (r.ok && j.ok) setState('sent')
      else { setErr(j.error || "We couldn't send that just now."); setState('error') }
    } catch { setErr("We couldn't send that just now."); setState('error') }
  }
  if (state === 'sent') return (
    <div className="form sent">
      <p className="sent-mark" aria-hidden="true">✓</p>
      <h2 className="h3">Thanks. Your brief is with us.</h2>
      <p className="p">We'll reply within one working day. For anything urgent, WhatsApp us on {contact.phone}.</p>
      <button type="button" className="btn btn-line" onClick={() => setState('idle')}>Send another brief</button>
    </div>
  )
  return (
    <form className="form" onSubmit={submit}>
      <h2 className="h3">Tell us about your project</h2>
      <div className="row">
        <label htmlFor="c-name">Name<input id="c-name" name="name" required placeholder="Your name" /></label>
        <label htmlFor="c-co">Company or brand<input id="c-co" name="company" placeholder="Optional" /></label>
      </div>
      <div className="row">
        <label htmlFor="c-email">Email<input id="c-email" name="email" type="email" required placeholder="you@company.com" /></label>
        <label htmlFor="c-phone">Phone or WhatsApp<input id="c-phone" name="phone" type="tel" placeholder="+91" /></label>
      </div>
      <div className="row">
        <label htmlFor="c-need">Project type<select id="c-need" name="need">{NEEDS.map((o) => <option key={o}>{o}</option>)}</select></label>
        <label htmlFor="c-budget">Budget range<select id="c-budget" name="budget">{BUDGETS.map((o) => <option key={o}>{o}</option>)}</select></label>
      </div>
      <label htmlFor="c-date">When do you want to shoot?<input id="c-date" name="date" placeholder="Month or date" /></label>
      <label htmlFor="c-msg">The brief<textarea id="c-msg" name="message" rows="5" placeholder="What are you making, for whom, and where?" /></label>
      <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {state === 'error' && <p className="form-err" role="alert">{err} Please try again, or WhatsApp us on {contact.phone}.</p>}
      <button className="btn btn-green" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send Brief'}</button>
    </form>
  )
}
