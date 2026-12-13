# Guía de redacción de temas (v10) · una página

Para el subagente `redactor-tema` y para Claude. Si algo choca con CLAUDE.md, manda CLAUDE.md.

## Para quién escribes
Un Data Analyst de RR. HH. que **empieza desde cero** en tecnología y quiere llegar a arquitecto de IA y consultor. Es un **máster**: rigor, profundidad y proyectos reales. Del estilo Duolingo solo tomamos ideas: práctica breve, corrección inmediata y repaso.

## Reglas de lenguaje (las comprueba `node herramientas/validar-tema.js <archivo>`)
1. **Una idea por pantalla o párrafo**, como mucho unas 90 palabras.
2. **Como mucho 2 términos nuevos por párrafo**, en `<strong>`. Primero la idea con palabras de la calle, luego el término del oficio y, al final, el nombre en inglés: «la cocina, que en la web se llama **servidor** (*server*)».
3. **Nunca usar un término antes de explicarlo**, tampoco en el encargo inicial ni en las preguntas.
4. Frases cortas, en segunda persona, sin muletillas. Una analogía por concepto, que se mantiene en todo el tema.
5. Cada concepto sirve para hacer algo: construir, entender, mantener o decidir algo real.

## Contenido
- Casos con datos ficticios (RR. HH. primero, y también finanzas, educación y mercados). Sin nombres reales de personas, empresas ni sistemas internos.
- Datos concretos (precios, límites, modelos, comandos) solo con una fuente oficial verificada, apuntada en el comentario de cabecera. Las fuentes no oficiales se marcan como tales.
- Cada pieza interactiva explica por qué es correcta o incorrecta **cada** opción. Reparte la posición de la respuesta correcta (el validador avisa si más de la mitad cae en el mismo sitio).
- En textos que se pintan como HTML, las etiquetas se escriben como `&lt;…&gt;`.

## Hilo de agentes (siempre, desde el 2026-12-11)
Cuando el tema lo permita, una pantalla `profesional` o `idea` titulada «¿Y con un agente?»: qué haría distinto un agente o un subagente, cuándo compensa crearlo y cuándo basta el chat, y qué cuesta (tokens, contexto, supervisión). Sin usar términos que el tema no haya explicado antes.

## Vídeos (desde el 2026-12-11; criterio de calidad del alumno, 2026-12-11)
Una pantalla `video` por tema cuando haya uno bueno: `{ tipo: 'video', youtube: '<id de 11 caracteres>', titulo, canal, idioma: 'es'|'en', oficial, porque: 'qué mirar' }`. Solo ID comprobados (lista en docs/videos-recomendados.md); nunca inventes un ID. Colócala al final de la lección que explica la idea, después de una pregunta, para que su texto no use términos aún no explicados. Otros 1-2 vídeos van en «Para profundizar» con `youtube` en vez de `url`.
**Calidad, no el primero que sale.** El alumno quiere vídeos que aporten valor, no los primeros resultados de una búsqueda. Un vídeo entra solo si cumple:
- Fuente con autoridad: Anthropic, documentación o charlas oficiales, ingenieros o formadores reconocidos, o profesionales que muestran trabajo real (no recopilaciones ni «10 trucos»).
- Enseña algo que el texto no puede: una demostración, un caso real, un criterio de experto o una explicación visual.
- Actual (las funciones de Claude cambian: preferir los últimos 12 meses) y con un tramo útil identificable (minuto de inicio en `start` si conviene).
- Si hay duda, mejor ningún vídeo que uno flojo.
**Castellano primero (alumno, 2026-12-11):** a igual calidad, el vídeo en castellano va antes que el inglés; busca primero canales hispanohablantes con el mismo nivel y solo si no hay uno bueno usa el de inglés (y dilo). Estilo de referencia que le gusta: tutoriales prácticos de automatización con IA como los de Nate Herk (pantalla real, de principio a fin, montando algo útil). Es un ejemplo de estilo, no una lista cerrada.
**Varios vídeos sobre lo mismo:** se pueden poner dos, diciendo para qué sirve mejor cada uno (p. ej. «el primero, para entender la idea en 5 minutos; el segundo, para verlo montado en un proyecto real»). En «Para profundizar», cada vídeo con su `porque` comparativo.
La búsqueda de vídeos la hace un subagente de investigación con estos criterios (varias búsquedas, canales de referencia, descartar lo superficial) y cada ID se comprueba con oEmbed antes de usarlo.

