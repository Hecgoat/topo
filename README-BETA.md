# TOPO Carrera · Beta 9.2

## Cómo jugar

Abre la vista previa o sirve esta carpeta con `python3 -m http.server 8080`. Entra en `http://localhost:8080`. Crea un futbolista o importa una copia de tu partida desde la pantalla inicial. En otro dominio debes exportar primero el archivo desde **Perfil y atributos → Exportar partida**.

1. En la semana del partido puedes **Ensayar en el campo**. El ejercicio depende de tu posición y del rival. Cumplir el encargo suma tres puntos temporales en tiro, pase, defensa o reflejos. El premio se obtiene una vez por jornada y se puede combinar con el entrenamiento por posición.
2. En el campo toca una opción o dibuja el movimiento. La línea discontinua marca la referencia del fuera de juego. El punto de color indica dónde estarás al salir el pase. Tienes tres momentos de entrega. Si estás adelantado tu compañero puede usar otra salida.
3. El entrenador propone una acción. **Consejo** explica por qué. **Ver recorrido** muestra el desmarque sin ejecutarlo. Puedes elegir otro. **Campo entero** alterna la vista en pantallas estrechas y **Espacios** destaca zonas libres.
4. Cada decisión confirmada se guarda en el navegador. Si sales durante la animación se recupera el desenlace sin repetir la acción. El marcador, la valoración y la memoria del rival se aplican al finalizar esa jugada.
5. Tras disputar un encuentro de liga, busca **Repetir jugada** en la siguiente semana. Se conserva una situación del último encuentro jugado para probar otra solución desde el mismo inicio. La repetición conserva intactos la nota, la energía y el marcador.

## Ajustes de juego

- Cada partido nuevo reserva la mayoría de sus intervenciones al juego abierto. Puede aparecer una acción programada a balón parado. Las faltas provocadas durante el juego siguen generando ocasiones adicionales.
- El pase tiene en cuenta cuánto tardan el balón y el receptor en llegar al destino. Los remates pierden probabilidad desde lejos y la pantalla muestra la distancia al arco.
- Si los escudos aún están cargando, el partido abre con iniciales. Las imágenes se incorporan al llegar sin reiniciar la jugada.
- El informe separa el acierto del encargo, la decisión del futbolista y el desenlace. La sala de vídeo da prioridad a goles encajados, pérdidas y posiciones adelantadas.

## Comprobaciones

Ejecuta `node qa-engine.cjs` y `node qa-tactica.cjs`. Las pruebas cubren las cuatro posiciones, el efecto de la preparación, 21 situaciones, encargos a balón parado, los tres momentos de pase y la recuperación de 240 secuencias decisión por decisión.

Para probar el diseño abre `pruebas-movil.html` desde el mismo servidor. La vista de prueba comparte la partida con la página principal.

| Prueba | Criterio |
| --- | --- |
| 320, 360, 390 y 430 px | Leer el encargo y pulsar las opciones sin desbordamiento horizontal. |
| Girar en mitad del ejercicio | Mantener el destino y el turno. Comprobar la vista de campo entero y los espacios. |
| Pedir un desmarque | Comparar el punto de salida en los tres momentos y confirmar una carrera dibujada a mano. |
| Salir y reanudar | Recargar tras una recepción y durante un pase. Comprobar el minuto, la posesión y el marcador. |
| Terminar la jornada | Verificar el informe, repetir una jugada y comprobar que la clasificación y la energía se conservan. |
| Safari en iOS y Chrome en Android | Probar en dispositivos físicos con batería baja, al volver de segundo plano y con red lenta. Confirmar que el guardado se puede exportar e importar. |

Las intervenciones son jugadas encadenadas. El resto del partido avanza entre ellas. Los perfiles de entrenador representan estilos de referencia y los técnicos inventados se identifican en pantalla. El almacenamiento es local. Un navegador privado o borrar los datos del sitio puede eliminar la partida.

## Motor
Campo 105×68, cinco carriles, tres tercios, 22 jugadores; las decisiones afectan posición, reacción del marcador, apoyos, líneas de pase, espacio, fatiga, valoración del técnico y probabilidad de goles durante el siguiente intervalo. El poseedor puede elegir otro jugador; un arrastre útil puede producir un gol colectivo. La posición adelantada en sí no es infracción. La simulación sigue simplificando la ejecución técnica y las reglas.

Los perfiles documentados son instantáneas de estilos observados, no un registro en vivo de contratos ni un modelo exacto de cada entrenador:
- Luis Enrique: UEFA https://www.uefa.com/uefachampionsleague/news/0299-1da9a3d4171f-925c0ba282a4-1000--champions-league-performance-insights-paris-elite-movement/
- Kompany: UEFA https://www.uefa.com/uefachampionsleague/news/02a4-205b4169a19f-11b0c9d67f18-1000--champions-league-performance-insights-how-bayern-combine-cre/
- Arteta: Premier League https://www.premierleague.com/en/news/4662597/arsenal2026
- Flick: UEFA https://www.uefa.com/uefachampionsleague/news/0299-1db7aad3c91c-255987cfa940-1000--champions-league-performance-insights-how-inter-breached-b/
- Simeone: Coaches' Voice https://es.coachesvoice.com/analisis-las-variables-tacticas-de-simeone-atletico/
- Guardiola: UEFA https://www.uefa.com/news-media/news/0284-18b1cabb3070-0e9f14781d59-1000--uefa-super-cup-talking-tactics/
- Movimientos: FIFA https://www.fifatrainingcentre.com/en/resources-tools/football-language/in-possession/movement-to-receive/index.php

