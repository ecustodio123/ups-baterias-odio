import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { site } from './config'
import './styles.css'

const contactLink = '#contacto'
const staticHeroQuery = '(max-width: 720px), (prefers-reduced-motion: reduce)'
const mediaUrl = (path) => path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path

function whatsappUrl(message) {
  const { greeting, message: generalMessage, whatsapp } = site.contact
  const text = greeting + ' ' + (message || generalMessage)
  return 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(text)
}

function ExternalLink({ href, children, ...props }) {
  return <a {...props} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function WhatsAppLink({ message, ...props }) {
  return <ExternalLink {...props} href={whatsappUrl(message)} />
}

function FloatingWhatsApp() {
  return (
    <WhatsAppLink className="floating-whatsapp" aria-label={'Abrir WhatsApp al ' + site.contact.phoneLabel}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M21 11.7a9 9 0 0 1-13.2 8L3 21l1.3-4.6A9 9 0 1 1 21 11.7Z" />
        <path d="M8.3 7.8c-.7.4-.9 1.5-.4 2.6a9.7 9.7 0 0 0 5.7 5.5c1.1.4 2.2.1 2.5-.6l.2-.7-2.6-1.3-.8 1a7 7 0 0 1-3.2-3.3l.9-.8L9.4 7.7l-1.1.1Z" />
      </svg>
      <span>WhatsApp</span>
    </WhatsAppLink>
  )
}

function Identity() {
  return (
    <a className="identity" href="#inicio" data-navigation>
      <span>{site.name}</span>
      <small>{site.descriptor}</small>
    </a>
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
        <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Navegación principal">
          {site.navigation.map(([label, id]) => <a key={id} href={'#' + id} data-navigation>{label}</a>)}
          <a className="button button-header" href={contactLink} data-navigation>Consultar proyecto</a>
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
  const [staticHero, setStaticHero] = useState(() => window.matchMedia(staticHeroQuery).matches)
  const hasVideo = hero.video.length > 0
  const showVideo = hasVideo && !staticHero && !paused
  const showSlides = !hasVideo && !staticHero
  const slides = showSlides ? hero.slides : hero.slides.slice(0, 1)
  const current = showSlides ? active : 0

  useEffect(() => {
    const query = window.matchMedia(staticHeroQuery)
    const update = () => setStaticHero(query.matches)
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
        {slides.map(({ image, position }, index) => (
          <img key={image} src={mediaUrl(image)} alt="" className={index === current ? 'is-active' : ''}
            style={{ objectPosition: position }} fetchPriority={index === 0 ? 'high' : 'low'} decoding="async" />
        ))}
        {showVideo && <Video sources={hero.video} poster={hero.slides[0].image} background />}
      </div>
      <div className="hero-shade" />
      <div className="shell hero-inner">
        <div className="hero-content">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title">{hero.accent && hero.title.endsWith(hero.accent)
            ? <>{hero.title.slice(0, -hero.accent.length)}<em>{hero.accent}</em></>
            : hero.title}</h1>
          <p className="hero-description">{hero.description}</p>
          <div className="actions">
            <a className="button button-primary" href="#soluciones">Explorar soluciones</a>
            <a className="button button-outline" href={contactLink}>Conversemos sobre tu proyecto</a>
          </div>
        </div>
        {!staticHero && (
          <div className="hero-meta">
            {showSlides ? (
              <div className="slide-controls" role="group" aria-label="Escenas de la secuencia">
                {hero.slides.map(({ label }, index) => (
                  <button type="button" className={active === index ? 'slide-dot is-active' : 'slide-dot'}
                    key={label} aria-pressed={active === index}
                    onClick={() => { setActive(index); setPaused(true) }}>{label}</button>
                ))}
              </div>
            ) : <span>Infraestructura de energía crítica</span>}
            {(hasVideo || hero.slides.length > 1) && (
              <button type="button" className="pause" aria-label={paused ? 'Reproducir secuencia' : 'Pausar secuencia'} onClick={() => setPaused(!paused)}>
                <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

function BrandStrip() {
  return (
    <section className="brand-strip" aria-labelledby="brand-strip-title">
      <div className="shell">
        <h2 id="brand-strip-title">Tecnología internacional para aplicaciones de alta exigencia.</h2>
        <ul>{site.brands.map(({ name }) => <li key={name}>{name}</li>)}</ul>
      </div>
    </section>
  )
}

function Profile() {
  return (
    <section id="perfil" className="section profile" tabIndex={-1}>
      <div className="shell profile-grid">
        <div className="profile-photo">
          <img src={mediaUrl(site.profile.image)} alt={site.profile.imageAlt} loading="lazy" decoding="async" />
          <div className="profile-identity">
            <span>{site.fullName}</span>
            <small>Vinculación profesional · {site.company}</small>
          </div>
        </div>
        <div className="profile-copy">
          <Eyebrow>Perfil profesional</Eyebrow>
          <h2>{site.profile.title}</h2>
          {site.profile.paragraphs.map((paragraph) => <p className="intro" key={paragraph}>{paragraph}</p>)}
          <ul className="capabilities">{site.profile.capabilities.map((name) => <li key={name}>{name}</li>)}</ul>
          <ExternalLink className="button button-light" href={site.contact.linkedin}>Perfil en LinkedIn</ExternalLink>
        </div>
      </div>
    </section>
  )
}

function Solutions({ groupIndex, onGroupChange }) {
  const selected = site.solutions[groupIndex]

  return (
    <section id="soluciones" className="section solutions" tabIndex={-1}>
      <div className="shell">
        <div className="section-heading">
          <div><Eyebrow>Catálogo tecnológico</Eyebrow><h2>Soluciones para tu proyecto.</h2></div>
          <p className="intro">Explora tecnologías de respaldo, almacenamiento e infraestructura según las necesidades de tu operación.</p>
        </div>
        <div className="solution-groups" role="group" aria-label="Familias de soluciones">
          {site.solutions.map(({ group }, index) => (
            <button key={group} type="button" aria-pressed={index === groupIndex} aria-controls="solution-cards"
              onClick={() => onGroupChange(index)}>{group}</button>
          ))}
        </div>
        <div id="solution-cards" className="solution-grid" role="region" aria-label={selected.group}>
          {selected.items.map((solution) => (
            <article className="solution-card" key={solution.id}>
              <div className="card-photo"><img src={mediaUrl(solution.image)} alt="" loading="lazy" decoding="async" /></div>
              <div className="card-content">
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
                <p className="applications"><span>Aplicaciones</span>{solution.applications}</p>
                <WhatsAppLink className="text-link" message={'Me gustaría recibir información sobre ' + solution.title + ' para un proyecto.'}
                  aria-label={'Consultar solución: ' + solution.title}>Consultar solución</WhatsAppLink>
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
        <Eyebrow>Fabricantes internacionales</Eyebrow>
        <h2>Fabricantes y tecnologías.</h2>
        <div className="brand-grid">
          {site.brands.map(({ name, specialty, url }) => (
            <article className="brand-card" key={name}>
              <h3>{name}</h3>
              {specialty && <p>{specialty}</p>}
              {url
                ? <ExternalLink className="text-link" href={url} aria-label={'Sitio oficial de ' + name}>Sitio oficial</ExternalLink>
                : <WhatsAppLink className="text-link" message={'Me gustaría consultar sobre las tecnologías de ' + name + '.'}>Consultar marca</WhatsAppLink>}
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
      <div className="shell">
        <div className="project-grid">
          <div className="project-copy">
            <Eyebrow>Proyecto destacado</Eyebrow>
            <h2>{project.title}</h2>
            <h3>{project.name}</h3>
            <p className="intro">{project.description}</p>
          </div>
          <figure className="project-photo">
            <div className="project-image">
              {project.video.length > 0
                ? <Video sources={project.video} poster={project.image} />
                : <img className="project-cover" src={mediaUrl(project.image)} alt={project.imageAlt} loading="lazy" decoding="async" />}
              {project.equipment && <img className="project-equipment" src={mediaUrl(project.equipment)} alt="" loading="lazy" decoding="async" />}
            </div>
            {project.caption && <figcaption>{project.caption}</figcaption>}
          </figure>
        </div>
        <dl className="project-facts">
          {project.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        {project.status && <p className="project-status">{project.status}</p>}
        <div className="references">
          <div><h3>Trayectoria y referencias</h3><p>Proyectos mencionados por Juan. El alcance de su participación está sujeto a confirmación.</p></div>
          <ul>{site.references.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

function Sectors() {
  return (
    <section id="sectores" className="section sectors" tabIndex={-1}>
      <div className="shell">
        <Eyebrow>Aplicaciones</Eyebrow>
        <h2>Sectores de aplicación.</h2>
        <div className="sector-grid">
          {site.sectors.map(([name, image, solutions]) => (
            <article className="sector-card" key={name}>
              <img src={mediaUrl(image)} alt="" loading="lazy" decoding="async" />
              <div>
                <h3>{name}</h3>
                <p>{solutions}</p>
                <WhatsAppLink className="text-link" message={'Me gustaría evaluar soluciones energéticas para el sector de ' + name + '.'}
                  aria-label={'Consultar sector: ' + name}>Consultar sector</WhatsAppLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Innovation() {
  const { innovation } = site
  return (
    <section className="section innovation" aria-labelledby="innovation-title">
      <div className="shell innovation-grid">
        <div>
          <Eyebrow>Tecnologías de baterías</Eyebrow>
          <h2 id="innovation-title">{innovation.title}</h2>
          <p className="intro">{innovation.description}</p>
          <img className="innovation-image" src={mediaUrl(innovation.image)} alt="" loading="lazy" decoding="async" />
        </div>
        <dl className="technology-list">
          {innovation.technologies.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

function Resources() {
  return (
    <section id="recursos" className="section resources" aria-labelledby="resources-title" tabIndex={-1}>
      <div className="shell resource-grid">
        <div>
          <Eyebrow>Recursos técnicos</Eyebrow>
          <h2 id="resources-title">Información técnica para tu próximo proyecto.</h2>
        </div>
        <ul>
          {site.resources.map(({ title, pdf }) => (
            <li key={title}>
              <ExternalLink href={pdf ? mediaUrl(pdf) : whatsappUrl('Me gustaría realizar una consulta sobre ' + title.toLowerCase() + '.')}>
                <span>{title}</span><small>{pdf ? 'Ver PDF' : 'Consultar'}</small>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  const { contact } = site
  return (
    <section id="contacto" className="section contact" tabIndex={-1}>
      <div className="shell contact-grid">
        <div>
          <Eyebrow>Contacto comercial</Eyebrow>
          <h2>{contact.title}</h2>
          <p className="intro">{contact.description}</p>
          <WhatsAppLink className="button button-primary">Conversar por WhatsApp</WhatsAppLink>
        </div>
        <div className="contact-panel">
          <h3>{site.name}</h3>
          <p>{site.descriptor}</p>
          <address>
            <WhatsAppLink>{contact.phoneLabel}</WhatsAppLink>
            <a href={'mailto:' + contact.email}>{contact.email}</a>
            <ExternalLink href={contact.linkedin}>LinkedIn profesional</ExternalLink>
          </address>
          <ul>
            {contact.actions.map(([label, message]) => (
              <li key={label}><WhatsAppLink className="button button-outline" message={message}>{label}</WhatsAppLink></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Footer({ onGroupChange }) {
  const { contact } = site
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Identity />
            <div className="footer-contact">
              <WhatsAppLink>{contact.phoneLabel}</WhatsAppLink>
              <a href={'mailto:' + contact.email}>{contact.email}</a>
              <ExternalLink href={contact.linkedin}>LinkedIn profesional</ExternalLink>
            </div>
          </div>
          <div><h2>Especialidades</h2><ul>
            {site.solutions.map(({ group }, index) => <li key={group}><a href="#soluciones" onClick={() => onGroupChange(index)}>{group}</a></li>)}
            <li><a href="#perfil">Representación comercial</a></li>
          </ul></div>
          <nav aria-label="Navegación del pie de página"><h2>Navegación</h2><ul>
            {site.navigation.map(([label, id]) => <li key={id}><a href={'#' + id}>{label}</a></li>)}
            <li><a href="#recursos">Recursos técnicos</a></li>
          </ul></nav>
          <div><h2>Fabricantes</h2><ul>
            {site.brands.map(({ name, url }) => <li key={name}>{url ? <ExternalLink href={url}>{name}</ExternalLink> : name}</li>)}
          </ul></div>
        </div>
        <div className="footer-end"><small>© {new Date().getFullYear()} {site.name}</small><small>{site.credit}</small></div>
      </div>
    </footer>
  )
}

function App() {
  const [groupIndex, setGroupIndex] = useState(0)

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <BrandStrip />
        <Profile />
        <Project />
        <Solutions groupIndex={groupIndex} onGroupChange={setGroupIndex} />
        <Brands />
        <Sectors />
        <Innovation />
        <Resources />
        <Contact />
      </main>
      <Footer onGroupChange={setGroupIndex} />
      <FloatingWhatsApp />
    </>
  )
}

document.title = site.name + ' | ' + site.descriptor
createRoot(document.getElementById('root')).render(<App />)
