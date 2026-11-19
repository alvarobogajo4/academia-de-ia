// Pilar 02, lección "Qué es un token y cuánto cuesta tu análisis" (formato v3: entender → decidir → practicar → aplicar)
// Caso: 3.000 comentarios de la encuesta de clima → pieza 2 del proyecto insignia (el presupuesto).
// Precios: js/datos/modelos.js (única fuente) · Conteo de tokens: endpoint oficial count_tokens (ver docs/fuentes.md)

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  const precio = (id) => MODELOS.find(m => m.id === id);
  const usd = (n) => '$' + String(n).replace('.', ',');

  // ---------- Etapa 1 · Entender ----------
  const DONDE = [
    { id: 'instr', donde: 'Entrada · instrucciones', ruta: 'CLAUDE.md, prompt del sistema, tu petición', quien: 'Se envían en cada petición.', cuando: 'Si repites 600 tokens de instrucciones en 3.000 peticiones, pagas 1,8 millones de tokens solo por decir lo mismo.' },
    { id: 'datos', donde: 'Entrada · los datos', ruta: 'los comentarios, el Excel, un PDF', quien: 'Lo que Claude tiene que leer.', cuando: 'Suele ser la parte más grande. La lección de cribar enseña a reducirla.' },
    { id: 'historial', donde: 'Entrada · el historial', ruta: 'la conversación hasta ahora', quien: 'Cada mensaje nuevo reenvía todo lo anterior.', cuando: 'Por eso una conversación larga encarece cada mensaje siguiente.' },
    { id: 'salida', donde: 'Salida · la respuesta', ruta: 'el texto que escribe Claude', quien: 'Lo que Claude genera, incluido su razonamiento.', cuando: 'Cada token de salida cuesta cinco veces más que uno de entrada en todos los modelos actuales.' },
  ];

  const A_FONDO = [
    { t: 'Un token no es una palabra', d: 'Es un trozo de texto. En español suele haber más tokens que palabras, y la proporción cambia con el texto (siglas, números, nombres propios). Por eso las reglas de “tantos tokens por palabra” son supuestos: la cifra fiable es la que se mide con <span class="font-mono text-[13px]">count_tokens</span>.' },
    { t: 'Entrada y salida se cobran distinto', d: `En la tabla oficial, la salida cuesta 5 veces la entrada en todos los modelos: Haiku 5.5 ${usd(precio('haiku').entrada)} / ${usd(precio('haiku').salida)}, Sonnet 5.5 ${usd(precio('sonnet').entrada)} / ${usd(precio('sonnet').salida)}, Opus 5.5 ${usd(precio('opus').entrada)} / ${usd(precio('opus').salida)} por millón de tokens. Pedir respuestas largas es la forma más rápida de encarecer.` },
    { t: 'Cada petición empieza de cero', d: 'La API no recuerda nada entre peticiones: instrucciones, CLAUDE.md e historial se envían (y se pagan) en cada una. Lo que repites, lo pagas tantas veces como lo repites.' },
    { t: 'El razonamiento también es salida', d: 'Cuando el modelo piensa antes de responder, esos tokens se generan y se cobran como salida, aunque no los veas enteros. Más esfuerzo de razonamiento es más coste: se decide por tarea (pilar 03).' },
    { t: 'El modelo multiplica todo', d: `Entre Haiku 5.5 y Opus 5.5 hay un factor de 40 en precio (${usd(precio('haiku').entrada)} frente a ${usd(precio('opus').entrada)} de entrada). Ojo con Haiku: su precio vale para peticiones de hasta 100K tokens; por encima sube.` },
    { t: 'Descuentos que se suman', d: `La Batch API rebaja un ${DESCUENTO_BATCH * 100} % a cambio de no recibir la respuesta al momento. La caché de prompts abarata las partes que se repiten idénticas (lo verás en la lección de contexto).` },
    { t: 'En tu plan de empresa no ves euros', d: 'Con Claude.ai o Claude Code en el plan de tu empresa ves límites de uso, no facturas. Pero los tokens son los mismos: lo que aprendes aquí decide cuánto puedes hacer antes de llegar al límite.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Siete palancas para controlar el coste, frente a frente',
    cols: ['Qué reduce', 'Úsala cuando', 'No la uses cuando'],
    filas: [
      { nombre: 'Hacerlo con Python, sin IA', celdas: ['Todo: el coste en tokens pasa a cero.', 'La tarea es exacta: contar, filtrar, sumar, cruzar tablas.', 'Hace falta interpretar texto libre o redactar con criterio.'] },
      { nombre: 'Cribar antes con Python', celdas: ['La entrada: menos datos llegan a Claude.', 'Hay vacíos, duplicados o “nada / todo bien” que no aportan.', 'La criba puede quitar justo los casos raros que querías ver.'] },
      { nombre: 'Agrupar en lotes', celdas: ['Las instrucciones repetidas: se pagan una vez por lote.', 'Instrucciones largas y elementos cortos, uno por petición.', 'Cada elemento necesita mucho contexto propio o el lote supera el tamaño razonable.'] },
      { nombre: 'Acortar la salida', celdas: ['Los tokens más caros (×5).', 'Pides explicaciones largas que nadie leerá o un texto por elemento.', 'La explicación es el producto: lo que el cliente o dirección va a leer.'] },
      { nombre: 'Modelo más barato', celdas: ['El precio de todo, hasta 40 veces.', 'Tarea sencilla y de volumen (clasificar, extraer) medida con tu conjunto de referencia.', 'Un error es caro o la tarea exige razonamiento: el ahorro sale caro.'] },
      { nombre: 'Batch API', celdas: [`Un ${DESCUENTO_BATCH * 100} % de todo el lote.`, 'No necesitas la respuesta al momento: análisis mensual, trimestral.', 'Trabajas en conversación o alguien espera la respuesta.'] },
      { nombre: 'Conversación nueva (/clear)', celdas: ['El historial que se reenvía en cada mensaje.', 'Cambias de tarea o la conversación ya es muy larga.', 'Estás a mitad de una tarea que necesita lo hablado: usa /compact.'] },
    ],
    nota: '<span class="text-white">Antes de elegir palanca, pregunta qué parte pesa más</span> (instrucciones, datos, historial o salida). Optimizar la que no pesa es trabajo sin ahorro.',
  };

  const ARBOL = {
    id: 'tokens-coste',
    titulo: '¿Cómo abordo el coste de esta tarea?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Se puede resolver con una regla o un cálculo exacto?', ayuda: 'Contar bajas por centro, filtrar fechas, calcular una media o un drawdown.', si: 'python', no: 'q2' },
      q2: { p: '¿Es algo puntual y pequeño, de unas pocas peticiones?', ayuda: 'Un resumen, una duda, un texto para hoy.', si: 'directo', no: 'q3' },
      q3: { p: '¿Se va a repetir cada mes o afecta a miles de elementos?', si: 'q4', no: 'estimar' },
      q4: { p: '¿Las instrucciones pesan más que los datos de cada petición?', ayuda: 'Por ejemplo: 600 tokens de instrucciones para un comentario de 50 tokens.', si: 'lotes', no: 'q5' },
      q5: { p: '¿Puedes esperar unas horas a la respuesta?', si: 'batch', no: 'q6' },
      q6: { p: '¿Pides una respuesta larga por cada elemento?', ayuda: 'Una explicación por comentario, un párrafo por puesto.', si: 'salida', no: 'medir' },
    },
    resultados: {
      python: { t: 'Hazlo con Python, sin IA', porque: 'Un cálculo exacto no necesita un modelo: el código es gratis, exacto y da siempre el mismo resultado.', ojo: 'Puedes pedirle a Claude que escriba el script: pagas unos pocos tokens una vez, no miles cada mes.' },
      directo: { t: 'Lánzalo sin presupuesto', porque: 'Para unas pocas peticiones, estimar cuesta más tiempo que lo que vas a gastar.', ojo: 'Si te descubres repitiéndolo cada semana, ya no es puntual: vuelve a este árbol.' },
      estimar: { t: 'Estima con la calculadora y lanza', porque: 'Es grande pero no se repite: basta una estimación de orden de magnitud para no llevarte sorpresas.', ojo: 'Prueba primero con una muestra pequeña y mira cuánto ha gastado de verdad.' },
      lotes: { t: 'Agrupa en lotes', porque: 'Las instrucciones se pagan una vez por petición. Con 50 elementos por lote, se pagan 50 veces menos.', ojo: 'Con lotes enormes la calidad puede bajar: mídelo con tu conjunto de referencia.' },
      batch: { t: `Batch API (−${DESCUENTO_BATCH * 100} %) y medir con count_tokens`, porque: 'Un proceso recurrente sin prisa es justo para lo que existe el descuento.', ojo: 'Mide los tokens reales una vez con count_tokens y actualiza el presupuesto con esa cifra, no con el supuesto.' },
      salida: { t: 'Acorta la salida', porque: 'La salida cuesta cinco veces la entrada: una etiqueta por elemento en vez de un párrafo puede ser la mayor rebaja.', ojo: 'Si el texto largo es lo que se entrega, no lo recortes: recorta en otro sitio.' },
      medir: { t: 'Mide con count_tokens y elige modelo', porque: 'Ya no hay una palanca obvia: la decisión grande es el modelo (lección 3), con cifras medidas.', ojo: 'Elige por el coste de equivocarse, no solo por el precio del token.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'La factura del mes duplica lo que habíamos previsto.', causa: 'El presupuesto usaba un supuesto de tokens por palabra, o no contaba las instrucciones repetidas.', arreglo: 'Mide con count_tokens sobre una muestra real y rehaz el cálculo con esa cifra.' },
    { sintoma: 'La mitad de la entrada son instrucciones.', causa: 'Un elemento por petición: las mismas instrucciones se pagan miles de veces.', arreglo: 'Agrupa en lotes y vuelve a medir el acierto.' },
    { sintoma: 'Llego al límite de uso del plan a media mañana.', causa: 'Conversaciones muy largas que reenvían el historial, o Excel enteros pegados en el chat.', arreglo: '/clear al cambiar de tarea y que Python resuma los datos antes de dárselos a Claude.' },
    { sintoma: 'Claude escribió 3.000 filas de datos en el chat.', causa: 'Se le pidió el resultado, no un script que lo genere: todo eso fue salida, la parte cara.', arreglo: 'Pide siempre “hazlo con un script de Python” cuando el resultado es voluminoso.' },
    { sintoma: 'El coste se dispara cuando pedimos explicaciones.', causa: 'Un párrafo por elemento multiplica la salida.', arreglo: 'Pide solo la etiqueta por elemento y una explicación agregada al final.' },
    { sintoma: 'Usamos Opus para clasificar comentarios.', causa: 'Modelo sobredimensionado para una tarea sencilla y de volumen.', arreglo: 'Prueba Haiku o Sonnet contra tu conjunto de referencia (lección 3) y quédate con el más barato que acierte lo suficiente.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const PALANCAS = { python: 'Sin IA: Python', lotes: 'Agrupar en lotes', salida: 'Acortar la salida', batch: 'Batch API', modelo: 'Modelo más barato', nada: 'Lanzar tal cual' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">People Connect ·</span> Contar cuántas bajas voluntarias hubo por centro en el último año.', ok: 'python', por: 'Es un conteo exacto: pandas lo hace gratis y sin error posible. La IA solo añadiría coste e incertidumbre.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Calcular el drawdown máximo de 15 años de precios diarios del SPY.', ok: 'python', por: 'Cálculo numérico exacto. Pasarle a Claude miles de precios sería caro y menos fiable que una línea de pandas.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Un resumen de cinco líneas del backtest, una vez a la semana.', ok: 'nada', por: 'Una petición pequeña a la semana: el coste es despreciable y no merece optimizarse.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Clasificar 4.000 titulares de prensa por tema, ya agrupados en lotes de 50, para un informe que sale en tres semanas.', ok: 'batch', por: 'Ya van en lotes y no hay prisa: el descuento del 50 % es la siguiente palanca.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Un párrafo de 300 palabras por cada uno de 900 puestos, aunque dirección solo leerá el resumen final.', ok: 'salida', por: 'Se está pagando la salida (la parte cara) por texto que nadie leerá. Basta una etiqueta por puesto y un resumen agregado.' },
    { s: '<span class="text-tenue">Operaciones ·</span> 6.000 incidencias, una por petición, con 800 tokens de instrucciones y descripciones de 40 palabras.', ok: 'lotes', por: 'Las instrucciones pesan mucho más que cada incidencia: con lotes de 50, se pagan 50 veces menos.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Etiquetar esas incidencias en cinco categorías con Opus 5.5.', ok: 'modelo', por: 'Clasificar en pocas categorías es tarea de un modelo pequeño. Mídelo con un conjunto de referencia antes de cambiar.' },
  ];

  const DIAGNOSTICO = { ok: 'Correcto', infra: 'Infravalora el coste', sobre: 'Sobrevalora el coste', nada: 'No afecta al coste' };
  const CASOS_3 = [
    { s: '“Supongo 1 token por palabra.”', ok: 'infra', por: 'En español suele haber más tokens que palabras. El supuesto se mide, no se adivina.' },
    { s: '“Solo cuento los comentarios; las instrucciones son cortas.”', ok: 'infra', por: 'Cortas pero repetidas: 600 tokens × 3.000 peticiones = 1,8 millones de tokens que no aparecen en el presupuesto.' },
    { s: '“La salida la calculo al mismo precio que la entrada.”', ok: 'infra', por: 'La salida cuesta cinco veces más en todos los modelos actuales.' },
    { s: `“Sonnet 5.5, 3.000 comentarios, uno por petición: entrada 1,96 M tokens × $2 = $3,92; salida 0,18 M × $10 = $1,80; total $5,72.”`, ok: 'ok', por: 'Cuenta instrucciones repetidas (1,8 M) y datos (0,16 M), y aplica el precio correcto a cada parte.' },
    { s: '“Incluyo los nombres de las carpetas del proyecto.”', ok: 'nada', por: 'No se envían a Claude salvo que los lea: no forman parte del coste del análisis.' },
    { s: '“Para el coste anual multiplico por 365 el análisis mensual.”', ok: 'sobre', por: 'Si se hace una vez al mes, se multiplica por 12.' },
    { s: '“Uso Batch API para el análisis mensual y aplico el 50 % de descuento.”', ok: 'ok', por: 'Es un proceso sin prisa: el descuento es legítimo.' },
  ];

  const RETO_SOLUCION = `Datos del caso
- 6.000 incidencias al mes · 40 palabras de media · supuesto 1,5 tokens por palabra
- 800 tokens de instrucciones por petición · lotes de 50 · 20 tokens de salida por incidencia

1. Peticiones: 6.000 / 50 = 120
2. Entrada
   Instrucciones: 120 × 800 = 96.000 tokens
   Datos: 6.000 × 40 × 1,5 = 360.000 tokens
   Total entrada: 456.000 tokens (0,456 M)
3. Salida: 6.000 × 20 = 120.000 tokens (0,12 M)

4. Coste por mes con Haiku 5.5 ($0,10 / $0,50 por millón)
   Entrada: 0,456 × 0,10 = $0,0456
   Salida:  0,12 × 0,50  = $0,0600
   Total: $0,1056 · con Batch (−50 %): $0,0528
   Al año (× 12): unos $0,63

5. Mismo cálculo con Sonnet 5.5 ($2 / $10)
   Entrada: 0,456 × 2 = $0,912 · Salida: 0,12 × 10 = $1,20
   Total: $2,112 · con Batch: $1,056 al mes · unos $12,67 al año

Comprobación del límite de Haiku: cada petición lleva unos 800 + 50 × 60 = 3.800 tokens,
muy por debajo de 100K, así que vale el precio base.`;

  // ---------- Etapa 4 · Aplicar ----------
  const CODIGO_COUNT = `from anthropic import Anthropic

client = Anthropic()  # usa la clave de API configurada en tu equipo
texto = open("datos/ficticios/comentarios_clima.csv", encoding="utf-8").read()
r = client.messages.count_tokens(
    model="claude-haiku-5-5",
    messages=[{"role": "user", "content": texto}],
)
print("Tokens:", r.input_tokens)`;

  const PLANTILLA_PRESUPUESTO = `# Presupuesto de tokens · {{TAREA}}

## Volumen (medido, no supuesto)
- Elementos por ejecución: {{N}}
- Palabras medias por elemento: {{PALABRAS}}
- Tokens por palabra (medido con count_tokens): {{RATIO}}
- Frecuencia: {{mensual / trimestral / puntual}}

## Supuestos de la petición
- Tokens de instrucciones por petición: {{INSTR}}
- Elementos por lote: {{LOTE}}
- Tokens de salida por elemento: {{SALIDA}}

## Cálculo (una línea por operación)
- Peticiones = N / lote
- Entrada = peticiones × instrucciones + N × palabras × ratio
- Salida = N × salida por elemento
- Coste = entrada (M) × precio entrada + salida (M) × precio salida (× 0,5 si Batch)

## Por modelo (precios de js/datos/modelos.js, fecha: {{FECHA}})
| Modelo | Coste por ejecución | Coste anual |
|---|---|---|

## Decisión
Modelo elegido y por qué (coste del error, no solo precio).`;

  const COMENTADO = {
    titulo: 'Que Claude te haga el presupuesto sin inventar nada',
    encargo: 'Antes de proponerlo a dirección, quiero saber cuánto costaría analizar cada mes los comentarios de la encuesta.',
    planteamiento: [
      '<span class="text-white">¿Qué sabe Claude de mis datos?</span> Nada: el volumen y la longitud los he medido yo. Se los paso como cifras.',
      '<span class="text-white">¿Y los precios?</span> Los modelos pueden recordar precios antiguos. Le paso la tabla oficial y le prohíbo usar otros.',
      '<span class="text-white">¿Cómo lo compruebo?</span> Cada cifra con su operación: si puedo rehacerla en Excel, puedo defenderla ante dirección.',
      '<span class="text-white">¿Qué decisión apoya?</span> Elegir modelo y forma de lanzarlo. La salida tiene que comparar opciones, no dar un número suelto.',
    ],
    partes: [
      { etiqueta: 'Contexto: la tarea y para qué es el presupuesto', texto: 'Voy a proponer a dirección clasificar cada mes los comentarios abiertos de la encuesta de clima con IA. Necesito un presupuesto que pueda defender con cifras.', por: 'Decir que es para dirección y que hay que defenderlo marca el estándar: nada de “aproximadamente” sin cálculo detrás.' },
      { etiqueta: 'Las cifras medidas', texto: '<volumen>\nComentarios por mes: 3.000\nPalabras medias por comentario: 35\nTokens por palabra (medido con count_tokens): {{RATIO_MEDIDO}}\nInstrucciones por petición: 600 tokens\nSalida por comentario: 60 tokens\n</volumen>', por: 'Son datos, no estimaciones de Claude. Separados en su etiqueta, se pueden cambiar cada mes sin tocar el resto del prompt.' },
      { etiqueta: 'Los precios oficiales, y solo esos', texto: `<precios fecha="${MODELOS_FECHA}" unidad="dólares por millón de tokens">\n${MODELOS.filter(m => m.id !== 'fable').map(m => `${m.nombre}: entrada ${m.entrada}, salida ${m.salida}`).join('\n')}\nBatch API: ${DESCUENTO_BATCH * 100} % de descuento\n</precios>\nUsa solo estos precios. Si te falta alguno, dímelo en lugar de suponerlo.`, por: 'Es la regla que evita el error más típico: un modelo que “recuerda” precios de hace un año. La fecha deja claro cuándo hay que actualizarlos.' },
      { etiqueta: 'La tarea y el criterio', texto: 'Calcula el coste mensual y anual con cada modelo, con 1 y con 50 comentarios por petición, con y sin Batch. Muestra cada operación para que pueda rehacerla. Señala qué parte pesa más (instrucciones, datos o salida).', por: 'Comparar escenarios es lo que convierte un número en una decisión. “Qué parte pesa más” dice qué palanca usar.' },
      { etiqueta: 'El formato', texto: 'Una tabla (modelo | lote | batch | coste mes | coste año) y tres frases de recomendación. Recuerda que el modelo se elige por el coste de equivocarse, no solo por el precio.', por: 'La tabla va directa al documento para dirección. La última frase evita que recomiende el más barato sin pensar en la calidad.' },
    ],
    descartado: '“¿Cuánto costaría analizar 3.000 comentarios con IA?” Obtendrías una respuesta segura y plausible, con un ratio de tokens supuesto y precios que quizá ya no son los actuales. Imposible de defender si alguien pregunta “¿de dónde sale esto?”.',
    cierre: 'Guarda el resultado en docs/presupuesto.md con la plantilla de esta lección. Cuando cambien los precios, solo actualizas la etiqueta <precios>.',
  };

  const AMBITOS = {
    intro: 'Las mismas cuentas sirven para cualquier proyecto. Lo que cambia es qué parte pesa más y si de verdad hace falta un modelo.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu TFM de trading sobre el SPY.', cambia: 'Casi todo es numérico: backtests, métricas y señales van con Python, coste cero en tokens. La IA aporta en lo que es texto: resumir resultados, revisar código, redactar la memoria.', riesgo: 'Pegar series de precios enteras en el chat: caro, lento y menos preciso que pandas. A Claude se le pasan resultados agregados, no 15 años de datos diarios.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Las tablas de Eurostat del panel de Power BI.', cambia: 'Las tablas son largas (27 países × años × series). Se agregan con pandas y a Claude se le da la tabla resumida que necesita para comentar.', riesgo: 'Una conversación larga en la que cada mensaje reenvía la tabla completa: el historial se convierte en el mayor coste.' },
      { ambito: 'Brecha salarial', caso: 'El registro retributivo anual.', cambia: 'El volumen es pequeño y el coste en tokens, despreciable. La decisión no la marca el precio sino el riesgo: datos salariales y personas identificables.', riesgo: 'Decidir por coste lo que es una decisión de privacidad. Aquí lo caro es un error o una fuga, no los tokens.' },
    ],
  };

  window.LECCIONES['economia/tokens'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "coste-tokens" (una sola fuente)
    html: ({ pilar }) => `
      ${encargo(pilar.encargo)}

      ${etapa(1, 'Entender', 'Qué es un token, de dónde sale cada parte de la factura y por qué unas cosas encarecen mucho más que otras.')}

      <section class="space-y-4">
        ${apartado('Un token es la unidad con la que Claude lee, escribe y cobra')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Claude no lee palabras sino <span class="text-white">tokens</span>: trozos de texto. Una palabra corta puede ser un token; una larga, varios. En español suele haber más tokens que palabras, y la única cifra fiable es la que se mide (lo harás hoy). Se paga por millón de tokens, y <span class="text-white">la salida cuesta más que la entrada</span>.</p>
        ${dondeVa(DONDE, ['instr', 'salida'], '<span class="text-white">Si trabajas con Claude Code o Claude.ai en el plan de tu empresa,</span> no verás euros sino límites de uso, pero los tokens son los mismos: lo que aprendes aquí decide cuánto puedes hacer antes de llegar al límite. El coste en dinero aparece cuando automatizas con la API, como hará el Copiloto cada mes.')}
      </section>

      ${esquema({
        titulo: 'cómo se forma el coste de un análisis',
        nodos: [
          { quien: 'Entrada', t: 'Instrucciones', d: 'Se repiten en cada petición.' },
          { quien: 'Entrada', t: 'Datos', d: 'Lo que Claude tiene que leer.' },
          { quien: 'Entrada', t: 'Historial', d: 'Crece con cada mensaje.' },
          { quien: 'Claude', t: 'Razona y responde', d: 'Salida: 5 veces más cara.' },
          { quien: 'Multiplica', t: '× peticiones', d: 'Una o miles, según cómo agrupes.' },
          { quien: 'Multiplica', t: '× precio del modelo', d: 'Hasta 40 veces de diferencia. Batch: −50 %.' },
        ],
        nota: 'Cada caja es una palanca distinta. Por eso la primera pregunta ante un coste alto no es “¿qué modelo uso?”, sino “¿qué parte pesa más?”.',
      })}

      ${aFondo('Cómo se cobra de verdad', A_FONDO)}

      ${etapa(2, 'Decidir', 'Ante una tarea, tres preguntas: ¿hace falta IA?, ¿merece la pena estimar antes? y ¿qué palanca reduce de verdad el coste?')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de un coste mal controlado', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto con números. El criterio es el mismo en RR. HH., trading, vivienda u operaciones.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · ¿Qué encarece y qué no?')}
        ${decide({
          id: 'tokens-1',
          titulo: 'Seis cambios en tu análisis',
          opciones: { entrada: 'Sube la entrada', salida: 'Sube la salida', nada: 'No cambia el coste' },
          casos: [
            { s: 'Añades 20 líneas a tu CLAUDE.md.', ok: 'entrada', por: 'CLAUDE.md se envía en cada sesión y a cada agente: 20 líneas se pagan muchas veces.' },
            { s: 'Pides un informe de tres páginas en vez de una.', ok: 'salida', por: 'Más texto generado = más tokens de salida, los más caros.' },
            { s: 'Cambias el nombre de la carpeta salidas/ por informes/.', ok: 'nada', por: 'Los nombres de carpeta no se envían a Claude salvo que los lea.' },
            { s: 'Sigues en la misma conversación tras 40 mensajes.', ok: 'entrada', por: 'Cada mensaje nuevo reenvía el historial completo como entrada.' },
            { s: 'Le pegas el Excel completo de plantilla de cinco años exportado de People Connect.', ok: 'entrada', por: 'Todo lo que pegas o lee es entrada. La lección de contexto enseña la alternativa: que Python lo resuma.' },
            { s: 'Le pides que razone con más profundidad antes de responder.', ok: 'salida', por: 'El razonamiento también se genera y se paga, aunque no lo veas entero.' },
          ],
        })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · ¿Qué palanca usarías?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Siete tareas de cinco proyectos. Si dudas, recorre el árbol de decisión de arriba.</p>
        ${decide({ id: 'tokens-2', titulo: 'Siete tareas, una palanca cada una', opciones: PALANCAS, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Revisa el presupuesto de un compañero')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Siete frases del presupuesto que alguien ha preparado para analizar 3.000 comentarios. ¿Qué le dirías de cada una?</p>
        ${decide({ id: 'tokens-3', titulo: 'Siete supuestos de un presupuesto', opciones: DIAGNOSTICO, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Presupuesta la clasificación de incidencias de operaciones',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Cada mes llegan 6.000 incidencias de 40 palabras de media. Supón 1,5 tokens por palabra, 800 tokens de instrucciones por petición, lotes de 50 y 20 tokens de salida por incidencia (solo la categoría). Calcula el coste mensual y anual con Haiku 5.5 y con Sonnet 5.5, con Batch API. Usa los precios de la calculadora.',
        pistas: [
          'Empieza por el número de peticiones: las instrucciones se pagan una vez por cada una.',
          'Separa entrada y salida: tienen precios distintos.',
          'Haiku tiene un precio para peticiones de hasta 100K tokens: comprueba que tus peticiones caben.',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Con estos volúmenes el coste en tokens es pequeño con cualquiera de los dos: lo caro de verdad es el tiempo de revisar los errores. Por eso el modelo se elige por su acierto (medido) y no solo por su precio.',
          'Las instrucciones son solo el 21 % de la entrada gracias a los lotes. Con una incidencia por petición serían 4,8 millones de tokens: más de trece veces los datos (0,36 millones).',
          'Si mides el ratio real con count_tokens y sale distinto de 1,5, solo cambia la línea de datos: el resto del cálculo se mantiene.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora con tus datos: mide el volumen, calcula el coste por modelo y deja el presupuesto escrito.')}

      <section class="space-y-4">
        ${apartado('Calcula el coste de tu análisis')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Cifras de partida: las de la encuesta de 3.000 comentarios. Cuando midas tus datos ficticios (más abajo), cámbialas por las tuyas. Precios oficiales a ${MODELOS_FECHA}.</p>
        <div class="grid gap-0 rounded-lg border border-borde bg-panel lg:grid-cols-[19rem_minmax(0,1fr)]">
          <div class="min-w-0 space-y-3 p-5 text-sm">
            ${[
              ['n', 'Comentarios', 3000, 1, 100000],
              ['pal', 'Palabras por comentario (media)', 35, 1, 500],
              ['tpp', 'Tokens por palabra (supuesto; mídelo)', 1.5, 0.5, 4, 0.1],
              ['instr', 'Tokens de instrucciones por petición', 600, 0, 20000],
              ['lote', 'Comentarios por petición', 1, 1, 500],
              ['sal', 'Tokens de respuesta por comentario', 60, 1, 5000],
            ].map(([id, t, v, min, max, step = 1]) => `<label class="block"><span class="text-tenue">${t}</span>
              <input id="tk-${id}" type="number" value="${v}" min="${min}" max="${max}" step="${step}" class="mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-1.5 tabular-nums text-white outline-none focus:border-senal"></label>`).join('')}
            <label class="block"><span class="text-tenue">Modelo</span>
              <select id="tk-modelo" class="mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-1.5 text-white outline-none focus:border-senal">${MODELOS.map(m => `<option value="${m.id}" ${m.id === 'sonnet' ? 'selected' : ''}>${m.nombre} · $${m.entrada} / $${m.salida}</option>`).join('')}</select></label>
            <label class="flex items-center gap-2"><input id="tk-batch" type="checkbox" class="accent-[#C2410C]"> <span>Batch API (−50 %, sin prisa)</span></label>
          </div>
          <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
            <dl id="tk-res" class="grid grid-cols-2 gap-4 text-sm"></dl>
            <p id="tk-nota" class="mt-4 text-sm leading-relaxed text-tinta/90" aria-live="polite"></p>
          </div>
        </div>
        ${caja('Lo que suele sorprender', `
          <p><span class="text-white">Las instrucciones repetidas pesan.</span> Con 1 comentario por petición, las instrucciones se pagan 3.000 veces. Prueba a poner 50 comentarios por petición y mira cómo baja la entrada.</p>
          <p><span class="text-white">El modelo multiplica todo.</span> Cambia entre Haiku y Opus: el mismo trabajo puede costar 40 veces más. Elegir modelo es la decisión de coste más grande (lección 3).</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Así lo haría yo: pedir el presupuesto a Claude')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Medimos tus datos y estimamos el coste real',
        tiempo: '25 min',
        donde: 'En tu proyecto people-analytics, con Claude Code. Comentarios ficticios.',
        pasos: [
          { t: 'Genera los comentarios ficticios de la encuesta', copiar: 'Crea datos/ficticios/comentarios_clima.csv con 3.000 respuestas inventadas de una encuesta de clima laboral: columnas id_respuesta, departamento y comentario. Que sea realista: comentarios largos y cortos, algunos vacíos, algunos repetidos (“nada”, “todo bien”), y temas variados: salario, carga de trabajo, teletrabajo, liderazgo, formación, carrera. Sin nombres de personas. Hazlo con un script de Python en src/, no escribiendo los comentarios en el chat.', espera: 'Un CSV de 3.000 filas generado por un script. Fíjate en la última frase del prompt: si Claude escribiera 3.000 comentarios en el chat, gastaría muchísima salida.' },
          { t: 'Mide el volumen con Python', copiar: 'Escribe src/medir_comentarios.py que cuente: comentarios totales, vacíos, palabras totales, media de palabras por comentario no vacío y el comentario más largo. Ejecútalo y enséñame los números.', espera: 'Cinco cifras. Apunta la media de palabras: es la que va en la calculadora.' },
          { t: 'Lleva tus cifras a la calculadora', detalle: 'Pon tus comentarios y tu media de palabras en la calculadora de arriba. Compara Haiku, Sonnet y Opus, con 1 y con 50 comentarios por petición.', espera: 'Sabes cuánto costaría el análisis con cada modelo y cuánto ahorra agrupar comentarios.' },
          { t: 'Opcional: mide los tokens exactos con la API', detalle: `Solo si tienes una clave de API configurada (${codigo('pip install anthropic')} en tu entorno). Es el método oficial: la cifra exacta para el modelo que vas a usar.`, copiar: CODIGO_COUNT, espera: 'Un número de tokens. Divídelo entre las palabras totales: ese es tu ratio real de tokens por palabra. Cámbialo en la calculadora.' },
          { t: 'Empieza el presupuesto del Copiloto', detalle: 'Usa la plantilla de abajo para que el presupuesto tenga siempre la misma forma.', copiar: 'Crea docs/presupuesto.md siguiendo la plantilla de presupuesto de tokens que te pego, con las cifras que hemos medido y la estimación de coste por modelo de la calculadora: [pega aquí la plantilla y los costes].', espera: 'El presupuesto existe, con datos medidos y no inventados, y cada coste con su operación. Lo completarás en el resto del pilar.' },
        ],
      })}

      ${plantilla('Plantilla: docs/presupuesto.md', PLANTILLA_PRESUPUESTO, 'Separa lo medido de lo supuesto y deja cada operación a la vista: es lo que te preguntarán.')}

      ${hazloAhora({
        minutos: 10,
        texto: 'Busca la última encuesta de clima real de tu empresa y apunta solo dos cifras: cuántos comentarios abiertos tuvo y una estimación de su longitud media (cuenta las palabras de diez comentarios al azar). No hace falta pasarle ningún comentario a Claude. Después recorre el árbol de decisión con ese caso y anota qué palanca te recomienda.',
        entregable: 'el volumen real de tu caso y la palanca de coste que le corresponde, para que el presupuesto del Copiloto hable de tu empresa y no de un ejemplo.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('coste-tokens', 'El coste de una tarea con IA', 'Las siete palancas de coste, las preguntas para decidir y los síntomas de un coste mal controlado, en una página.')}

      ${versionCliente('“¿Cuánto cuesta?” es la primera pregunta de todo cliente. Llegar con el cálculo hecho (volumen medido, modelo, coste por análisis y por año, con cada operación a la vista) te diferencia de quien solo sabe decir “depende”. Y te permite poner precio a tu servicio con margen.')}

      ${piezaInsignia('El presupuesto del Copiloto ha empezado: volumen medido y primera estimación de coste por modelo, en docs/presupuesto.md.')}

      ${repaso([
        { p: '¿Por qué un CLAUDE.md largo encarece todo el proyecto?', r: 'Porque se envía como entrada en cada sesión y a cada agente: sus tokens se pagan una y otra vez.' },
        { p: '¿Qué cuesta más, un token de entrada o uno de salida?', r: 'Uno de salida: en los modelos actuales, cinco veces más.' },
        { p: '¿Cómo se sabe cuántos tokens tiene un texto?', r: 'Midiéndolo con el endpoint oficial count_tokens para el modelo que vas a usar. Las reglas de “tantos tokens por palabra” son solo estimaciones.' },
        { p: '¿Por qué agrupar 50 comentarios por petición abarata el análisis?', r: 'Porque las instrucciones se envían una vez por petición: con lotes, se pagan muchas menos veces.' },
        { p: 'Tienes que contar las bajas voluntarias por centro. ¿Qué modelo usas?', r: 'Ninguno: es un cálculo exacto y lo hace Python gratis y sin error. La IA es para lo que exige interpretar o redactar.' },
        { p: 'Antes de elegir una palanca de coste, ¿qué preguntas?', r: 'Qué parte pesa más: instrucciones repetidas, datos, historial o salida. Optimizar la que no pesa no ahorra nada.' },
      ])}

      ${fuente(`precios: referencia oficial de la API de Claude (${MODELOS_FECHA}); conteo: endpoint count_tokens de la API (platform.claude.com/docs). Ver docs/fuentes.md.`)}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const num = (id) => Math.max(0, parseFloat($('#tk-' + id).value) || 0);
      const fmt = (n) => Math.round(n).toLocaleString('es-ES');
      const usd = (n) => '$' + (n < 10 ? n.toFixed(2) : Math.round(n).toLocaleString('es-ES')).replace('.', ',');
      const calcular = () => {
        const n = num('n'), lote = Math.max(1, Math.round(num('lote')));
        const peticiones = Math.ceil(n / lote);
        const entInstr = peticiones * num('instr');
        const entDatos = n * num('pal') * num('tpp');
        const sal = n * num('sal');
        const m = MODELOS.find(x => x.id === $('#tk-modelo').value);
        const f = $('#tk-batch').checked ? DESCUENTO_BATCH : 1;
        const cEnt = (entInstr + entDatos) / 1e6 * m.entrada * f, cSal = sal / 1e6 * m.salida * f;
        $('#tk-res').innerHTML = [
          ['Peticiones', fmt(peticiones)],
          ['Tokens de entrada', fmt(entInstr + entDatos)],
          ['· de ellos, instrucciones', fmt(entInstr)],
          ['Tokens de salida', fmt(sal)],
          ['Coste de entrada', usd(cEnt)],
          ['Coste de salida', usd(cSal)],
        ].map(([t, v]) => `<div><dt class="text-tenue">${t}</dt><dd class="mt-0.5 font-display text-xl font-semibold tabular-nums text-white">${v}</dd></div>`).join('') +
          `<div class="col-span-2 border-t border-borde pt-3"><dt class="text-tenue">Coste total por análisis · ${m.nombre}</dt><dd class="mt-0.5 font-display text-3xl font-semibold tabular-nums text-senal">${usd(cEnt + cSal)}</dd></div>`;
        const pesoInstr = entInstr / Math.max(1, entInstr + entDatos);
        $('#tk-nota').textContent = pesoInstr > 0.5
          ? `Las instrucciones repetidas son el ${Math.round(pesoInstr * 100)} % de la entrada. Agrupa más comentarios por petición.`
          : m.nota ? m.nota : `Un análisis mensual así cuesta unos ${usd((cEnt + cSal) * 12)} al año con ${m.nombre}.`;
      };
      raiz.querySelectorAll('[id^="tk-"]').forEach(el => (el.oninput = calcular));
      calcular();
    },
  };
})();
