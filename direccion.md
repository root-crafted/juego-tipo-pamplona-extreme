# Dirección de arte

## 1. Nombre: **Carrerilla**
Lema: **Corre, que se enfrían.**
Coger impulso, dos pasos rápidos de la danza española, una escala de octava y, como guiño, la carrera de una media.
Descartes: *Pespunte* (serio), *Matasellos* (no corre), *Que se enfrían* (queda de lema), *Sofocón* (cansa).
Comprobado: la búsqueda web no da ningún videojuego así; solo una tienda, «Deportes de Carrerilla» (Segovia). Falta mirar la OEPM y las tiendas de juegos.

## 2. Técnica: **postal bordada**
La postal turística de los 60 con el traje cosido en seda. El mundo es cartulina impresa y mate; lo que se juega está bordado y brilla. De noche, la postal se mira al trasluz.

Gana porque separa acción y fondo por materia, se reconoce al instante y convierte día y noche en dos objetos distintos. Probado en WebGL2 con imagen fija; falta medirlo en móvil.
- Azulejo: ocurrencia obvia; las juntas ensucian a velocidad.
- Hojalata: pide 3D.
- Taracea: marrón, seria.

Precedente: *Scarlet Deer Inn* (bordado medieval sobre fondos pintados). Prohibido: fondos pintados, tela, aire medieval.

## 3. Reglas de dibujo (u = píxel de juego)
- **Borde:** sin contorno. Agujeros de aguja: 3 u cada 4,6 u. Día: marrón al 55 %. Noche: luz `#FFC478`.
- **Hebra:** 1,35 u de ancho, separación 1,05. Extremidades: puntadas perpendiculares al eje. Cuerpos: 18-26 u siguiendo la forma. Cordón: a 35°.
- **Tonos:** tres por color (×0,93 ×1 ×1,06).
- **Atlas:** uno de color; otro con dirección (cos 2θ, sin 2θ), relieve y trasluz. El sombreador gira la dirección con cada pieza.
- **Brillo:** anisótropo, exponente 22, fuerza 0,62 de día y 0,8 de noche. Con hebras de menos de 2,5 píxeles reales, el relieve se apaga.
- **Fondo impreso:** degradado suave, trama de puntos a 15° cada 2,6 u (12 %), desregistro de 0,9 u, sombras diagonales; nunca en textos. La trama viaja con su capa.
- **Sombra:** desplazada 3-4 u contra la luz, borrosa, 42 %.
- **Día:** sol visible. **Noche:** luna fría, más ventanas y farolillos troquelados; solo ellos resplandecen. Máximo cuatro luces.
- **Planos:** cielo; perfil lejano a dos tintas; fachadas; velo claro u oscuro de 210 u sobre el suelo; acción bordada; margen de la postal como suelo, con pie impreso y bromas. Nada delante.
- **Gris:** mínimo 20 puntos L* entre acción y velo. Medido, día: velo 82, Bombón 25, falda 41, churro 61. Noche: velo 8, Bombón 45, falda 50, churro 86.
- **Destellos:** ninguna luz parpadea.

## 4. Paletas
**Madrid día.** Cielo `#3A9FB0`→`#F7E6C6`. Lejos `#B7CFCA`. Medio `#EEC3A0 #F3DCB4 #E9B79C`. Cerca `#A99F8C`. Suelo `#F8F0DE`, cenefa `#1C5A52`. Acción `#B51F2B #4C2517 #20417A #14564C`. Acento `#A8620F`. Texto `#2A1B14`.

**Madrid noche.** Cielo `#0A1424`→`#1B3A4C`. Lejos `#14273A`. Medio `#1C3342 #20303A #182B3C`. Cerca `#0C1824`. Suelo `#33424B`, cenefa `#2F7F72`. Acción `#D8403C #9C5C3A #6F97D2 #3D9C88`. Acento `#F0AE36`, trasluz `#FFD993`. Texto `#FBEFD6`.

**Resto** (cielo, fondo, cenefa, acento, noche):
- Valencia: `#7FC4B8 #DCE3B8 #2E6B3A #B84E0E #0D2230`
- La Mancha: `#8FB8C9 #EBD6A6 #7A4A1E #A33A22 #141B33`
- Sevilla: `#E9C9A0 #EFD3A0 #7E1F2B #1F5E55 #1C1420`
- Cádiz: `#6DB7C6 #F4EEDD #164A6B #B8432C #08203A`
- Asturias: `#AEBFBB #CAD8B4 #2A4B3C #96580F #10231F`
- Sierra Nevada: `#9CC0D6 #EEF2EE #3B3F63 #B3322B #0C1830`
- Canarias: `#8CC3C4 #DCC8B4 #3A2A2A #B53C16 #1D0F12`

