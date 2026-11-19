// Pilar 03, lección "Ejemplos que enseñan y un conjunto de referencia para medir" (formato v3)
// Fuentes: guía oficial "Prompting best practices" (Use examples effectively) y guía oficial de auditoría de prompts. Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const A_FONDO = [
    { t: 'Los ejemplos pesan mucho', d: 'Claude se fija en todo lo que ve en un ejemplo: el formato, la longitud, el tono, hasta las palabras. Si un ejemplo contradice una instrucción, el ejemplo suele imponerse. Por eso se eligen con tanto cuidado como las reglas.' },
    { t: 'Enseñar no es medir', d: 'Los ejemplos van dentro del prompt y enseñan el criterio. El conjunto de referencia va fuera y sirve para medir. Si un caso está en los dos sitios, la medición deja de valer: es dar las respuestas del examen.' },
    { t: 'El “por qué” del ejemplo', d: 'Un ejemplo con la razón de su respuesta enseña la regla de fondo; sin ella, Claude solo puede copiar la superficie. Es la misma idea que explicar el porqué de cada regla en un prompt.' },
    { t: 'Cada ejemplo se paga en cada petición', d: 'Si clasificas 3.000 comentarios en lotes, los ejemplos viajan en cada lote. Cinco ejemplos útiles valen la pena; veinte sin medir son coste y posible sesgo. La parte fija del prompt se puede cachear cuando automatices.' },
    { t: 'Con pocos casos, cada fallo pesa mucho', d: 'Con 10 casos de referencia, un fallo mueve el acierto un 10 %. Unas decenas de casos etiquetados por ti (30 en el proyecto) ya dan una señal útil para comparar versiones.' },
    { t: 'Los ejemplos envejecen', d: 'Si People Connect cambia sus códigos o tu empresa redefine las categorías, los ejemplos antiguos enseñan el criterio antiguo. Se versionan con el prompt y se revisan cuando cambian las reglas.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Seis formas de enseñar y controlar el criterio',
    cols: ['Qué aporta', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Instrucciones solas', celdas: ['Claridad, sin coste extra.', 'La tarea es clara y el modelo ya la hace bien: resumir, traducir, extraer campos evidentes.', 'El criterio tiene matices en los que dos expertos discrepan.'] },
      { nombre: 'Reglas explícitas', celdas: ['Criterio escrito, barato y auditable.', 'El criterio se puede expresar: “voluntaria si el código empieza por V”, “el nivel no cambia la familia”.', 'El criterio es tácito (“lo reconozco cuando lo veo”), como la ironía.'] },
      { nombre: '3-5 ejemplos difíciles', celdas: ['Enseñan el criterio tácito y el formato.', 'Hay casos frontera reales: ironía, dos temas, abreviaturas, inglés.', 'Solo tienes ejemplos fáciles, o todos de la misma clase: sesgarían.'] },
      { nombre: 'Muchos ejemplos (10 o más)', celdas: ['Cubren muchas clases y fronteras finas.', 'Hay muchas categorías raras y has medido que cada ejemplo suma.', 'No lo has medido: cuestan en cada petición y pueden sesgar.'] },
      { nombre: 'Conjunto de referencia', celdas: ['Mide; no enseña.', 'El resultado se repite cada mes o llega a dirección: cualquier cambio se mide contra él.', 'Nunca dentro del prompt. Tampoco hace falta para una consulta de una vez que revisas entera.'] },
      { nombre: 'Revisión humana', celdas: ['Control donde el error es caro.', 'Hay casos ambiguos o con consecuencias para personas.', 'Como sustituto de mejorar el prompt: si medio lote va a revisión, el problema está antes.'] },
    ],
    nota: '<span class="text-white">Orden de preferencia:</span> primero una regla clara (barata y auditable); si el criterio no se deja escribir, ejemplos difíciles; y siempre que el resultado se repita, un conjunto de referencia para saber si mejoras o empeoras.',
  };

  const ARBOL = {
    id: 'ejemplos-que-uso',
    titulo: '¿Instrucciones, reglas, ejemplos o referencia?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es una tarea de una sola vez cuyo resultado vas a revisar entero tú?', ayuda: 'Por ejemplo, traducir una descripción de puesto para una oferta.', si: 'solo-instr', no: 'q2' },
      q2: { p: '¿Puedes escribir el criterio como reglas claras?', ayuda: 'Fórmulas, condiciones, tablas de correspondencia.', si: 'q3', no: 'q4' },
      q3: { p: '¿Con esas reglas el resultado ya sale bien en tu conjunto de referencia?', si: 'reglas', no: 'q4' },
      q4: { p: '¿Tienes casos difíciles reales que muestran dónde está la frontera?', ayuda: 'Ironía, dos temas, abreviaturas, puestos en inglés.', si: 'q5', no: 'recoger' },
      q5: { p: '¿Los fallos se concentran en un tipo concreto de caso?', si: 'ejemplo-tipo', no: 'pocos' },
    },
    resultados: {
      'solo-instr': { t: 'Instrucciones claras, sin más', porque: 'Si vas a revisarlo todo y no se repite, medir y preparar ejemplos cuesta más de lo que aporta.', ojo: 'Si te descubres haciéndolo cada mes, ya no es de una vez: guarda el prompt y crea una referencia.' },
      reglas: { t: 'Reglas explícitas + conjunto de referencia', porque: 'Una regla es más barata que un ejemplo, se audita leyéndola y no sesga hacia una clase.', ojo: 'Vuelve a medir cuando cambien los códigos de People Connect o las categorías.' },
      recoger: { t: 'Primero, recoge y etiqueta casos', porque: 'Sin casos reales difíciles tus ejemplos serían inventados y fáciles: no enseñarían nada. Etiqueta unas decenas (ficticios o anonimizados) y sepáralos en ejemplos y referencia.', ojo: 'No inventes ejemplos de laboratorio: Claude aprendería un mundo que no es el tuyo.' },
      'ejemplo-tipo': { t: 'Un ejemplo dirigido (o reescribir la regla)', porque: 'Un fallo concentrado se arregla con un ejemplo de ese tipo. Si puedes expresarlo como regla (“el nivel no cambia la familia”), mejor la regla.', ojo: 'Mide antes y después: si sube ese tipo pero baja otro, el ejemplo está sesgando.' },
      pocos: { t: '3-5 ejemplos difíciles y variados + referencia', porque: 'Fallos repartidos indican un criterio tácito: varios ejemplos de fronteras distintas lo enseñan mejor que un párrafo.', ojo: 'Ninguno puede venir del conjunto de referencia.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Ahora ve salario en todas partes.', causa: 'Los ejemplos están desequilibrados: casi todos son de una clase.', arreglo: 'Varía las clases de los ejemplos y mide el acierto por categoría, no solo el global.' },
    { sintoma: 'Copia frases de los ejemplos en sus respuestas.', causa: 'Un único “ejemplo perfecto”, o ejemplos demasiado parecidos a los datos.', arreglo: 'Varios ejemplos distintos, marcados como ilustrativos y en su etiqueta.' },
    { sintoma: 'El acierto ha subido de golpe al 98 % tras añadir ejemplos.', causa: 'Algún ejemplo sale del conjunto de referencia: el examen se ha filtrado.', arreglo: 'Sustitúyelo por otro caso y vuelve a medir.' },
    { sintoma: 'Las explicaciones se han vuelto de una línea.', causa: 'Todos los ejemplos son cortos y Claude imita su longitud.', arreglo: 'Incluye un ejemplo con la extensión que quieres o dila en el formato.' },
    { sintoma: 'Arreglé un caso y se rompieron otros dos.', causa: 'Se mejora a ojo, sin conjunto de referencia.', arreglo: 'Mide siempre antes y después contra la misma referencia.' },
    { sintoma: 'La factura subió desde que puse veinte ejemplos.', causa: 'Los ejemplos viajan en cada petición de cada lote.', arreglo: 'Quédate con los que mueven el acierto; para la parte fija, caché de prompts.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { instr: 'Instrucciones claras', reglas: 'Reglas explícitas', ejemplos: 'Añadir ejemplos', referencia: 'Conjunto de referencia', revision: 'Revisión humana' };
  const CASOS_1 = [
    { s: 'Traducir al inglés una descripción de puesto de People Connect para una oferta; la revisas tú antes de publicarla.', ok: 'instr', por: 'Tarea clara, de una vez y revisada entera: no hace falta más.' },
    { s: 'Pasar el código de motivo de baja de People Connect a “voluntaria” o “involuntaria”.', ok: 'reglas', por: 'Es una tabla de correspondencia: una regla exacta (mejor aún, código) acierta siempre. Los ejemplos sobran.' },
    { s: 'Clasificar comentarios de la entrevista de salida que a menudo son irónicos.', ok: 'ejemplos', por: 'La ironía es criterio tácito: dos o tres ejemplos con su porqué lo enseñan mejor que una definición.' },
    { s: 'Has cambiado el prompt de motivos de salida y te parece que clasifica mejor.', ok: 'referencia', por: '“Parece” no basta: mide la versión nueva y la antigua contra el mismo conjunto etiquetado.' },
    { s: 'Comentarios de salida que mencionan acoso.', ok: 'revision', por: 'Tiene consecuencias para personas: la IA puede señalarlos, pero los lee y decide una persona.' },
    { s: 'El normalizador de puestos falla casi solo con puestos en inglés.', ok: 'ejemplos', por: 'Fallo concentrado en un tipo: un ejemplo dirigido (o una regla “clasifica por la función, también en inglés”).' },
  ];
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Antes de usar el sentimiento de titulares como variable de tu modelo.', ok: 'referencia', por: 'Necesitas saber cuánto acierta: etiqueta tú un conjunto de titulares y mide antes de meterlo en el modelo.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Resumir en cinco líneas el comunicado mensual de la Fed para tus notas.', ok: 'instr', por: 'Tarea clara y para ti: instrucciones y revisión propia.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Asignar cada país de Eurostat a una región (norte, sur, este, oeste) para el panel.', ok: 'reglas', por: 'Es una lista que decides tú: escríbela. Que el modelo la “deduzca” solo añade dudas.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Clasificar noticias por tema: confunde alquiler turístico con alquiler residencial.', ok: 'ejemplos', por: 'Frontera fina y concreta: un par de ejemplos que la marquen, y medir.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Asignar cada puesto a un grupo de igual valor para el registro.', ok: 'revision', por: 'Decisión con efectos legales: la IA puede proponer, pero valida la comisión.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Clasificar incidencias en ocho categorías; los fallos están repartidos y los técnicos usan jerga.', ok: 'ejemplos', por: 'Criterio tácito y fallos repartidos: 3-5 ejemplos difíciles y variados.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Has añadido tres ejemplos al clasificador de incidencias. ¿Ha mejorado?', ok: 'referencia', por: 'Solo lo sabes midiendo contra la referencia, también por categoría.' },
  ];
  const DIAG = { bien: 'Está bien', fuga: 'Fuga del examen', sesgo: 'Sesga el resultado', sobra: 'Sobra', falta: 'Falta algo' };
  const CASOS_3 = [
    { s: 'Ejemplo: “Genial, otra reorganización más” → liderazgo, con su porqué.', ok: 'bien', por: 'Caso difícil (ironía) y con la razón: enseña el criterio.' },
    { s: 'Ejemplo: “Me pagan poco” → salario.', ok: 'sobra', por: 'Caso obvio que el modelo ya acierta: ocupa tokens sin enseñar nada.' },
    { s: 'Un ejemplo copiado de la fila 12 de datos/ficticios/referencia.csv.', ok: 'fuga', por: 'Está en el examen: el acierto subirá sin que el prompt mejore.' },
    { s: 'Los cuatro ejemplos son comentarios negativos.', ok: 'sesgo', por: 'Claude aprenderá que todo comentario es una queja; los positivos también tienen tema.' },
    { s: 'Ningún ejemplo explica por qué se eligió el tema.', ok: 'falta', por: 'Sin el porqué, Claude copia la superficie en lugar de la regla.' },
    { s: 'Los ejemplos van dentro de &lt;ejemplos&gt;, cada uno en su &lt;ejemplo&gt;.', ok: 'bien', por: 'Así no se confunden con las instrucciones ni con los datos.' },
    { s: '“No tenemos referencia: se ve que funciona.”', ok: 'falta', por: 'Sin conjunto de referencia no sabes si el siguiente cambio mejora o empeora.' },
  ];

  const RETO_SOLUCION = `<ejemplos>
<ejemplo>
Incidencia: "Salta el diferencial de la línea 3 al arrancar la bomba"
Categoría: eléctrica
Por qué: aunque mencione la bomba, el fallo está en el circuito eléctrico.
</ejemplo>
<ejemplo>
Incidencia: "Fuga de aceite en el cilindro de la prensa 2"
Categoría: hidráulica
Por qué: aceite a presión en un actuador es hidráulica, no mecánica.
</ejemplo>
<ejemplo>
Incidencia: "Sala de servidores a 31 grados, el PLC da alarma"
Categoría: climatización
Por qué: la causa es la temperatura; la alarma es la consecuencia.
</ejemplo>
<ejemplo>
Incidencia: "Mirar lo de ayer"
Categoría: revisar
Por qué: sin información suficiente no se clasifica; va a una persona.
</ejemplo>
</ejemplos>

Conjunto de referencia: datos/ficticios/referencia_incidencias.csv
- 40 incidencias, al menos 4 por categoría.
- Las etiqueta el jefe de mantenimiento, que es quien tiene el criterio.
- Ninguna coincide con los ejemplos.
- Medida: acierto global, acierto por categoría y lista de fallos.
- Se vuelve a medir con cada cambio de prompt o de categorías.`;

  // ---------- Etapa 4 · Aplicar ----------
  const AMBITOS = {
    intro: 'Elegir ejemplos y medir con una referencia sirve igual fuera de RR. HH.; cambian las fronteras difíciles y los riesgos.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Sentimiento de titulares para tu modelo de trading del SPY.', cambia: 'Los ejemplos difíciles son titulares ambiguos (“la Fed mantiene los tipos”: neutral o positivo según lo que esperaba el mercado). La referencia la etiquetas tú con un criterio escrito.', riesgo: 'Si los ejemplos o la referencia salen del periodo de prueba del backtest, mezclas información del futuro. Sácalos de un periodo anterior.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Clasificar noticias y notas metodológicas de Eurostat por tema.', cambia: 'Ejemplos de fronteras finas (alquiler turístico frente a residencial, precio nominal frente a real) y una referencia pequeña revisada por ti.', riesgo: 'Cuando Eurostat cambia una metodología, tus ejemplos pueden enseñar el criterio antiguo: revísalos con cada cambio.' },
      { ambito: 'Brecha salarial', caso: 'Proponer el grupo de igual valor de cada puesto.', cambia: 'Los ejemplos solo ilustran el método de valoración que ha aprobado la comisión; la referencia la valida la propia comisión.', riesgo: 'Es una decisión con efectos legales: la IA propone y una persona decide. Nunca uses su salida como resultado final.' },
    ],
  };

  // Ejemplo resuelto: ejemplos que enseñan a normalizar los puestos de People Connect
  const COMENTADO = {
    titulo: 'Normalizar los puestos de People Connect a familias profesionales',
    encargo: 'Necesito la plantilla por familia profesional, pero en People Connect cada puesto está escrito de una forma.',
    planteamiento: [
      '<span class="text-white">¿Basta con explicarlo?</span> No del todo. “Agrupa por familia” deja dudas en los casos raros (abreviaturas, inglés, niveles). Los ejemplos enseñan ese criterio mejor que un párrafo.',
      '<span class="text-white">¿Qué ejemplos elijo?</span> Los difíciles, no los obvios: una abreviatura, un puesto en inglés, un nivel que no cambia la familia y un caso que debe ir a revisión.',
      '<span class="text-white">¿Cómo sabré si mejora?</span> Con un conjunto de referencia de 40 puestos que etiqueto yo y que nunca entra en el prompt.',
      '<span class="text-white">¿Qué hago con lo dudoso?</span> Que no adivine: una salida “revisar” que va a una persona.',
    ],
    partes: [
      {
        etiqueta: 'Contexto y para qué sirve',
        texto: 'En People Connect (nuestro SAP de RR. HH.) la denominación del puesto se escribe a mano y hay cientos de variantes. Necesito asignar cada denominación a una familia profesional para contar la plantilla por familia en el informe mensual.',
        por: 'Dice de dónde viene el desorden y para qué se usa el resultado. Así Claude entiende que importa la coherencia (contar), no la elegancia del nombre.',
      },
      {
        etiqueta: 'Las familias permitidas',
        texto: '<familias>\nproducción · mantenimiento · logística y almacén · calidad · comercial · ingeniería e I+D · administración y finanzas · personas (RR. HH.) · sistemas (IT) · dirección\n</familias>',
        por: 'Lista cerrada: el resultado tiene que poder sumarse. Si Claude pudiera inventar familias, cada mes habría una nueva.',
      },
      {
        etiqueta: 'Los ejemplos: solo casos difíciles y variados',
        texto: '<ejemplos>\n<ejemplo>\nPuesto: "Téc. Mant. Eléctrico II"\nFamilia: mantenimiento\nPor qué: las abreviaturas y el nivel (II) no cambian la familia.\n</ejemplo>\n<ejemplo>\nPuesto: "Key Account Manager Iberia"\nFamilia: comercial\nPor qué: los puestos en inglés se clasifican por su función.\n</ejemplo>\n<ejemplo>\nPuesto: "Responsable Calidad Proveedores"\nFamilia: calidad\nPor qué: ser responsable no lo convierte en dirección; manda la función.\n</ejemplo>\n<ejemplo>\nPuesto: "Técnico de proyectos"\nFamilia: revisar\nPor qué: puede ser ingeniería o sistemas; sin más datos, no se adivina.\n</ejemplo>\n</ejemplos>',
        por: 'Cuatro ejemplos, cada uno enseña una regla distinta. El “Por qué” de cada uno hace que Claude aprenda el criterio y no solo copie la respuesta. El último enseña algo que una explicación suele olvidar: cuándo no decidir.',
      },
      {
        etiqueta: 'La instrucción y el formato',
        texto: 'Asigna una familia de <familias> a cada puesto de la lista. Si no puedes decidir con seguridad, responde "revisar". Devuelve una tabla con dos columnas: puesto_original | familia.\n\n<puestos>\n{{PUESTOS_UNICOS}}\n</puestos>',
        por: 'Le paso los puestos únicos, no los 3.000 empleados: menos tokens y ningún dato personal. La tabla de dos columnas se cruza después en Excel o Python con la exportación completa.',
      },
    ],
    descartado: 'Un único “ejemplo perfecto”: Claude lo copiaría demasiado. Tampoco uso puestos del conjunto de referencia como ejemplos, porque sería darle las respuestas del examen y el acierto subiría sin que el prompt mejorara.',
    cierre: 'Mide el acierto contra tus 40 puestos etiquetados antes y después de añadir los ejemplos. Cuando una familia falle mucho, añade un ejemplo de ese caso, no una regla más larga.',
  };

  const CANDIDATOS = [
    { t: 'El sueldo no ha subido en tres años.', tema: 'salario', rasgos: ['salario'] },
    { t: 'Me pagan poco.', tema: 'salario', rasgos: ['salario'] },
    { t: 'Genial, otra reorganización más.', tema: 'liderazgo', rasgos: ['liderazgo', 'ironia'] },
    { t: 'Con el teletrabajo rindo más, pero el salario no compensa la subida de precios.', tema: 'salario (2.º: teletrabajo)', rasgos: ['salario', 'teletrabajo', 'dos'] },
    { t: 'Mi responsable nunca da feedback.', tema: 'liderazgo', rasgos: ['liderazgo'] },
    { t: 'El salario está bien, no me quejo.', tema: 'salario', rasgos: ['salario', 'positivo'] },
    { t: 'Más cursos de Excel avanzado, por favor.', tema: 'formación', rasgos: ['formacion'] },
    { t: 'Turnos imposibles en temporada alta.', tema: 'carga de trabajo', rasgos: ['carga'] },
  ];

  const LUGARES = [
    { id: 'ejemplos', donde: 'Ejemplos', ruta: '&lt;ejemplos&gt; en prompts/clasificar_comentarios.md', quien: 'Enseñan el criterio dentro del prompt.', cuando: '3 a 5, variados, y cubriendo los casos difíciles. Son la señal más fuerte del prompt: Claude imita su longitud, tono y forma.' },
    { id: 'referencia', donde: 'Conjunto de referencia', ruta: 'datos/ficticios/referencia.csv', quien: 'Comentarios etiquetados a mano por ti. Nunca entran en el prompt.', cuando: 'Es tu examen: cada cambio de prompt se mide contra él.' },
    { id: 'evaluar', donde: 'Script de evaluación', ruta: 'src/evaluar.py', quien: 'Ejecuta el prompt sobre la referencia y da el % de acierto y los fallos.', cuando: 'Antes y después de cada cambio. Así se mejora un prompt con datos y no con impresiones.' },
  ];

  const EJEMPLOS_PROMPT = `<ejemplos>
<ejemplo>
Comentario: "Genial, otra reorganización más."
Tema: liderazgo
Por qué: es irónico; critica cómo se dirigen los cambios, no los cambios en sí.
</ejemplo>
<ejemplo>
Comentario: "Con el teletrabajo rindo más, pero el salario no compensa la subida de precios."
Tema: salario · Segundo tema: teletrabajo
Por qué: la queja principal es el salario; el teletrabajo se valora en positivo.
</ejemplo>
<ejemplo>
Comentario: "El salario está bien, no me quejo."
Tema: salario
Por qué: un comentario positivo también tiene tema.
</ejemplo>
<ejemplo>
Comentario: "Más cursos de Excel avanzado, por favor."
Tema: formación
</ejemplo>
</ejemplos>`;

  window.LECCIONES['prompting/ejemplos'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "ejemplos-referencia"
    html: () => `
      ${encargo({
        cita: 'He cambiado el prompt y ahora “parece” que clasifica mejor. ¿Cómo lo sé de verdad?',
        quien: 'Tú, afinando la clasificación de comentarios.',
        texto: 'Dos ideas que separan a quien juega con prompts de quien construye sistemas. La primera: unos pocos ejemplos bien elegidos enseñan el criterio mejor que cualquier explicación. La segunda: un prompt solo mejora si lo mides contra un examen fijo, un conjunto de referencia que tú has etiquetado a mano.',
      })}

      ${etapa(1, 'Entender', 'Qué hace un ejemplo dentro del prompt, por qué pesa tanto y por qué medir es otra cosa.')}

      <section class="space-y-4">
        ${apartado('Ejemplos para enseñar, referencia para medir')}
        ${dondeVa(LUGARES, ['ejemplos', 'referencia'], '<span class="text-white">La regla que no se puede romper:</span> los comentarios del conjunto de referencia nunca se usan como ejemplos del prompt. Sería como dar las respuestas del examen: el acierto subiría sin que el prompt mejorara.')}
      </section>

      ${esquema({
        titulo: 'ejemplos y referencia, cada uno en su sitio',
        nodos: [
          { quien: 'Tú', t: 'Etiquetar casos reales', d: 'Unas decenas, con tu criterio.' },
          { quien: 'Tú', t: 'Separar', d: '3-5 difíciles a ejemplos; el resto, a la referencia.' },
          { quien: 'Tú', t: 'Prompt con ejemplos', d: 'Cada uno con su porqué.' },
          { quien: 'Claude', t: 'Clasifica la referencia', d: 'Sin haberla visto nunca.' },
          { quien: 'Código', t: 'Compara', d: 'Acierto global, por categoría y fallos.' },
          { quien: 'Tú', t: 'Decidir', d: '¿Un ejemplo, una regla o nada?' },
        ],
        nota: 'La flecha que no existe es la importante: nada pasa de la referencia al prompt. Si eso ocurre, el porcentaje deja de medir el prompt y empieza a medir la memoria.',
      })}

      ${aFondo('Cómo influyen los ejemplos de verdad', A_FONDO)}

      ${etapa(2, 'Decidir', '¿Basta con instrucciones, conviene escribir reglas, añadir ejemplos o medir? Y cuándo un ejemplo empeora el resultado.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de unos ejemplos que enseñan lo que no querías', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Primero eliges ejemplos; después decides qué herramienta usar en casos de RR. HH. y de otros ámbitos; al final, diagnosticas un prompt ajeno.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Elige tus cuatro ejemplos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">La guía oficial pide ejemplos relevantes y diversos, que cubran los casos difíciles y no enseñen patrones que no querías. Elige cuatro.</p>
        <div class="rounded-lg border border-borde bg-panel p-5">
          <div id="ej-lista" class="grid gap-2 md:grid-cols-2"></div>
          <p id="ej-nota" class="mt-4 min-h-[3rem] text-sm leading-relaxed" aria-live="polite"></p>
        </div>
      </section>

      ${caja('Lo que la guía oficial advierte sobre los ejemplos', `
        <p><span class="text-white">Claude imita lo que ve:</span> si tus cuatro ejemplos son de salario, tenderá a ver salario en todas partes; si todos son cortos, sus explicaciones serán cortas.</p>
        <p><span class="text-white">Varios, no uno:</span> un único “ejemplo perfecto” se copia demasiado. Mejor 3-5 variados, marcados como ilustrativos y envueltos en ${codigo('&lt;ejemplo&gt;')}.</p>
        <p><span class="text-white">Solo donde aportan:</span> no hace falta enseñar lo que el modelo ya hace bien. Los ejemplos rinden en los casos difíciles: ironía, dos temas, comentarios positivos.</p>
      `)}

      <section class="space-y-4">
        ${decide({ id: 'ejemplos-1', titulo: 'Seis encargos con datos de People Connect: ¿qué necesitas?', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Mismas opciones, otros ámbitos. Si dudas, recorre el árbol de arriba.</p>
        ${decide({ id: 'ejemplos-2', titulo: 'Siete encargos de trading, vivienda, brecha salarial y operaciones', opciones: OPCIONES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica un prompt ajeno')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Un compañero te pasa su prompt de clasificación de comentarios de clima. Revisa cada decisión.</p>
        ${decide({ id: 'ejemplos-3', titulo: 'Siete decisiones sobre ejemplos y medición', opciones: DIAG, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Ejemplos y referencia para clasificar incidencias de mantenimiento',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Operaciones quiere clasificar sus incidencias en ocho categorías: eléctrica, mecánica, hidráulica, climatización, seguridad, limpieza, sistemas de planta y otra. Elige cuatro ejemplos (con su porqué) y describe el conjunto de referencia: cuántos casos, quién los etiqueta y qué medirás.',
        pistas: [
          '¿Dónde se confunden de verdad las categorías? Busca incidencias que mencionen una cosa y sean de otra.',
          '¿Quién tiene el criterio para etiquetar: tú o alguien de mantenimiento?',
          '¿Te basta el acierto global si una categoría pequeña falla siempre?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Cada ejemplo enseña una frontera distinta: síntoma frente a causa, aceite (hidráulica) frente a pieza (mecánica).',
          'El cuarto ejemplo enseña a no clasificar: es tan importante como los otros tres.',
          'La referencia la etiqueta quien tiene el criterio (mantenimiento), y se mide por categoría para ver sesgos.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Tu conjunto de referencia, la medición antes y después y un prompt comentado para llevarlo a tu trabajo.')}

      ${construimos({
        titulo: 'Tu primer conjunto de referencia y la medición antes y después',
        tiempo: '45 min',
        donde: 'En people-analytics, con Claude Code y Excel. Es la lección más importante del pilar: aquí empiezas a medir.',
        pasos: [
          { t: 'Prepara 30 comentarios para etiquetar', copiar: 'Elige 30 comentarios variados de datos/procesados/comentarios_para_ia.csv (de todos los temas, algunos ambiguos, alguno irónico) y crea datos/ficticios/referencia.csv con id_respuesta, comentario y una columna tema_correcto vacía. No la rellenes tú.', espera: 'Un CSV de 30 filas con la última columna vacía.' },
          { t: 'Etiquétalos tú, a mano', detalle: 'Ábrelo en Excel y rellena tema_correcto con tu criterio de experto en RR. HH. Este es el paso que ninguna IA puede hacer por ti: el examen refleja tu criterio.', espera: '30 comentarios con el tema correcto según tú. Unos 15 minutos.' },
          { t: 'Escribe el evaluador', copiar: 'Escribe src/evaluar.py que clasifique los comentarios de datos/ficticios/referencia.csv con el prompt de prompts/clasificar_comentarios.md, compare con tema_correcto y muestre el porcentaje de acierto y la lista de fallos (comentario, tema esperado, tema obtenido). Si no hay clave de API, haz la clasificación tú en esta sesión siguiendo el prompt al pie de la letra y calcula el acierto con Python.', espera: 'Un porcentaje de acierto de la versión actual. Apúntalo: es tu línea base.' },
          { t: 'Añade los ejemplos al prompt', detalle: 'Pega el bloque de ejemplos de abajo en prompts/clasificar_comentarios.md, entre <temas> e <instrucciones>. Comprueba que ninguno de sus comentarios está en referencia.csv.', espera: 'El prompt tiene cuatro ejemplos variados y ninguno pertenece al examen.' },
          { t: 'Mide otra vez y decide', copiar: 'Ejecuta de nuevo src/evaluar.py. Compara el acierto con la línea base y dime qué fallos se han corregido y si ha aparecido alguno nuevo.', espera: 'Dos porcentajes y un análisis de fallos. Si mejora, haz commit poniendo el acierto en el mensaje; si empeora, revisa qué patrón han enseñado los ejemplos.' },
        ],
      })}

      ${plantilla('Plantilla: bloque de ejemplos para la clasificación', EJEMPLOS_PROMPT, 'Cuatro ejemplos de casos difíciles: ironía, dos temas, positivo y un tema poco frecuente.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: ejemplos que enseñan el criterio')}
        ${promptComentado(COMENTADO)}
      </section>

      ${hazloAhora({
        minutos: 20,
        texto: 'Piensa en una tarea repetitiva de tu trabajo en la que uses o quieras usar la IA (clasificar motivos de baja, revisar descripciones de puesto…). Etiqueta a mano diez casos reales con tu criterio y guárdalos. Aunque aún no los uses, ya tienes el examen con el que medir cualquier prompt para esa tarea.',
        entregable: 'tu primer conjunto de referencia de un caso real de la empresa.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('ejemplos-referencia', 'Ejemplos y conjunto de referencia', 'Cuándo usar reglas, ejemplos o referencia, las preguntas para decidir y los síntomas, en una página.')}

      ${versionCliente('“Nuestro clasificador acierta un 92 % frente a una muestra etiquetada por vuestro propio equipo” es una frase que vende. Y el conjunto de referencia etiquetado con el cliente es también la forma de acordar qué significa “bien hecho”.')}

      ${piezaInsignia('El Copiloto ya se mide: conjunto de referencia de 30 comentarios etiquetados por ti, evaluador automático y un prompt con ejemplos cuyo acierto conoces.')}

      ${repaso([
        { p: '¿Cuántos ejemplos y cómo deben ser?', r: 'Entre 3 y 5, relevantes y variados, cubriendo los casos difíciles, cada uno en su etiqueta.' },
        { p: '¿Por qué los comentarios de referencia nunca van como ejemplos?', r: 'Porque el acierto subiría sin que el prompt mejorase: sería dar las respuestas del examen.' },
        { p: '¿Qué es un conjunto de referencia y quién lo etiqueta?', r: 'Un examen fijo de casos con la respuesta correcta, etiquetado a mano por quien tiene el criterio experto: tú.' },
        { p: 'Si todos tus ejemplos son de salario, ¿qué pasará?', r: 'Que Claude tenderá a ver salario en más comentarios: imita los patrones de los ejemplos.' },
        { p: '¿Cuándo prefieres escribir una regla a añadir un ejemplo?', r: 'Cuando el criterio se puede expresar con claridad: la regla es más barata, se audita leyéndola y no sesga hacia una clase.' },
        { p: 'El acierto sube de golpe al 98 % tras añadir ejemplos. ¿Qué compruebas primero?', r: 'Que ningún ejemplo venga del conjunto de referencia: sería una fuga del examen.' },
      ])}

      ${fuente('guía oficial “Prompting best practices”, sección “Use examples effectively”, y guía oficial de auditoría de prompts (ejemplos variados frente al “ejemplo perfecto”), consultadas en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const elegidos = new Set();
      $('#ej-lista').innerHTML = CANDIDATOS.map((c, i) => `
        <label class="flex cursor-pointer gap-3 rounded-md border border-borde p-3 text-sm hover:border-tenue/60">
          <input type="checkbox" data-i="${i}" class="mt-0.5 accent-[#C2410C]">
          <span><span class="text-white">“${c.t}”</span><span class="block text-xs text-tenue">${c.tema}</span></span></label>`).join('');
      const evaluar = () => {
        const sel = [...elegidos].map(i => CANDIDATOS[i]);
        const rasgos = new Set(sel.flatMap(c => c.rasgos));
        const temas = new Set(sel.map(c => c.tema.split(' ')[0]));
        const n = $('#ej-nota');
        if (sel.length < 4) { n.textContent = `Llevas ${sel.length} de 4.`; n.className = 'mt-4 min-h-[3rem] text-sm leading-relaxed text-tenue'; return; }
        const avisos = [];
        if (elegidos.has(0) && elegidos.has(1)) avisos.push('“El sueldo no ha subido” y “Me pagan poco” enseñan lo mismo: uno sobra');
        if (!rasgos.has('ironia')) avisos.push('falta un caso irónico, el más difícil');
        if (!rasgos.has('dos')) avisos.push('falta un comentario con dos temas');
        if (temas.size < 3) avisos.push('pocos temas distintos: Claude podría ver ese tema en todas partes');
        if (sel.filter(c => c.tema.startsWith('salario')).length >= 3) avisos.push('demasiado salario');
        n.textContent = avisos.length ? `Mejorable: ${avisos.join('; ')}.` : 'Buena selección: variada, sin duplicados y con los casos difíciles (ironía, dos temas).';
        n.className = `mt-4 min-h-[3rem] text-sm leading-relaxed ${avisos.length ? 'text-[#B91C1C]' : 'text-ok'}`;
      };
      raiz.querySelectorAll('#ej-lista input').forEach(c => (c.onchange = () => {
        const i = +c.dataset.i;
        if (c.checked && elegidos.size >= 4) { c.checked = false; return; }
        c.checked ? elegidos.add(i) : elegidos.delete(i);
        evaluar();
      }));
      evaluar();
    },
  };
})();
