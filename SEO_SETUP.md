# SEO de INFINITUM

## Configuración y compilación

Los datos del sitio se editan en [src/config/seo.js](src/config/seo.js). El dominio y el estado de indexación se pueden proporcionar como variables de compilación de Cloudflare Pages. El correo, WhatsApp y perfiles oficiales se mantienen en ese archivo. El número se usa como destino de WhatsApp; el correo solo se muestra cuando se proporciona.

| Ajuste | Valor o comportamiento |
| --- | --- |
| Título | UPS Industriales y Baterías de Sodio en Perú \| INFINITUM |
| Descripción | Soluciones UPS industriales, baterías de sodio, rectificadores, modernización Chloride y equipamiento eléctrico para proyectos EPC en Perú. |
| Idioma y mercado | `es-PE`, Perú |
| `INFINITUM_SITE_URL` | Origen HTTPS del dominio confirmado, incluyendo `www` solo si esa es la variante principal. |
| `INFINITUM_INDEXABLE` | `false` por defecto. Usar `true` únicamente en el entorno Production con el dominio confirmado y la publicación autorizada. |
| Vista social | `public/brand/infinitum-social.jpg`, 1200 × 630. Usa el logo corporativo y una imagen industrial ilustrativa del sitio. |

Con Node 22, ejecutar `npm ci` y `npm run build`. La salida está en `dist`. Vite incorpora los metadatos, Open Graph y tarjetas de X en el HTML. Durante el build se prerenderiza la landing con React. El HTML contiene los encabezados, textos, enlaces y datos estructurados antes de ejecutar JavaScript. La hidratación restablece el menú móvil y los controles del hero.

La imagen inicial del hero tiene variante WebP de 768 px y prioridad alta. Las imágenes de contenido se cargan de forma diferida. Los videos futuros pueden configurarse con fuentes MP4 o WebM y portada. Para añadir subtítulos a un video de experiencia, agregar entradas `{ src, language, label }` a `experience.videoTracks`, con archivos WebVTT. Si se publica un video real, evaluar `VideoObject` a partir de sus datos confirmados.

## Robots, canonical y sitemap

- **Revisión:** meta `noindex, nofollow`. El archivo base [public/robots.txt](public/robots.txt) permite el rastreo para que el buscador pueda leer el meta. La compilación de revisión no genera un sitemap. Los contenidos privados deben mantenerse fuera de la salida pública.
- **Dominio conocido:** la compilación usa el origen configurado para generar canonical, `og:url` y URLs absolutas de las imágenes sociales. Revisar que encabezados HTTP como `X-Robots-Tag` sean coherentes con el entorno.
- **Producción autorizada:** el build genera `dist/sitemap.xml` con una sola URL canónica y añade su ubicación a `dist/robots.txt`. La compilación rechaza la indexación si falta el dominio. Las anclas siguen siendo secciones de la landing.
- **Rutas inexistentes:** la salida incluye `404.html` para que Pages responda con un error real en lugar de devolver la portada.
- **Variantes de host:** en Cloudflare Pages, vincular el dominio en **Custom domains**. Elegir una variante HTTPS y redirigir con 301 el host alternativo y la URL de producción `pages.dev` a la variante canónica cuando se autorice. Configurar las redirecciones en Cloudflare y comprobar la URL final. Mantener los despliegues de Preview con indexación desactivada.

Referencias: [Dominios personalizados y alias de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/), [Páginas 404 en Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/), [Directiva noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing), [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Datos estructurados

El HTML incluye un grafo JSON-LD con `Organization`, `WebSite` y dos entidades `Service` para modernización y gestión técnico-comercial EPC. El proveedor apunta a INFINITUM y el ámbito de servicio es Perú. Las URLs y el logo absoluto se incorporan con el dominio confirmado. El correo y `sameAs` aparecen cuando se configuran. Un `contactPoint` con teléfono requiere autorización específica para publicar ese dato en los metadatos.

## Google Search Console

1. Crear una propiedad de tipo **Dominio** con el dominio confirmado, sin protocolo ni ruta.
2. Copiar el registro TXT que proporciona Search Console.
3. Con acceso autorizado, añadir el TXT en **DNS → Records** de la zona de Cloudflare. Usar el nombre indicado por Google, normalmente `@` para el dominio raíz, y conservar el valor completo.
4. Esperar la propagación y seleccionar **Verificar** en Search Console.
5. En **Sitemaps**, enviar `sitemap.xml` del dominio canónico una vez publicado.
6. En **Inspección de URLs**, probar la URL principal y comprobar el estado HTTP, el canonical y la disponibilidad de indexación.
7. Solicitar indexación y revisar el informe **Indexación de páginas** para detectar problemas de rastreo, canonical o cobertura.

Referencias: [Verificación de dominio](https://support.google.com/webmasters/answer/9008080?hl=es), [Inspección de URLs](https://support.google.com/webmasters/answer/9012289?hl=es).

## GA4 opcional

La compilación actual carece de código de seguimiento. Cuando se confirme el identificador de medición y la autorización, evaluar los siguientes eventos a partir de clics reales.

| Evento | Interacción |
| --- | --- |
| `whatsapp_click` | Abrir el contacto por WhatsApp. |
| `email_click` | Pulsar el enlace de correo corporativo. |
| `technical_document_request` | Solicitar documentación técnica por WhatsApp. |
| `pdf_download` | Pulsar la descarga de un documento autorizado. |
| `manufacturer_website_click` | Abrir el sitio o una ficha oficial del fabricante. |
| `project_evaluation_click` | Pulsar una acción de evaluación de proyecto. |

Enviar solo identificadores de sección, recurso o fabricante. Mantener fuera de los eventos los textos de mensajes, los enlaces completos de WhatsApp y `mailto:`, los números de teléfono, los correos y los nombres de personas.

## Validación local

Lighthouse 13.7.0 en modo móvil sobre una compilación local con indexación simulada. Rendimiento **99**, accesibilidad **100**, buenas prácticas **100** y SEO **100**. LCP de **2,0 s**, CLS de **0** y TBT de **0 ms**. Son datos de laboratorio. INP requiere interacciones y debe verificarse con datos de campo.

Se verificaron ambas compilaciones con JavaScript desactivado, la hidratación entre 360 y 1440 px, los enlaces internos, el menú por teclado, movimiento reducido y la entrega de los activos y del sitemap.

## Checklist de publicación definitiva

- [ ] Confirmar el dominio definitivo, su variante principal y el correo corporativo.
- [ ] Confirmar los perfiles oficiales que se incluirán en `sameAs`, si existen.
- [ ] Revisar la imagen social con el cliente y sustituir la visual industrial ilustrativa si se suministra una fotografía autorizada.
- [ ] Validar las afirmaciones técnicas, los materiales y la documentación que se publicarán.
- [ ] Configurar el dominio y las redirecciones en Cloudflare con acceso autorizado.
- [ ] Mantener Preview con `INFINITUM_INDEXABLE=false` y activar Production solo tras la autorización.
- [ ] Verificar respuestas 200 de la landing, `robots.txt`, `sitemap.xml` e imagen social en el dominio definitivo.
- [ ] Comprobar canonical, meta robots, los encabezados HTTP y JSON-LD en la URL pública.
- [ ] Verificar el dominio en Search Console, enviar el sitemap e inspeccionar la URL principal.
- [ ] Revisar Core Web Vitals con datos de campo cuando estén disponibles.
