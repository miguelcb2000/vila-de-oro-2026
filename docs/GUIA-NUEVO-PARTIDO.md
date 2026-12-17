# La Pista: preparar un partido nuevo

La interfaz de La Pista se puede reutilizar. Lo que hay que rehacer para cada partido es el análisis del vídeo, las correcciones y el paquete de clips. Primero prepara un conjunto de datos comprobable; después genera la web. No trabajes sobre el partido publicado de Vila de Oro 2026.

Antes de analizar, lee el [control de cobertura y precisión](CONTROL-DE-COBERTURA.md): incluye una prueba piloto, registros mínimos y comprobaciones de cierre. Para reunir varios encuentros sin sobrescribirlos, consulta [Partidos y estadísticas acumuladas](VARIOS-PARTIDOS.md).

## 1. Qué pedir antes de empezar

- **Vídeos originales y su orden.** Pide todos los archivos tal como salieron de la cámara, sin recortes ni compresión adicional. Si hubo varias cámaras, identifica cuáles grabaron a la vez. Anota cortes, lagunas, pausas, reinicios y pistas de audio útiles para sincronizar. Conserva los originales aparte.
- **Datos del partido.** Fecha, equipos y colores, alineaciones por partes, dorsales o señas para identificar a cada jugador, resultado, duración y cambios de lado. Pide los relevos y los turnos de portería que el organizador recuerde, sin tratarlos como minutajes exactos si son aproximados.
- **Pista y grabación.** Una cámara elevada, estable, con buena luz y el campo entero visible facilita mucho el seguimiento. Si ya hay vídeo, identifica qué zonas quedan fuera. Pide las dimensiones reales y una toma en la que se vean las líneas si se quieren distancias en metros.
- **Publicación.** Confirma qué alias, fotos, audio y clips se pueden compartir. Distingue lo que queda público de lo que solo sirve para revisión y respaldo. No publiques los vídeos originales, nombres privados, claves ni notas internas por defecto.

## 2. Qué reutilizar y dónde trabajar

El repositorio de GitHub Pages contiene la salida estática: `index.html`, `pista/`, `media/` y [`datos/`](../datos/README.md). Sirve de referencia visual y de formato. **No contiene el proyecto fuente completo, los originales ni todo el proceso de análisis.**

Para generar otro encuentro, abre una copia privada del proyecto fuente o restaura el respaldo Git `La-Pista-historial-actualizado.bundle` si ese es el más reciente. Comprueba qué versión se restauró y conserva Vila de Oro intacto. Prepara una carpeta o repositorio de publicación nuevo, con identificador propio. La web y el respaldo no sustituyen un archivo independiente de las grabaciones.

No copies al nuevo partido el marcador, los clubes, la plantilla, los premios, los retratos, las jugadas anime ni los índices de vídeo de Vila de Oro. Reutiliza el diseño y los contratos de datos, no los hechos del partido anterior.

## 3. Analizar **todo** el vídeo

1. **Inventario y reloj.** Registra archivo, duración, cámara y huella. Para cada tramo conserva el tiempo de la grabación, el del partido y la parte. Define si el reloj público incluye pausas y sé consistente. Una jugada filmada por dos cámaras es un solo evento, con dos referencias al vídeo.
2. **Identidad, relevos y posesión.** Haz una pasada completa para ubicar a cada jugador, separar campo, portería y banquillo, y anotar entradas, salidas, porteros y cambios de orientación. Revisa especialmente los finales y tramos con cambios frecuentes. No inventes un relevo periódico para rellenar un hueco. Distingue posesión del balón, disputa y balón parado, y explica qué se excluye del denominador.
3. **Diario de acciones.** Recorre cada tramo en orden aunque no produzca un clip público. Un ID estable por acción. Guarda parte, reloj, archivo, inicio y fin, equipo, actor, destinatario u oponente, desenlace, posesión anterior y posterior, y evidencia. Registra incertidumbre por campo si solo se duda, por ejemplo, del receptor. No dupliques una recuperación, un rebote o un duelo porque aparezca en más de una vista.
4. **Posiciones de jugadores y balón.** Conserva las posiciones visibles a lo largo de la jugada, antes y después de la acción principal. Anota, cuando la cámara lo permita, el pie de apoyo o punto de contacto con el suelo de cada jugador, el balón, la orientación, la presión, un apoyo o desmarque, la marca y la cobertura. Distingue el balón en el suelo del balón en el aire. Si se pierde de vista, marca el tramo y el motivo. La continuidad entre imágenes puede justificar una **estimación**, pero no una trayectoria exacta ni una posición inmóvil fuera de plano.
5. **Convertir al plano de la pista.** Calibra cada cámara o cambio de encuadre con cruces de líneas visibles. Comprueba el error en marcas no usadas para calibrar. Guarda la referencia y el error, además de la coordenada. Si no se conoce la escala real, usa coordenadas normalizadas; si solo se puede identificar un sector, guarda el sector, no el centro de la casilla como punto exacto. Publica cuántas acciones tienen evidencia espacial y de qué tipo.
6. **Revisión cruzada.** Divide el análisis por partes o ventanas contiguas con solape para no perder la jugada que cruza un límite. Si hay agentes en paralelo, cada uno deja su salida y evidencias en el proyecto; una persona integra por ID y revisa conflictos. Para dudas importantes prepara un único repaso con el clip completo, cámara y tiempo, una pregunta y una opción «No se distingue». No vuelvas a preguntar acciones ya resueltas.

