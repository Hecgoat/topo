# Carrera 2.0 en pruebas

**Estado de la rama** · Lista para que Hecgoat la juegue y decida qué conservar. La base estable es `8164494`. Todo el trabajo se ha hecho en `pruebas-carrera`. La versión pública y los demás modos quedan fuera de esta prueba.

## Primera partida

1. Abre la vista previa directa de Carrera 2.0. En la copia local, desde la raíz del repositorio, ejecuta `python3 -m http.server 8091 --bind 127.0.0.1` y abre [Carrera](http://127.0.0.1:8091/carrera.html).
2. Elige **Normal** o **Exprés** debajo del estilo de juego. En **Personalizar** puedes elegir los inicios y la pierna hábil del futbolista. Prueba el código `TOPO2` para repetir el sorteo inicial.
3. Elige cantera, abre el mensaje de tu familia y revisa **Finanzas** antes de acabar la temporada. Desde **Tienda** puedes hacer dos compras de temporada. Desde **Finanzas** puedes firmar un patrocinio y comprar equipo permanente. El altavoz se activa con un toque.
4. Juega el debut y consulta **Mundo** y **Museo** al terminar la temporada. Si llega una oferta, puedes pedir un 20 % más, con riesgo de perderla.
5. Recarga la página y comprueba que sigues en el mismo punto. **Mi ficha** permite empezar de cero con confirmación. El navegador conserva una sola carrera de prueba por origen.

## Ritmos de partida

| | Normal · unos 10 minutos | Exprés · unos 5 minutos |
| --- | --- | --- |
| Pretemporada | Al debutar y cada dos años | Al debutar y cada cuatro años |
| Temporadas de club | Alternan un plan con una jugada y una decisión con dos jugadas. Se reserva tiempo en año de Mundial si el futbolista está en la selección. | De cada cuatro temporadas, tres tienen una jugada y una gira en torno a una decisión. El orden cambia con el código de partida. |
| Jugadas | El jugador elige la técnica. | La liga arranca con una técnica sugerida. Para cambiarla, pulsa **Elegir otra jugada** antes de actuar. |
| Mercado | Negociación con opción de contraoferta. | El botón **Firmar con** muestra las condiciones y confirma el fichaje en un toque. |
| Cierre | En años con dos jugadas, el último resultado se integra en el resumen. | Se agrupan el resultado y las estadísticas. La fase inicial de selecciones se simula directamente. |

El debut y las eliminatorias decisivas conservan sus controles. Los contratos pendientes, los regresos de cesión y las peticiones de salida se atienden en ambos ritmos. No hay un límite de tiempo para decidir. Cada año conserva su simulación de liga, evolución, ingresos y trofeos. Las historias y eventos principales no se repiten en la misma carrera nueva.

Las partidas de la beta anterior conservan el modo, la temporada en curso y las decisiones guardadas. La siguiente temporada ya utiliza el calendario nuevo. Para elegir otro ritmo, crea una nueva carrera. La clave interna de Normal sigue siendo `intensa`.

### Cómo estimamos la duración

El modelo de `qa/carrera2.js` suma tiempos de referencia a los pasos que recorre cada partida. Cuenta 20 segundos para crear el perfil y elegir cantera, 6 para pretemporada, 5 para eventos, 4 por pantalla de mercado, 3 para elegir técnica, entre 4 y 7 para jugar, 4 por resumen y 2 por pantalla breve o lanzamiento de penales. La estimación excluye visitas opcionales a la tienda, redes, museo o ficha. Las esperas de la prueba automática se aceleran. Las cifras no son mediciones de jugadores reales.



Se completaron 104 carreras en Chromium (52 por modalidad, 1.929 temporadas). Las medianas estimadas fueron 9 min 50 s en Normal y 5 min 07 s en Exprés, redondeadas al segundo. Los extremos fueron de 8 min 24 s a 14 min 27 s y de 4 min 16 s a 8 min 23 s, respectivamente. Reproducir con `python3 qa/carrera2.py 104`. También se comprobó la reanudación en mitad del debut desde `ccd5bee` en ambos ritmos.

## Segunda ronda de pruebas (anterior al cambio de ritmo)

| Cambio | Cómo comprobarlo |
| --- | --- |
| Camisetas · `7dbf2c9` | Cambia el nombre y el dorsal. Al crear el perfil, la animación termina con el apellido elegido y aparece el récord, si existe. Con movimiento reducido se omite el barrido. |
| Planes e historias · `78fb921` | Seis recomendaciones rotan cada año en ambos ritmos. Abre **Ver los 30 planes** para acceder a todos. En Intensa se intercala una de 16 historias nuevas entre jugadas. |
| Tienda · `2f8338a` | Hay 15 artículos y experiencias de temporada. Prueba una fiesta y un plan de nutrición. Se cobran 13.000 € en total y, si hay margen en los atributos, se ganan 9 de ánimo y 1 de forma. Las compras permanentes van aparte. |
| Fútbol real · `a3066fa` | Se alternan local y visitante y se agota la lista de rivales antes de volver a sortear. Los clásicos tienen nombre según el cruce. En **Mundo** hay 16 datos históricos rotatorios. El archivo es local, sin resultados en directo. |
| Remates · `41ad125` | Las cuatro posiciones tienen seis escenarios cada una. Un defensa puede cabecear, rematar o asistir a balón parado. En Exprés el ataque y la defensa alternan por temporada. Un portero también puede salir por alto o lanzar un contragolpe. |

La nueva tanda de 100 carreras registró 2.658 partidos de liga ordinarios y 194 clásicos, contando solo los momentos jugables de liga. Se comprobó en cada temporada intensa que los defensas tuvieran una ocasión ofensiva. Los rivales adicionales completan los calendarios sin cambiar las opciones de cantera. Los nombres de estadios se muestran cuando están disponibles.

Con el mismo servidor de pruebas se puede ejecutar `python3 qa/carrera-variedad.py`. Esta comprobación independiente recorrió los 30 planes, las 32 respuestas de las historias nuevas y cinco partidos con cada uno de los 117 clubes. También verificó el récord, la tienda, el marcador y los goles en remates de cabeza, tiros potentes y rebotes dentro y fuera del arco. La versión inicial de estas pruebas está en `6f4dee1`.

## Cambios que se pueden revisar

| Fase y commit | Qué probar | Decisión |
| --- | --- | --- |
| Portada y ficha · `46d6c6e` | Cambiar nombre, dorsal y posición, comprobar la camiseta en móvil y elegir club. | Pendiente |
| Vida · `9e0bade` | Responder y publicar una vez, recargar y ver la reacción a una polémica al año siguiente. | Pendiente |
| Partidos · `32a305c` | Probar pase sin marca, regate, falta de dos toques, cierre defensivo, portero y tanda. Verificar el marcador y activar el sonido. | Pendiente |
| Mundo · `ac043ff` | Comparar nota, goles y media con el rival y los otros once jugadores simulados. Revisar rumores y ofertas confirmadas. | Pendiente |
| Finanzas · `e8e7f31` | Contrastar sueldo y prima, firmar una campaña, negociar un traspaso y comprobar ingresos al cierre. | Pendiente |
| Legado · `a18c967` | Seguir retos, personalidad, registros, memorias, trofeos y despedida. | Pendiente |
| Regresión · `e6f0879` | Revisar el diseño estrecho, las faltas y la advertencia si el navegador bloquea el guardado. | Pendiente |

## Pruebas y límites

- En Chromium con Playwright se completaron 100 carreras hasta el retiro, con 1.870 temporadas. La simulación cubre las cuatro posiciones y ambos ritmos. Se aceleran las esperas y se alternan decisiones. Sirve para localizar bloqueos y estados inválidos. La dificultad y el ritmo requieren partidas humanas.
- Se probó una partida de la versión estable y se compararon la cantera, la media, el potencial y la cola de eventos iniciales con el mismo código. La versión de prueba pudo continuar sin cambiar el contenido del guardado estable. Las temporadas posteriores pueden divergir por las reglas añadidas.
- Otras comprobaciones incluyeron mensajes, redes, compras, prima, asistencia, recarga en pleno penal, falta con dos pulsaciones, contrato, audio y almacenamiento bloqueado. Se revisó el diseño en ventanas de 320, 390 y 1300 píxeles. Quedan pendientes Safari, Firefox y dispositivos físicos.
- Para repetir las pruebas, usa una copia del repositorio que incluya el commit de base y el servidor indicado arriba. Con Python, Playwright y Chromium instalados ejecuta `python3 qa/carrera2.py 100`. Para una comprobación rápida usa `python3 qa/carrera2.py 8`. Las pruebas crean un perfil efímero.
- Los mensajes, las redes, los jugadores de la generación, el dinero y la prensa se simulan en el navegador. Los partidos se juegan por momentos clave. El marcador muestra la situación de la jugada y las eliminatorias decisivas. El código reproduce el sorteo y no transfiere una partida.

## Notas de integración para Claude

`carrera.html` conserva el motor, la cola de pasos y la simulación de temporadas. Carga `carrera/interfaz.js` para los paneles y los módulos de portada, vida, fútbol, remates, partido, mundo, ritmo, temporada, finanzas y legado. Los datos nuevos se conservan en `S.life`. En esta rama la clave de partida es `topo2:car2-pruebas` y el récord usa `topo2:car2-pruebas-best`. Si existe un guardado estable en **el mismo origen** y aún no existe una beta, se toma una copia al iniciar. No hay sincronización entre dispositivos o dominios.

La camiseta se dibuja en SVG y usa el estadio de la introducción de Topo como fondo. Las fuentes se sirven localmente desde `carrera/`, con las licencias de Archivo y Barlow Condensed. Mantener el directorio junto al HTML. El orden de los commits refleja las dependencias. Para retirar una fase, revisar sus llamadas desde el motor y los módulos posteriores, y repetir la batería de pruebas. Antes de publicar hay que decidir qué mejoras se aceptan y cómo tratar los guardados. Esperar la aprobación de Hecgoat para integrar en `main` o publicar.

## Práctica libre de Carrera

Desde la creación del jugador o desde **Mi ficha**, pulsa **Practicar jugadas**. También puedes entrar por [Ataque combinado](../carrera.html?entreno=ataque). Toca el carril donde llega el balón, el hueco entre los defensores y el carril libre frente al portero. Los nueve ejercicios usan los controles de los partidos. Cada intento se inicia con una partida temporal y no concede dinero, experiencia ni récords.

Para verificar los nueve ejercicios y comparar el guardado antes y después, ejecuta `python3 qa/carrera-entreno.py` con el servidor local en el puerto 8091.

## Presentación y tiro al palo

- Para ver la portada sin reiniciar la partida, abre `carrera.html?presentacion=1`. Puedes cambiar el nombre, el dorsal, la posición y el estilo. Si hay una carrera guardada, el botón de continuar vuelve a ella. Empezar otra requiere confirmar la sustitución.
- En `carrera.html?entreno=palo`, la mira recorre la portería hasta pasar el poste derecho. Un tiro centrado termina en parada, la zona verde da gol y la dorada da palo y gol. Al tocar el borde exterior, la pelota rebota fuera. Más a la derecha, el tiro se va desviado.
- La portada del menú y la presentación usan `carrera/camiseta.js` y `carrera/camiseta.css`. Para comprobar los cinco desenlaces con sus marcadores, ejecuta `python3 qa/carrera-variedad.py`.
