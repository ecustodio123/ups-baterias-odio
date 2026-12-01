# Juan Láinez-Lozada | Critical Power & Energy Solutions

Demo comercial estática de Kafka Tech, desarrollada en React y Vite.

## Desarrollo local

Con Node.js 22.12 o superior dentro de la serie 22, ejecutar `npm ci` y `npm run dev`. Para revisar la compilación de producción, ejecutar `npm run build` y `npm run preview`.

## Cloudflare Pages

| Ajuste | Valor |
| --- | --- |
| Versión de Node | 22, indicada en `.node-version` y `.nvmrc` |
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |

La página incluye la directiva `noindex, nofollow`. Los enlaces de WhatsApp abren mensajes redactados para cada consulta. El visitante decide si envía el mensaje en WhatsApp.

## Contenido y material oficial

- Editar la identidad, datos comerciales, soluciones, fabricantes y referencias en `src/config.js`. Confirmar con Juan la identidad comercial, la vinculación profesional y los canales de contacto antes de pasar a producción.
- Guardar el material autorizado en `public/media/`. Para activar un video, agregar objetos con `src` y `type` a `hero.video` o `project.video`. Por ejemplo, `{ src: '/media/proyecto.webm', type: 'video/webm' }`. La primera imagen en `hero.slides` es el respaldo estático para pantallas de hasta 720 px y preferencias de movimiento reducido. Si cambia el archivo, actualizar también su precarga en `index.html`.
- El perfil usa una fotografía de equipamiento. Sustituir `profile.image` y `profile.imageAlt` cuando haya un retrato autorizado.
- El caso del Metro de Lima está sujeto a validación documental y autorización de publicación. Al incorporar material oficial, revisar `project.image`, `project.imageAlt`, `project.equipment`, `project.caption` y `project.status`. Confirmar el alcance de participación en las demás referencias.
- Confirmar permisos antes de incorporar logos oficiales. Los recursos técnicos muestran los PDF configurados en `site.resources` y abren consultas por WhatsApp para las demás opciones. El PDF de XCE está en `public/docs/`. El enlace adicional del brief redirige al catálogo de Chloride.

## Referencias del brief

- [Perfil profesional](https://pe.linkedin.com/in/juan-lainez-lozada-valverde-885a57100)
- [JRM Solutions Perú en Actualidad Minera](https://actualidadminera.com/opinion/columnistas/jrm-solutions-peru-soluciones-de-respaldo-electrico-critico-para-garantizar-la-continuidad-de-operaciones/)
- [Chloride](https://www.chloride.com/)
- [Tecnología SMC de HORIEN](https://saltbattery.horien.com/smc-battery-technology/)

## Imágenes de la demo

Las imágenes de `public/media/` son ilustrativas, creadas con la herramienta integrada de ImageGen y optimizadas a WebP. El rediseño conserva la biblioteca industrial anterior y añade estos archivos.

| Archivos | Indicaciones de generación |
| --- | --- |
| `precision-cooling.webp`, `mini-data.webp`, `monitoring.webp`, `sector-hospital.webp`, `sector-telecom.webp`, `sector-infrastructure.webp` | Hoja de contacto fotográfica industrial de 3 × 2. Gabinete de climatización de precisión con tuberías aisladas, rack de centro de datos compacto, cámara térmica en fábrica, hospital al anochecer, torre de telecomunicaciones y complejo de infraestructura pública contemporáneo. Tonos azul profundo, sin personas, logotipos ni texto legible. |
| `hero-data.webp` | Fotografía cinematográfica de un pasillo de centro de datos con gabinetes de servidores, sistemas de respaldo, luces cian discretas y el tercio izquierdo en sombra. Acabado industrial realista y proporción 3:2. |