## Formato de datos
- **Hasta que exista el formato v10** (después del piloto con 13.1): formato v7/v8 descrito en `docs/formato-lecciones.md`. Copia la estructura de la lección piloto que te indiquen; no leas otras lecciones salvo que te lo pidan.
- Los id no se cambian nunca. Las preguntas nuevas de una prueba se añaden al final de su lista.

## Proceso y ahorro
1. Lee solo lo que te indique el encargo: esta guía, la lección piloto y las fuentes. Nada más.
2. Escribe el archivo de una vez.
3. Ejecuta el validador y corrige solo lo que marque. Después, `node --check`.
4. Devuelve un informe de 5 líneas como mucho: archivo, avisos que quedan y dudas. **No pegues la lección en el informe.**

## Formato v10 (piloto: tema 2.1, archivo campus/lecciones/m13/web.js, id '13-01')
```js
window.LECCIONES_V5['13-01'] = {
  id: '13-01', modulo: '13', orden: 1, formato: 10, etiqueta: '2.1', revisado: '2026-12-10T22:00:00Z',   // revisado = fecha y hora ISO de publicación de la versión nueva: lo completado antes pasa a «por revisar»
  titulo, subtitulo, minutos, dominios: ['D1'],
  portada: { podras: ['…' x3-4], porque: 'por qué importa en una empresa (2-3 frases)', requisitos: ['texto'], proyecto: 'cómo alimenta el proyecto del bloque' },
  lecciones: [ { id: 'l1', titulo, minutos, pantallas: [ PANTALLA, … ] }, … ],   // 3-5 lecciones, 6-10 pantallas cada una
  test: [ PIEZA_INTERACTIVA x 10-12 ],     // mezcla de tipos; aprobado = 80 %
  hazlo: { titulo, minutos, enunciado, prompt, donde: 'chat'|'agente', debeSalir: ['…'], rubrica: [[criterio, insuficiente, competente, experto]] },
  profundizar: [ { titulo, url, oficial: true|false, minutos, busca: 'qué mirar' } ],
  glosario: [[término, definición sencilla]], repaso: [[pregunta, respuesta]], fuentes: ['…'],
};
```
PANTALLA (campo `tipo`):
- `idea`: `{ tipo, titulo, texto: ['párrafo ≤ 90 palabras', …máx. 2], visual?: { tipo: 'tarjetas'|'tabla', … } }` · visual tarjetas `{ tipo:'tarjetas', items: [[título, texto]] }`, tabla `{ tipo:'tabla', cab: [..], filas: [[..]] }` (≤ 4 filas).
- `animacion`: esquema que avanza paso a paso. `{ tipo, titulo, nodos: [[nombre, subtítulo]], pasos: [[de, a, etiqueta, porqué]] }` · `de`/`a` = índice del nodo (2-5 nodos); cada paso dibuja una flecha y explica por qué ocurre.
- `oficina`: la mini oficina de agentes (hilo visual del Bloque 12 y de las pantallas «¿Y con un agente?»). `{ tipo, titulo, encargo?, jefe?: { nombre, hace }, equipo: [[nombre, tarea]] (1-4 subagentes), carpeta?: ['informes/', …], pasos: [[fase, etiqueta, porqué]] }` · fases: encargo, reparte, trabajan, informes, entrega (pueden repetirse u omitirse).
- `desglose`: anatomía de un texto (URL, código, JSON, mensaje). `{ tipo, titulo, intro, partes: [[fragmento, nombre, explicación]] }` · al unir los fragmentos sale el texto completo.
- `captura`: `{ tipo, id, titulo, pie, fuente: { nombre, url }, marcas: [[x %, y %, texto]] }` · la imagen la pone Claude en m13/capturas.js con ese id.
- `prompt`: prompt profesional anotado. `{ tipo, titulo, donde: 'chat'|'agente'|'sistema', situacion, piezas: [[texto del trozo, por qué está, qué pasa sin él]], descartado: [[alternativa, por qué no]], verifica: ['cómo compruebo el resultado'] }` · el prompt completo = los trozos unidos con salto de línea.
- `pregunta`: `{ tipo, pieza: PIEZA_INTERACTIVA }` · tipos en campus/js/interactivos.js: elegir, clasificar, ordenar, detectar, escenario, auditar (cada opción con su porqué).
- `profesional`: «Así lo hacen los profesionales». `{ tipo, titulo, texto: ['…'], fuente: { nombre, url, oficial }, aprende: ['…'] }`.
Ritmo: nunca dos pantallas de explicación seguidas sin una `pregunta` en medio, como mucho tres. Cada lección termina con una `pregunta`.

