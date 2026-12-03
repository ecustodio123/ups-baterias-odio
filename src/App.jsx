import { useEffect, useRef, useState } from 'react'
import { site } from './config'

const staticHeroQuery = '(max-width: 820px), (prefers-reduced-motion: reduce)'
const mediaUrl = (path) => path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path

const imageDimensions = {
  '/media/hero-ups.webp': { width: 1536, height: 1024 },
  '/media/rail.webp': { width: 1280, height: 854 },
  '/media/hero-switchgear.webp': { width: 1440, height: 960 },
  '/media/sector-mining.webp': { width: 506, height: 506 },
  '/media/sector-rail.webp': { width: 506, height: 506 },
  '/media/sector-energy.webp': { width: 506, height: 506 },
  '/media/sector-industry.webp': { width: 506, height: 506 },
  '/media/sodium.webp': { width: 506, height: 506 },
  '/media/ups.webp': { width: 506, height: 506 },
  '/brand/chloride.webp': { width: 322, height: 92 },
  '/brand/xce.png': { width: 335, height: 128 },
}

function whatsappUrl(topic = 'general') {
  const { messages, whatsapp } = site.contact
  return 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(messages[topic] ?? messages.general)
}

function ExternalLink({ href, children, ...props }) {
  return <a {...props} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function WhatsAppLink({ topic, ...props }) {
  return <ExternalLink {...props} href={whatsappUrl(topic)} />
}

function FloatingWhatsApp() {
  return (
    <div className="contact-dock">
      <WhatsAppLink className="floating-whatsapp" aria-label="Consultar por WhatsApp" title="WhatsApp">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
          strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M21 11.7a9 9 0 0 1-13.2 8L3 21l1.3-4.6A9 9 0 1 1 21 11.7Z" />
          <path d="M8.3 7.8c-.7.4-.9 1.5-.4 2.6a9.7 9.7 0 0 0 5.7 5.5c1.1.4 2.2.1 2.5-.6l.2-.7-2.6-1.3-.8 1a7 7 0 0 1-3.2-3.3l.9-.8L9.4 7.7l-1.1.1Z" />
        </svg>
        <span>WhatsApp</span>
      </WhatsAppLink>
    </div>
  )
}

function Identity() {
  const { name, logo, descriptor } = site
  return (
    <a className="identity" href="#inicio" data-navigation>
      {logo
        ? <img className="identity-logo" src={mediaUrl(logo.image)} alt={name} width={logo.width} height={logo.height} />
        : <span>{name}</span>}
      <small>{descriptor}</small>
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
          <WhatsAppLink className="button button-header" topic="epc" data-navigation>Evaluar proyecto</WhatsAppLink>
        </nav>
      </div>
    </header>
  )
}

function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

function Video({ sources, poster, tracks = [], background = false }) {
  return (
    <video poster={mediaUrl(poster)} autoPlay={background} controls={!background} muted={background}
      loop={background} playsInline preload={background ? undefined : 'none'}
      loading={background ? undefined : 'lazy'} aria-hidden={background || undefined}
      aria-label={background ? undefined : 'Video de infraestructura crítica'}>
      {sources.map(({ src, type }) => <source key={src} src={mediaUrl(src)} type={type} />)}
      {tracks.map(({ src, label, language }) => (
        <track key={src} kind="captions" src={mediaUrl(src)} srcLang={language} label={label} />
      ))}
    </video>
  )
}

function Hero() {
  const { hero } = site
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [staticHero, setStaticHero] = useState(true)
  const hasVideo = hero.video.length > 0
  const showVideo = hasVideo && !staticHero && !paused
  const showSlides = !hasVideo && !staticHero
  const slides = showSlides ? hero.slides : hero.slides.slice(0, 1)
  const current = showSlides ? active : 0

  useEffect(() => {
    const query = window.matchMedia(staticHeroQuery)
    const update = () => setStaticHero(query.matches)
    if (document.readyState === 'complete') update()
    else window.addEventListener('load', update, { once: true })
    query.addEventListener('change', update)
    return () => {
      window.removeEventListener('load', update)
      query.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (paused || !showSlides || hero.slides.length < 2) return
    const timer = window.setTimeout(() => setActive((active + 1) % hero.slides.length), hero.rotationMs)
    return () => window.clearTimeout(timer)
  }, [active, paused, showSlides, hero])

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-media" aria-hidden="true">
        {slides.map(({ image, position, responsive }, index) => (
          <img key={image} src={mediaUrl(image)} alt="" className={index === current ? 'is-active' : ''}
            {...imageDimensions[image]}
            srcSet={responsive ? `${mediaUrl(responsive)} 768w, ${mediaUrl(image)} ${imageDimensions[image].width}w` : undefined}
            sizes={responsive ? '100vw' : undefined}
            style={{ objectPosition: position }} fetchPriority={index === 0 ? 'high' : 'low'}
            loading={index === 0 ? undefined : 'lazy'} decoding="async" />
        ))}
        {showVideo && <Video sources={hero.video} poster={hero.videoPoster || hero.slides[0].image} background />}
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
            <a className="button button-primary" href="#soluciones">{hero.primary}</a>
            <WhatsAppLink className="button button-outline" topic="epc">{hero.secondary}</WhatsAppLink>
          </div>
        </div>
        {staticHero ? <div className="hero-meta-placeholder" aria-hidden="true" /> : (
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

function SectionHeading({ eyebrow, title, id }) {
  return <><Eyebrow>{eyebrow}</Eyebrow><h2 id={id}>{title}</h2></>
}

function Solutions() {
  const { solutions } = site
  return (
    <section id="soluciones" className="section solutions" aria-labelledby="solutions-title" tabIndex={-1}>
      <div className="shell">
        <SectionHeading {...solutions} id="solutions-title" />
        <div className="pillars">
          {solutions.pillars.map(({ id, role, name, subtitle, description, image, logo, action, anchor, topic }, index) => (
            <article className="pillar" key={id} id={id} tabIndex={-1}>
              <div className="pillar-visual">
                <img src={mediaUrl(image)} alt="" {...imageDimensions[image]} loading="lazy" decoding="async" />
              </div>
              <div className="pillar-content">
                <p className="pillar-type"><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{role}</p>
                <div className="pillar-heading">
                  {logo && <img className="pillar-logo" src={mediaUrl(logo)} alt="" {...imageDimensions[logo]} loading="lazy" decoding="async" />}
                  {id === 'chloride' ? <h2>{name}</h2> : <h3>{name}</h3>}
                </div>
                <p className="pillar-subtitle">{subtitle}</p>
                <p className="pillar-description">{description}</p>
                {anchor
                  ? <a className="text-link" href={'#' + anchor}>{action}</a>
                  : <WhatsAppLink className="text-link" topic={topic}>{action}</WhatsAppLink>}
                {id === 'xce' && <a className="text-link" href="#portafolio-xce">Explorar portafolio XCE</a>}
              </div>
            </article>
          ))}
        </div>
        <XcePortfolio />
      </div>
    </section>
  )
}

function XcePortfolio() {
  const { title, description, url, products } = site.xce

  return (
    <section id="portafolio-xce" className="xce-portfolio" aria-labelledby="xce-title" tabIndex={-1}>
      <h2 id="xce-title">{title}</h2>
      <p className="intro">{description}</p>
      <ul className="xce-products">
        {products.map(({ title, description, url, image }) => (
          <li className="xce-product" key={title}>
            {image && <img src={mediaUrl(image)} alt={title} loading="lazy" decoding="async" />}
            <div className="xce-product-copy">
              <h3>{title}</h3>
              <p>{description}</p>
              <ExternalLink className="text-link" href={url} aria-label={'Ver ficha de ' + title + ' en XCE'}>Ver ficha en XCE</ExternalLink>
            </div>
          </li>
        ))}
      </ul>
      <div className="actions">
        <WhatsAppLink className="button button-primary" topic="xce">Solicitar información técnica de XCE</WhatsAppLink>
        <ExternalLink className="button button-resource" href={url}>Sitio oficial de XCE</ExternalLink>
      </div>
    </section>
  )
}

function Process({ stages, label, numbered = false }) {
  return (
    <ol className={numbered ? 'process process-numbered' : 'process'} aria-label={label}>
      {stages.map((stage, index) => (
        <li key={stage}>
          <span aria-hidden="true">{numbered ? String(index + 1).padStart(2, '0') : ''}</span>
          {stage}
        </li>
      ))}
    </ol>
  )
}

function Retrofit() {
  const { retrofit } = site
  return (
    <section id="modernizacion" className="section retrofit" aria-labelledby="retrofit-title" tabIndex={-1}>
      <div className="shell">
        <div className="retrofit-grid">
          <div>
            <SectionHeading {...retrofit} id="retrofit-title" />
            {retrofit.paragraphs.map((paragraph) => <p className="intro" key={paragraph}>{paragraph}</p>)}
            <ul className="retrofit-points">{retrofit.points.map(point => <li key={point}>{point}</li>)}</ul>
          </div>
          <div className="retrofit-visual">
            <img src={mediaUrl(retrofit.image)} alt={retrofit.imageAlt} {...imageDimensions[retrofit.image]} loading="lazy" decoding="async" />
            <dl className="retrofit-metrics">
              {retrofit.metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </div>
        <Process stages={retrofit.stages} label="Flujo de modernización y retrofit" />
        <WhatsAppLink className="button button-primary" topic="retrofit">{retrofit.action}</WhatsAppLink>
      </div>
    </section>
  )
}

function Epc() {
  const { epc } = site
  return (
    <section id="enfoque-epc" className="section epc dark-section" aria-labelledby="epc-title" tabIndex={-1}>
      <div className="shell">
        <div className="epc-head">
          <div><SectionHeading {...epc} id="epc-title" /></div>
          <p className="intro">{epc.description}</p>
        </div>
        <Process stages={epc.stages} label="Etapas de gestión EPC" numbered />
        <ul className="epc-tags">{epc.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      </div>
    </section>
  )
}

function Sectors() {
  return (
    <section id="sectores" className="section sectors" aria-labelledby="sectors-title" tabIndex={-1}>
      <div className="shell">
        <h2 id="sectors-title">Sectores de aplicación industrial</h2>
        <div className="sector-grid">
          {site.sectors.map(([name, description, image]) => (
            <article className="sector-card" key={name}>
              <img src={mediaUrl(image)} alt="" {...imageDimensions[image]} loading="lazy" decoding="async" />
              <div><h3>{name}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const investmentIcons = {
  area: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 8h8v8H8z',
  hvac: 'M2 8h15a3 3 0 1 0-3-3M2 12h18a2 2 0 1 1-2 2M2 16h10a3 3 0 1 1-3 3',
  renew: 'M20 7v5h-5M4 17v-5h5M4.7 8a8 8 0 0 1 13.1-2L20 9M4 15l2.2 3A8 8 0 0 0 19.3 16',
  risk: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 8v5m0 3h.01',
}

function Investment() {
  const { investment } = site
  return (
    <section id="criterio-inversion" className="section investment" aria-labelledby="investment-title" tabIndex={-1}>
      <div className="shell">
        <div className="investment-head">
          <SectionHeading {...investment} id="investment-title" />
          <p className="intro">{investment.description}</p>
        </div>
        <table className="comparison" role="table" aria-labelledby="investment-title">
          <thead role="rowgroup">
            <tr role="row">
              {investment.columns.map((column, index) => <th key={column} id={'comparison-' + index} role="columnheader" scope="col">{column}</th>)}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {investment.rows.map(([icon, name, initial, lifecycle]) => (
              <tr role="row" key={name}>
                <th id={'variable-' + icon} headers="comparison-0" role="rowheader" scope="row">
                  <span className="comparison-variable">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
                      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                      <path d={investmentIcons[icon]} />
                    </svg>
                    {name}
                  </span>
                </th>
                {[initial, lifecycle].map((text, index) => (
                  <td key={text} role="cell" headers={'variable-' + icon + ' comparison-' + (index + 1)}>
                    <span className="comparison-mobile-label" aria-hidden="true">{investment.columns[index + 1]}</span>
                    {text}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Experience() {
  const { experience } = site
  return (
    <section id="experiencia" className="section experience dark-section" aria-labelledby="experience-title" tabIndex={-1}>
      <div className="shell">
        <div className="experience-head">
          <div><SectionHeading {...experience} id="experience-title" /></div>
          <p className="intro">{experience.description}</p>
        </div>
        <figure className="experience-photo">
          {experience.video.length > 0
            ? <Video sources={experience.video} poster={experience.videoPoster || experience.image} tracks={experience.videoTracks} />
            : <img src={mediaUrl(experience.image)} alt={experience.imageAlt} {...imageDimensions[experience.image]} loading="lazy" decoding="async" />}
          {experience.caption && <figcaption>{experience.caption}</figcaption>}
        </figure>
        <ul className="experience-facts">
          {experience.facts.map(([value, label]) => <li key={value}><strong>{value}</strong><span>{label}</span></li>)}
        </ul>
      </div>
    </section>
  )
}

function Resources() {
  return (
    <section id="recursos" className="section resources" aria-labelledby="resources-title" tabIndex={-1}>
      <div className="shell">
        <Eyebrow>Documentación técnica</Eyebrow>
        <h2 id="resources-title">Recursos técnicos para proyectos industriales</h2>
        <ul className="resource-grid">
          {site.resources.map(({ title, description, manufacturer, pages, pdf, requestLabel, topic }) => (
            <li className={pages ? 'resource-card' : 'resource-card resource-card-service'} key={title}>
              <div className="resource-meta">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
                  strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M13.5 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9.5L13.5 3Z" />
                  <path d="M13 3v7h7M8 14h8M8 17h6" />
                </svg>
                {pages && <span>PDF <span aria-hidden="true">·</span> {pages} {pages === 1 ? 'página' : 'páginas'}</span>}
              </div>
              <h3>{title}</h3>
              {manufacturer && <p className="resource-manufacturer">{manufacturer}</p>}
              <p className="resource-description">{description}</p>
              <div className="resource-actions">
                {pdf ? (
                  <>
                    <ExternalLink className="button button-primary" href={mediaUrl(pdf)} aria-label={'Ver PDF de ' + title}>Ver PDF</ExternalLink>
                    <a className="text-link" href={mediaUrl(pdf)} download aria-label={'Descargar PDF de ' + title}>Descargar PDF</a>
                  </>
                ) : (
                  <WhatsAppLink className="button button-resource" topic={topic} aria-label={requestLabel + ': ' + title}>{requestLabel}</WhatsAppLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contacto" className="section contact dark-section" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="shell contact-grid">
        <div>
          <Eyebrow>Contacto corporativo</Eyebrow>
          <h2 id="contact-title">{site.contact.title}</h2>
        </div>
        <div className="contact-panel">
          <span>WhatsApp corporativo</span>
          {site.contact.email && <a className="contact-email" href={'mailto:' + site.contact.email}>{site.contact.email}</a>}
          <div className="actions">
            <WhatsAppLink className="button button-primary">Consultar por WhatsApp</WhatsAppLink>
            <WhatsAppLink className="button button-outline" topic="epc">Evaluar proyecto EPC</WhatsAppLink>
            <WhatsAppLink className="button button-outline" topic="retrofit">Consultar modernización</WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div><Identity /></div>
          <nav aria-label="Navegación del pie de página">
            <h2>Navegación</h2>
            <ul>
              {site.navigation.map(([label, id]) => <li key={id}><a href={'#' + id}>{label}</a></li>)}
              <li><a href="#recursos">Recursos técnicos</a></li>
            </ul>
          </nav>
          <div>
            <h2>Soluciones industriales</h2>
            <ul>
              {site.solutions.pillars.map(({ id, footer, footerTarget }) => <li key={id}><a href={'#' + (footerTarget || id)}>{footer}</a></li>)}
            </ul>
          </div>
          <div>
            <h2>Contacto corporativo</h2>
            <ul>
              <li><WhatsAppLink>Consultar por WhatsApp</WhatsAppLink></li>
              {site.contact.email && <li><a href={'mailto:' + site.contact.email}>{site.contact.email}</a></li>}
            </ul>
          </div>
        </div>
        <div className="footer-end"><small>{site.copyright}</small><small>{site.credit}</small></div>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <div className="page-scroll">
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <Header />
        <main id="contenido" tabIndex={-1}>
          <Hero />
          <Solutions />
          <Retrofit />
          <Epc />
          <Sectors />
          <Investment />
          <Experience />
          <Resources />
          <Contact />
        </main>
        <Footer />
      </div>
      <FloatingWhatsApp />
    </>
  )
}
