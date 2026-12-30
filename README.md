# juego-tipo-pamplona-extreme

Juego de carreras para navegador (PC y móvil), en español. Chispa vende churros y Bombón, un toro goloso, la persigue de Madrid a Canarias. Personajes, dibujos y música son originales.

## Qué hay

| Carpeta | Contenido |
| --- | --- |
| `index.html` | Primera versión completa, «Pies, ¿para qué os quiero?»: 8 lugares, 32 niveles y «Sin frenos». Se abre tal cual en el navegador. |
| `fase2/` | «Carrerilla», la nueva versión con estética de postal bordada. De momento trae dos niveles: «Churros para llevar» y «Verbena a medianoche». |
| `direccion.md` | Decisiones de nombre, estética y momentos especiales. |
| `auditoria/` | Estado inicial del juego: resultados de los 32 niveles, rendimiento, contraste y sonido. |
| `pruebas/` | Comprobaciones automáticas. |

## Montar «Carrerilla»

```sh
python3 fase2/arma.py
```

Une `fase2/src/` y las tipografías en un solo archivo, `fase2/carrerilla.html`, que se abre sin servidor ni conexión.

`fase2/src/00_reglas.js` es copia literal de las reglas del juego original (física y generación de niveles) y no debe cambiar.

## Pruebas

Primero hay que montar el juego. Necesitan Node y Playwright con Chromium; `audio.js` usa además ffmpeg. Las capturas quedan en `pruebas/salida/`.

```sh
node pruebas/niveles.js                 # los 32 niveles, frente al estado inicial (solo Node)
node pruebas/varios.js                  # mando, teclas, giro de pantalla, pérdida de gráficos, guardado
node pruebas/pantallas.js pc,vert,apa   # capturas de todas las pantallas
node pruebas/momentos.js pc noche       # capturas de los momentos clave
node pruebas/contraste.js               # contraste en gris de obstáculos y personajes
node pruebas/audio.js                   # volumen y picos
node pruebas/rendimiento.js 2 4 vert    # nivel, freno de procesador, vertical
```

## Licencias

Las tipografías Molle y Jost se distribuyen con la SIL Open Font License; los textos están en `fase2/fonts/`.
