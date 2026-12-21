# Topo · Pruebas de conectividad y modos

Rama `pruebas-modos`, basada en `8164494` de `main`. Pendiente de aprobación. Sin cambios de reglas en Firebase ni publicación en GitHub Pages. La prueba excluye Carrera.

## Qué se corrigió

- **Topo.** Reprodujimos con tres jugadores un rechazo al empezar la partida. Las reglas de Firestore del repositorio no admiten el campo `all` que enviaba la web. Eliminamos ese campo del envío. Doble topo ahora exige seis participantes. Es posible corregir una respuesta inválida en la última oportunidad. Se muestran las desconexiones y se puede copiar el código.
- **Salas.** Topo, Muerte súbita y Precio XI usan el nuevo archivo `salas.js`. Debe acompañar a las dos páginas al publicar. La creación comprueba ambos tipos de sala en una transacción. Al enviar un voto, elección o puja, se valida la ronda y se evita un segundo envío. Esto añade lecturas en Firestore. Si la carga inicial falla, se puede reintentar. Cuando vuelve la red se actualiza la presencia. Si falla una suscripción, se ofrece volver a entrar.
- **Muerte súbita.** Referencia de Futlie tomada de `CAMBIOS.md`. Cada participante tiene una condición y elige en secreto. Cada acierto vale un punto. El filtro ahora se aplica a las condiciones, los nombres válidos y los rivales virtuales. Se garantiza al menos una combinación doble. El marcador no adelanta puntos en pantalla. Quien llega tarde espera a la siguiente ronda. Se conserva el reloj al recargar en el mismo navegador. La meta es 3, 5 o 10 y el desempate llega hasta la ronda 12 por compatibilidad. Al cerrar la ronda se destacan los mejores y se muestra una cuenta atrás. En línea se necesitan dos jugadores para empezar. La práctica funciona con tres rivales virtuales.
- **Precio XI.** El anfitrión espera la lista de participantes antes de resolver una ronda. Los cambios en las ofertas actualizan el contador sin reconstruir el formulario donde alguien escribe. Se conserva el código al pausar. Una ronda sin fichaje se identifica en el historial.
- **Adivina.** El reto diario se guarda por nombre además de por índice. Una partida del día anterior ya no puede sobrescribir la de hoy. En el modo por turnos se evitan futbolistas repetidos y se comparte puesto si coinciden puntos y preguntas. La previsión de puntos incluye el coste del siguiente intento.

## Resultados de esta revisión

| Prueba | Alcance | Resultado |
| --- | --- | --- |
| Topo en varios navegadores | Clásico con 3 y 4, doble con 6, eliminación con 5. Votación, entrada tardía, relevo y marcadores | Correcto |
| Firestore local | Se reprodujo el rechazo al empezar Topo antes del cambio. Después se completó la ronda, se desconectó al anfitrión durante más de 30 segundos y se volvió a jugar con el sustituto | Correcto |
| Muerte súbita | 1.260 rondas generadas, grupos de 2 a 8 y tres filtros. Partidas con 3 y 4, empate, práctica y vuelta tras desconexión | Correcto |
| Precio XI | 700 simulaciones con 35.774 rondas y 208.849 pujas. Sesiones en varios navegadores con 2, 3 y 4 participantes y en un solo dispositivo simulado con 2, 4 y 6 | Correcto |
| Adivina | 47 preguntas, 1.257 nombres y pruebas de reto diario, recarga, libre y amigos | Correcto |
| Carga inicial | Se bloqueó la descarga del SDK y se reintentó en los tres modos con salas | Correcto |

## Validación

Con Node desde la raíz, ejecutar cada prueba por separado.

```sh
node qa/test-salas.cjs
node qa/test-subita.cjs
node qa/test-standalone.cjs
node qa/test-adivina.cjs
node qa/test-conocidos.cjs
```

Con Python, Playwright y Chrome o Chromium, iniciar `python3 -m http.server 8091 --bind 127.0.0.1`. En otra terminal ejecutar `sh qa/sala/correr.sh` y `python3 qa/sala/t_xi_local.py`. Las pruebas de salas interceptan Firebase. Las páginas del juego abiertas manualmente usan la configuración real si no se intercepta el SDK.

### Prueba de las reglas locales

Se usó el emulador de Firestore 1.19.8 con Java 21 y el SDK web 10.12.2. Guardar los dos archivos del SDK en una carpeta de pruebas y mantener el servidor web anterior en marcha.

```sh
export FIREBASE_SDK="$(mktemp -d)"
for part in app firestore; do
  curl -fLsS "https://www.gstatic.com/firebasejs/10.12.2/firebase-$part-compat.js" -o "$FIREBASE_SDK/$part.js"
done
curl -fLsS https://storage.googleapis.com/firebase-preview-drop/emulator/cloud-firestore-emulator-v1.19.8.jar -o "$FIREBASE_SDK/fs.jar"
java -jar "$FIREBASE_SDK/fs.jar" --host 127.0.0.1 --port 8787 --rules firestore.rules --project_id demo-topo &
emulator=$!
# Esperar al mensaje de inicio del emulador.
python3 qa/sala/t_red.py
kill "$emulator"
```

Esta prueba usa contextos de navegador separados, el transporte de Firestore y usuarios simulados. Cubre la votación, la última oportunidad, el relevo del anfitrión tras un corte sostenido y su regreso. En Muerte súbita cubre filtros, puntuación oculta, desconexión y reenvío, recarga, salida del anfitrión y empate. También comprueba las pujas en Precio XI y los tres formatos de Adivina.

## Antes de aprobar

- Verificar en teléfonos físicos con dos redes distintas y con las reglas del entorno de destino. El emulador no acredita la versión desplegada, el acceso anónimo en producción ni el comportamiento de iOS en segundo plano.
- Al perder la conexión, esperar a que vuelva y reenviar si la ronda sigue abierta. Una elección caducada no se traslada a la siguiente.
- La ocultación de elecciones y resultados es visual. La arquitectura actual comparte los documentos de los jugadores con los miembros de la sala. Las transacciones del cliente no sustituyen a un servidor que arbitre las partidas.
- Si se aprueban los cambios, integrar los archivos de juego junto con `salas.js`. Si se descartan, dejar la rama fuera de `main` y `gh-pages`.
