# Informe de limpieza y revisión — II CLAC 2026

## Resultado
Se preparó una carpeta exclusiva para Netlify: `clac2026-netlify-clean`.

## Contenido final
- Total de archivos: 97
- Archivos en `assets/`: 81
- Peso aproximado: 8.4 MB descomprimido; 8.1 MB comprimido.

## Carpeta base seleccionada
Se utilizó `clac2026-netlify-ready` como base porque contenía la versión más preparada para despliegue, con `404.html`, `_redirects`, `netlify.toml`, `robots.txt`, `sitemap.xml`, páginas separadas y assets optimizados.

## Archivos/carpetas excluidos del ZIP original
- `.thumbnail`
- `Portada*.dc.html`
- `support.js`
- `assets/` raíz duplicada
- `screenshots/`
- `uploads/`
- `clac2026-web/`

Motivo: corresponden a material de trabajo, capturas, originales pesados, versión anterior o duplicados no necesarios para publicar.

## Verificaciones realizadas
- `data.json` parsea correctamente.
- `app.js`, `boot.js`, `data.js` e `i18n.js` no presentan errores de sintaxis.
- No se detectaron referencias locales rotas en HTML, CSS, JS o JSON.
- SEO, sitemap, robots y botones de compartir quedaron apuntando a `https://www.anestesiacardiolatam.com`.

## Nota
El sitio mantiene algunos recursos externos intencionales, como Google Fonts, enlaces oficiales de inscripción, cursos, hotel y logos de auspiciadores alojados en la web del Congreso Chileno. Si esos recursos externos no cargan, la estructura local del sitio sigue estando completa.
