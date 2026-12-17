# TOPO
Abre la carpeta raíz del proyecto y ejecuta `python3 -m http.server 8080`. Visita http://localhost:8080/ y http://localhost:8080/precio-xi.html.

La portada y los seis modos están en index.html. Precio XI tiene también una página independiente en precio-xi.html. Mantén sincronizadas las dos implementaciones al cambiar reglas, valores o posiciones. En la portada y antes de empezar se muestran solo las posiciones del 4-3-3. La base de precios está incluida en ambos HTML y documentada en market-2026.json.

Los archivos necesarios para la web son index.html, precio-xi.html, estadio.webp y tarjeta.webp. La web utiliza la configuración pública de Firebase para las salas de juego. No se incluyen credenciales de administración. Para trabajar en local usa el modo de un celular. Las salas online usan la base real.

Pruebas con Node desde la raíz
- node qa/test-standalone.cjs
- node qa/test-xi.cjs
- node qa/test-opening.cjs
- node qa/test-topo.cjs