## Formato v11 «aprender haciendo» (motor listo el 2026-12-13; plan en docs/plan-estudios-v11.md)
Lo mismo que el v10, con estos cambios. Ejemplo mínimo de todas las pantallas: `herramientas/fixtures/tema-v11-prueba.js`.
- `formato: 11`. Sin campo `hazlo` (la práctica va dentro del tema).
- Cada lección lleva `mov`: `'mirar'` (Míralo hecho), `'dentro'` (Por dentro), `'hazlo'` (Hazlo tú) o `'empresa'` (Llévalo a tu empresa). Orden en pantalla: mirar → dentro → hazlo → **test («Compruébalo»)** → empresa → «Para ir más allá» (profundizar). Los id `test`, `cierre` y `portada` están reservados.
- Solo la lección `dentro` tiene que acabar en `pregunta`. `hazlo` acaba en práctica; `mirar`, normalmente en `video` o `caso`.
- `taller` (obligatorio en `hazlo`): `{ tipo, titulo, intro, pasos: [{ hacer, detalle?, que, experto }], problemas?: [[síntoma, remedio]], rubrica?: [[criterio, insuficiente, competente, experto]] }`. `que` = qué está pasando (para entender); `experto` = cómo lo hace un profesional (atajos, riesgos, por qué). Cada paso marcado se guarda como práctica.
- `caso` (caso real): `{ tipo, titulo, clase: 'web'|'repositorio'|'video'|'empresa', fuente: { nombre, url, oficial }, contexto, mira: ['qué mirar'], aprende: ['qué te llevas'], pruebalo? }`. Lo no oficial, con `oficial: false`.
- `prompt` con escalera: añade `resultados: { b: [título, qué obtienes], p: [...], e: [...] }`. Cada pieza puede llevar un 4.º campo: `'b'` (solo el prompt de principiante, con `por qué` = qué le falta) o `'e'` (lo que añade un experto); sin él, la pieza es del nivel profesional. Experto = profesional + `'e'`.
- `consola` (sala de control, en `dentro`): recrea el bucle del agente paso a paso. `{ tipo, titulo, intro?, inicio?, barra, carpeta, limite, nodos: ['paso del bucle'], pasos: [{ nodo, lineas: [[clase, texto]], fichas, archivos?: [[nombre, 'nuevo'|'cambiado'|'']], vuelta?, que, experto }] }`. `nodo` = índice en `nodos`; clases de línea: `tu`, `herr`, `ok`, `aviso`, `gris`; `fichas` = memoria acumulada (cifra orientativa); `vuelta: true` marca el regreso del bucle. Ejemplo: `campus/lecciones/m14/construye-web.js`.
- Tema piloto completo: 7.5 (`m14/construye-web.js`). Ojo con `revisado`: tiene que ser una hora ya pasada; si es futura, lo completado hoy queda «por revisar».
- Prueba: `node herramientas/validar-tema.js <archivo>` y `node herramientas/probar-temas.js <id>`. Si tocas el motor: `node herramientas/probar-temas.js --motor`.
