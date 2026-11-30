import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { site } from './config'
import './styles.css'

const quoteLink = '#contacto'
const mediaUrl = (path) => path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path

function Identity() {
  return (
    <a className="identity" href="#inicio" data-navigation>{site.name}</a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    if (!open) return
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="header">
      <div className="shell header-inner" onClick={(event) => {
        if (event.target.closest('[data-navigation]')) setOpen(false)
      }}>
        <Identity />
        <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Navegación principal">
          {site.navigation.map(([label, id]) => <a key={id} href={'#' + id} data-navigation>{label}</a>)}
          <a className="button button-header" href={quoteLink} data-navigation>Solicitar cotización</a>
        </nav>
      </div>
    </header>
  )
}

function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

function Video({ sources, poster, background = false }) {
  return (
    <video poster={mediaUrl(poster)} autoPlay={background} controls={!background} muted={background}
      loop={background} playsInline preload="none" aria-hidden={background || undefined}
      aria-label={background ? undefined : 'Video del proyecto'}>
      {sources.map(({ src, type }) => <source key={src} src={mediaUrl(src)} type={type} />)}
    </video>
  )
}

function Hero() {
  const { hero } = site
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const showVideo = hero.video.length > 0 && !reduced && !paused
  const showSlides = hero.video.length === 0 && !reduced

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (paused || !showSlides || hero.slides.length < 2) return
    const timer = window.setTimeout(() => setActive((active + 1) % hero.slides.length), hero.rotationMs)
    return () => window.clearTimeout(timer)
  }, [active, paused, showSlides, hero])

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-media" aria-hidden="true">
        {hero.slides.slice(0, showSlides ? undefined : 1).map(({ image, position }, index) => (
          <img key={image} src={mediaUrl(image)} alt="" className={index === (showSlides ? active : 0) ? 'is-active' : ''}
            style={{ objectPosition: position }} fetchPriority={index === 0 ? 'high' : 'low'} decoding="async" />
        ))}
        {showVideo && <Video sources={hero.video} poster={hero.slides[0].image} background />}
      </div>
      <div className="hero-shade" />
      <div className="shell hero-inner">
        <div className="hero-content">
          <Eyebrow>Energía crítica e infraestructura</Eyebrow>
          <h1 id="hero-title">{hero.title.endsWith(hero.accent) ? <>{hero.title.slice(0, -hero.accent.length)}<em>{hero.accent}</em></> : hero.title}</h1>
          <p className="hero-description">{hero.description}</p>
          <div className="actions">
            <a className="button button-primary" href="#soluciones">Explorar soluciones</a>
            <a className="button button-outline" href={quoteLink}>Solicitar cotización</a>
          </div>
        </div>
        <div className="hero-meta">
          <span>{hero.video.length && !reduced ? 'Infraestructura de energía crítica' : hero.slides[showSlides ? active : 0].label}</span>
          {!reduced && (hero.video.length > 0 || hero.slides.length > 1) && (
            <div className="slide-controls" aria-label="Controles de la secuencia">
              {showSlides && hero.slides.map(({ label }, index) => (
                <button type="button" className={active === index ? 'slide-dot is-active' : 'slide-dot'}
                  key={label} aria-label={'Ver ' + label} aria-pressed={active === index}
                  onClick={() => { setActive(index); setPaused(true) }} />
              ))}
              <button type="button" className="pause" aria-label={paused ? 'Reproducir secuencia' : 'Pausar secuencia'} onClick={() => setPaused(!paused)}>
                <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="nosotros" className="section about" tabIndex={-1}>
      <div className="shell about-grid">
        <div>
          <Eyebrow>Nosotros</Eyebrow>
          <h2>{site.about.title}</h2>
          <p className="intro">{site.about.description}</p>
          <ul className="capabilities">{site.about.capabilities.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
        <div className="about-photo">
          <img src={mediaUrl(site.about.image)} alt={site.about.imageAlt} loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  )
}

function Solutions({ onSelect }) {
  return (
    <section id="soluciones" className="section solutions" tabIndex={-1}>
      <div className="shell">
        <Eyebrow>Portafolio</Eyebrow>
        <h2>Soluciones energéticas</h2>
        <div className="solution-grid">
          {site.solutions.map((solution) => (
            <article className="solution-card" key={solution.id}>
              <div className="card-photo"><img src={mediaUrl(solution.image)} alt="" loading="lazy" decoding="async" /></div>
              <div className="card-content">
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
                <a href={quoteLink} className="text-link" onClick={() => onSelect(solution.id)} aria-label={'Consultar solución: ' + solution.title}>Consultar solución</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Brands() {
  return (
    <section id="marcas" className="section brands" tabIndex={-1}>
      <div className="shell">
        <Eyebrow>Fabricantes y referencias comerciales</Eyebrow>
        <h2>Marcas internacionales</h2>
        <div className="brand-grid">
          {site.brands.map(({ name, specialty, url }) => (
            <article className="brand-card" key={name}>
              <h3>{name}</h3>
              {specialty && <p>{specialty}</p>}
              {url && <a className="text-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={'Sitio oficial de ' + name + ' (abre una pestaña nueva)'}>Sitio oficial</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Project() {
  const { project } = site
  return (
    <section id="proyectos" className="section project" tabIndex={-1}>
      <div className="shell project-grid">
        <div className="project-copy">
          <Eyebrow>Proyecto destacado</Eyebrow>
          <h2>{project.title}</h2>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p className="validation">{project.validation}</p>
        </div>
        <figure className="project-photo">
          {project.video.length > 0 ? <Video sources={project.video} poster={project.image} />
            : <img src={mediaUrl(project.image)} alt={project.imageAlt} loading="lazy" decoding="async" />}
          {project.caption && <figcaption>{project.caption}</figcaption>}
        </figure>
        <dl className="project-facts">
          {project.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

function Sectors() {
  return (
    <section id="sectores" className="section sectors" tabIndex={-1}>
      <div className="shell">
        <Eyebrow>Aplicaciones</Eyebrow>
        <h2>Sectores de aplicación</h2>
        <div className="sector-grid">
          {site.sectors.map(([name, image]) => <article className="sector-card" key={name}>
            <img src={mediaUrl(image)} alt="" loading="lazy" decoding="async" />
            <h3>{name}</h3>
          </article>)}
        </div>
      </div>
    </section>
  )
}

function Contact({ selection, onSelect, submitted, setSubmitted }) {
  const { title, whatsapp } = site.contact
  return (
    <section id="contacto" className="section contact" tabIndex={-1}>
      <div className="shell contact-grid">
        <div className="contact-copy">
          <Eyebrow>Contacto comercial</Eyebrow>
          <h2>{title}</h2>
          {whatsapp
            ? <a className="button button-outline" href={'https://wa.me/' + whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            : <><button type="button" className="button button-outline" disabled aria-describedby="whatsapp-status">WhatsApp</button>
              <p className="whatsapp-status" id="whatsapp-status">Número comercial pendiente de confirmación.</p></>}
        </div>
        <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}
          onChange={() => setSubmitted(false)} aria-describedby="form-note">
          <h3>Solicitar cotización</h3>
          <p id="form-note">Formulario demostrativo. Los datos se mantienen en esta página y no se envían ni se almacenan.</p>
          <div className="form-grid">
            <label>Nombre<input autoComplete="name" required /></label>
            <label>Empresa<input autoComplete="organization" required /></label>
            <label>Cargo<input autoComplete="organization-title" /></label>
            <label>Correo electrónico<input type="email" autoComplete="email" required /></label>
            <label>Teléfono<input type="tel" autoComplete="tel" /></label>
            <label>Solución de interés
              <select value={selection} onChange={(event) => onSelect(event.target.value)} required>
                <option value="">Seleccionar solución</option>
                {site.solutions.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
                <option value="otra">Otra consulta</option>
              </select>
            </label>
            <label className="full">Descripción del proyecto<textarea rows="4" required /></label>
          </div>
          <button className="button button-primary" type="submit">Simular solicitud</button>
          <p className="form-status" role="status">{submitted ? 'Simulación completada. Tus datos no se han enviado.' : ''}</p>
        </form>
      </div>
    </section>
  )
}

function Footer({ onSelect }) {
  const { email, phone, address } = site.contact
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Identity />
            <div className="footer-contact">
              {email && <a href={'mailto:' + email}>{email}</a>}
              {phone && <a href={'tel:' + phone}>{phone}</a>}
              {address && <span>{address}</span>}
              {!email && !phone && !address && <a href={quoteLink}>Formulario de contacto</a>}
            </div>
          </div>
          <div><h2>Soluciones</h2><ul>
            {site.solutions.map(({ id, title }) => <li key={id}><a href={quoteLink} onClick={() => onSelect(id)}>{title}</a></li>)}
          </ul></div>
          <nav aria-label="Navegación del pie de página"><h2>Navegación</h2><ul>
            {site.navigation.map(([label, id]) => <li key={id}><a href={'#' + id}>{label}</a></li>)}
          </ul></nav>
          <div><h2>Fabricantes</h2><ul>
            {site.brands.map(({ name, url }) => <li key={name}>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{name}</a> : name}</li>)}
          </ul></div>
        </div>
        <div className="footer-end"><small>{site.credit}</small></div>
      </div>
    </footer>
  )
}

function App() {
  const [selection, setSelection] = useState('')
  const [submitted, setSubmitted] = useState(false)
  function selectSolution(value) {
    setSelection(value)
    setSubmitted(false)
  }
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero /><About /><Solutions onSelect={selectSolution} /><Brands /><Project /><Sectors />
        <Contact selection={selection} onSelect={selectSolution} submitted={submitted} setSubmitted={setSubmitted} />
      </main>
      <Footer onSelect={selectSolution} />
    </>
  )
}

document.title = site.name
createRoot(document.getElementById('root')).render(<App />)
