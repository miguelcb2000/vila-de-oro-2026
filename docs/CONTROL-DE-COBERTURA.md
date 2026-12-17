# Control de cobertura y precisión del vídeo

Usa este control junto a la [guía del partido](GUIA-NUEVO-PARTIDO.md). Los porcentajes son indicadores de cobertura, no certificados de que todos los datos sean correctos. Una web puede estar lista aun cuando la cámara no permita afirmar una métrica concreta; esa métrica debe quedar incompleta o no publicarse como exacta.

## 1. Prueba el método antes de procesarlo todo

- Elige por lo menos tres ventanas cortas que incluyan una jugada normal, un relevo y una oclusión o cambio de cámara. Que dos revisiones independientes marquen reloj, identidad, desenlace y posición sin ver la salida de la otra. Incluye varios periodos si las condiciones cambian.
- Compara desacuerdos de identidad y tipo, error de sincronización, fases de posesión y error de posición. Revisa los casos con el clip completo y ajusta diccionario, pistas de identidad, orientación o calibración antes de escalar. Guarda la versión del criterio, los ejemplos y los límites alcanzables en ese vídeo.
- Si se usa detección o seguimiento automático, no da por validado ningún resultado. Comprueba especialmente cambios de identidad tras un cruce, jugadores fuera de campo, sustituciones, posesiones disputadas, balón aéreo u oculto y generación de duplicados entre cámaras.

## 2. Ningún tramo se da por hecho

Lleva un inventario con `partido_id`, archivo, cámara, inicio y fin en la grabación, inicio y fin en el partido, intervalo visible, parte, fase y estado de revisión. Fases: juego, pausa, interrupción o sin imagen. Estado: pendiente, revisado, no observable o por resolver.

- Divide todo el reloj en ventanas consecutivas por parte, con solape de revisión en los bordes. Los huecos en la grabación se registran con motivo; las cámaras simultáneas cuentan una sola vez en la cobertura temporal.
- Antes de cerrar, verifica que el **100 % del reloj esperado está clasificado**. Registra por separado qué porcentaje del tiempo de juego tiene imagen y qué porcentaje está revisado. Un hueco declarado cuenta para la clasificación del reloj, no como tiempo analizado.
- Los recortes sirven para revisar y para la web. **No sustituyen** una pasada por todas las grabaciones. Cada corrección incluye el ID, la fuente, el intervalo y el cambio (antes/después). No reabras decisiones ya confirmadas salvo que aparezca nueva evidencia.

## 3. Contrato mínimo de un registro

| Fichero de trabajo | Una fila por | Campos mínimos |
|---|---|---|
| Inventario de vídeo | Tramo por cámara | `partido_id`, `video_id`, cámara, parte, reloj de vídeo y de partido, tipo de tramo, estado, desfase y evidencia de sincronización. |
| Diario de eventos | Acción | `evento_id`, intervalo, parte, tipo, equipo, actor y destinatario u oponente cuando apliquen, resultado, referencia de vídeo, posesión antes/después, campos pendientes y motivo. Gol, tiro previo, asistencia y rebote se vinculan por ID, sin duplicar la acción. |
| Rastro de posiciones | Jugador o balón por instante | `evento_id` o tramo, tiempo, `entidad_id`, equipo o posesión, cámara, `x`/`y`, sistema de coordenadas, orientación, tipo de posición, evidencia y error medido cuando exista. Guarda un intervalo si se pierde de vista o sale de cámara. |
| Turnos y posesión | Intervalo | Parte, inicio, fin, jugador y rol o equipo en posesión, fuente y estado. Distingue inferioridad, pausa o hueco real de un error en la alineación. |
| Historial de revisión | Duda o corrección material | ID afectado, campo, valor anterior y nuevo, intervalo con evidencia, decisión y versión vigente. |

Distingue por campo `observado`, `confirmado`, `estimado`, `no_observable` y `no_aplica`. Una estimación describe el método y conserva un motivo o margen. Usa `null` cuando el dato se desconoce, no cero. No atribuyas a un jugador por descarte si no hay evidencia suficiente; sí registra la acción, el equipo y lo que se pudo verificar.

En coordenadas, conserva el plano, la orientación y el error de calibración por toma. Si no se puede sostener una homografía, baja la resolución a zona y decláralo; no se convierte un sector en un punto exacto. No uses metros sin dimensiones verificadas. No prolongues un rastro por oclusión larga ni dibujes un destino inventado. Indica la cadencia real del seguimiento; no lo llames fotograma a fotograma si solo se etiquetaron muestras.

## 4. Puertas de calidad antes de publicar

1. **Cuadre obligatorio.** ID únicos; reloj válido y orientaciones coherentes. Marcador por partes y total iguales al registro de goles; pases intentados desglosados por desenlace; tiros a puerta separados de bloqueos, fuera o palo; paradas ordinarias conciliadas con tiros y goles; duelos decididos con ganador y perdedor válidos. Sumatorios de campo, portería y banquillo coherentes con el reloj de referencia, sin solapes por jugador.
2. **Cobertura por campo.** Por tipo de acción y por parte, informa: total aplicable, observado, confirmado, estimado, no observable y por resolver. Desglosa al menos actor, receptor, desenlace, origen, destino y ambos extremos juntos. Ejemplo: «120 pases; 112 con actor identificado; 78 con ambos extremos; de esos 78, 24 estimados». Publica por separado la cobertura temporal de las posiciones y la frecuencia de muestreo.
3. **Prueba ciega en ambas direcciones.** Un segundo revisor busca acciones **en el vídeo sin la lista** para detectar omisiones y contrasta una muestra de acciones **del diario al vídeo** para detectar falsos positivos o atribuciones incorrectas. Reparte ventanas por archivo, parte y calidad de imagen; añade todos los casos que cambian marcador o premios y los relevos dudosos que afectan mucho al tiempo. Registra el alcance de la muestra y no extrapoles precisión al partido entero.
4. **Regresión de publicación.** Genera perfiles, mapas, clasificaciones, notas y CSV desde la misma versión. Comprueba enlaces por ID, porcentajes y denominadores, y abre las reproducciones del catálogo sin ZIP en un navegador de móvil y escritorio. Valida aparte el ZIP opcional. Si las métricas no cuadran, no actualices los premios hasta resolver la diferencia o explicitar que son provisionales.

Entrega junto al conjunto de datos un resumen de cobertura, la versión, las incidencias abiertas y dónde encontrar las evidencias privadas. No prometas «todos los datos exactos» si el material no los permite.