Los demás equipos usan perfiles tácticos simulados, claramente identificados. El cambio de club de entrenadores, la investigación de toda la base y el calendario de relevos son pendientes. Las acciones a balón parado se resuelven con decisiones simples.

## Pruebas
node qa-tactica.cjs
node qa-engine.cjs
Prueba móvil pendiente: Safari iPhone y Android Chrome, reanudación, toques, arrastre sin scroll accidental, botones, distintas posiciones, pausa, final de encuentro, nueva partida y guardado. 

## Beta 6.1 — estabilidad
- Scroll táctil habilitado en menús y paneles, con gestos bloqueados únicamente en el campo.
- Arrastre de ruta dibujado por fotograma; la interfaz se actualiza al soltar.
- Captura de errores de eventos y recuperación de la jugada con botones.
- Campo compacto en pantallas pequeñas. Se conserva el formato y guardado de carrera.

## Beta 7 — Partido a partido
- Elimina controles de simulación de jornadas, bloques, encuentro y resto del partido, además de modo exprés en nuevas carreras.
- Aumenta las intervenciones del encuentro. Los suplentes sanos tienen minutos; si estás lesionado o sancionado, ves el resultado de esa jornada y avanzas una por una.
- Nuevas rutas por posición: arrastre, tercer hombre, diagonal, desdobles, equilibrio, marcas, repliegue y anticipación.
- Pase raso, profundo, bombeado, pared con nuevo desmarque, centro, protección y técnicas de remate. Todos los receptores legales se pueden seleccionar.
- Defensa con contención, intercepción, entrada con riesgo disciplinario, bloqueo y marcaje; porteros con paradas, salidas y distribución.
- Se mantienen los goles de compañeros y rivales calculados por el motor entre las intervenciones personales. No se controla manualmente a los otros 21 jugadores.
- Las carreras antiguas exprés pasan a temporada completa al comenzar la siguiente; su calendario corriente se conserva para no perder la partida.

## Beta 8 — Táctica viva
- Panel contextual del entrenador, identificado por nombre. Los perfiles no documentados reciben nombres ficticios etiquetados. Las recomendaciones son generadas por el motor a partir de las filosofías, no citas reales.
- Situaciones con geometría diferente: presión alta, bloque bajo, línea adelantada, ataque organizado, contraataque, salida de portería, rotaciones rivales y ataque por banda.
- Nuevas funciones específicas: ruptura curvada, salida de sombra, fijación y cambio de altura, temporización, vigilancia y cierre de pase atrás.
- Los poseedores dan más prioridad al jugador si está habilitado y tiene línea y espacio. Los pases completados pueden continuar en una segunda fase: pedir al pie, al espacio, recolocarse o conservar estructura. Una recuperación/atajada puede abrir una salida posterior.
- Las recomendaciones son opcionales; se registra coincidencia pero no se aplica una penalización automática por ignorarlas.
- Las pruebas pueden completarse mediante varias decisiones; los ciclos están limitados para evitar bloquear el partido.
- 240 jugadas de QA, 100 con más de dos decisiones, perfiles documentados y simulados diferenciados, guardado y compatibilidad del motor de carrera. Pendiente comprobación en teléfonos físicos.

## Beta 9 — Semana de partido
- Preparación opcional: análisis del rival, entrenamiento por posición y decisiones personales entre jornadas.
- Efectos guardados: energía, atributos temporales, lectura de escenarios y conexión por club. Las actividades de equipo modifican pases y recepciones; solo se aplican al comenzar el partido.
- Nuevos movimientos posicionales y pases de primera. Sin simulación voluntaria de jornadas.
- Perfiles de entrenador no documentados continúan identificados como ficticios.

## Beta 9.1 — Rival que aprende
- **Archivos:** el motor sigue en `partido/tactica.js`; la pantalla pasa a `partido/tactica-ui.js`.
- **21 situaciones** (antes 10), con su propia geometría: lado débil, dos contra uno, balón al área, balón dividido, mano a mano, balón largo, salida rival, centro lateral... Pesan el rival, la jugada, el minuto y lo que ya salió en el partido.
- **Memoria del rival** (`match.mem`): si repites un desmarque te esperan; si cambias, tu marcador llega tarde. También penaliza repetir regate, remate o pase, y busca lo que peor le viene a tu defensa favorita.
- **Pistas:** cada rival insinúa lo que va a hacer y acierta unas 7 de cada 10 veces (más con análisis previo). Defensas y porteros responden a eso, no solo a la distancia.
- **Con balón:** regate por tres lados, la pausa, carreras de compañeros visibles y pase al espacio sobre esa carrera.
- **Sin balón:** la jugada sigue si contienes o si te superan; puede haber rechace tras una parada.
- **Balón parado táctico:** córner, falta y penal, a favor y en contra.
- **Encargo por jugada**, **descanso** con cuatro ajustes (cada uno funciona o no según el rival), cambio de sistema del rival según el marcador y crónica de los goles entre jugadas.
- **Pantalla:** animación entre decisiones, cámara que sigue la jugada en móvil, colores reales de cada equipo, mapa de espacios y riesgo escrito en cada opción. El consejo del DT solo aparece si lo pides.
- Los perfiles, sistemas y cambios de plan siguen siendo simulación, no datos en vivo. La tanda de penales no cambia. Pendiente: prueba en teléfonos físicos.
