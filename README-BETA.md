# TOPO Carrera · Beta 6 Táctica

## Jugar
Abre index.html desde un servidor HTTP (o la beta desplegada). Crea/continúa una carrera y selecciona «Jugar táctico» en la previa del encuentro. Toca o arrastra el destino sobre el campo. Puedes elegir apoyo, ruptura, amplitud, presión o cobertura. Confirma la carrera. Si recibes, elige el pase o remate. El motor calcula el resultado.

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
