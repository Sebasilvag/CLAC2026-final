# II CLAC 2026 — carpeta limpia para Netlify

Esta carpeta contiene solo los archivos necesarios para publicar el sitio estático en Netlify.

## Cómo subir
1. En Netlify, entrar al sitio correspondiente.
2. Ir a **Deploys**.
3. Arrastrar esta carpeta completa o el ZIP generado sobre el área de deploy.
4. Verificar que Netlify use la raíz de esta carpeta como publish directory. El archivo `netlify.toml` ya define `publish = "."`.

## Archivos principales
- `index.html`: portada y página principal.
- `cursos.html`: cursos satélite y talleres.
- `inscripcion.html`: valores e inscripción.
- `sede.html`: hotel, sede y Santiago.
- `404.html`: página de error.
- `styles.css`, `app.js`, `boot.js`, `i18n.js`: estilos y comportamiento.
- `data.json`: contenido editable principal.
- `data.js`: respaldo offline del contenido.
- `assets/`: imágenes utilizadas por la web.
- `_redirects`, `netlify.toml`, `robots.txt`, `sitemap.xml`: configuración Netlify/SEO.

## Limpieza realizada
Se excluyeron uploads originales, capturas, archivos de portada/exportación, versiones antiguas y archivos temporales que no son necesarios para publicar.

## Dominio
Las URL de SEO, sitemap y botones de compartir quedaron apuntando a `https://www.anestesiacardiolatam.com`.
