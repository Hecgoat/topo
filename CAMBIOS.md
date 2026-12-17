# Cambios de esta revisión

1. Un solo nombre para el modo: Trayectoria. "Club a club" ya no aparece como título. Su ícono ahora es "Tr" para no confundirse con Carrera ("C").
2. La bienvenida "Esto es Topo" muestra los seis juegos, incluido Precio XI, en dos filas de tres.
3. La intro se reproduce sola solo en la primera visita. Al saltarla ya no aparece la bienvenida encima. La bienvenida se abre con "¿Primera vez?".
4. Se quitó el carrusel "Todos los modos" del vestuario porque repetía los modos que ya presentan las escenas y los chips de "¿A qué jugamos?".
5. Precio XI ya no aparece siempre resaltado en el menú de abajo. Solo su ícono queda en verde lima.
6. Los textos pequeños subieron a 12 px como mínimo (11 px en el menú de pantallas muy estrechas y en el calendario), y la tarjeta de Precio XI del vestuario ya no se ve como enlace morado.
7. La base de precios está en precio-mercado.js, compartida por index.html y precio-xi.html. Las pruebas lo cargan automáticamente.
8. Las pruebas de la intro se actualizaron al nuevo comportamiento. Las 7 pruebas pasan.

Pendiente fuera del código: restringir la clave de API por dominio y activar App Check (ver LEEME-CLAUDE.md).
