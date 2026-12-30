#!/bin/sh
# Prueba las salas con varios celulares a la vez (Chrome + Playwright, Firebase simulado).
# Uso: desde la carpeta del proyecto: python3 -m http.server 8091 &  y luego  sh qa/sala/correr.sh
cd "$(dirname "$0")"
python3 t_hub.py && python3 t_topo.py && python3 t_nombres.py && python3 t_ms.py && python3 t_xi.py && python3 t_bots.py && python3 t_drag.py && echo "Salas: todo OK"
