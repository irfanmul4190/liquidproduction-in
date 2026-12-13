import React, { useEffect, useRef } from 'react'

// ---------- video pop-up ----------
function thumbOf(v) {
  if (v.type === 'yt') return `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`
  return v.poster || null
}

export function VideoThumb({ v, onOpen, size = '' }) {
  const img = thumbOf(v)
  return (
    <button type="button" className={'vthumb ' + size} onClick={() => onOpen(v)} aria-label={'Play ' + v.title}>
      <span className="vthumb-media">
        {img
          ? <img src={img} alt="" loading="lazy" />
          : <video src={v.src + '#t=1'} muted playsInline preload="metadata" aria-hidden="true" />}
        <span className="vthumb-play" aria-hidden="true">▶</span>
      </span>
      <span className="vthumb-title">{v.title}</span>
      {v.credit && <span className="vthumb-credit">{v.credit}</span>}
    </button>
  )
}

export function VideoModal({ v, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!v) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('modal-open')
    ref.current?.focus()
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.classList.remove('modal-open') }
  }, [v])
  if (!v) return null
  return (
    <div className="vmodal" role="dialog" aria-modal="true" aria-label={v.title} onClick={onClose}>
      <div className="vmodal-box" onClick={(e) => e.stopPropagation()}>
        <div className="vmodal-frame">
          {v.type === 'yt'
            ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            : <video src={v.src} controls autoPlay playsInline poster={v.poster || undefined} />}
        </div>
        <div className="vmodal-bar">
          <span><b>{v.title}</b>{v.credit && <span className="vthumb-credit"> · {v.credit}</span>}</span>
          <button type="button" ref={ref} className="vmodal-close" onClick={onClose}>Close <span aria-hidden="true">×</span></button>
        </div>
      </div>
    </div>
  )
}

