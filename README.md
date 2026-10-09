# formsis-web

Sitio de presentación de Formsis: **https://formsis.com**

- `index.html`: inicio interactivo (arma un formulario, prueba de vida, marca propia…)
- `informacion.html`: toda la información del producto
- `terminos.html` y `privacidad.html`: textos legales (borrador, revisar con un abogado)
- `404.html`, `estilos.css`, `app.js`, `fuentes/`, `img/`

HTML, CSS y JavaScript sin compilar ni dependencias. Sin scripts ni estilos en línea, porque el
servidor usa una CSP estricta (`script-src 'self'; style-src 'self'`): cualquier cambio de estilo
va en `estilos.css` y cualquier script en `app.js`.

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
