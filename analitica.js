// Google Analytics 4 (etiqueta de Google). Va en un archivo aparte, y no en línea, por la CSP del sitio.
// La CSP de Caddy (formsis-v2, deploy/Caddyfile) permite googletagmanager.com y google-analytics.com.
// Con ID_MEDICION vacío no se carga nada.
(function () {
  var ID_MEDICION = 'G-XXXXXXXXXX';
  if (!/^G-[A-Z0-9]+$/.test(ID_MEDICION) || ID_MEDICION === 'G-XXXXXXXXXX') return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID_MEDICION);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID_MEDICION);
  document.head.appendChild(s);
})();
