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

La compilación genera los metadatos y prerenderiza la landing. La indexación permanece desactivada por defecto. Consultar [SEO_SETUP.md](SEO_SETUP.md) para configurar el dominio, el sitemap, Cloudflare Pages y Search Console.

## Contenido y recursos

- La identidad, el contacto, los textos, las imágenes y los enlaces se configuran en `src/config.js`. El logo suministrado se utiliza en el encabezado y el footer mediante `site.logo`, con su isotipo como favicon. Configurar `email` en `src/config/seo.js` al recibir el correo corporativo.
- El centro documental está configurado en `site.resources`. La edición de XCE ya autorizada conserva su ruta `public/docs/xce-xuanchen-electric.pdf`. Las tres nuevas presentaciones se solicitan por WhatsApp hasta confirmar sus permisos. Los originales nuevos quedan fuera del repositorio y del sitio. El documento de bajas emisiones contiene avisos de confidencialidad. Su tabla y sus gráficos quedan sujetos a autorización escrita.
- Para publicar un documento autorizado, guardarlo en `public/documents/` con un nombre sin espacios. Configurar `pdf` con su URL, `cover` con su portada autorizada en `public/images/document-covers/` y `size` con su tamaño comprobado. Un campo `pdf` vacío mantiene la solicitud por WhatsApp.
- Los logos autorizados de Chloride y XCE siguen en `public/brand/`. Las 27 fotos y logos nuevos de las presentaciones están en `.local-media/images/manufacturers/`, disponibles únicamente en la compilación de revisión. Tras confirmar derechos de publicación, conservar sus rutas bajo `public/images/manufacturers/` y configurar `INFINITUM_MANUFACTURER_IMAGES_PUBLIC=true`. Los metadatos y las referencias de XCE y Chloride están en `src/config/manufacturers.js`.
- Las imágenes WebP reutilizadas son ilustrativas. Para incorporar material autorizado, configurar `hero.video` o `experience.video` con objetos como `{ src: '/media/infraestructura.webm', type: 'video/webm' }`. Para MP4, usar el tipo `video/mp4`. Configurar `hero.videoPoster` y `experience.videoPoster` para portadas propias. La primera imagen del hero actúa como respaldo en móvil y con movimiento reducido. Si cambia la portada, revisar la variante responsive de `hero.slides` y la vista social en `src/config/seo.js`.
- Antes de publicar, confirmar documentalmente la experiencia en infraestructura crítica y el alcance de las cifras y afirmaciones de modernización y ciclo de vida. Confirmar el material audiovisual y las fichas o archivos que puedan publicarse. El PDF de requerimientos se usa como fuente editorial y se mantiene fuera de los recursos públicos.


## Videos publicados y revisión local

Los tres MP4 autorizados están en `public/videos/` y sus portadas en `public/images/video-posters/`. La compilación habitual los incluye en `dist` y valida el tamaño individual. Los metadatos están en `src/config/videos.js`. Los archivos mantienen sus pistas H.264 y AAC con `faststart`. El reproductor inicia la descarga al pulsar «Reproducir» y detiene el video anterior al abrir otro. Para añadir `VideoObject` hace falta una URL pública definitiva y una fecha de publicación verificable.

Las imágenes de fabricantes pendientes de autorización siguen en `.local-media/`, ignoradas por Git. Para verlas localmente, ejecutar `npm run build -- --mode media-preview` y `npm run preview -- --mode media-preview --host 127.0.0.1`. La vista de revisión usa `dist-media-preview/`, mantiene `noindex, nofollow` y solo se compila localmente.
