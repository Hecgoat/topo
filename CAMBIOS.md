# Cambios de esta revisión

1. Un solo nombre para el modo: Trayectoria. "Club a club" ya no aparece como título. Su ícono ahora es "Tr" para no confundirse con Carrera ("C").
2. La bienvenida "Esto es Topo" muestra los seis juegos, incluido Precio XI, en dos filas de tres.
3. La intro se reproduce sola solo en la primera visita. Al saltarla ya no aparece la bienvenida encima. La bienvenida se abre con "¿Primera vez?".
4. Se quitó el carrusel "Todos los modos" del vestuario porque repetía los modos que ya presentan las escenas y los chips de "¿A qué jugamos?".
5. Precio XI ya no aparece siempre resaltado en el menú de abajo. Solo su ícono queda en verde lima.
6. Los textos pequeños subieron a 12 px como mínimo (11 px en el menú de pantallas muy estrechas y en el calendario), y la tarjeta de Precio XI del vestuario ya no se ve como enlace morado.
7. La base de precios está en precio-mercado.js, compartida por index.html y precio-xi.html. Las pruebas lo cargan automáticamente.
8. Los enlaces entre páginas ahora son relativos (precio-xi.html e index.html#inicio), así la web abre también desde una carpeta, un subdirectorio o haciendo doble clic en el archivo.
9. Las pruebas de la intro se actualizaron al nuevo comportamiento. Las 7 pruebas pasan.

Pendiente fuera del código: restringir la clave de API por dominio y activar App Check (ver LEEME-CLAUDE.md).

## Nueva Carrera (estilo Copero)
- Página nueva: carrera.html. Creas jugador (nombre, país, posición, estilo, pierna, dorsal) y eliges ritmo Intensa (decides cada año) o Exprés.
- Cada temporada: pretemporada (cómo entrenar), eventos especiales con consecuencias lógicas, dos momentos clave jugables con barra de precisión y una portada de El Balón con el resumen.
- Eventos con memoria: el tatuaje del escudo pesa si te vas, el capitán que se marcha enfada a la afición, el superagente trae mejores ofertas, la dieta frena el declive, quejarse en redes puede enfadar al seleccionador, la doble nacionalidad abre otra selección.
- Finales continentales y de selecciones jugables, con tanda de penales interactiva. Mundiales cada cuatro años desde 2030 y torneos continentales desde 2028.
- Mercado lógico: ofertas según rendimiento, cesiones si eres suplente joven, renovaciones, Arabia para veteranos y regreso al club de origen.
- Premios: Balón de Oro, Bota de Oro, Guante de Oro y Mejor joven. Veredicto final de Carrera de barrio a Leyenda eterna, con récord guardado.
- Código de carrera: con el código de un amigo se vive la misma suerte.

## Jugadores conocidos
- Topo, Intruso, Trayectoria, Reto diario, salas en vivo y cromos solo usan jugadores de fama media o alta: 828 de 922. Los 94 poco conocidos siguen en la base pero no salen en los juegos (lista LOW en index.html).
- Precio XI saca primero a los jugadores conocidos de cada puesto y solo usa los menos conocidos si faltan para completar el puesto (lista MARKET_LOW en precio-mercado.js).
- Prueba nueva: qa/test-conocidos.cjs.

## Adivina el jugador (une Intruso y Reto diario)
- Página nueva adivina.html. El Topo elige un futbolista conocido y responde solo sí o no a preguntas sobre país, continente, posición, época y clubes (también «¿jugó en más de N clubes?»). Entiende gentilicios y apodos de clubes (Barça, Atleti, Juve, City…).
- Cinco datos del jugador que se destapan con cada «sí»: país, posición, época, un club y último club. Pista a cambio de puntos.
- Puntos: 110 − 6 por pregunta − 8 por nombre equivocado − 12 por pista (mínimo 10). Máximo 20 preguntas.
- Modos: Reto diario (igual para todos, se comparte), Partida libre y Con amigos (por turnos en un celular, ranking por puntos).
- Los botones de Intruso y Reto diario de la portada llevan a esta página. La Sala en vivo sigue igual.
- Prueba nueva: qa/test-adivina.cjs.

## Precio XI: regla del malo
- Cuando alguien gana la puja de un puesto, el 60 % de las veces al que peor estimó (con la plaza libre) le toca automáticamente el jugador más flojo disponible de ese puesto (de los de menor valor y hasta 31 años). Con dos jugadores: si tú ganas a Neuer, al otro le toca el malo sin pujar.
- Las rondas de un puesto ya completo se saltan. Aplicado en index.html y precio-xi.html; pruebas actualizadas.

## La mascota responde y explica
- Adivina el jugador: el Topo responde en grande con un globo («¡Sí!» / «No.») y cambia de pose. Entiende también ligas («¿Jugó en la Premier?», «¿Jugó en Italia?», «¿Jugó en Europa?»), títulos («¿Ganó la Champions / el Mundial / el Balón de Oro / la Copa América / la Eurocopa / la Libertadores?») y pierna («¿Es zurdo?»). Si le preguntas por las reglas, te las explica sin gastar preguntas.
- Ayudante en toda la web (topo-ayuda.js): botón con la mascota que explica las reglas del modo y responde dudas. Se abre solo la primera vez en cada modo.
- El Reto diario ya no es un modo aparte en la portada: vive dentro de Adivina el jugador (tarjeta del vestuario y adivina.html#diario).

## Adivina: edad, colores y datos corregidos
- El Topo responde por edad («¿Tiene más de 30 años?», «¿Nació en los 90?», «¿Nació antes de 1990?»). Si el jugador falleció, pide preguntar por el año de nacimiento.
- Colores de camiseta: «¿Su club actual viste de azul?», «¿Jugó en un equipo que viste de rojo?».
- Arreglado: «¿Es campeón de la Premier?» se tomaba como «jugó en la Premier». Ahora avisa que de ligas solo sabe dónde jugó. Mundial de Clubes, Copa del Rey, Europa League, etc. tampoco se confunden con Mundial/Champions.
- Datos visibles: se agregó Edad y puntos de color del club.
- Mascota SVG: volumen con degradados, contorno, brillo, mejillas, manos con pulgar, cuello de camiseta, escudo y botines nuevos.
- El botón de ayuda ya no tapa el botón Preguntar.

## Salas con amigos probadas con varios celulares a la vez
- Nueva prueba `qa/sala/`: abre de 3 a 6 navegadores separados con un Firebase simulado y juega partidas completas de Topo en vivo (las 3 variantes), Intruso y Trayectoria en sala, y Precio XI online. Uno de los jugadores tiene la hora del celular desajustada.
- Arreglado: si estabas escribiendo (tu dorsal, una respuesta de Trayectoria o tu intento como topo) cuando cambiaba la ronda, tu pantalla se quedaba congelada en la ronda vieja. Ahora siempre pasa a la nueva.
- Arreglado: en «Eliminación», quien entraba con la partida empezada veía «Estás eliminado».
- Arreglado: un celular con la hora mal puesta hacía ver a otros como desconectados y, en Intruso/Trayectoria en sala, se quedaba sin tiempo para responder. Ahora cada celular mide con su propio reloj.
- Precio XI online: si el anfitrión se va, otro jugador sigue la partida; quien sale o pierde la conexión ya no bloquea la ronda (cuenta como que pasó). Ahora «Pausar» avisa a la sala.
- Mascota: se puede arrastrar a cualquier lado; se pega al borde más cercano y recuerda el lugar. Si la sueltas contra el borde se esconde a medias; tócala para sacarla. Doble toque la devuelve a su sitio.

## Muerte súbita (traída de Futlie) en la sala en vivo
- Nuevo juego en «Sala en vivo»: cada jugador recibe una condición (selección, club, liga o título) y todos ven las de todos. Cada uno elige en secreto un futbolista y suma un punto por cada condición que cumpla (PSG + Barcelona + Champions → Messi suma 3).
- El anfitrión elige la meta: 3, 5 o 10 puntos. Gana el líder único al llegar; si hay empate arriba, otra ronda. 60 segundos por ronda.
- Las condiciones se eligen para que siempre haya al menos un futbolista que cumpla dos o más, y solo con jugadores conocidos.
- Al final de cada ronda se ve qué eligió cada uno y qué condiciones cumplió.
- `index.html` ahora carga `datos-extra.js` (títulos y ligas).
- Prueba nueva: `qa/sala/t_ms.py` (partidas completas con 3 y 4 jugadores, incluido el desempate).

## Limpieza: menos menús, una sola entrada para jugar con amigos
- Barra inferior: Inicio · Topo · Amigos · Adivina · Carrera. Desaparecen «Minijuegos» y Precio XI de la barra (está en el inicio y en Amigos).
- «Con amigos» (antes «Sala en vivo»): un solo cuadro «¿Te pasaron un código?» que encuentra la sala sea de Topo, Precio XI, Trayectoria o Muerte súbita, y un solo «Crear sala» donde eliges el juego.
- Fuera lo repetido: Intruso ya no está en la sala (vive dentro de Adivina), Trayectoria solo en Amigos, el Reto diario solo dentro de Adivina. Las direcciones viejas (#minis, #tray, #reto, #intruso) llevan al sitio nuevo.
- Inicio: fuera la fila de chips y la escena «¿A qué jugamos?», que repetían los juegos. La última escena ahora es «Con amigos». El vestuario solo muestra tu perfil, la carrera a medias y el reto de hoy.
- Textos en español latino: ustedes, celular, computadora, penal, arco… y descripciones al día (sin «Intruso y Trayectoria» viejos). En Adivina, el modo de varios en un celular se llama «Por turnos» para no confundirlo con «Con amigos».
- Prueba nueva `qa/sala/t_hub.py`: crear y entrar desde Amigos a Topo, Precio XI y Muerte súbita, y aviso de código inexistente.

## Muerte súbita siempre visible
- La lista de juegos de «Amigos» (con Muerte súbita) se ve aunque las salas no logren conectarse; antes se escondía entera y solo salía un aviso. El aviso ahora explica que en la vista previa no conectan y en la web publicada sí.

## Práctica con jugadores virtuales
- En «Amigos», Trayectoria y Muerte súbita tienen «Practicar con jugadores virtuales»: juegas en este celular contra Paco, Lola y Dani, sin conexión ni sala (funciona también en la vista previa). Cada uno tiene un nivel distinto. No da cromos.
- Prueba nueva: `qa/sala/t_bots.py`.

## «Con amigos» dentro de cada juego; Muerte súbita como modo propio
- Se quita la pestaña «Amigos». Barra: Inicio · Topo · Precio XI · Adivina · Súbita · Carrera.
- Cada juego menos Carrera tiene su opción «Con amigos»: Topo (pestaña «Con amigos» / «Por código»), Precio XI («Un celular» / «Con amigos»), Adivina («Con amigos», por turnos en un celular), Muerte súbita y Trayectoria («Con amigos» / «Práctica» contra jugadores virtuales).
- Muerte súbita y Trayectoria tienen su propia escena en el inicio y su propia página (#ms, #tray).
- El cuadro «¿Te pasaron un código?» sigue encontrando cualquier sala (Topo, Precio XI, Muerte súbita o Trayectoria).

## La cinemática vuelve a salir
- La intro de la tarjeta roja sale cada vez que abres Topo (una vez por visita; si vuelves desde Adivina o Precio XI en la misma visita no se repite). Antes solo salía la primera vez en la vida. Sigue el botón «Saltar intro».

## Carrera: tiros más suaves y penales uno por uno
- Jugadas de remate (y atajadas si eres portero): ahora se juegan sobre un arco con portero. La mira recorre el arco como un péndulo, más despacio que antes y sin tirones (se mueve con transform, no recalculando la página en cada cuadro). Al tocar: el balón vuela, el portero se lanza y sale «¡GOL!», «¡LA ATAJÓ!» o «¡AFUERA!» antes de pasar al resultado.
- Las demás jugadas (pases, cortes) usan la barra, con el mismo movimiento suave y aviso verde o rojo.
- Cada jugada muestra minuto, marcador y lo que está en juego.
- Tanda de penales penal por penal: si eres de campo eliges dónde patea tu equipo (el 3.º lo tiras tú); si eres portero eliges hacia dónde te lanzas en cada penal rival. Con muerte súbita si hay empate tras cinco.
- Los números del resumen de temporada suben contando.
- Prueba nueva `qa/sala/t_carrera.py`: 4 carreras completas (una por posición) jugadas desde la pantalla.

## Fuera Trayectoria
- Trayectoria desaparece de la web: inicio, salas, práctica, ayuda del Topo y textos. La dirección vieja #tray lleva a Muerte súbita. Una sala vieja de Trayectoria empieza como Muerte súbita.
- La sala ya no muestra el selector de juego (solo queda Muerte súbita).

## Carrera: muchos más eventos
- De 16 a 41 eventos. Nuevos: sequía de goles (delanteros), marcar al mejor del mundo (defensas), estudiar penales (porteros), jugar infiltrado, entrenador nuevo, probarte en otra posición, una llamada para amañar un partido, el niño con tu camiseta, tu fundación (y su premio después), el idioma en un club nuevo, pelea en el vestuario (y la reconciliación), tu carta del videojuego, el documental, apadrinar a un canterano (y su debut), el eterno rival, renovación anticipada, gira de pretemporada, gol anulado por el VAR, invertir en un negocio, adoptar un perro, insultos en la calle, jugador del mes y estudiar para el retiro.
- Algunos dependen de tu posición, edad, fama, dinero, club o temporada anterior, y varios tienen continuación.
- No se repite un evento de un año al siguiente y los ya vistos salen menos. El reto viral sale como mucho una vez. En modo intensa hay de 1 a 3 eventos por temporada.
- Prueba `qa/sala/t_eventos.py`: juega carreras completas y cuenta qué eventos salieron.

## La cinemática sale siempre
- Sale cada vez que abres o recargas Topo (también en la vista previa). Solo se salta al volver desde Adivina, Precio XI o Carrera. Antes se guardaba «ya la viste» mientras la pestaña siguiera abierta y en la vista previa casi nunca salía.

## Web publicada y reglas de Firebase
- La web está publicada con GitHub Pages en https://hecgoat.github.io/topo/ (rama gh-pages).
- firestore.rules v17: las salas en vivo aceptan Muerte súbita (g = ms, campos goal, cn, co y hasta 30 rondas). Hay que publicarlas en la consola de Firebase para que funcionen.

## Precio XI: presupuesto de 500 M€ y liga final
- Cada equipo empieza con 500 M€. Solo se descuenta cuando fichas. En cada ronda ves cuánto te queda, cuántos puestos te faltan y cuánto tienes para cada uno.
- Si no te conviene un jugador puedes «Pasar» y guardar el dinero.
- Los que ya tienen ese puesto no juegan esa ronda (si ya tienes portero, no te toca el siguiente portero).
- Si el que más se acercó no puede pagarlo, se lo lleva el siguiente que sí pueda.
- En cada puesto salen hasta dos opciones más que equipos, con al menos una barata.
- Al cerrar el mercado, a quien le falte un puesto se le hace un fichaje de emergencia con el más barato que pueda pagar. Si no le alcanza, queda descalificado.
- Al final, los onces juegan una liga todos contra todos (ida y vuelta si son 4 o menos): partidos jornada a jornada o simulados de golpe, goles con minuto y autor, tabla y goleadores. El campeón de la liga gana la partida. La media de cada jugador sale de su valor de mercado.
- Desde el inicio de Topo, Precio XI abre siempre precio-xi.html (una sola versión del juego).
- Pruebas: qa/test-standalone.cjs reescrito para las reglas nuevas; qa/sala/t_xi_local.py (partidas en un celular con pases al azar).

## Salas online: arreglo de Muerte súbita y códigos cruzados
- Probado en la web publicada con dos personas distintas: Topo y Precio XI ya unían bien.
- Muerte súbita fallaba porque las reglas de Firebase publicadas no la conocían. Ahora guarda sus datos dentro de una sala compatible con esas reglas, así funciona sin tener que publicar reglas nuevas (máximo 12 rondas).
- Un código sirve en cualquier casilla: si pones el código de Topo o de Muerte súbita en Precio XI (o al revés), te lleva a la sala correcta.
- La pantalla de la sala ya no se redibuja sola cada segundo (eso hacía que se perdieran toques en «Empezar», «Enviar», etc.). El reloj tampoco parpadea a 0:60.

## Precio XI entre 2
- Si juegan 2 y uno ficha al jugador, al otro se le asigna automáticamente otro del mismo puesto (de precio razonable para su presupuesto) y no tiene que volver a pujar. Con 3 o más sigue la regla del malo (60 %).

## Celular y Topo simple
- Topo ahora es solo: tu nombre, «Crear sala» y «¿Te pasaron un código?» + «Unirme». Se quitó el modo «Por código» (un solo juego de cartas).
- Al entrar a cada juego ya no se abren solas ventanas que tapaban la pantalla del celular (ayuda del Topo, bienvenida, reglas previas de Topo). La ayuda sigue en el botón del Topo.
- El botón del Topo es más chico en el celular para no tapar botones.

## El Topo en 3D y 676 jugadores nuevos
- Mascota en 3D en vivo (mascota/topo3d.js, con three.js guardado en el propio sitio): textura de plastilina, camiseta con el 10 y TOPO en la espalda, cachetes, pulgares, brazalete de capitán, botines con tapones y pelota.
- Funciones: tocarlo (salta y dice algo), girarlo con el dedo, te sigue con la mirada, parpadea, se duerme si nadie lo toca. Poses: saludo, gol con confeti, baile, cabecitas, pensar, el topo, triste, dormir.
- En el panel del Topo: pestaña «Jugar con el Topo» con pregunta rápida (racha guardada) y dato futbolero sacados de la base de jugadores.
- Base de jugadores: de 922 a 1598 (676 nuevos) con país, puesto, clubes, año de nacimiento, zurdos y títulos. Los menos conocidos quedan fuera de Topo y Adivina.

## Carrera nueva: partidos por decisiones
- Dibujas tus desmarques, decides con balón y cambias el plan del equipo. La misma decisión da siempre el mismo resultado.
- Solo se juegan los partidos grandes: primer partido de tu carrera, clásicos, rivales directos, última jornada y copas desde cuartos. El resto se simula.
- Los partidos grandes pesan más en la confianza, la fama, la prima, el crecimiento y la racha de las jornadas siguientes.
- Córners, faltas laterales y última jugada. Guía de tres pasos en el primer partido.
- Finanzas y Familia, al principio del menú. La estatura y el físico cuentan en el campo; fuera piel, pelo y botas.
- Página nueva campo.html: partido suelto sin tocar la carrera.
- Las partidas guardadas con la carrera anterior continúan.
- Pruebas: `node qa/carrera/desmarque.cjs` y `node qa/carrera/motor.cjs`.
- Sesión: como invitado el progreso se borra al cerrar la pestaña; con perfil iniciado se queda (sesion.js). Prueba: `python3 qa/carrera/sesion.py`.
- 75 momentos clave, 10 tipos de jugada, penal y falta directa a favor, penal en contra y 44 decisiones tácticas. Se pide el balón al pie o al hueco.
- El tiro se dibuja en la portería: sitio, rosca y golpe (colocado, fuerte o picada). El portero elige a dónde se lanza. También en las tandas de penales.

## Estadísticas de las jornadas simuladas
- Los marcadores ya no tienen tope de 2 goles por equipo.
- Cada jornada dice qué hiciste: titular, suplente con minutos, no jugaste, lesionado o sancionado, con goles, asistencias y nota.
- Los suplentes también entran desde el banquillo y suman partidos.
- Sin calendario de internet, las ligas grandes tienen todos sus equipos y la temporada dura 34 o 38 jornadas.

## Dibujos, estadísticas, logros, finanzas e inesperados
- 8 dibujos en el campo, con y sin balón. Cada club usa el suyo y se puede cambiar en pleno partido; el rival también cambia.
- Pestaña Estadísticas: temporada y carrera, últimas notas, goles y media por año, rivales y tabla por temporadas.
- Logros por puesto, con progreso, vitrina y los más cercanos.
- Finanzas en cuatro apartados: resumen, invertir, negocios y compras. Contrato de botas, seguro de lesiones y ayudas a la familia.
- 27 eventos nuevos; a veces salen dos seguidos.

## Inteligencia, órdenes, libertad, clubes y vestuario
- Compañeros: dan salidas, doblan por fuera, se despegan de la marca y cargan el segundo palo. Rivales: coberturas, tapan la línea de pase y aprenden lo que repites. Depende del nivel de cada equipo.
- El técnico da una orden por partido. Romperla: aviso, cambio, castigo, multa y apartado a la tercera. Cumplirla: confianza y, con el tiempo, rol libre.
- Acciones nuevas: pase al hueco, pared, centro, reaccionar tras perderla y salir jugando después de robar.
- Cada club tiene estilo, técnico, grada, trato a los jóvenes y un atributo que enseña.
- Pestaña Vestuario: cinco compañeros, ayudante y preparador, con relación que cambia en el campo y fuera. 9 eventos nuevos.

## Salas en Safari
- Safari retenía las respuestas de Firebase y «Crear sala» se quedaba en «Conectando…». En Safari y iPhone se usan peticiones cortas. Si en 20 s no hay respuesta, se avisa.

## Marcadores de los partidos grandes
- El rival también ataca aunque no pierdas el balón, y aprieta más si vas ganando.
- La defensa rival se cierra desde el primer gol de ventaja y su portero llega a más tiros.
- Con ventaja, tu equipo genera menos llegadas sin ti. El delantero tiene 3 jugadas menos por partido y el medio 1 menos.

## Revisión antes de publicar
- Páginas de privacidad, cookies, términos y 404. Título, descripción, imagen al compartir, sitemap y robots.txt.
- Carrera: los escudos y el calendario ya no se cargan enteros al abrir; cada escudo es un archivo suelto en escudos/.
- La letra Archivo se sirve desde la propia web, sin pedirla a Google. Fotos e íconos más ligeros.
- Botón «Jugar ahora» en la portada. Límites de longitud en los campos y freno al crear salas o probar códigos.

## Jugadores más conocidos y buscador de nombres
- Topo y Adivina: el futbolista secreto sale de una lista de 353 famosos (233 actuales y 120 leyendas; FAMOSOS en jugadores.js). De entrada salen los actuales.
- Precio XI: 254 conocidos, casi todos de las cinco grandes ligas, con valores de diciembre de 2026. Los demás solo salen si faltan jugadores.
- Arreglado: al escribir mal un nombre una vez, Topo rechazaba después el correcto. Tampoco se borra ya lo escrito si llega algo de la sala.
- Se acepta apellido, apodo, sin tildes, nombre completo o una letra mal, con sugerencias para tocar.
- Adivina: antes no reconocía a quienes solo han jugado en un club (Lamine Yamal, Saka, Gavi…) y tomaba «rojo» por Jô.
- Clubes al día, campeones del Mundial y la Champions de 2026 y Balón de Oro de Kane.
