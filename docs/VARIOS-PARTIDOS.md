# La Pista con varios partidos

Propuesta para cuando se analice un segundo partido. No modifica ni migra Vila de Oro 2026.

## Navegación

- **Partidos:** listado con fecha, equipos y marcador. Cada encuentro conserva su ruta, su reloj, sus vídeos, mapas, premios y cartas. Mantén operativo el enlace existente a Vila de Oro.
- **Jugadores:** clasificación acumulada y ficha por jugador, con filtro «Todos los partidos» o un encuentro concreto. Empieza por esta vista y por el listado; no hace falta una nota de temporada el primer día.

## Datos e incorporación

Mantén un manifiesto de partidos con identificador estable, fecha, título, equipos IDs, marcador, ruta, versión del esquema, versión del dato y estado de cobertura. Añadir un encuentro consiste en generar su paquete independiente, validar sus registros y añadir una entrada al manifiesto. Nunca sobrescribas las tablas ni los clips del partido anterior. Evita rutas absolutas para que funcionen bajo la subcarpeta de GitHub Pages.

Usa un `jugador_id` estable entre encuentros, con alias, dorsal, posición y equipo en una tabla de participación por partido. No unas a dos personas solo porque compartan alias, ni abras otro identificador solo porque alguien cambie de equipo. Identifica eventos, clips y turnos con su `partido_id`. Si se corrige un encuentro, cambia su versión y regenera únicamente sus salidas y los agregados dependientes. Evita contar dos veces un vídeo o partido importado.

## Cómo acumular

| Métrica | Regla |
|---|---|
| Goles, asistencias y paradas | Suma los eventos compatibles conservando las distinciones (asistencia directa o por rechace, parada a puerta o toque sobre un balón que iba fuera). |
| Acierto de pases y paradas | Suma numeradores y denominadores, luego divide. Ejemplo: 9/10 y 1/2 dan 10/12 = 83,3 %, no la media simple de los dos porcentajes. Muestra el denominador y la cobertura si algún partido no registra esa métrica. |
| Volumen por tiempo | Muestra valores absolutos y una tasa por 60 minutos jugados. Para estadísticas de campo usa sus minutos reales en campo; para portería usa su tiempo en portería. No metas el banquillo en el denominador ni trates una cifra ausente como cero. |
| Posiciones y participación | Usa la misma convención de orientación y unidades. No mezcles mapas en metros con sectores. Distingue tiempo real, estimado y tramos sin cobertura. |
| Notas, MVP y cartas | Conserva las notas por partido. Se calibran frente a cada encuentro y no son una medida absoluta comparable. Si luego se crea una nota de temporada, calcula sobre datos compatibles acumulados, con elegibilidad, tamaño mínimo y fórmula publicados. |

**Quinteto de un partido: portería.** El mínimo de cada equipo es el menor entre el 20 % del partido y el 60 % del tiempo en portería de su portero más utilizado. Publica el porcentaje jugado y los tiros recibidos: cumplir el mínimo habilita para el puesto, pero no hace igual de fiable una nota con pocos tiros. En la edición actual, el porcentaje de paradas se ajusta hacia la media del partido con el peso de 8 tiros de referencia; esos tiros no se añaden al registro real. Si no hubo tiros a puerta, no calcules nota de portería. Las asistencias se acreditan al rol que ejercía el jugador en el momento de la acción.

Antes de publicar el acumulado, prueba al menos un jugador que cambie de equipo, dos que compartan alias, un partido duplicado y una métrica ausente. Los MVP de cada partido no se recalculan por añadir otro.
