# formsis-web

Sitio de presentación de Formsis: **https://formsis.com**

- `index.html`: inicio interactivo (arma un formulario, prueba de vida, marca propia…)
- `informacion.html`: toda la información del producto
- `contadores.html` y `inmobiliarias.html`: páginas por sector, solo en español (no están en el menú;
  se enlazan desde el pie). Su selector EN lleva al inicio en inglés.
- `terminos.html` y `privacidad.html`: textos legales (borrador, revisar con un abogado)
- `404.html`, `estilos.css`, `app.js`, `fuentes/`, `img/`
- `en/`: la versión en inglés (`index`, `about`, `terms`, `privacy`, `404`)

## Idioma

Español es el idioma por defecto. Cada página en español tiene su par en inglés en `/en/`
(`/informacion` ↔ `/en/about`, `/terminos` ↔ `/en/terms`, `/privacidad` ↔ `/en/privacy`), enlazadas
con `hreflang` y con el selector ES/EN de la cabecera y el pie. Si cambias un texto, cámbialo en las dos.
Los textos que arma `app.js` (la ficha de prueba, la prueba de vida…) también vienen en los dos idiomas.

El cambio automático lo hace Caddy (Caddyfile de formsis-v2): redirige a `/en/` a quien viene de un país
angloparlante según la cabecera `CF-IPCountry` de Cloudflare, salvo que su navegador pida español. El
selector lleva `?idioma=es` o `?idioma=en`, que Caddy guarda en la cookie `idioma` y que manda sobre el país.

HTML, CSS y JavaScript sin compilar ni dependencias. Sin scripts ni estilos en línea, porque el
servidor usa una CSP estricta (`script-src 'self'; style-src 'self'`): cualquier cambio de estilo
va en `estilos.css` y cualquier script en `app.js`.

## Buscadores (SEO)

Cada página lleva su `<link rel="canonical">` sin `.html`. Una página nueva se agrega a `sitemap.xml` y
se enlaza desde otra con un texto descriptivo. `robots.txt` deja pasar a todos, incluidos los buscadores con IA.
No actives la redirección por país sin excluir a los rastreadores: Googlebot rastrea desde EE. UU. y
dejaría de ver las páginas en español.

## Analítica

`analitica.js` carga Google Analytics 4 en todas las páginas (español e inglés). El ID de medición
(`G-...`) está en la constante `ID_MEDICION`; si queda el valor de ejemplo, no se carga nada. La CSP de
Caddy (formsis-v2) permite `googletagmanager.com` y `google-analytics.com`. Una página nueva tiene que
incluir `<script src="/analitica.js" async></script>` en el `<head>`. Está explicado en la política de
privacidad (sección Cookies) en los dos idiomas.

## Ver en local

```bash
python3 -m http.server 8000
```

y abre http://localhost:8000 (en local las URLs llevan `.html`, por ejemplo `/terminos.html`).

## Publicación

El servidor (VM de Google Cloud) tiene este repo clonado en `~/formsis-web`, al lado de
`~/formsis-v2`. Caddy, definido en formsis-v2, lo sirve en `formsis.com` y redirige `www`.
Cada push a `main` dispara `.github/workflows/deploy.yml`, que corre en el servidor
`deploy/actualizar.sh` de formsis-v2; ese script trae lo último de los dos repos.
El workflow necesita los mismos secretos `DEPLOY_*` que formsis-v2.
