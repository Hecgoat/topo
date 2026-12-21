# Pruebas de Carrera

La rama `pruebas-carrera` contiene una copia de Topo. Los cambios jugables se hacen en los archivos habituales de esta rama, incluido `carrera.html`. Esta carpeta guarda el registro de cada prueba.

**Estado inicial** · Misma versión jugable que en `main`. Aún no hay mejoras pendientes de decisión.

## Cómo probar una actualización

1. Partir de la versión estable y guardar cada mejora en un commit separado. Anotar aquí su objetivo, el cambio visible y los pasos para reproducirlo.
2. Abrir la vista previa de la rama en un origen distinto al de la versión publicada. En local, desde la raíz de la copia de pruebas, ejecutar `python3 -m http.server 8091 --bind 127.0.0.1` y abrir [Carrera](http://127.0.0.1:8091/carrera.html). Reservar ese puerto para las pruebas. Otra carpeta en el mismo dominio puede compartir las partidas guardadas.
3. Probar en móvil, iniciar una carrera, avanzar una temporada, recargar y continuar. Comparar con la versión estable usando el mismo código de partida y las mismas decisiones. Registrar los errores y las pruebas realizadas.
4. Esperar la decisión de Hecgoat. Si se aprueba, integrar solo los cambios elegidos en `main` y comprobarlos antes de publicar. Si se descarta, revertir el cambio en la rama de pruebas. Mantener `gh-pages` fuera de las pruebas.

## Registro

| Mejora | Qué comprobar | Resultado | Decisión |
| --- | --- | --- | --- |
| Versión base | Punto de partida sin cambios jugables | Sin evaluar | Pendiente de la primera mejora |
