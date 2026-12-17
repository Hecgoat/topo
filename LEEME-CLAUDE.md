# TOPO
Abre la carpeta raíz del proyecto y ejecuta `python3 -m http.server 8080`. Visita http://localhost:8080/ y http://localhost:8080/precio-xi.html.

La portada y los seis modos están en index.html. Precio XI tiene también una página independiente en precio-xi.html. La base de precios está en un solo archivo, precio-mercado.js, que cargan las dos páginas: los valores se cambian solo ahí. Las reglas y posiciones siguen programadas en cada página, así que mantenlas sincronizadas. En la portada y antes de empezar se muestran solo las posiciones del 4-3-3. Los precios están documentados en market-2026.json.

Los archivos necesarios para la web son index.html, precio-xi.html, precio-mercado.js, estadio.webp y tarjeta.webp. La web utiliza la configuración pública de Firebase para las salas de juego. No se incluyen credenciales de administración. Para trabajar en local usa el modo de un celular. Las salas online usan la base real.

La intro se reproduce sola solo en la primera visita (clave topo2:intro en localStorage). Después se ve con el botón Ver la intro. La bienvenida "Esto es Topo" ya no salta sola: se abre con ¿Primera vez?.

Pruebas con Node desde la raíz (cargan precio-mercado.js antes del script principal)
- node qa/test-standalone.cjs
- node qa/test-xi.cjs
- node qa/test-opening.cjs
- node qa/test-topo.cjs
- node qa/test-career-new.cjs
- node qa/test-precision.cjs
- node qa/test-radar.cjs

Pendiente en la consola de Google (no se puede hacer desde el código)
- Google Cloud > APIs y servicios > Credenciales: restringe la clave de API a los dominios de la web (referentes HTTP).
- Firebase > App Check: actívalo con reCAPTCHA Enterprise y después exige App Check en Firestore, para que solo tu web pueda crear salas.
