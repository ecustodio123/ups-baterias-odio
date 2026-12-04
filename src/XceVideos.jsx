import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { xceVideos } from './config/videos'

const mediaUrl = (path) => import.meta.env.BASE_URL + path.slice(1)

export default function XceVideos({ onOpen, children }) {
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)
  const player = useRef(null)
  const opener = useRef(null)

  function open(video, button) {
    opener.current = button
    flushSync(() => {
      onOpen()
      setSelected(video)
    })
    dialog.current.showModal()
    player.current.play().catch(() => {
      // The native controls remain available if playback requires another gesture.
    })
  }

  function closeDialog() {
    player.current?.pause()
    flushSync(() => setSelected(null))
    dialog.current.close()
    opener.current?.focus({ preventScroll: true })
  }

  return (
    <section className="xce-video-section" aria-labelledby="xce-videos-title">
      <p className="eyebrow">TECNOLOGÍA Y CAPACIDADES TÉCNICAS</p>
      <h3 id="xce-videos-title">Tecnología e innovación en acción</h3>
      <p className="intro">Conoce tecnologías de distribución eléctrica, equipamiento de media tensión y sistemas inteligentes de monitoreo mediante demostraciones técnicas y presentaciones audiovisuales de soluciones para entornos industriales.</p>
      <div className="xce-video-grid">
        {xceVideos.map((video, index) => (
          <article className={index === 0 ? 'xce-clip xce-clip-feature' : 'xce-clip'} key={video.id}>
            <button className="industrial-video-play xce-clip-preview" type="button"
              aria-haspopup="dialog" aria-label={'Reproducir: ' + video.title}
              onClick={(event) => open(video, event.currentTarget)}>
              <img src={mediaUrl(video.poster)} alt="" width={video.width} height={video.height} loading="lazy" decoding="async" />
              <span className="industrial-video-play-icon" aria-hidden="true" />
              <span className="industrial-video-duration" aria-hidden="true">{video.duration}</span>
            </button>
            <div className="xce-clip-copy">
              <p className="xce-clip-category">{video.category} · {video.duration}</p>
              <h4>{video.title}</h4>
              <p>{video.description}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="xce-video-contact">
        <div>
          <h4>Soluciones eléctricas para proyectos industriales</h4>
          <p>Conoce cómo estas tecnologías pueden integrarse en proyectos de distribución eléctrica, infraestructura y modernización industrial.</p>
        </div>
        {children}
      </div>
      <dialog ref={dialog} className="xce-video-dialog" aria-labelledby="xce-player-title"
        onCancel={(event) => { event.preventDefault(); closeDialog() }}>
        {selected && (
          <>
            <div className="xce-player-header">
              <h2 id="xce-player-title">{selected.title}</h2>
              <button type="button" className="button button-outline" onClick={closeDialog}>Cerrar</button>
            </div>
            <video ref={player} src={mediaUrl(selected.src)} poster={mediaUrl(selected.poster)}
              width={selected.width} height={selected.height} controls playsInline preload="none"
              aria-labelledby="xce-player-title"
              style={{ '--xce-player-ratio': selected.width / selected.height }} />
          </>
        )}
      </dialog>
    </section>
  )
}
