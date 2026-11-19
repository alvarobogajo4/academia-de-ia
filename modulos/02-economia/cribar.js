// Pilar 02, lección "Cribar con código, IA solo donde aporta" (formato v3: entender, decidir, practicar, aplicar)
// Precios: js/datos/modelos.js · Batch API −50 % (referencia oficial de la API). Ver docs/fuentes.md.
// La decisión central: ¿esto lo hace el código, una regla, la IA o una persona?

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const EMBUDO = [
    { id: 'vacios', donde: '1 · Quitar vacíos', ruta: 'Python: comentario vacío o solo espacios', quien: 'Gratis y exacto.', cuando: 'En las encuestas reales suele haber muchos.' },
    { id: 'dup', donde: '2 · Agrupar repetidos', ruta: 'Python: “nada”, “todo bien”, “sin comentarios”', quien: 'Se cuentan una vez, no se analizan 200 veces.', cuando: 'Se informa la cifra, no hace falta IA.' },
    { id: 'cortos', donde: '3 · Separar los muy cortos', ruta: 'Python: menos de 4 palabras', quien: 'Pocas veces aportan un tema claro.', cuando: 'Revisa una muestra antes de descartarlos: verificar el filtro es parte del trabajo.' },
    { id: 'alerta', donde: '4 · Alertas a una persona', ruta: 'Python: palabras como “acoso” o “discriminación”', quien: 'No van a la IA: van a quien corresponda según el protocolo de la empresa.', cuando: 'Lo sensible lo decide una persona, no un modelo.' },
    { id: 'ia', donde: '5 · IA para el resto', ruta: 'Haiku, en lotes, con salida estructurada', quien: 'Solo lo que necesita comprensión: temas, matices, ironía.', cuando: 'Aquí la IA aporta lo que Python no puede.' },
  ];

  const A_FONDO = [
    { t: 'Exacto frente a probable', d: 'El código da siempre el mismo resultado con los mismos datos. Un modelo genera texto probable: casi siempre acierta, pero puede variar entre ejecuciones y equivocarse sin avisar. Para una cifra que llega a dirección, “casi siempre” no basta.' },
    { t: 'Coste por fila frente a coste único', d: 'Una regla o un script cuesta lo mismo con 100 filas que con 100.000. La IA cobra tokens por cada registro que lee y escribe, cada vez que lo ejecutas (los precios están en la lección de modelos y en la calculadora de abajo).' },
    { t: 'Lo que la IA hace mejor que nadie', d: 'Entender lenguaje: texto libre, sinónimos, ironía, comentarios ambiguos, resumir, extraer datos de documentos sin formato. Ahí una regla de palabras clave falla y la IA brilla.' },
    { t: 'Lo que la IA hace peor que una fórmula', d: 'Contar, sumar, ordenar, cruzar tablas, comparar fechas o aplicar un umbral exacto. Lo hará a veces bien y a veces no, y no sabrás cuál de las dos sin comprobarlo con código.' },
    { t: 'El punto medio: que la IA escriba el código', d: 'Pedir a Claude que <span class="text-white">escriba el script</span> que procesa 10.000 filas se paga una vez; pedirle que <span class="text-white">procese</span> las 10.000 filas se paga cada mes. Además, el script lo puedes leer, probar y versionar.' },
    { t: 'Trazabilidad', d: 'Una regla se puede enseñar y defender (“se descartan los comentarios de menos de 4 palabras”). Con datos de personas, poder explicar por qué cada registro acabó donde acabó no es opcional.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Seis formas de resolver una tarea con datos',
    cols: ['Qué hace bien', 'Úsala cuando', 'No la uses cuando'],
    filas: [
      { nombre: 'Fórmula o Power Query', celdas: ['Cálculos y transformaciones sobre tablas, a la vista de cualquiera.', 'Es una tabla mediana, el resultado se revisa en Excel o Power BI y lo mantiene alguien que no programa.', 'Son cientos de miles de filas, varios archivos que cruzar cada mes o pasos que nadie sabe repetir.'] },
      { nombre: 'Script (Python, pandas)', celdas: ['Contar, sumar, cruzar, limpiar y repetir exactamente igual cada mes.', 'El resultado es una cifra o una tabla, o el proceso se repite.', 'Hay que entender texto libre: un script no capta la ironía ni los sinónimos.'] },
      { nombre: 'Regla exacta', celdas: ['Palabras clave, formatos, umbrales. Rápida, gratis y explicable.', 'Cubre casi todos los casos sin ambigüedad: “contiene acoso”, “más de 3 paradas”.', 'El significado depende del contexto: “mal” no siempre es negativo, “genial” a veces lo es.'] },
      { nombre: 'IA que escribe el código', celdas: ['Convierte una necesidad en un script que luego corre sin IA.', 'La tarea es mecánica pero no sabes programarla, o cambia el formato de los datos.', 'Nadie va a leer ni probar el script: entonces no sabes qué hace.'] },
      { nombre: 'IA que procesa cada registro', celdas: ['Clasificar, resumir y extraer de texto libre, con matices.', 'Hace falta comprender lenguaje, y lo obvio ya se ha cribado con código.', 'El resultado es una cifra, una regla lo resolvería o el registro afecta a una persona concreta.'] },
      { nombre: 'Una persona', celdas: ['Juicio, responsabilidad y contexto que no está en los datos.', 'La decisión afecta a alguien concreto (acoso, salud, despido, salario) o hay que rendir cuentas.', 'Es un trabajo repetitivo de volumen: ahí la persona revisa una muestra, no todo.'] },
    ],
    nota: '<span class="text-white">La regla que más dinero ahorra del máster:</span> las cifras, con código; el lenguaje, con IA; las decisiones sobre personas, con personas. Y casi siempre, combinados en un embudo.',
  };

  const ARBOL = {
    id: 'cribar-quien',
    titulo: '¿Lo hace el código, una regla, la IA o una persona?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿La tarea decide algo sobre una persona concreta o toca algo sensible?', ayuda: 'Acoso, salud, sanción, despido, una diferencia salarial individual.', si: 'persona', no: 'q2' },
      q2: { p: '¿El resultado es una cifra o una tabla?', ayuda: 'Contar, sumar, porcentajes, medias, fechas, cruzar dos archivos.', si: 'codigo', no: 'q3' },
      q3: { p: '¿Se puede escribir como una regla exacta que acierte en casi todos los casos?', ayuda: 'Una palabra clave, un formato, un umbral.', si: 'regla', no: 'q4' },
      q4: { p: '¿Hay que entender lenguaje: texto libre, matices, ironía, resumir?', si: 'q5', no: 'ia-escribe' },
      q5: { p: '¿Son muchos registros y la tarea se repite (cada mes, cada encuesta)?', si: 'embudo', no: 'ia-chat' },
    },
    resultados: {
      persona: { t: 'Una persona (con ayuda del código)', porque: 'Una decisión sobre alguien concreto necesita juicio y responsabilidad. El código o la IA pueden detectar y apartar el caso, no resolverlo.', ojo: 'Usar IA para evaluar o decidir sobre empleados es de alto riesgo en el Reglamento europeo de IA.' },
      codigo: { t: 'Código (script, fórmula o Power Query)', porque: 'Exacto, repetible y gratis por fila. Si la IA calcula la cifra, cada ejecución puede dar otra.', ojo: 'Si no sabes escribirlo, pide a Claude que escriba el código y compruébalo con un caso que sepas resolver a mano.' },
      regla: { t: 'Una regla exacta', porque: 'Rápida, gratis y explicable ante cualquiera.', ojo: 'Revisa una muestra de lo que filtra: las reglas fallan en silencio con los casos que no previste.' },
      'ia-escribe': { t: 'La IA escribe el código; el código lo procesa', porque: 'Es una transformación mecánica sin regla obvia: Claude la convierte en un script una vez y luego corre gratis y siempre igual.', ojo: 'Lee el script y pruébalo con datos ficticios antes de usarlo con los reales.' },
      embudo: { t: 'Embudo: código primero, IA para el resto', porque: 'El código quita lo vacío, repetido y obvio; la IA solo procesa lo que necesita comprensión, en lotes y con salida estructurada. Con Batch, además, a mitad de precio.', ojo: 'Los porcentajes finales se calculan con código sobre lo que la IA clasificó, no los da la IA.' },
      'ia-chat': { t: 'IA directamente, en una conversación', porque: 'Es una tarea puntual de lenguaje: montar un proceso costaría más que hacerla.', ojo: 'Si te descubres haciéndola cada mes, conviértela en un embudo.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Cada vez que lo ejecuto me sale una cifra distinta.', causa: 'La IA está calculando lo que debería calcular el código.', arreglo: 'La IA clasifica; los conteos y porcentajes, con pandas o con una fórmula.' },
    { sintoma: 'La factura de la API se ha disparado este mes.', causa: 'Llegan a la IA registros que una regla habría resuelto (vacíos, repetidos, obvios), uno por petición y sin Batch.', arreglo: 'Pon el embudo delante, envía por lotes y usa Batch para lo que no es urgente.' },
    { sintoma: 'La regla de palabras clave se come casos que no debería.', causa: 'El problema necesitaba comprensión: sinónimos, ironía, contexto.', arreglo: 'Regla para lo obvio, IA para lo dudoso, y revisa una muestra de lo filtrado.' },
    { sintoma: 'Le pedí que sumara la tabla y el total no cuadra con Excel.', causa: 'Sumar no es tarea de un modelo.', arreglo: 'Pide a Claude el código que suma, no la suma. Compruébalo contra Excel una vez.' },
    { sintoma: 'No sé explicar al comité por qué este comentario se clasificó así.', causa: 'Falta trazabilidad: no se guarda la etiqueta, la confianza ni la versión del prompt.', arreglo: 'Guarda todo eso por registro y usa reglas donde haya que defender el criterio.' },
    { sintoma: 'Tardo más en revisar lo que hace la IA que en hacerlo yo.', causa: 'Tarea pequeña o de una sola vez que una fórmula resolvía.', arreglo: 'No todo merece IA: para veinte filas, Excel.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPC_2 = { codigo: 'Código', regla: 'Regla exacta', ia: 'IA', 'ia-escribe': 'IA que escribe el código', persona: 'Una persona' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading ·</span> Calcular el drawdown máximo de la estrategia entre 2015 y 2024.', ok: 'codigo', por: 'Una cifra exacta sobre una serie de precios: pandas en una línea, siempre igual.' },
    { s: '<span class="text-tenue">Trading ·</span> Resumir en cinco frases qué dijeron las actas de la Reserva Federal del último año sobre los tipos.', ok: 'ia', por: 'Comprender y resumir texto largo es justo lo que la IA hace mejor.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Deflactar 27 series de precios de Eurostat con el IPC armonizado.', ok: 'codigo', por: 'Una división fila a fila: código. Una IA podría equivocarse en una de cada mil y no lo verías.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Eurostat ha cambiado los nombres de las columnas y hay que adaptar 40 archivos al formato del panel.', ok: 'ia-escribe', por: 'Es mecánico pero tedioso de programar: que Claude escriba el script de conversión una vez, y que corra el script.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Calcular la brecha media y mediana por grupo profesional.', ok: 'codigo', por: 'Cifras con consecuencias legales: exactas, repetibles y auditables.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Marcar para revisión los puestos cuyo nombre contiene “director” o “jefe”.', ok: 'regla', por: 'Una palabra clave resuelve el caso. Revisa la muestra por si hay “subdirector” o puestos en inglés.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Decidir si la diferencia salarial de un empleado concreto está justificada.', ok: 'persona', por: 'Es una decisión sobre una persona, con consecuencias legales: la toma una persona con toda la información.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Agrupar en categorías las 600 incidencias de texto libre del mes.', ok: 'ia', por: 'Texto libre que hay que entender. Si se repite cada mes, dentro de un embudo y con salida estructurada.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Avisar si una línea supera tres paradas en una semana.', ok: 'regla', por: 'Un umbral exacto: una regla, gratis y sin ambigüedad.' },
  ];

  const OPC_3 = { bien: 'Está bien', codigo: 'Cambiar: debería hacerlo el código', ia: 'Cambiar: aquí sí hace falta IA', persona: 'Cambiar: debería decidirlo una persona' };
  const CASOS_3 = [
    { s: '“Enviamos los 3.000 comentarios a Claude, uno por petición, también los vacíos.”', ok: 'codigo', por: 'El código criba antes los vacíos y repetidos, y lo que queda va en lotes. Pagar por analizar comentarios vacíos es tirar el dinero.' },
    { s: '“Pedimos a Claude el porcentaje de comentarios negativos por departamento.”', ok: 'codigo', por: 'Claude puede clasificar cada comentario; el porcentaje lo calcula el código sobre esa clasificación.' },
    { s: '“Buscamos con Python la palabra ‘mal’ para detectar los comentarios negativos.”', ok: 'ia', por: '“No está mal” es positivo y “genial, otra reunión” es negativo: la negatividad necesita comprensión.' },
    { s: '“Python aparta los comentarios que mencionan acoso y los gestiona Relaciones Laborales según el protocolo.”', ok: 'bien', por: 'El código detecta y aparta; una persona decide. Es el diseño correcto.' },
    { s: '“Claude decide qué empleados deben tener una entrevista de seguimiento según sus comentarios.”', ok: 'persona', por: 'Es una decisión sobre personas concretas, y además rompería el anonimato de la encuesta.' },
    { s: '“Claude redacta las conclusiones a partir de la tabla de porcentajes calculada con pandas.”', ok: 'bien', por: 'La IA redacta sobre cifras que ya calculó el código. Revisa el texto antes de enviarlo.' },
    { s: '“Una fórmula de Excel cuenta las respuestas por centro.”', ok: 'bien', por: 'Un conteo con fórmula: exacto, visible y suficiente para ese tamaño.' },
  ];

  const RETO_SOLUCION = `Embudo de incidencias de mantenimiento (1.200 al mes)

Paso                                 | Quién lo hace     | Por qué
-------------------------------------|-------------------|------------------------------------------
1. Quitar duplicadas (mismo equipo,  | Código            | Comparación exacta: gratis y repetible.
   misma hora, mismo texto)          |                   |
2. Clasificar por campos ya          | Código            | Si el sistema ya trae "tipo de avería",
   codificados (tipo, línea)         |                   | no se le pregunta a la IA.
3. Marcar "seguridad" si el texto    | Regla             | Lo crítico no espera a un modelo y se
   dice herido, incendio, fuga       | + persona         | avisa a una persona en el momento.
4. Categorizar el texto libre del    | IA (lotes, Batch, | Hace falta entender lenguaje; con salida
   resto ("ruido raro en la bomba")  | salida estructur.)| cerrada para que se pueda contar.
5. Contar por categoría, línea y     | Código            | Cifras: exactas y auditables.
   semana; alertas por umbral        |                   |
6. Resumen para el jefe de planta    | IA                | Redacta sobre las cifras del paso 5.
7. Decidir qué equipo se sustituye   | Persona           | Inversión y responsabilidad: no lo
                                     |                   | decide un modelo.

Verificación: revisar 20 incidencias al azar de cada categoría el primer mes.`;

  // ---------- Etapa 4 · Aplicar ----------
  const PLANTILLA_DISENO = `Diseño: código, regla, IA o persona

Tarea: {{QUÉ HAY QUE CONSEGUIR}}
Volumen: {{CUÁNTOS REGISTROS}} · Frecuencia: {{CADA CUÁNTO}}

Paso | Quién lo hace (código / regla / IA / persona) | Por qué | Cómo se verifica
1.   |                                               |         |
2.   |                                               |         |
3.   |                                               |         |

Comprobaciones antes de construir:
- ¿Alguna cifra la calcula la IA? → pásala a código.
- ¿Llega a la IA algo que una regla resolvía? → cribar antes.
- ¿Alguna decisión afecta a una persona concreta? → la toma una persona.
- ¿Cuánto cuesta al mes la parte de IA? → calculadora del pilar 02.`;

  const COMENTADO = {
    titulo: 'Pide el código, no el procesamiento',
    encargo: 'Tengo 3.000 comentarios de la encuesta de clima. ¿Qué temas salen y en qué porcentaje?',
    planteamiento: [
      '<span class="text-white">¿Qué parte es cifra y qué parte es lenguaje?</span> Los porcentajes son cifras: código. Entender cada comentario es lenguaje: IA. Lo vacío y repetido: ni una cosa ni otra, se quita antes.',
      '<span class="text-white">¿Qué le pido entonces a Claude en Claude Code?</span> Que escriba el script del embudo, no que lea los comentarios. El script lo pago una vez; leer 3.000 comentarios en el chat, cada vez.',
      '<span class="text-white">¿Cómo sabré que el filtro no tira nada importante?</span> Pidiendo una muestra de lo descartado.',
      '<span class="text-white">¿Qué riesgo hay?</span> Datos personales en el chat. El script lee el archivo en local; yo no pego comentarios en la conversación.',
    ],
    partes: [
      { etiqueta: 'Contexto y lo que NO quiero', texto: 'Tengo la exportación de la encuesta de clima en datos/ficticios/comentarios_clima.csv (columnas: id_respuesta, departamento, comentario). No leas los comentarios en el chat ni los clasifiques tú: quiero un script que haga el cribado y que pueda ejecutar cada vez que haya encuesta.', por: 'Decir lo que no quieres es tan importante como lo que quieres: sin esa frase, Claude podría abrir el CSV y ponerse a clasificar en la conversación, que es caro, no repetible y mete datos en el chat.' },
      { etiqueta: 'La tarea: las reglas del embudo, explícitas', texto: 'Escribe src/cribar_comentarios.py que separe: vacíos; repetidos (normalizando mayúsculas, tildes y espacios); muy cortos (menos de 4 palabras); y alertas (que contengan acoso, discriminación o amenaza). Lo que queda va a datos/procesados/comentarios_para_ia.csv y las alertas a datos/procesados/alertas.csv.', por: 'Cada regla está escrita: así el script hace exactamente lo que decides tú y lo puedes explicar. Las alertas no pasan a la IA: van a una persona.' },
      { etiqueta: 'La verificación', texto: 'Al terminar, ejecútalo y enséñame cuántos registros hay en cada grupo y 10 ejemplos al azar de los descartados por cortos.', por: 'Las cifras por grupo dicen cuánto ahorras; la muestra dice si el filtro tira algo valioso (un “me voy” tiene tres palabras).' },
      { etiqueta: 'Lo que viene después', texto: 'No escribas todavía la parte de IA: cuando revise el cribado, te pediré el script de clasificación por lotes con salida estructurada.', por: 'Un paso cada vez: primero se valida el embudo, después se gasta en IA. Así, si el filtro está mal, no has pagado por clasificar basura.' },
    ],
    descartado: '“Aquí tienes los 3.000 comentarios: dime qué temas salen y en qué porcentaje.” Pagarías por leer comentarios vacíos, los porcentajes serían estimaciones del modelo (distintas en cada ejecución) y habrías pegado datos de la plantilla en una conversación.',
    cierre: 'Este patrón vale para cualquier volumen: pide a Claude la herramienta, no el resultado. La herramienta la revisas, la versionas y la reutilizas.',
  };

  const AMBITOS = {
    intro: 'La frontera entre código e IA es la misma en cualquier ámbito: cifras con código, lenguaje con IA, decisiones con personas.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu TFM de trading sobre el SPY.', cambia: 'Indicadores, señales y backtest, siempre con código. La IA aporta en lo que es texto: noticias, actas de bancos centrales o informes de resultados, que puede resumir o convertir en una variable (tono positivo o negativo) que luego entra en el modelo.', riesgo: 'Pedirle a la IA que “calcule” una señal o un rendimiento: no es reproducible y un backtest no reproducible no vale nada.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'El panel de Eurostat en Power BI.', cambia: 'Descarga, limpieza y deflactado, con Python o Power Query. La IA escribe el script de transformación cuando cambia el formato y redacta la nota sobre las cifras ya calculadas.', riesgo: 'Pedirle a la IA “el precio de la vivienda en Francia en 2019” de memoria: puede inventarlo con total seguridad. Los datos, siempre de la tabla oficial.' },
      { ambito: 'Brecha salarial', caso: 'El registro retributivo.', cambia: 'Medias, medianas y brechas, con código y auditables. La IA puede redactar el informe y ordenar las justificaciones escritas por los responsables.', riesgo: 'Que la IA valore si una diferencia está justificada: es una decisión sobre personas, con consecuencias legales.' },
    ],
  };

  window.LECCIONES['economia/cribar'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "codigo-o-ia" (una sola fuente)
    html: () => `
      ${encargo({
        cita: 'Mándale los 3.000 comentarios a Claude y que nos diga qué pasa.',
        quien: 'La petición más habitual, y la más cara.',
        texto: 'Un tercio de los comentarios de una encuesta suelen estar vacíos, repetidos o ser demasiado cortos para decir nada. Y contarlos, agruparlos o calcular porcentajes es trabajo de Python: exacto y gratis. La arquitectura correcta es un embudo: el código hace todo lo que puede, y la IA solo lo que necesita comprensión. Saber trazar esa frontera es la decisión que más dinero ahorra de todo el máster.',
      })}

      ${etapa(1, 'Entender', 'Por qué el código y la IA son buenos en cosas opuestas, y cómo se combinan en un embudo.')}

      <section class="space-y-4">
        ${apartado('El embudo del análisis de comentarios')}
        ${dondeVa(EMBUDO, ['alerta', 'ia'], '<span class="text-white">Regla de oro del analista:</span> las cifras (conteos, porcentajes, KPI) siempre con código. La IA puede redactar sobre las cifras, nunca calcularlas: el código es exacto y repetible; un modelo, no.')}
      </section>

      ${esquema({
        titulo: 'quién hace cada paso del análisis de la encuesta',
        nodos: [
          { quien: 'Datos', t: 'Exportación', d: 'Comentarios de la encuesta, sin nombres.' },
          { quien: 'Código', t: 'Cribar', d: 'Vacíos, repetidos y muy cortos fuera.' },
          { quien: 'Persona', t: 'Alertas', d: 'Acoso o discriminación: protocolo.' },
          { quien: 'Claude', t: 'Clasificar', d: 'Solo lo que necesita comprensión.' },
          { quien: 'Código', t: 'Contar', d: 'Porcentajes por tema y departamento.' },
          { quien: 'Tú', t: 'Redactar y revisar', d: 'Conclusiones sobre cifras exactas.' },
        ],
        nota: 'La IA aparece una sola vez, en el único paso donde nada más sirve. Todo lo demás es más barato, más exacto o más responsable sin ella.',
      })}

      ${aFondo('Por qué el código y la IA no compiten', A_FONDO)}

      <section class="space-y-4">
        ${apartado('Calcula lo que ahorra el embudo')}
        <div class="grid rounded-lg border border-borde bg-panel lg:grid-cols-[19rem_minmax(0,1fr)]">
          <div class="min-w-0 space-y-3 p-5 text-sm">
            ${[
              ['n', 'Comentarios totales', 3000, 1],
              ['vac', '% vacíos', 20, 1],
              ['dup', '% repetidos (“nada”, “todo bien”…)', 10, 1],
              ['cor', '% muy cortos', 8, 1],
            ].map(([id, t, v]) => `<label class="block"><span class="text-tenue">${t}</span>
              <input id="cb-${id}" type="number" value="${v}" min="0" max="${id === 'n' ? 100000 : 100}" class="mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-1.5 tabular-nums text-white outline-none focus:border-senal"></label>`).join('')}
            <label class="block"><span class="text-tenue">Modelo para el análisis</span>
              <select id="cb-modelo" class="mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-1.5 text-white outline-none focus:border-senal">${MODELOS.map(m => `<option value="${m.id}" ${m.id === 'opus' ? 'selected' : ''}>${m.nombre}</option>`).join('')}</select></label>
            <label class="flex items-center gap-2"><input id="cb-batch" type="checkbox" class="accent-[#C2410C]"> <span>Batch API (−50 %)</span></label>
          </div>
          <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
            <ul id="cb-embudo" class="space-y-2"></ul>
            <div id="cb-res" class="mt-5 grid grid-cols-2 gap-4 border-t border-borde pt-4 text-sm"></div>
          </div>
        </div>
        <p class="text-xs text-tenue">Supuestos: 55 tokens por comentario, 60 de respuesta, lotes de 50 con 600 tokens de instrucciones. Precios oficiales a ${MODELOS_FECHA}. Cambia el modelo y activa Batch: el ahorro se multiplica.</p>
      </section>

      ${etapa(2, 'Decidir', 'La pregunta de cada paso: ¿código, regla, IA o persona? Compara, recorre el árbol y aprende a reconocer una mala elección por sus síntomas.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de que la IA está haciendo el trabajo equivocado', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto. Los casos salen de tu encuesta de clima y también de trading, vivienda, brecha salarial y operaciones.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Tu encuesta de clima')}
        ${decide({
          id: 'cribar-1',
          titulo: 'Siete tareas del análisis de la encuesta',
          opciones: { python: 'Python', ia: 'IA', persona: 'Una persona' },
          casos: [
            { s: 'Contar cuántos comentarios hay por departamento.', ok: 'python', por: 'Un conteo: exacto, instantáneo y gratis con código.' },
            { s: 'Detectar los comentarios repetidos.', ok: 'python', por: 'Comparar textos normalizados es trabajo de código.' },
            { s: 'Decir qué preocupa en los comentarios de Logística.', ok: 'ia', por: 'Requiere comprender lenguaje y agrupar ideas: aquí la IA aporta.' },
            { s: 'Calcular el porcentaje de comentarios por tema, tras clasificarlos.', ok: 'python', por: 'La IA clasifica; el porcentaje lo calcula el código sobre esa clasificación.' },
            { s: 'Entender un comentario irónico: “genial, otra reorganización más”.', ok: 'ia', por: 'La ironía es justo lo que una búsqueda de palabras no capta.' },
            { s: 'Decidir qué hacer con un comentario que menciona acoso.', ok: 'persona', por: 'Python lo detecta y lo aparta; la decisión sigue el protocolo de la empresa y la toma una persona.' },
            { s: 'Redactar las tres conclusiones para el comité a partir de la tabla de temas.', ok: 'ia', por: 'Redactar sobre cifras ya calculadas es buen uso de la IA. Revisa siempre el texto antes de enviarlo.' },
          ],
        })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos, más opciones')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Ahora con la opción intermedia: que la IA escriba el código. Si dudas, recorre el árbol de arriba.</p>
        ${decide({ id: 'cribar-2', titulo: 'Nueve tareas de cuatro proyectos distintos', opciones: OPC_2, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Revisa el diseño de un compañero')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Un compañero te enseña cómo piensa analizar la encuesta. Decide qué está bien y qué cambiarías en cada paso.</p>
        ${decide({ id: 'cribar-3', titulo: 'Siete pasos de un análisis mal repartido', opciones: OPC_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Diseña el embudo de las incidencias de mantenimiento',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'El área de operaciones registra unas 1.200 incidencias de mantenimiento al mes: algunas con campos ya codificados (línea, tipo de avería) y todas con un texto libre del operario. El jefe de planta quiere saber cada semana qué falla más, dónde, y que nada grave pase desapercibido. Escribe el diseño paso a paso: qué hace cada paso, quién lo hace (código, regla, IA o persona) y por qué.',
        pistas: [
          'Antes de mandar nada a la IA: ¿qué te dice ya el sistema sin leer el texto?',
          '¿Qué incidencias no pueden esperar al resumen semanal?',
          '¿Quién cuenta, quién entiende el texto y quién decide qué equipo se cambia?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Los campos ya codificados se usan antes de gastar en IA: el texto libre solo se lee cuando hace falta.',
          'Lo grave va por una regla inmediata y a una persona: no espera a un lote ni depende de un modelo.',
          'La IA aparece dos veces, las dos en tareas de lenguaje; todas las cifras salen del código.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora en tu proyecto: la tabla de diseño, el prompt para que Claude construya el embudo y el embudo funcionando.')}

      ${plantilla('Plantilla: tabla de diseño código, regla, IA o persona', PLANTILLA_DISENO, 'Rellénala antes de construir cualquier proceso con IA. Es también la mejor forma de explicar el diseño a tu responsable.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: que Claude construya la herramienta')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Construimos el embudo del Copiloto',
        tiempo: '35 min',
        donde: 'En people-analytics, con Claude Code. Datos ficticios.',
        pasos: [
          { t: 'Escribe el script del embudo', copiar: 'Escribe src/cribar_comentarios.py que lea datos/ficticios/comentarios_clima.csv y separe: vacíos, repetidos (normalizando mayúsculas, tildes y espacios), muy cortos (menos de 4 palabras) y alertas (que contengan palabras como acoso o discriminación). Guarda los que pasan a la IA en datos/procesados/comentarios_para_ia.csv, las alertas en datos/procesados/alertas.csv, y enséñame cuántos hay en cada grupo. No leas el CSV en el chat.', espera: 'Cinco cifras: vacíos, repetidos, cortos, alertas y los que pasan a la IA.' },
          { t: 'Verifica el filtro antes de fiarte', copiar: 'Enséñame 10 comentarios al azar de los descartados por cortos y 10 de los que pasan a la IA.', espera: 'Revisa tú: ¿algún corto decía algo importante (“me voy”)? Si es así, ajusta la regla. Un filtro sin revisar es un riesgo.' },
          { t: 'Prepara la clasificación por API (aunque aún no la ejecutes)', detalle: 'Esta es la pieza que el Copiloto ejecutará cada mes. Si no tienes clave de API, la dejas escrita y la pruebas cuando la tengas.', copiar: 'Escribe src/clasificar.py que use el SDK oficial de Anthropic para Python con el modelo claude-haiku-5-5, envíe los comentarios de datos/procesados/comentarios_para_ia.csv en lotes de 50 y pida, con salida estructurada en JSON, el tema de cada uno (salario, carga de trabajo, teletrabajo, liderazgo, formación, carrera, otro). Que guarde salidas/temas.csv con id_respuesta y tema. Añade una opción para procesar solo los primeros 100, para probar.', espera: 'Un script listo. Si tienes clave: ejecútalo con la opción de 100 y revisa el resultado.' },
          { t: 'Calcula los porcentajes con código, no con IA', copiar: 'Escribe en src/informe.py una función que, a partir de salidas/temas.csv, calcule el porcentaje de comentarios por tema y por departamento, ocultando los grupos de menos de 5 respuestas.', espera: 'Una tabla de porcentajes calculada por código y que respeta tu regla de privacidad.' },
          { t: 'Anota el ahorro en el presupuesto', copiar: 'Añade a docs/presupuesto.md una sección “Cribado” con: comentarios totales, los que pasan a la IA, el porcentaje ahorrado y el coste con y sin embudo que te dicto: [pega las cifras de la calculadora].', espera: 'El presupuesto muestra cuánto ahorra la arquitectura. Es el dato que más convence a dirección.' },
        ],
      })}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Batch API:</span> el análisis mensual no corre prisa. Enviado por lotes asíncronos, cuesta un 50 % menos, y el descuento se suma al de la caché.</p>
        <p><span class="text-white">Caché de instrucciones:</span> si las instrucciones fijas son largas y se repiten en cada lote, la caché de prompts abarata su relectura. Lo verás al automatizar con la API.</p>
        <p><span class="text-white">Auditoría:</span> como las cifras salen del código, el mismo análisis repetido da el mismo resultado. Con datos de personas, eso no es opcional.</p>
      `)}

      ${hazloAhora({
        minutos: 20,
        texto: 'Coge la exportación de comentarios de tu última encuesta real (sin pasársela a nadie) y, en Excel, cuenta tú los vacíos y los repetidos más típicos. ¿Qué porcentaje del total son? Después elige otro proceso de tu trabajo con datos de People Connect y rellena la tabla de diseño: ¿qué pasos haces hoy a mano que serían código, cuáles necesitarían IA y cuáles debe seguir decidiendo una persona?',
        entregable: 'tu porcentaje real de cribado y un primer diseño de automatización con la frontera bien trazada.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('codigo-o-ia', '¿Código, regla, IA o persona?', 'La comparativa de las seis formas, las preguntas del árbol y los síntomas, en una página.')}

      ${versionCliente('El embudo es lo que hace rentable el servicio: el coste en IA de analizar una encuesta queda en céntimos o pocos euros, y lo que cobras es el método, la fiabilidad y la privacidad. Además, puedes prometer cifras exactas y repetibles, y una tabla de diseño que explica qué hace la IA y qué no.')}

      ${piezaInsignia('El Copiloto tiene su embudo: cribado con Python, alertas a una persona, clasificación por API preparada y porcentajes calculados por código.')}

      ${repaso([
        { p: '¿Por qué los porcentajes por tema se calculan con código y no los pide a la IA?', r: 'Porque el código es exacto y repetible; un modelo puede equivocarse en un conteo y dar cifras distintas cada vez.' },
        { p: '¿Qué se hace con un comentario que menciona acoso?', r: 'Python lo detecta y lo aparta; no se analiza con IA. Lo gestiona una persona según el protocolo de la empresa.' },
        { p: '¿Por qué hay que revisar una muestra de lo descartado?', r: 'Porque un filtro puede tirar información valiosa (un “me voy” muy corto). Verificar el filtro es parte del trabajo.' },
        { p: '¿Cuánto descuenta la Batch API y cuándo usarla?', r: 'Un 50 %, para trabajos que no necesitan respuesta inmediata, como el análisis mensual.' },
        { p: '¿Qué sale más barato: que la IA procese 10.000 filas o que escriba el script que las procesa?', r: 'Que escriba el script: se paga una vez, corre gratis cada mes y lo puedes leer y probar.' },
        { p: '¿Cuándo una regla de palabras clave es peor que la IA?', r: 'Cuando el significado depende del contexto: sinónimos, ironía o negaciones (“no está mal”).' },
      ])}

      ${fuente(`precios y Batch API: referencia oficial de la API de Claude (${MODELOS_FECHA}). Ver docs/fuentes.md.`)}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const v = (id) => Math.max(0, parseFloat($('#cb-' + id).value) || 0);
      const usd = (n) => '$' + n.toFixed(2).replace('.', ',');
      const costeDe = (n, m, f) => {
        const peticiones = Math.ceil(n / 50);
        return ((n * 55 + peticiones * 600) / 1e6 * m.entrada + n * 60 / 1e6 * m.salida) * f;
      };
      const calcular = () => {
        const n = Math.round(v('n'));
        const quitar = (p, base) => Math.round(base * Math.min(100, p) / 100);
        const vac = quitar(v('vac'), n), dup = quitar(v('dup'), n), cor = quitar(v('cor'), n);
        const ia = Math.max(0, n - vac - dup - cor);
        const m = MODELOS.find(x => x.id === $('#cb-modelo').value);
        const f = $('#cb-batch').checked ? DESCUENTO_BATCH : 1;
        const filas = [['Comentarios', n], ['− vacíos', vac], ['− repetidos', dup], ['− muy cortos', cor], ['= a la IA', ia]];
        $('#cb-embudo').innerHTML = filas.map(([t, x], i) => `<li class="grid grid-cols-[7rem_minmax(0,1fr)_4rem] items-center gap-3 text-sm">
          <span class="${i === 4 ? 'font-medium text-senal' : 'text-tinta'}">${t}</span>
          <span class="h-2.5 bg-borde"><span class="block h-2.5 ${i === 4 ? 'bg-senal' : i === 0 ? 'bg-tenue' : 'bg-tenue/40'}" style="width:${n ? x / n * 100 : 0}%"></span></span>
          <span class="text-right tabular-nums text-white">${x.toLocaleString('es-ES')}</span></li>`).join('');
        const sin = costeDe(n, m, 1), con = costeDe(ia, m, f);
        $('#cb-res').innerHTML = [
          ['Todo con IA, sin embudo', usd(sin), 'text-white'],
          [`Con embudo${f < 1 ? ' + Batch' : ''}`, usd(con), 'text-senal'],
          ['Ahorro por análisis', usd(sin - con), 'text-ok'],
          ['Ahorro', sin ? Math.round((1 - con / sin) * 100) + ' %' : '0 %', 'text-ok'],
        ].map(([t, x, c]) => `<div><p class="text-tenue">${t}</p><p class="mt-0.5 font-display text-2xl font-semibold tabular-nums ${c}">${x}</p></div>`).join('');
      };
      raiz.querySelectorAll('[id^="cb-"]').forEach(el => (el.oninput = calcular));
      calcular();
    },
  };
})();
