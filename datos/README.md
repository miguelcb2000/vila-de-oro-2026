# Datos del partido · La Pista

**13/12/2026 · Blanco 10–10 Negro.**

Los CSV se pueden abrir en una hoja de cálculo (UTF-8, separador «;», decimales con punto). El [JSON del partido](partido.json) incluye recuentos, datos por jugador, las tablas y la huella de cada fuente activa.

| Tabla | Contenido |
|---|---|
| [jugadores.csv](jugadores.csv) | Resumen por jugador: ataque, pase, defensa, duelos y portería. |
| [pases.csv](pases.csv) | Pasador, recepción, desenlace, dirección y sectores. |
| [remates.csv](remates.csv) | Resultado, equipo, tirador, asistente en los goles, portero y dirección de portería si consta. |
| [paradas.csv](paradas.csv) | Intervenciones, con las ordinarias separadas de las que iban fuera. |
| [defensa.csv](defensa.csv) | Recuperaciones, pérdidas, cortes y bloqueos. |
| [duelos.csv](duelos.csv) | Cruces individuales entre rivales; un ganador en blanco no cuenta como derrota. |
| [regates-conducciones.csv](regates-conducciones.csv) | Regates y conducciones anotados, con dibujo cuando hay evidencia. |
| [participacion.csv](participacion.csv) | Tiempo total en pista, campo sin portería, portería y banquillo. |
| [turnos-en-pista.csv](turnos-en-pista.csv) | Quintetos y portero por intervalo; segundos del reloj continuo del partido. |
| [posesion-estimada.csv](posesion-estimada.csv) | Reparto de tramos con control atribuido a uno de los equipos. |
| [cobertura-posicional.csv](cobertura-posicional.csv) | Cuántas acciones tienen cada dato espacial, por parte y en total. |

## Cómo interpretar las cifras

- Los tiempos en segundos corresponden al reloj continuo del partido (incluye pausas) o del fragmento de la columna grabacion. Parte 0 es el total.
- El pase jugable sin control cuenta para el acierto, no como pase completado ni como recepción. Las paradas sin tiro a puerta suman al total de paradas, no a tiros a puerta ni a su porcentaje de eficacia.
- Las asistencias por rechace se distinguen de las directas y suman al total de asistencias.
- Los sectores 0–8 son una rejilla de 3 × 3, de izquierda a derecha por filas, en la orientación de la fuente. Las coordenadas de dibujo se expresan en unidades del diagrama de 400 × 212: no son metros ni seguimiento continuo.
- Las estimaciones e inferencias se marcan. Un campo vacío en CSV (null en JSON) indica que no se publica ese valor, no que sea cero; 0 sí es un valor. Las posiciones y los tiempos por relevos no describen cada fotograma.
- Solo se incluyen los alias de las fichas. No se incluyen grabaciones, notas de revisión, credenciales ni datos de premios.

Instantánea reproducible: 72afa28b30068966 (módulos vigentes al generar esta carpeta).
