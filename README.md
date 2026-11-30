# Soluciones Energéticas Industriales

Demo comercial estática de Kafka Tech, desarrollada en React y Vite.

## Desarrollo local

Con Node.js 22.12 o superior dentro de la serie 22, ejecutar `npm ci` y `npm run dev`. Para revisar la compilación de producción, ejecutar `npm run build` y `npm run preview`.

## Cloudflare Pages

| Ajuste | Valor |
| --- | --- |
| Versión de Node | 22, indicada en `.node-version` y `.nvmrc` |
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |

La página incluye la directiva `noindex, nofollow`. El formulario funciona como simulación local.

## Contenido y material oficial

- Editar la identidad provisional, los datos comerciales, el portafolio, las marcas y el proyecto en `src/config.js`. Configurar `contact.whatsapp` con el número internacional completo en dígitos para activar su enlace.
- Guardar el material autorizado en `public/media/`. Para activar un video, agregar objetos con `src` y `type` a `hero.video` o `project.video`, por ejemplo `{ src: '/media/proyecto.webm', type: 'video/webm' }`. El primer fotograma configurado en `hero.slides` funciona como imagen de respaldo. Si cambia ese archivo, actualizar también su precarga en `index.html`.
- La imagen del Metro es decorativa. Para mostrar material oficial, actualizar `project.image` y `project.imageAlt`. La participación y el alcance del suministro están pendientes de validación documental por el cliente.
- Los enlaces abreviados del brief se resolvieron a los dominios de los fabricantes. La referencia adicional redirige al catálogo de Chloride.

## Imágenes de la demo

Las imágenes en `public/media/` se crearon con la herramienta integrada de ImageGen y se optimizaron a WebP. Las siguientes son las indicaciones de generación.

| Archivos | Indicación |
| --- | --- |
| `hero-ups.webp` | Fotografía industrial cinematográfica de gabinetes UPS azul oscuro con luces ámbar y cian, sala técnica en perspectiva y espacio oscuro a la izquierda para el titular. |
| `rail.webp` | Fotografía editorial de un andén subterráneo genérico con tren plateado, perspectiva larga, techo de concreto, tonos fríos y sin referencias a una estación real. |
| `hero-storage.webp` | Fotografía editorial de contenedores para almacenamiento energético en una instalación eléctrica al atardecer, con equipos a la derecha. |
| `hero-switchgear.webp` | Fotografía industrial de gabinetes de distribución en una sala técnica, con rejillas, interruptores protegidos e indicadores ámbar. |
| `ups.webp`, `storage.webp`, `sodium.webp`, `lithium.webp`, `quality.webp`, `ev.webp` | Contacto fotográfico de tres columnas y dos filas con gabinetes UPS, contenedores de almacenamiento, celdas de sodio, módulos de litio, equipos eléctricos y recarga vehicular en una instalación logística. |
| `sector-*.webp` | Contacto fotográfico de tres columnas y dos filas con transporte ferroviario, minería a cielo abierto, planta industrial, centro de datos, subestación y edificio comercial. |