## 5. Tipografías
Título: **Molle**, cursiva gruesa. Texto: **Jost** 600, mínimo 16 px. OFL, con tildes, ñ, ¿ y ¡ comprobados. Van incrustadas.

## 6. Personajes
**Chispa** (88 u, tres cabezas y pico). Silueta: bandeja plana, falda en campana, trenza al viento.
- Cabeza de 26 u, piel `#A8683F`, ojos redondos, moño alto y clavel. Pelo negro azulado `#1B2836`; de noche `#49657C`.
- Corpiño crema, falda carmín de 50 u con dos volantes, medias añil **con una carrera**.
- Trenza de 55 u en cordón, como un churro. Trenza, moño y bandeja no chocan.
- Agachada: 46 u, sentada sobre la falda, bandeja al frente.

**Bombón** (250×165 u).
- Cuerpo casi semiesférico, puntadas en círculo, espiral de glaseado en el costado, patas cortísimas.
- Cuello con cápsula de papel rizado, nueve pliegues. Cabeza de 70×76, hocico `#D49A7C`, lengua fuera, mirando la bandeja. Cuernos `#B98F4E` de día, `#F6E7C4` de noche.
- **Lleva un churro pinchado en un cuerno y no lo sabe.** Se entera en el final.

**Animación:** piezas rígidas que rotan; el brillo recorre la seda al girar. Trenza: cinco tramos con 0,08 s de retraso. Bombón se aplasta un 6 % por zancada; al frenar, la cápsula se abre como un acordeón. El polvo son hebras.

## 7. Objetos de Madrid
- Bajo: caja de sifones. Alto: organillo.
- Elevado: mantón tendido; flecos hasta 58 u.
- Zanja: la postal rota, borde de fibra blanca; de noche, luz detrás.
- Fila: botijos. Cae: maceta de geranios.
- Churros: lazo de cordón dorado.
- Tazas: crema con vapor de hilo; sin conseguir, solo sus agujeros.
- Monedas de aviso: latón con agujero central, 34 u; flecha arriba, abajo o maceta. Sustituyen al triángulo y al cartel.

## 8. Interfaz
- **Portada:** postal con «Carrerilla» bordado; Bombón se come la última *a*.
- **Progreso:** pespunte; la aguja es Chispa, el botón de chocolate, Bombón.
- **Botones:** sellos dentados con dibujo y palabra.
- **Mapa:** ocho postales de cuatro sellos; tres estrellas bordadas por sello: 96.
- **Transición:** la postal se voltea en 0,45 s. Detrás, matasellos con el resultado y nota de Chispa: «Mamá: me sigue un toro». Menos animación: fundido.

## 9. Música de Madrid
Organillo desafinado, guitarra, palmas y **máquina de coser como percusión**: dobla el ritmo cuando se acerca Bombón.
Sol mayor, 2/4, 132 ppm (s semicorchea, c corchea, n negra, · puntillo), un compás por línea:
```
re4 mi4 fa♯4 sol4 la4 si4 do5 re5 (s)
re5 c·, si4 s, sol4 n
mi5 c·, do5 s, la4 n
fa♯4 c, la4 c, re5 c, silencio c (responde el cencerro)
si4 c, si4 c, la♯4 c, si4 c
re5 n, sol4 n
la4 c, si4 c, do5 c, fa♯4 c
sol4 n, silencio n
```
El compás 1 es la carrerilla; suena en el doble salto. Noche: sol menor, 112 ppm, clarinete.

## 10. Decisiones
**Fase 2: adelante** (1 y 3).
**Momentos: aprobados los ocho**, para después, en este orden (número de la auditoría entre paréntesis):
1. **Tambores** (1): son tambores de bordar.
2. **Se apaga la feria** (4): cada salto enciende trasluz; los obstáculos nunca se apagan.
3. **Bombón echa una mano** (8): regla aprobada: ahí no puede atraparte; los obstáculos cuentan.
4. **Sube la marea** (5).
5. **Molino gigante** (3): sombra legible en gris.
6. **Relámpagos** (6): sin destellos; la luz sube en 0,6 s, máximo cada 3 s.
7. **Bola de nieve** (7): superable sin churros.
8. **Remolque** (2): repite ritmo; al final.
