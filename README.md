# INFINITUM

Sitio corporativo B2B de energía crítica industrial, desarrollado por Kafka Tech en React y Vite. La estructura y los textos técnico-comerciales siguen el Instructivo de Cambios para Sitio Web: INFINITUM del cliente.

## Desarrollo local

Con Node.js 22.12 o superior dentro de la serie 22, ejecutar `npm ci` y `npm run dev`. Para validar la salida de producción, ejecutar `npm run build` y `npm run preview`.

## Cloudflare Pages

| Ajuste | Valor |
| --- | --- |
| Versión de Node | 22, indicada en `.node-version` y `.nvmrc` |
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |

Durante la revisión, `index.html` mantiene `noindex, nofollow`. Cuando el cliente confirme el dominio y autorice la publicación, cambiar la directiva robots, agregar la URL canónica definitiva y `og:url`, convertir `og:image` en una URL absoluta de ese dominio y publicar el sitemap con la URL de la landing.

## Contenido y recursos

- La identidad, el contacto, los textos, las imágenes y los enlaces se configuran en `src/config.js`. El logo suministrado se utiliza en el encabezado y el footer mediante `site.logo`, con su isotipo como favicon. Configurar `site.contact.email` al recibir el correo corporativo.
- El centro documental está configurado en `site.resources`. El PDF público de XCE conserva su ruta `public/docs/xce-xuanchen-electric.pdf`. Las fichas de Chloride se solicitan por WhatsApp hasta recibir las versiones autorizadas. Los originales restringidos se conservan fuera del repositorio y del sitio, con sus avisos intactos.
- Para publicar un nuevo documento autorizado, guardarlo en `public/documents/` con un nombre descriptivo en minúsculas, sin espacios, y configurar `pdf` con su ruta pública, por ejemplo `/documents/portafolio-industrial-chloride.pdf`. Ese campo activa «Ver PDF» y «Descargar PDF». Un campo vacío deja visible la solicitud por WhatsApp.
- Para incorporar los gráficos de fabricante cuando se confirme su autorización, guardar los archivos originales en `public/brand/` (logos) y `public/media/xce/` (fotos). Configurar `solutions.pillars[].logo` y `xce.products[].image` con las rutas públicas correspondientes. Las fichas de las familias se enlazan al sitio oficial de XCE.
- Las imágenes WebP reutilizadas son ilustrativas. Para incorporar material autorizado, configurar `hero.video` o `experience.video` con objetos como `{ src: '/media/infraestructura.webm', type: 'video/webm' }`. Para MP4, usar el tipo `video/mp4`. Configurar `hero.videoPoster` y `experience.videoPoster` para portadas propias. La primera imagen del hero actúa como respaldo en móvil y con movimiento reducido. Al cambiarla, actualizar también su precarga y la imagen social en `index.html`.
- Antes de publicar, confirmar documentalmente la experiencia en infraestructura crítica y el alcance de las cifras y afirmaciones de modernización y ciclo de vida. Confirmar el material audiovisual y las fichas o archivos que puedan publicarse. El PDF de requerimientos se usa como fuente editorial y se mantiene fuera de los recursos públicos.
