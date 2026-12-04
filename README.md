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
- El centro documental `site.resources` enlaza las tres presentaciones autorizadas desde `public/documents/`. Se distribuyen intactas, incluidos sus créditos y avisos. La URL histórica de XCE sigue disponible para enlaces existentes. Los nuevos PDF se abren en otra pestaña y se pueden descargar. Las portadas se encuentran en `public/images/document-covers/`.
- Los logos originales de Chloride y XCE se guardan en `public/brand/`. Las fotografías y gráficos autorizados de los fabricantes se sirven desde `public/images/manufacturers/`. El ejemplo de baterías de sodio conserva la atribución a Chloride y la nota sobre dimensionamiento y condiciones.
- Las imágenes WebP reutilizadas son ilustrativas. Para incorporar material autorizado, configurar `hero.video` o `experience.video` con objetos como `{ src: '/media/infraestructura.webm', type: 'video/webm' }`. Para MP4, usar el tipo `video/mp4`. Configurar `hero.videoPoster` y `experience.videoPoster` para portadas propias. La primera imagen del hero actúa como respaldo en móvil y con movimiento reducido. Si cambia la portada, revisar la variante responsive de `hero.slides` y la vista social en `src/config/seo.js`.
- Antes de publicar, confirmar documentalmente la experiencia en infraestructura crítica y el alcance de las cifras y afirmaciones de modernización y ciclo de vida. Confirmar el material audiovisual y las fichas o archivos que puedan publicarse. El PDF de requerimientos se usa como fuente editorial y se mantiene fuera de los recursos públicos.


## Videos publicados y revisión local

Los MP4 autorizados de Chloride, HORIEN y XCE están en `public/videos/` y sus portadas en `public/images/video-posters/`. La compilación habitual los incluye en `dist` y valida el tamaño individual. Los metadatos están en `src/config/videos.js`. Los archivos mantienen sus pistas H.264 y AAC con `faststart`. Los reproductores descargan los clips al pulsar «Reproducir». Los tres clips de XCE se abren en un diálogo, conservan sus proporciones y devuelven el foco a la miniatura al cerrarse. Para añadir `VideoObject` hace falta una URL pública definitiva y una fecha de publicación verificable.

Para revisar localmente los mismos materiales públicos con indexación desactivada, ejecutar `npm run build -- --mode media-preview` y `npm run preview -- --mode media-preview --host 127.0.0.1`. La vista de revisión usa `dist-media-preview/`, mantiene `noindex, nofollow` y solo se compila localmente.