### Datos mínimos por tipo de acción

| Acción | Datos que interesa extraer |
|---|---|
| Pase | Pasador y receptor previsto y real si se distinguen, origen y destino, dirección, presión, resultado y punto de corte; marca si rompe línea o precede a un remate. Un pase jugable sin control cuenta para el acierto según la definición de esta edición, no como recepción completada. |
| Remate, gol o parada | Tirador, portero, punto de golpeo, recorrido y punto de paso o llegada si se ven, altura y lado desde una orientación definida, resultado, rebote, asistencia directa o por rechace, y marcador posterior. Una intervención sobre un tiro que iba fuera no lo convierte en tiro a puerta. |
| Regate o conducción | Actor, rival si existe, inicio y fin, trayecto comprobable, presión y si conservó o perdió el balón. No deduzcas un duelo ganado solo porque alguien recuperó el balón. |
| Defensa y duelos | Pérdida, recuperación, interceptación, corte, bloqueo o duelo; participantes, resultado, posesión posterior y relación con otras acciones. Conserva los duelos sin ganador y no los conviertas en derrotas individuales. |
| Sin balón | Posición, equipo, momento, apoyo, desmarque, marca o cobertura si se distinguen, y vínculo con la jugada. Un movimiento no es necesariamente un desmarque. |
| Participación | Intervalos por jugador y equipo en campo, portería y banquillo. Indica qué límites son estimados. Separa el % del partido del % de los minutos que jugó cada persona. |

## 4. Generar y comprobar la web

- Genera los CSV y JSON de una única versión del diario y de los turnos. Usa el [catálogo de datos existente](../datos/README.md) como referencia de columnas y definiciones. Si se amplía el esquema para posiciones por instante, guarda los rastros en un fichero aparte con cámara, tiempo, coordenadas y calidad. El campo desconocido queda vacío o es `null`; el cero es un dato.
- Comprueba que coinciden marcador y goles por parte, pases intentados y desenlaces, tiros a puerta y paradas, duelos ganados y perdidos, y tiempos de campo, portería y banquillo. Contrasta los totales con el vídeo y el detalle por jugador, no solo entre tablas que proceden del mismo cálculo. Si un dato cambia, vuelve a generar los mapas, la ficha, los premios y las cartas que dependan de él.
- Elige goles, momentos y jugadas propias de cada jugador. Incluye buenas y malas acciones; no atribuyas a un perfil un clip protagonizado por otro. Guarda la ventana exacta de cámara de cada corte y su correspondencia con el reloj. Los clips principales deben funcionar sin ZIP. El ZIP opcional solo se usa para reproducir material adicional localmente.
- En el proyecto **fuente** de 2026, `publicacion/empaquetar.py` y los verificadores de `publicacion/` son referencias útiles. Ese empaquetador conoce el ZIP, sus rangos de bytes y el catálogo de 2026: antes de reutilizarlo hay que adaptar esos contratos al nuevo partido. Si cambia el ZIP o cómo se comprime, vuelve a construir y verificar el índice; no reutilices offsets anteriores.
- Prueba en un navegador de escritorio y otro tamaño móvil, desde la portada y en una URL de subcarpeta como GitHub Pages. Abre goles, momentos y jugadas de cada ficha; prueba avance del vídeo, filtros, mapas, enlaces internos y, si aplica, la vinculación local del ZIP. Revisa que el marcador, las notas, los pesos y las cartas salen del mismo cálculo.
- Guarda en privado el proyecto, cambios de revisión y originales. Al publicar, sube solo los archivos revisados. Verifica el resultado en incógnito, sin ZIP ni sesión iniciada, y apunta qué cobertura se consiguió y qué quedó sin verificar.

**Criterio de cierre:** web reutilizada, estadísticas coherentes, clips comprobados y cobertura de análisis declarada. «No se ve» es mejor que una coordenada o una atribución inventada.
