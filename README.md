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


## Revisión audiovisual local

Los tres videos, sus portadas y las nuevas imágenes de fabricantes se mantienen en `.local-media/`, ignorado por Git. Los archivos originales siguen en su ubicación de origen. La compilación habitual conserva la configuración SEO y se genera en `dist`.

1. Con Node 22, ejecutar `npm run build -- --mode media-preview`.
2. Ejecutar `npm run preview -- --mode media-preview --host 127.0.0.1`. Vite sirve la salida local de `dist-media-preview/`. Esta modalidad mantiene `noindex, nofollow` y no se compila en Cloudflare Pages.
3. Tras recibir autorización de publicación, mover los MP4 y las portadas al directorio `public/`, manteniendo las rutas `videos/` e `images/video-posters/`. Configurar `INFINITUM_MEDIA_PUBLIC=true` al compilar la versión autorizada. El build valida que existan los archivos y que cada uno esté dentro del límite de Pages.

Los metadatos están en `src/config/videos.js`. Los MP4 mantienen sus pistas originales H.264 y AAC mediante una reubicación de los metadatos del contenedor con FFmpeg (`faststart`). El reproductor asigna la fuente tras pulsar «Reproducir» y detiene el video anterior al abrir otro. Agregar `VideoObject` cuando se confirme la URL pública y se disponga de la fecha de publicación verificable.
