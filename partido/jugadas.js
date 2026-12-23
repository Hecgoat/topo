/* Jugadas del partido. n: nombre, d: descripción, p: acierto al simular, w: frecuencia, tag: especialidad, s: puesta en escena 3D.
   Coordenadas en metros: la portería está en z = 0 y x = 0 es el centro. Para añadir una jugada basta con otra línea. */
(function () {
  const j = (n, d, p, tag, s, w = 1) => ({n, desc: d, p, tag, s, w});
  const DEL = [
    j('Mano a mano', 'Te quedas solo y el portero sale a achicar.', .46, 'definicion', {hard: 0.15, mode: 'shoot', at: [1.5, 16], rush: 5.5, time: 4, foes: [[5, 20]]}, 1.4),
    j('Portero adelantado', 'El portero está lejos de su línea. Una vaselina suave lo supera.', .3, 'vaselina', {hard: 1.1, mode: 'shoot', at: [-3, 25], kz: 5.4, time: 4.5, foes: [[-7, 28]]}, .8),
    j('Penal a favor', 'Once metros. Todo el estadio te mira.', .74, 'penal', {mode: 'shoot', at: [0, 11], pen: 1}, .7),
    j('Tiro libre en la frontal', 'La barrera salta. Pásala por encima o búscale la curva.', .24, 'falta', {mode: 'shoot', at: [-5, 22], wall: 4}, 1),
    j('Falta lejana', 'Treinta metros y viento a favor. ¿Te atreves?', .14, 'falta', {hard: 0.55, mode: 'shoot', at: [3, 29], wall: 3}, .6),
    j('Centro desde la derecha', 'El extremo la pone tensa al área.', .36, 'cabeza', {hard: .6, mode: 'time', style: 'head', from: [26, 10], at: [1.2, 2.05, 8], T: 1.7, foes: [[3.4, 6]]}, 1.2),
    j('Córner al primer palo', 'Te anticipas al central en el primer palo.', .32, 'cabeza', {hard: 0.9, mode: 'time', style: 'head', from: [33, .8], at: [2.6, 2.1, 6], T: 1.75, foes: [[1.4, 5], [4.4, 7.5]]}, 1),
    j('Volea en el área', 'El balón baja con nieve. Pégale de lleno.', .25, 'volea', {mode: 'time', style: 'volley', from: [-22, 15], at: [-1, .75, 13], T: 1.9, foes: [[2, 8]]}, 1),
    j('Chilena', 'De espaldas al arco y con el balón a la altura justa.', .13, 'chilena', {mode: 'time', style: 'bici', from: [20, 9], at: [0, 1.7, 10], T: 1.9, foes: [[-2.6, 7]]}, .6),
    j('Rechace en el área chica', 'El portero la suelta. Tienes un segundo.', .5, 'definicion', {hard: 1.25, mode: 'shoot', at: [-2.4, 8], kx: -.9, kz: 1.8, time: 2.4, foes: [[1.6, 9.5], [-5, 6]]}, 1),
    j('Recorte y disparo', 'Te sacas al central de encima. Hay medio metro para pegarle.', .36, 'definicion', {mode: 'shoot', at: [-4.5, 15], time: 3.6, foes: [[-2.6, 17], [1.5, 8]]}, 1.1),
    j('Contraataque', 'Ganaste la espalda a todos. Corren detrás de ti.', .48, 'definicion', {hard: 0.1, mode: 'shoot', at: [-3, 17], rush: 2.6, time: 3.6, foes: [[-1, 24], [2, 23]]}, 1.2),
    j('Pared en la frontal', 'Tocas y te la devuelven de primera. Llega y define.', .4, 'definicion', {mode: 'time', style: 'first', from: [6, 19], at: [.6, .15, 14], T: 1.15, foes: [[3, 9]]}, 1.1),
    j('Rosca desde el costado', 'Perfil cambiado. Pide curva al palo largo.', .22, 'lejano', {mode: 'shoot', at: [12, 17], foes: [[7.4, 12.6]], time: 5}, 1),
    j('Sin ángulo', 'Casi en la línea de fondo. O al primer palo o nada.', .18, 'definicion', {hard: 1.25, mode: 'shoot', at: [8.5, 5.5], kx: 2.3, kz: 1, time: 3.2, foes: [[5, 9]]}, .8),
    j('Entre un bosque de piernas', 'El área está llena. Busca el hueco.', .27, 'definicion', {mode: 'shoot', at: [1, 13], foes: [[5.5, 14.5], [-.4, 7], [1.9, 5.6], [-3.4, 9]], time: 3.4}, 1),
    j('Pase de la muerte', 'Te la dejan atrás. Llega y pégale de primera.', .5, 'definicion', {hard: .5, mode: 'time', style: 'first', from: [13, 3], at: [.4, .2, 9], T: 1.05, foes: [[-1.8, 5]]}, 1),
    j('Disparo cruzado', 'Entras por la derecha. El palo largo está libre.', .34, 'definicion', {hard: 0.2, mode: 'shoot', at: [7, 13], time: 3.6, foes: [[9, 16]]}, 1.1)];
  const MED = [
    j('Pase filtrado', 'El delantero arranca entre los centrales.', .42, 'pase', {mode: 'pass', at: [0, 30], mates: [[-3, 21, .5, -4.4], [9, 22, -.4, -4]], foes: [[1, 25], [-1, 18], [5, 17]], finish: .66, time: 3.8}, 1.4),
    j('Cambio de orientación', 'El extremo del otro lado está solo.', .6, 'pase', {mode: 'pass', high: 1, at: [-14, 40], mates: [[19, 29, 0, -2.5], [2, 32, 0, -1.5]], foes: [[-9, 36], [4, 28], [12, 24]], time: 4.2, good: 'Cambias el juego y tu equipo ataca con ventaja.'}, 1),
    j('Disparo lejano', 'Nadie te sale. El portero está tapado.', .18, 'lejano', {mode: 'shoot', at: [-2, 26], foes: [[-5.5, 24], [1.4, 15]], time: 4.6}, 1.1),
    j('Llegada desde segunda línea', 'Apareces sin marca en el punto de penal.', .4, 'definicion', {mode: 'time', style: 'first', from: [-14, 5], at: [.3, .2, 12], T: 1.2, foes: [[2.4, 7]]}, 1),
    j('Falta al segundo palo', 'Ponla donde el central pueda cabecear.', .34, 'balonparado', {mode: 'pass', high: 1, at: [17, 27], mates: [[-7.5, 12, .3, -1.6], [0, 15.5, 0, -1.6]], foes: [[1, 7], [-2.5, 6.4], [6, 13]], finish: .56, time: 5}, 1),
    j('Tiro libre directo', 'Tu zona. Barrera de cuatro.', .23, 'falta', {mode: 'shoot', at: [4.5, 21], wall: 4}, 1),
    j('Primer toque hacia adelante', 'Recibes de espaldas y ya sabes dónde está el extremo.', .6, 'pase', {mode: 'pass', at: [2, 48], mates: [[-15, 36, 0, -4], [8, 38, 0, -2]], foes: [[7, 52], [9, 32], [-20, 27]], time: 3.4, good: 'Rompes la presión con un toque.'}, 1.1),
    j('Robo en el medio', 'El rival busca un pase en corto. Adelántate.', .6, 'robo', {mode: 'block', at: [0, 45], from: [3, 55], foes: [[-6, 43]]}, 1.1),
    j('Cortar el contraataque', 'Pierden la pelota y el rival lanza a la contra.', .6, 'robo', {mode: 'block', at: [2, 36], from: [-2, 46], foes: [[-8, 34], [9, 35]]}, 1),
    j('Córner al área', 'Cinco compañeros atacan el balón. Elige a uno.', .32, 'balonparado', {mode: 'pass', high: 1, at: [33, .8], mates: [[2, 9, .3, -1.8], [-3, 10, .4, -2.4], [6, 11, -.5, -2.6]], foes: [[1, 5.5], [-2, 6.5], [4.5, 7]], finish: .5, time: 5}, 1),
    j('Pase entre líneas', 'Tres rivales cierran. Hay un hueco.', .5, 'pase', {mode: 'pass', at: [3, 40], mates: [[-2, 28, 0, -1.2], [11, 30, 0, -3]], foes: [[2, 34], [-5, 33], [7, 32], [0, 24]], time: 3.4, good: 'Rompes dos líneas con un solo pase.'}, 1),
    j('Volea desde la frontal', 'La despejan mal y te cae en el aire.', .16, 'volea', {mode: 'time', style: 'volley', from: [3, 6], at: [-1, .8, 19], T: 1.7, foes: [[1.2, 12]]}, 1),
    j('Penal a favor', 'El capitán te da el balón.', .74, 'penal', {mode: 'shoot', at: [0, 11], pen: 1}, .5),
    j('Remate al borde del área', 'Llegas con el balón controlado y nadie te tapa.', .26, 'lejano', {mode: 'shoot', at: [4, 20], time: 4, foes: [[8, 21], [0, 13]]}, 1),
    j('Último pase de la contra', 'Tres contra dos. Decide rápido.', .46, 'pase', {mode: 'pass', at: [0, 32], mates: [[-10, 30, .6, -5], [10, 31, -.6, -5]], foes: [[-2, 25], [3, 24]], finish: .72, time: 3}, 1),
    j('Falta lejana', 'Muy lejos para muchos. ¿Para ti?', .13, 'falta', {hard: .45, mode: 'shoot', at: [-6, 26], wall: 3}, .6)];
  const DEF = [
    j('Duelo en la banda', 'El extremo quiere meterla al área. Tápale el centro.', .66, 'robo', {mode: 'block', at: [9, 14], from: [15, 23], foes: [[1, 13]]}, 1.3),
    j('Último hombre', 'Si la pelota pasa, tu portero está vendido.', .56, 'bloqueo', {mode: 'block', shot: 1, at: [-1, 15], from: [0, 24]}, .9),
    j('Despeje de cabeza', 'Balón largo a la espalda. Mídelo bien.', .74, 'cabeza', {mode: 'time', clear: 1, style: 'head', from: [6, 48], at: [1, 2.1, 14], T: 2.1, foes: [[2.6, 17]]}, 1.2),
    j('Centro lateral al área', 'El rival la cuelga desde la banda.', .7, 'cabeza', {mode: 'time', clear: 1, style: 'head', from: [27, 20], at: [0, 2.05, 8], T: 1.8, foes: [[25, 21], [1.8, 10]]}, 1),
    j('Cortar el pase atrás', 'Llegan a la línea de fondo y buscan el punto de penal.', .68, 'robo', {mode: 'block', at: [2, 8], from: [10, 17], foes: [[-3, 15]]}, 1.1),
    j('Bloquear el disparo', 'Se perfila en la frontal. Pon el cuerpo.', .64, 'bloqueo', {mode: 'block', shot: 1, at: [0, 11], from: [-1, 21], foes: [[7, 18]]}, 1.2),
    j('Salida de balón', 'Te presionan dos. Encuentra al libre.', .74, 'pase', {mode: 'pass', up: 1, at: [-6, 14], mates: [[-17, 24, 0, 1.5], [3, 27, 0, 1], [13, 19, 0, 1]], foes: [[-3, 21], [-11, 25], [6, 25]], time: 3.4, good: 'Sales limpio y tu equipo respira.'}, 1.2),
    j('Cabezazo en córner a favor', 'Subes a rematar. Eres el más alto.', .3, 'cabeza', {hard: .5, mode: 'time', style: 'head', from: [-33, .8], at: [-.6, 2.2, 7.5], T: 1.8, foes: [[-2.4, 6.4], [1.4, 6]]}, 1),
    j('Subida por la banda', 'Llegas a la línea de fondo. Pon el centro.', .34, 'pase', {mode: 'pass', high: 1, at: [24, 10], mates: [[1, 12, -.3, -2.4], [-6, 13, .3, -3]], foes: [[2, 8], [-2, 7.5], [19, 9]], finish: .5, time: 3.8}, 1),
    j('Dos contra uno en contra', 'Vienen dos y estás solo. Lee el pase.', .5, 'robo', {mode: 'block', at: [0, 15], from: [4, 25], foes: [[-6, 22]]}, 1),
    j('Pase que rompe líneas', 'Te dejan levantar la cabeza. Busca al mediapunta.', .6, 'pase', {mode: 'pass', up: 1, at: [4, 24], mates: [[-3, 40, 0, .8], [15, 36, 0, 1.5]], foes: [[1, 31], [-6, 37], [9, 34]], time: 3.8, good: 'Un pase y media defensa rival queda atrás.'}, .9),
    j('Pase largo al extremo', 'Lo ves arrancar. Cuarenta metros.', .4, 'pase', {mode: 'pass', up: 1, high: 1, at: [3, 20], mates: [[-20, 46, 0, 3.5], [16, 40, 0, 2.5]], foes: [[6, 27], [-13, 50], [12, 47]], time: 4.4, good: 'La baja con el pecho y encara. Pase de lujo.'}, 1),
    j('Tapar el tiro en el área', 'Queda muerta y el delantero arma la pierna.', .58, 'bloqueo', {mode: 'block', shot: 1, at: [-1, 6.5], from: [1, 14.5], foes: [[-6, 12]]}, 1),
    j('Falta lejana a favor', 'El técnico te deja probar tu cañón.', .12, 'falta', {mode: 'shoot', at: [2, 28], wall: 3}, .6)];
  const POR = [
    j('Mano a mano', 'El delantero viene solo. Aguanta.', .44, 'parada', {mode: 'gk', from: [1, 24], run: 1, stop: 10, v: 17, sx: [.7, 2.7], sy: [.3, 1.6]}, 1.3),
    j('Penal en contra', 'Míralo a los ojos y espera.', .27, 'penal', {mode: 'gk', pen: 1, from: [0, 11], v: 19, sx: [1.2, 3.1], sy: [.25, 1.9]}, .8),
    j('Disparo lejano', 'Pega seco desde treinta metros.', .72, 'parada', {mode: 'gk', from: [-4, 28], v: 27, sx: [1, 3.2], sy: [.4, 2.2]}, 1.2),
    j('Tiro libre en contra', 'La barrera te tapa y el balón hace curva.', .56, 'parada', {mode: 'gk', from: [5, 23], wall: 4, v: 23, curve: 9, sx: [1.6, 3.2], sy: [.8, 2.2]}, 1),
    j('Cabezazo a quemarropa', 'Centro y testarazo a seis metros.', .46, 'reflejos', {mode: 'gk', cross: [22, 12], from: [-1, 7.5], v: 13, sx: [.8, 2.8], sy: [.3, 1.9]}, 1.1),
    j('Doble parada', 'Sacas la primera, pero hay rechace.', .36, 'reflejos', {mode: 'gk', twice: 1, from: [3, 17], v: 21, sx: [.7, 2.4], sy: [.4, 1.7], foes: [[-3, 9]]}, .9),
    j('Rosca al palo largo', 'La abre y la cierra. Parece que se va fuera.', .5, 'parada', {mode: 'gk', from: [-12, 18], v: 20, curve: 12, sx: [1.8, 3.2], sy: [1, 2.2]}, 1),
    j('Disparo desviado', 'Un compañero la toca y cambia todo.', .38, 'reflejos', {mode: 'gk', deflect: 1, from: [2, 22], v: 21, sx: [.8, 2], sy: [.4, 1.4]}, .8),
    j('Volea desde la frontal', 'La engancha antes de que caiga.', .52, 'parada', {mode: 'gk', from: [0, 18], v: 25, sx: [.9, 3], sy: [.5, 2.2]}, 1),
    j('Pase de la muerte', 'Desborde, pase atrás y remate raso.', .44, 'reflejos', {mode: 'gk', cross: [-14, 4], from: [1, 10], low: 1, v: 18, sx: [.8, 2.8], sy: [.2, .7]}, 1),
    j('Remate a la escuadra', 'Va arriba, donde duele.', .4, 'parada', {mode: 'gk', from: [6, 20], v: 23, sx: [2.3, 3.2], sy: [1.8, 2.25]}, .8),
    j('Córner cerrado', 'Segundo palo, cabezazo picado.', .5, 'reflejos', {mode: 'gk', cross: [33, 1], from: [-3.4, 7], v: 13, sx: [.6, 2.4], sy: [.2, 1]}, 1),
    j('Saque largo a la contra', 'Tu delantero está solo. Lánzala ya.', .4, 'pase', {mode: 'pass', gk: 1, up: 1, high: 1, at: [0, 9], mates: [[-13, 41, 0, 3.5], [11, 38, 0, 3]], foes: [[3, 17], [-8, 46], [7, 45]], time: 4, good: 'Saque perfecto. Tu equipo monta la contra.'}, .9),
    j('Salida en corto', 'Presionan arriba. Juégala con calma.', .74, 'pase', {mode: 'pass', gk: 1, up: 1, at: [0, 7], mates: [[-13, 15, 0, .6], [12, 16, 0, .6], [2, 25, 0, 1]], foes: [[1, 14], [-7, 19], [8, 20]], time: 3.4, good: 'Superas la primera presión como un mediocampista más.'}, .9)];
  // Opciones de texto: las usa la simulación automática y los equipos sin 3D.
  const O = {
    shoot: p => [['Colocarla', 'goal', p, 'Precisión antes que potencia'], ['Pegarle fuerte', 'goal', p * .85, 'Sorprender al portero'], ['Ceder a un compañero', 'assist', p * .7, 'Buscar mejor ángulo']],
    time: p => [['Atacar el balón', 'goal', p, 'Con toda la fe'], ['Colocarla al palo largo', 'goal', p * .88, 'Lejos del portero'], ['Dejarla de cara', 'assist', p * .75, 'Crear ocasión para otro']],
    clear: p => [['Despejar de cabeza', 'defend', p, 'Atacar el balón'], ['Aguantar la marca', 'defend', p * .92, 'Que no gire'], ['Controlar y salir', 'play', p * .8, 'Mantener la posesión']],
    pass: (p, f) => [['Dar el pase', f ? 'assist' : 'play', p, 'Visión y tiempo'], ['Asegurar la posesión', 'play', .8, 'Sin riesgos'], ['Conducir y esperar', 'play', .66, 'Atraer al rival']],
    block: p => [['Cerrar la línea de pase', 'defend', p, 'Leer la jugada'], ['Salir al balón', 'defend', p * .85, 'Forzar el error'], ['Replegar', 'play', .74, 'Mantener el orden']],
    gk: p => [['Aguantar', 'save', p, 'Paciencia'], ['Salir a achicar', 'save', p * .94, 'Reducir espacio'], ['Volar al palo', 'save', p * .9, 'Reflejos']]};
  const all = {DEL, MED, DEF, POR};
  for (const k in all) all[k].forEach(x => { const m = x.s.clear ? 'clear' : x.s.mode; x.opts = O[m](x.p, x.s.finish).map(([n, kind, p, desc]) => ({n, kind, p, desc})); });
  window.JUGADAS = all;
  window.ESPECIALIDAD = {definicion: 'Definidor', vaselina: 'Rey de la vaselina', penal: 'Especialista en penales', falta: 'Especialista en faltas', cabeza: 'Dueño del aire', volea: 'Volea de oro', chilena: 'Acróbata', pase: 'Pase mágico', lejano: 'Cañonero', balonparado: 'Maestro del balón parado', robo: 'Ladrón de balones', bloqueo: 'Muro', parada: 'Manos seguras', reflejos: 'Reflejos felinos'};
})();
