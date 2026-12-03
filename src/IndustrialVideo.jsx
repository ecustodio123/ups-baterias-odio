import { useCallback, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const mediaUrl = (path) => import.meta.env.BASE_URL + path.slice(1)

export default function IndustrialVideo({ video, active, onActivate, featured = false, children }) {
  const player = useRef(null)
  const [failed, setFailed] = useState(false)
  const attachPlayer = useCallback(element => {
    player.current = element
    return () => {
      element.pause()
      player.current = null
    }
  }, [])
  const { id, eyebrow, title, description, manufacturer, label, duration, src, poster, posterAlt } = video

  function play() {
    flushSync(() => {
      setFailed(false)
      onActivate(id)
    })
    player.current.focus({ preventScroll: true })
    player.current.play().catch(error => {
      if (error.name !== 'AbortError') setFailed(true)
    })
  }

  return (
    <article className={featured ? 'industrial-video industrial-video-featured' : 'industrial-video'} aria-labelledby={id + '-title'}>
      <div className="industrial-video-media">
        {active ? (
          <video ref={attachPlayer} src={mediaUrl(src)} poster={mediaUrl(poster)} width={640} height={360}
            preload="none" controls playsInline tabIndex={0} aria-labelledby={id + '-title'}
            onError={() => setFailed(true)} onPlaying={() => setFailed(false)} />
        ) : (
          <button type="button" className="industrial-video-play" onClick={play}
            aria-label={'Reproducir: ' + title} aria-describedby={id + '-credit'}>
            <img src={mediaUrl(poster)} alt={posterAlt} width={640} height={360} loading="lazy" decoding="async" />
            <span className="industrial-video-play-icon" aria-hidden="true" />
            <span className="industrial-video-duration" aria-hidden="true">{duration}</span>
          </button>
        )}
      </div>
      <div className="industrial-video-copy">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {featured ? <h2 id={id + '-title'}>{title}</h2> : <h3 id={id + '-title'}>{title}</h3>}
        <p className="industrial-video-credit" id={id + '-credit'}>
          {manufacturer.logo && <img src={mediaUrl(manufacturer.logo)} alt="" loading="lazy" decoding="async" />}
          <span>{manufacturer.name}</span>
          <span>{label} <span aria-hidden="true">·</span> {duration}</span>
        </p>
        <p className="intro">{description}</p>
        {active && failed && <p className="industrial-video-error" role="status">No se pudo iniciar la reproducción. Vuelva a intentarlo desde los controles.</p>}
        {children}
      </div>
    </article>
  )
}
