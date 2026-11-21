// Pilar 00, lección "Cómo funciona Claude: lo que ve, lo que no y por qué se equivoca" (formato v4, explicación primero)
// El modelo mental de base: qué es un modelo de lenguaje, la conversación como contexto, herramientas, modelos y esfuerzo, límites.
// Fuentes: support.claude.com (/10574485 modelo, esfuerzo y razonamiento; /11095361 búsqueda web, razonamiento e investigación;
// /11647753 límites de uso; /16761823 chat y Cowork). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, repaso,
    esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const IDEAS = [
    { t: '1. Un modelo que predice texto', d: `
      <p>Claude es un modelo de lenguaje: aprendió de una cantidad enorme de texto a predecir cómo continúa un texto, palabra a palabra. De ahí salen a la vez sus capacidades (redactar, resumir, razonar, programar) y sus límites.</p>
      <p>No “busca” la respuesta en una base de datos: la genera. Por eso puede explicar con soltura algo que no sabe, y por eso el contexto que le das cambia tanto el resultado.</p>` },
    { t: '2. Sabe mucho, pero hasta una fecha', d: `
      <p>Lo que aprendió en su entrenamiento llega hasta una fecha de corte. De lo que pasó después, o de lo que es interno de tu empresa, no sabe nada salvo que se lo des o lo busque.</p>
      <p>Para lo reciente existe la búsqueda web; para lo interno, los archivos, los proyectos y los conectores.</p>` },
    { t: '3. La conversación es su única memoria de trabajo', d: `
      <p>En cada respuesta, Claude vuelve a leer todo lo que tiene delante: sus instrucciones, las tuyas, los archivos y la conversación entera. No “se acuerda” como una persona: relee.</p>
      <p>Esto explica tres cosas que te preguntarán: por qué lo dicho en un chat no está en otro, por qué en conversaciones muy largas rinde peor (hay mucho que releer y compite por su atención) y por qué una conversación larga gasta más uso.</p>` },
    { t: '4. Con herramientas, actúa', d: `
      <p>Además de escribir, Claude puede usar herramientas: buscar en la web, ejecutar código (para crear un Excel o hacer un cálculo exacto), leer tus archivos o tu correo con un conector. Cuando lo hace, lo ves en la conversación.</p>
      <p class="text-white">Regla útil: si algo tiene que ser exacto (sumar, contar, filtrar), pídele que lo haga con código en lugar de “de cabeza”.</p>` },
    { t: '5. Modelos y esfuerzo', d: `
      <p>Junto al botón de enviar puedes elegir el modelo y, en muchos casos, el esfuerzo y el razonamiento ampliado. Los modelos más capaces y el esfuerzo alto razonan mejor en tareas difíciles, pero tardan más y consumen más uso.</p>
      <p>Regla práctica: el modelo por defecto para el día a día; más capacidad o razonamiento para análisis complejos, decisiones o documentos largos.</p>` },
    { t: '6. Búsqueda, razonamiento e investigación', d: `
      <p>Tres funciones distintas. La <span class="text-white">búsqueda web</span> trae información actual. El <span class="text-white">razonamiento ampliado</span> le da tiempo para pensar antes de responder. La <span class="text-white">investigación</span> encadena muchas búsquedas durante unos minutos para un informe completo, y gasta el uso más rápido.</p>` },
    { t: '7. Por qué se equivoca', d: `
      <p>Las causas más habituales: le falta contexto y rellena con lo probable; el dato no estaba en su entrenamiento y lo “completa”; la conversación es tan larga que se le escapa algo; o la tarea exigía exactitud (una cifra) y la hizo de cabeza.</p>
      <p class="text-white">Cada causa tiene su remedio: contexto, fuentes, chat nuevo, código. Saber cuál es te permite arreglarlo en lugar de culpar a la herramienta.</p>` },
    { t: '8. Límites de uso', d: `
      <p>Los planes tienen límites de uso por periodo (en muchos, una ventana que se renueva cada pocas horas y un límite semanal). Lo que más gasta: conversaciones muy largas, archivos grandes repetidos, investigación y esfuerzo alto.</p>` },
    { t: '9. Dónde vive Claude', d: `
      <p>El mismo Claude aparece en varios sitios: el chat en la web, en la aplicación de escritorio y en el móvil (con proyectos, memoria, conectores y skills); Claude para Excel, PowerPoint y Outlook dentro de Office; y Claude Code para programar. Las tareas largas que antes se hacían en Cowork ahora conviven con el chat: le pides lo que necesitas y decide qué herramienta usar.</p>` },
  ];

  const SESION = {
    id: 'fu-rotacion',
    donde: 'Claude',
    titulo: 'Tres respuestas raras y su causa',
    situacion: 'Una compañera te enseña tres respuestas de Claude que no le cuadran. Diagnosticarlas es entender cómo funciona.',
    turnos: [
      { de: 'tu', t: '¿Cuál es la tasa de rotación media del sector químico en España este año?' },
      { de: 'claude', t: '<p>La rotación media del sector químico en España se sitúa en torno al 9-11 % anual…</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Una cifra con mucha seguridad y sin fuente. “Este año” puede ser posterior a su fecha de corte. Remedio: activar la búsqueda web y pedir la fuente (ideas 2 y 7).' },
      { de: 'tu', t: 'Busca en la web la fuente más reciente y oficial sobre rotación en el sector químico en España. Cita la fuente y el año; si no hay un dato oficial, dilo.' },
      { de: 'claude', t: '<p>He buscado en varias fuentes. No hay un dato oficial único de rotación del sector químico; lo más cercano es [estudio, año], que da [dato] con esta metodología… Te recomiendo tomarlo como referencia orientativa.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Con búsqueda y la instrucción de citar o decir que no hay dato, la respuesta es útil y honesta. Así se trabaja con cualquier cifra externa.' },
      { de: 'tu', t: 'Suma la columna de horas extra de este Excel y dime el total por departamento.' },
      { de: 'claude', t: '<p>He cargado el archivo y lo he calculado con código: [tabla por departamento]. Total: 1.284,5 horas.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Para sumar, usa código: la cifra sale exacta y comprobable. Si lo hubiera hecho “de cabeza”, podría fallar en una cifra (idea 4).' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases que usa quien entiende cómo funciona',
    intro: 'Cada una ataca una de las causas de error.',
    frases: [
      { idea: 'Datos actuales', frase: 'Busca en la web {tema}. Cita la fuente y la fecha; si no hay un dato fiable, dilo.', nota: 'Su conocimiento tiene fecha de corte.' },
      { idea: 'Cálculos exactos', frase: 'Calcúlalo con código a partir del archivo y enséñame la tabla.', nota: 'Contar y sumar no se hace de cabeza.' },
      { idea: 'Pensar más', frase: 'Es una decisión importante: analiza las opciones a fondo antes de recomendar.', nota: 'O activa el razonamiento ampliado junto al botón de enviar.' },
      { idea: 'Chat demasiado largo', frase: 'Resume lo decidido para empezar un chat nuevo.', nota: 'Relee todo en cada respuesta: lo largo rinde peor y gasta más.' },
      { idea: 'Saber qué usó', frase: '¿De dónde has sacado esto: de tu conocimiento, de la web, del archivo o de un conector?', nota: 'Distinguir la fuente es distinguir el riesgo.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const CAUSAS = {
    fecha: { t: 'Fecha de corte o dato externo', porque: 'Pide algo reciente o un dato concreto de fuera: puede no estar en su entrenamiento y lo completa con lo probable.', ojo: 'Activa la búsqueda web y pide que cite la fuente y la fecha.' },
    calculo: { t: 'Calculado “de cabeza”', porque: 'Una suma, un recuento o un porcentaje hechos generando texto pueden fallar en una cifra.', ojo: 'Pide que lo calcule con código a partir del archivo.' },
    largo: { t: 'Conversación demasiado larga', porque: 'Relee todo en cada respuesta: con mucho acumulado se le escapan detalles y gasta más uso.', ojo: 'Pide un resumen y sigue en un chat nuevo.' },
    otro: { t: 'Lo que está en otro chat no existe aquí', porque: 'Cada conversación es independiente; solo comparten tus instrucciones, la memoria y, dentro de un proyecto, sus archivos.', ojo: 'Lo que deba saberse siempre, a instrucciones o a un proyecto.' },
    contexto: { t: 'Le falta contexto', porque: 'Sin detalles de tu situación, rellena con lo más habitual.', ojo: 'Quién lo lee, para qué y con qué datos.' },
  };
  const REGLAS = [
    ['calculo', /(suma|total|media|porcentaje|cuenta|cifra (mal|incorrecta)|calculo|recuento)/],
    ['fecha', /(este ano|actual|ultim[oa]s?|reciente|noticia|ley nueva|dato del sector|estadistica|precio)/],
    ['otro', /(otro chat|ayer le dije|ya se lo dije|no se acuerda de)/],
    ['largo', /(conversacion (muy )?larga|llevamos mucho|al principio|se le olvida|empeora)/],
    ['contexto', /(generic|de manual|no es lo que queria|muy general)/],
  ];
  const RESPONDEDOR = {
    id: 'fu-causa',
    titulo: '¿Por qué ha fallado Claude?',
    etiqueta: 'Causa probable',
    intro: 'Describe la respuesta que no te cuadra y te digo la causa más probable y su remedio. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: me dio una cifra de rotación del sector sin fuente',
    ejemplos: ['Me dio un dato del sector de este año sin fuente', 'La suma de horas extra no cuadra', 'No se acuerda de lo que le dije ayer en otro chat', 'Llevamos mucho rato y empeora', 'La respuesta es muy general'],
    responder: (texto) => { const r = REGLAS.find(([, re]) => re.test(norm(texto))); return r ? CAUSAS[r[0]] : null; },
    preguntaClaude: (texto) => `Tu respuesta anterior tiene este problema: "${texto}". ¿Cuál crees que es la causa (falta de contexto, dato fuera de tu conocimiento, cálculo sin código, conversación larga) y cómo lo corregimos?`,
  };

  const CREENCIAS = {
    id: 'fu-creencias',
    titulo: 'Lo que dice la gente sobre Claude',
    intro: 'Frases que oirás en la formación. Pulsa las que son falsas o engañosas.',
    lineas: [
      { t: '“Claude busca las respuestas en internet.”', fallo: 'Solo si usa la búsqueda web (lo verás en la conversación). Si no, genera a partir de lo que aprendió, hasta su fecha de corte.' },
      { t: '“Aprende de lo que le cuento y mejora para todos.”', fallo: 'El modelo no cambia con tus conversaciones. Lo que “recuerda” sale de tus instrucciones, la memoria y los proyectos.' },
      { t: '“Si lo dice con seguridad, será verdad.”', fallo: 'Escribe igual de bien cuando acierta que cuando se equivoca.' },
      { t: '“Lo que dices en un chat no lo sabe en otro.”' },
      { t: '“Cuanto más larga la conversación, mejor me conoce.”', fallo: 'Al contrario: con mucho acumulado rinde peor y gasta más. Lo estable, a instrucciones.' },
      { t: '“Para sumar una columna, mejor pegarle los números.”', fallo: 'Mejor el archivo y que lo calcule con código: exacto y comprobable.' },
      { t: '“El modelo más potente siempre es mejor.”', fallo: 'Para tareas sencillas tarda más y gasta más uso sin mejorar el resultado.' },
    ],
  };

  const COMPARATIVA = {
    titulo: 'Qué activar según la tarea',
    cols: ['Qué hace', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Chat sin más', celdas: ['Responde con lo que sabe y lo que le das.', 'Redactar, resumir, explicar, pensar en voz alta.', 'Necesitas datos actuales o exactos.'] },
      { nombre: 'Búsqueda web', celdas: ['Trae información actual con fuentes.', 'Datos recientes o externos.', 'Es información interna: archivos, proyecto o conector.'] },
      { nombre: 'Razonamiento ampliado / esfuerzo alto', celdas: ['Piensa más antes de responder.', 'Análisis, comparaciones, decisiones, documentos largos.', 'Tareas sencillas: tarda y gasta más.'] },
      { nombre: 'Investigación', celdas: ['Muchas búsquedas durante minutos.', 'Un informe completo sobre un tema.', 'Una pregunta concreta: gasta el uso rápido.'] },
      { nombre: 'Código (archivos)', celdas: ['Ejecuta cálculos y crea archivos.', 'Cifras exactas, Excel, Word, PowerPoint.', 'Solo hace falta texto.'] },
    ],
    nota: 'Primero pregúntate qué necesita la tarea: información actual, exactitud, criterio o solo texto.',
  };
  const ARBOL = {
    id: 'fu-arbol',
    titulo: '¿Qué necesita esta tarea?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Necesita información reciente o de fuera?', si: 'web', no: 'q2' },
      q2: { p: '¿Necesita cifras exactas o un archivo?', si: 'codigo', no: 'q3' },
      q3: { p: '¿Hay que analizar, comparar o decidir algo importante?', si: 'razonar', no: 'chat' },
    },
    resultados: {
      web: { t: 'Búsqueda web (o investigación si es un informe)', porque: 'Su conocimiento tiene fecha de corte.', ojo: 'Pide fuente y fecha de cada dato.' },
      codigo: { t: 'Que lo haga con código', porque: 'Exacto y comprobable.', ojo: 'Pide ver la tabla o el cálculo.' },
      razonar: { t: 'Razonamiento ampliado o más esfuerzo', porque: 'Pensar antes de concluir mejora el criterio.', ojo: 'Gasta más uso: solo cuando merece la pena.' },
      chat: { t: 'Chat normal', porque: 'Redactar y explicar no necesita más.', ojo: 'Con buen contexto, basta.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Da un dato con seguridad y es falso.', causa: 'Fuera de su conocimiento o posterior a su fecha de corte.', arreglo: 'Búsqueda web con fuente, o tu documento.' },
    { sintoma: 'Una suma o un porcentaje no cuadran.', causa: 'Lo hizo generando texto, no calculando.', arreglo: 'Pide que lo calcule con código.' },
    { sintoma: 'Olvida algo de hace una hora.', causa: 'Conversación muy larga.', arreglo: 'Resumen y chat nuevo.' },
    { sintoma: 'Llego al límite de uso enseguida.', causa: 'Chats largos, archivos repetidos, investigación o esfuerzo alto.', arreglo: 'Chats cortos por tarea y el esfuerzo justo.' },
  ];
  const AMBITOS = {
    intro: 'Las causas de error son las mismas en cualquier tema.',
    casos: [
      { ambito: 'Legislación laboral', caso: 'Preguntar por un cambio normativo.', cambia: 'Búsqueda web con fuente oficial (BOE) y fecha.', riesgo: 'Que responda con la norma anterior a su fecha de corte.' },
      { ambito: 'Finanzas', caso: 'Coste de la formación por empleado.', cambia: 'Cálculo con código sobre el Excel.', riesgo: 'Porcentajes hechos de cabeza.' },
    ],
  };
  const RECAMARA = [
    {
      id: 'fu-fuente',
      titulo: 'Pedir un dato externo con su fuente',
      cuando: 'Cualquier cifra o dato que vaya a salir en un documento.',
      texto: `Busca en la web {{DATO}}. Dame el dato, la fuente, la fecha y cómo se calculó. Si hay varias fuentes que no coinciden, enséñamelas. Si no hay un dato fiable, dilo: no lo estimes. [[Criterio de aceptación|aceptacion]]: cada cifra con su fuente.`,
    },
    {
      id: 'fu-exacto',
      titulo: 'Cálculos exactos sobre un archivo',
      cuando: 'Sumas, recuentos, medias o porcentajes.',
      texto: `Con el archivo adjunto, calcula {{CÁLCULO}} usando código, no de cabeza. Enséñame la tabla resultante y una [[cifra de control|control]] (por ejemplo, el total de filas) para que pueda comprobarlo.`,
    },
  ];

  window.LECCIONES['claude/funciona'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },
    html: () => `
      ${encargo({
        cita: '¿Esto busca en internet? ¿Aprende de lo que le digo? ¿Por qué me ha dado un dato mal con tanta seguridad?',
        quien: 'Las primeras preguntas de cualquier formación.',
        texto: 'Antes de prompts, proyectos o skills, hace falta un modelo mental de qué es Claude: un modelo de lenguaje que genera texto a partir de lo que tiene delante, que puede usar herramientas y que tiene límites concretos. Con ese modelo mental, casi cualquier pregunta sobre “por qué ha hecho esto” se responde sola.',
      })}

      ${enUnMinuto([
        { t: 'Genera, no consulta', d: 'Predice texto a partir de lo que aprendió y de lo que tiene delante. Por eso suena seguro también cuando falla.' },
        { t: 'Relee todo cada vez', d: 'La conversación es su memoria de trabajo: lo de otro chat no existe aquí y lo muy largo rinde peor.' },
        { t: 'Herramientas para lo que no sabe', d: 'Web para lo reciente, código para lo exacto, archivos y conectores para lo interno.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'claude/funciona',
        items: [
          { id: 'entiende', t: 'Entiéndelo', sub: 'Nueve ideas de base', html: `
            ${esquema({
              titulo: 'de dónde sale cada respuesta',
              nodos: [
                { quien: 'Claude', t: 'Lo aprendido', d: 'Hasta su fecha de corte.' },
                { quien: 'Tú', t: 'Lo que le das', d: 'Instrucciones, archivos, conversación.' },
                { quien: 'Código', t: 'Herramientas', d: 'Web, código, conectores.' },
                { quien: 'Claude', t: 'Respuesta', d: 'Generada palabra a palabra.' },
                { quien: 'Tú', t: 'Verificar', d: 'Sobre todo cifras y datos.' },
              ],
              nota: 'Cuando algo falla, la pregunta es: ¿de cuál de las tres primeras cajas salió?',
            })}
            ${aFondo('Nueve ideas para entender cómo funciona Claude', IDEAS)}
            ${comparativa(COMPARATIVA)}
            ${caja('Para explicarlo en la formación', `
              <p><span class="text-white">“No es un buscador: es un redactor muy culto que relee toda la conversación antes de cada respuesta.”</span></p>
              <p><span class="text-white">“Para lo reciente, que busque; para lo exacto, que calcule; para lo de la empresa, dáselo.”</span></p>`)}
          ` },
          { id: 'mira', t: 'Míralo', sub: 'Tres respuestas raras', html: sesionReal(SESION) },
          { id: 'dice', t: 'Cómo se dice', sub: 'Frases contra cada error', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Por qué ha fallado?', html: `${respondedor(RESPONDEDOR)}${arbolDecision(ARBOL)}` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Creencias falsas', html: `${encuentraFallos(CREENCIAS)}${sintomas('Síntomas y su causa', SINTOMAS)}${otrosAmbitos(AMBITOS)}` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Pruébalo en tu cuenta', html: `
            ${construimos({
              titulo: 'Comprobamos cada idea en tu cuenta',
              tiempo: '20 min',
              donde: 'En Claude, con tu cuenta de trabajo.',
              pasos: [
                { t: 'La fecha de corte', copiar: '¿Hasta qué fecha llega tu conocimiento? ¿Qué harías si te pregunto por algo posterior?', espera: 'Te dice su límite y propone buscar en la web.' },
                { t: 'Código frente a “de cabeza”', detalle: 'Sube un Excel ficticio con 200 filas y pide una suma con código.', copiar: 'Calcula con código el total de la columna de horas y enséñame cómo lo has hecho.', espera: 'Ves cómo ejecuta código y una cifra exacta.' },
                { t: 'Modelos y esfuerzo', detalle: 'Abre el selector junto al botón de enviar: anota qué modelos y opciones de razonamiento tienes.', espera: 'Sabes qué puede elegir tu equipo.' },
                { t: 'Lo que ve', copiar: '¿Qué tienes delante ahora mismo: qué instrucciones, memoria, archivos o herramientas?', espera: 'Una lista de lo que entra en su contexto.' },
              ],
            })}
            ${hazloAhora({ minutos: 10, texto: 'Apunta las tres últimas veces que Claude (o ChatGPT o Copilot) te dio algo mal y clasifícalas por causa.', entregable: 'tus ejemplos reales para explicar por qué se equivoca.' })}
            ${retoConSolucion({
              titulo: 'Diagnostica la respuesta del absentismo',
              nivel: 'sin ayuda',
              enunciado: 'Alguien pega en un chat de dos horas la tabla de absentismo de 12 meses y pide “el absentismo medio del año y cómo se compara con la media nacional”. La media no cuadra y la comparación cita un dato nacional de hace tres años. Explica las causas y qué haría un experto.',
              pistas: ['¿Cómo se calculó la media?', '¿De dónde salió el dato nacional?', '¿Qué efecto tiene un chat de dos horas?'],
              solucion: `Causas:
1. Media hecha generando texto → pedirla con código sobre el archivo.
2. Dato nacional de su entrenamiento (fecha de corte) → búsqueda
   web con fuente oficial y fecha, o el dato que tú aportes.
3. Chat de dos horas → resumen y chat nuevo para la tarea.
Experto: chat nuevo, archivo adjunto, cálculo con código, dato
externo con fuente, y la comparación con la metodología de cada
cifra (no se comparan medias calculadas distinto).`,
              comentarios: ['Tres causas distintas, tres remedios distintos.', 'La última línea es de experto: comparar cifras con metodologías distintas es otro error, aunque los números sean correctos.'],
            })}
            ${fichaEnlace('claude-funciona', 'Cómo funciona Claude', 'Qué activar según la tarea, las preguntas para decidir y los síntomas de error con su causa.')}
            ${repaso([
              { p: '¿Por qué Claude puede dar un dato falso con total seguridad?', r: 'Porque genera texto probable; la fluidez no indica exactitud.' },
              { p: '¿Por qué no sabe lo que dijiste en otro chat?', r: 'Cada conversación es independiente: solo comparten instrucciones, memoria y, en un proyecto, sus archivos.' },
              { p: '¿Cuándo pides que calcule con código?', r: 'Siempre que algo tenga que ser exacto: sumas, recuentos, medias, porcentajes.' },
              { p: '¿Qué diferencia hay entre búsqueda web e investigación?', r: 'La búsqueda trae información actual; la investigación encadena muchas búsquedas durante minutos para un informe y gasta más uso.' },
            ])}
          ` },
        ],
      })}

      ${fuente('centro de ayuda de Claude: modelo, esfuerzo y razonamiento (support.claude.com/en/articles/10574485), búsqueda web, razonamiento e investigación (/11095361), límites de uso (/11647753) y chat y Cowork (/16761823), consultados en noviembre de 2026. Las respuestas de la sesión son ilustrativas.')}
    `,
  };
})();
