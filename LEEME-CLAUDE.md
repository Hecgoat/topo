# TOPO
Abre la carpeta raíz del proyecto y ejecuta `python3 -m http.server 8080`. Visita http://localhost:8080/ y http://localhost:8080/precio-xi.html.

La portada y los seis modos están en index.html. Precio XI tiene también una página independiente en precio-xi.html. La base de precios está en un solo archivo, precio-mercado.js, que cargan las dos páginas: los valores se cambian solo ahí. Las reglas y posiciones siguen programadas en cada página, así que mantenlas sincronizadas. En la portada y antes de empezar se muestran solo las posiciones del 4-3-3. Los precios están documentados en market-2026.json.

Los archivos necesarios para la web son index.html, precio-xi.html, precio-mercado.js, jugadores.js, sesion.js, carrera.html, campo.html, partido/, fotos/, escudos/, fuentes/, football-reference.js, football-reference.json, adivina.html, datos-extra.js, topo-ayuda.js, mascota/topo-svg.js, estadio.webp y tarjeta.webp.

Adivina el jugador (adivina.html) reemplaza a Intruso y al Reto diario: el Topo piensa en un futbolista conocido y solo responde sí o no sobre país, continente, posición, época y clubes. Funciona sin internet, con reglas, sin una IA externa. La base de jugadores está en jugadores.js (compartida con la portada).

El modo Carrera vive en carrera.html. Cada temporada se juegan solo los partidos grandes (`elegirClaves` y `compacta`) y el resto se simula por tramos (`simTramo`, `simPartido`). El partido está en partido/: campo-motor.js (simulación sin azar al decidir), momentos.js (momentos clave) y desmarque.js (pantalla). tactica.js aporta el estilo de cada equipo. campo.html es un partido suelto. Todos los botones de Carrera de index.html llevan a esa página. La Carrera antigua sigue dentro de index.html solo para que pasen sus pruebas; se puede abrir con window.__oldCareer=true y borrar cuando quieras. La partida en curso se guarda en localStorage (topo2:car2) y el récord en topo2:car2best. La web utiliza la configuración pública de Firebase para las salas de juego. No se incluyen credenciales de administración. Para trabajar en local usa el modo de un celular. Las salas online usan la base real.

La intro se reproduce sola solo en la primera visita (clave topo2:intro en localStorage). Después se ve con el botón Ver la intro. La bienvenida "Esto es Topo" ya no salta sola: se abre con ¿Primera vez?.

Pruebas con Node desde la raíz (cargan precio-mercado.js antes del script principal)
- node qa/test-standalone.cjs
- node qa/test-xi.cjs
- node qa/test-opening.cjs
- node qa/test-topo.cjs
- node qa/test-career-new.cjs
- node qa/test-precision.cjs
- node qa/test-radar.cjs
- node qa/test-conocidos.cjs
- node qa/test-adivina.cjs

Pendiente en la consola de Google (no se puede hacer desde el código)
- Google Cloud > APIs y servicios > Credenciales: restringe la clave de API a los dominios de la web (referentes HTTP).
- Firebase > App Check: actívalo con reCAPTCHA Enterprise y después exige App Check en Firestore, para que solo tu web pueda crear salas.

Mascota (El Topo)
- mascota.html: modelo 3D minimalista (acabado vinilo, fondo de estudio) con seis poses: capitán, saludo, gol, eres el topo, pensando y triste. Con ?export se ve sin fondo para sacar imágenes.
- mascota/topo3d-*.png|webp: cada pose del 3D minimalista con fondo transparente (PNG 800 px, WebP 400 px de unos 15 KB). Son las recomendadas para la web.
- mascota-plana.html y mascota/topo-min-*.svg, mascota/topo-svg.js: versión plana en SVG para íconos pequeños.
- mascota-3d.html y mascota/topo-*.png|webp: la versión anterior de plastilina.

Ayudante (topo-ayuda.js)
- Botón con la mascota en todas las páginas. Explica las reglas del modo actual y responde dudas frecuentes. Se abre solo la primera vez que entras a cada modo (clave topo2:ayuda:<modo>).
- En index.html el modo se detecta por la vista (body.dataset.view). En las demás páginas se indica con data-modo en la etiqueta <script>.
- Para cambiar textos o añadir preguntas, edita el objeto M al principio del archivo.

Datos extra (datos-extra.js)
- LIGA: liga de cada club (para «¿Jugó en la Premier?»). TITULOS: ganadores de Mundial, Champions, Balón de Oro, Copa América, Eurocopa y Libertadores. ZURDOS: jugadores zurdos.
- Están cargados de memoria: si ves un dato mal, corrígelo en ese archivo.

Publicación
- Legales: privacidad.html y terminos.html. Si cambias qué datos se guardan, actualiza privacidad.html.
- Visitas: apagadas. Para activarlas, pon el código de GoatCounter en CONTADOR (app.js) y corrige la sección Cookies de privacidad.html.
- Imagen al compartir: compartir.jpg. Buscadores: sitemap.xml y robots.txt (en github.io/topo Google solo lee el robots.txt de la raíz del dominio; el sitemap se envía desde Search Console).
- freno() en sesion.js limita crear salas (8 en 10 min) y probar códigos (20 en 5 min) por navegador. No sustituye a App Check.
