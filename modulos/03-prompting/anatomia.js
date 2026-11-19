// Pilar 03, lección "Anatomía de un buen prompt: contexto, tarea y criterio de calidad" (formato v3)
// Fuentes: guía oficial "Prompting best practices" (platform.claude.com) y guía de auditoría de prompts (skill oficial claude-api). Ver docs/fuentes.md.
// Etapas: Entender → Decidir (¿cuánto prompt necesita esta tarea?) → Practicar → Aplicar.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // El mismo método de seis piezas, trasladado a otros ámbitos del alumno
  const AMBITOS = {
    intro: 'Las seis piezas no son de RR. HH.: son de cualquier análisis. Lo que cambia de un ámbito a otro son las definiciones, el lector y el riesgo que hay que vigilar.',
    casos: [
      {
        ambito: 'Finanzas y mercados',
        caso: 'Resumen semanal de un modelo de trading sobre el SPY.',
        cambia: 'Las <span class="text-white">definiciones</span> pasan a ser métricas de riesgo (rentabilidad, drawdown máximo, ratio de Sharpe y sobre qué periodo). El <span class="text-white">criterio</span> exige separar el resultado del backtest del resultado fuera de muestra, y el contexto dice que es un análisis, no una recomendación.',
        riesgo: 'Un buen backtest redactado con seguridad parece una predicción. Pide que cada conclusión diga sobre qué periodo se calculó y que señale si el modelo podría estar sobreajustado.',
      },
      {
        ambito: 'Vivienda y macroeconomía',
        caso: 'Nota de asequibilidad con datos de Eurostat para un dashboard de Power BI.',
        cambia: 'Las <span class="text-white">definiciones</span> fijan el indicador (por ejemplo, precio de la vivienda frente a renta disponible), el año base y si las series son nominales o reales. El <span class="text-white">contexto</span> cita la tabla de Eurostat y la fecha de descarga.',
        riesgo: 'Mezclar series nominales y deflactadas, o países con metodologías distintas, da comparaciones falsas que suenan bien. Pide que avise cuando compara cosas que no son comparables.',
      },
      {
        ambito: 'Brecha salarial',
        caso: 'Resumen del registro retributivo para la mesa de igualdad.',
        cambia: 'Las <span class="text-white">definiciones</span> son las que fija la normativa del registro (media y mediana por sexo y por grupo profesional, retribución equivalente a jornada completa). El <span class="text-white">criterio</span> distingue brecha bruta de brecha en puestos de igual valor.',
        riesgo: 'Una brecha bruta no prueba discriminación, y un grupo pequeño identifica a personas. Pide que no saque conclusiones causales y que oculte grupos de menos de 5.',
      },
    ],
  };

  // Ejemplo resuelto: cómo plantearía el mentor un prompt real con una exportación de People Connect
  const COMENTADO = {
    titulo: 'La rotación de octubre desde People Connect',
    encargo: 'Analiza la exportación de bajas de octubre para el comité.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> El comité quiere saber dónde se le va la gente y si es para preocuparse. Eso fija el tono y la extensión.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Qué es People Connect, qué significa cada columna y cómo calculamos aquí la rotación. Todo eso va escrito.',
      '<span class="text-white">¿Cómo comprobaré que está bien?</span> Cada cifra debe poder rehacerse a mano. Si no puedo verificarla, no la llevo al comité.',
      '<span class="text-white">¿Qué riesgo hay?</span> Datos personales. Se trabaja con datos ficticios o agregados y la respuesta no nombra a nadie.',
    ],
    partes: [
      {
        etiqueta: 'Contexto: quién eres, de dónde salen los datos y quién lo leerá',
        texto: 'Preparo el análisis mensual de bajas para el comité de dirección. Los datos son una exportación de People Connect (nuestro SAP de RR. HH.). El comité lo leerá en cinco minutos para decidir si actúa en algún centro.',
        por: 'Claude no conoce People Connect ni a tu comité. Saber que lo leen directivos con prisa cambia la extensión, el vocabulario y lo que se destaca. Es lo que le contarías a un compañero nuevo.',
      },
      {
        etiqueta: 'Los datos, separados de las instrucciones',
        texto: '<datos>\nColumnas: id_empleado, centro, departamento, fecha_baja, motivo_baja, tipo_baja (voluntaria / involuntaria).\n{{EXPORTACION_BAJAS_OCTUBRE}}\n</datos>',
        por: 'Las etiquetas dejan claro dónde empiezan y acaban los datos, así Claude no confunde un comentario de la tabla con una orden. Describir las columnas evita que adivine qué significa “tipo_baja”.',
      },
      {
        etiqueta: 'Las definiciones de la casa',
        texto: '<definiciones>\nRotación voluntaria = bajas voluntarias del mes / plantilla media del mes × 100.\nPlantilla media de octubre: {{PLANTILLA_MEDIA}} (total) y por centro en la tabla adjunta.\n</definiciones>',
        por: 'La rotación se calcula de varias maneras. Si no fijas la tuya, Claude elige una y la cifra no cuadra con tu Power BI. Es la causa número uno de los resultados que “no cuadran”.',
      },
      {
        etiqueta: 'La tarea',
        texto: 'Calcula la rotación voluntaria total y por centro, señala los tres centros que más se separan de la media (y cuánto) y resume los motivos de baja más frecuentes.',
        por: 'Tres entregables concretos y comprobables. No le digo cómo pensar, le digo qué tiene que entregar: así puedo revisar punto por punto.',
      },
      {
        etiqueta: 'El criterio de calidad',
        texto: 'Una buena respuesta muestra el cálculo de cada cifra para que pueda rehacerlo. Si falta un dato para calcular algo, dilo en lugar de estimarlo. “Mejorar el clima laboral” no es una conclusión: di dónde, cuánto y qué se podría mirar.',
        por: 'Es la pieza que más cambia el resultado. “Muestra el cálculo” te deja verificar; “no lo estimes” corta las cifras inventadas; el ejemplo de frase vacía marca la diferencia entre genérico y útil.',
      },
      {
        etiqueta: 'Formato y el porqué de cada regla',
        texto: 'Responde con una tabla (centro | bajas voluntarias | rotación %) y después cinco frases como máximo para el comité, sin introducción. No uses id_empleado ni menciones grupos de menos de 5 personas, porque podría identificarse a alguien.',
        por: 'Un formato concreto se pega directo en tu informe. Explicar el porqué de la regla de privacidad hace que Claude la aplique también en casos que no previste (por ejemplo, un departamento de 3 personas).',
      },
    ],
    descartado: '“Eres un experto en People Analytics. Analiza estas bajas y dame insights.” Es más corto, pero Claude tendría que adivinar la fórmula, la audiencia y el formato, y no podrías comprobar ninguna cifra. Tampoco uso “piensa paso a paso”: los modelos actuales ya razonan solos.',
    cierre: 'Guárdalo como <span class="font-mono">prompts/rotacion_mensual.md</span>: cada mes solo cambian las dos variables entre llaves. Úsalo siempre con datos ficticios o agregados, nunca con la exportación real con datos personales.',
  };

  const PARTES = [
    { id: 'contexto', donde: 'Contexto y para qué', ruta: 'quién lo leerá, qué decisión apoya', quien: 'Lo que un compañero nuevo necesitaría saber.', cuando: 'La guía oficial: piensa en Claude como un empleado brillante pero nuevo, que no conoce tus normas.' },
    { id: 'datos', donde: 'Los datos', ruta: '<datos> … </datos>', quien: 'La información sobre la que trabaja, separada de las instrucciones.', cuando: 'Si son largos, arriba del todo; la pregunta, al final.' },
    { id: 'tarea', donde: 'La tarea', ruta: 'qué quieres, en una o dos frases', quien: 'Directa y específica.', cuando: 'Si quieres más de lo mínimo, pídelo: no lo deduce de un prompt vago.' },
    { id: 'criterio', donde: 'El criterio de calidad', ruta: 'cómo sabrás que está bien', quien: 'Qué distingue una buena respuesta de una genérica.', cuando: 'Es la pieza que más se olvida y la que más cambia el resultado.' },
    { id: 'formato', donde: 'El formato', ruta: 'estructura, extensión, tono', quien: 'Cómo debe llegar la respuesta.', cuando: 'Concreto: “tres conclusiones de dos frases”, no “breve”.' },
    { id: 'porque', donde: 'El porqué de cada regla', ruta: '“…porque lo leerá el comité, que no es técnico”', quien: 'Las razones, no solo las órdenes.', cuando: 'Claude generaliza a partir de la explicación y acierta en casos que no previste.' },
  ];

  const BLOQUES = {
    contexto: 'Preparo el informe de la encuesta de clima para el comité de dirección de una empresa industrial. Lo leerán directivos sin formación en análisis de datos, en cinco minutos, para decidir dos o tres acciones del próximo semestre.',
    datos: '<datos>\n{{TABLA_TEMAS_POR_DEPARTAMENTO}}\n</datos>',
    tarea: 'Redacta las conclusiones principales de la encuesta a partir de la tabla.',
    criterio: 'Una buena conclusión cita la cifra que la respalda, señala dónde ocurre (qué departamento o colectivo) y sugiere qué se podría hacer. “Conviene mejorar la comunicación” no sirve: no dice dónde, cuánto ni qué hacer. Si los datos no permiten concluir algo, dilo.',
    formato: 'Tres conclusiones de dos frases cada una, un riesgo a vigilar y una pregunta que el comité debería hacerse. Sin introducción.',
    porque: 'No uses siglas ni términos estadísticos sin explicarlos, porque el comité no es técnico. No menciones grupos de menos de 5 personas, porque podría identificarse a alguien.',
  };
  const ORDEN = ['contexto', 'datos', 'tarea', 'criterio', 'formato', 'porque'];

  // ---------- Etapa 1 · Entender ----------
  const A_FONDO = [
    { t: 'Claude solo ve lo que escribes', d: 'No conoce People Connect, tu comité ni tus fórmulas, salvo que estén en el prompt o en las instrucciones permanentes (CLAUDE.md o el Project). Lo que no escribes, lo supone.' },
    { t: 'Ante la duda, elige lo más habitual', d: 'Con un prompt vago, la respuesta apunta a un lector medio que no existe. Por eso “correcto pero genérico” es el síntoma típico: no es falta de capacidad, es falta de información.' },
    { t: 'El criterio cambia la meta', d: 'Decir cómo se reconoce una buena respuesta (“cita la cifra, dice dónde, sugiere qué hacer”) le da a Claude la vara con la que medirse. Sin criterio, optimiza por parecer razonable.' },
    { t: 'Los porqués generalizan', d: 'La guía oficial insiste: explicar la razón de una regla hace que Claude la aplique bien en casos que no previste. “No menciones grupos de menos de 5” funciona mejor con “porque identificaría a alguien”.' },
    { t: 'Hace lo que pides, no más', d: 'Los modelos actuales siguen las instrucciones con precisión. Si quieres una alerta, una pregunta para el comité o una tabla, pídelas: no las deducirá de un prompt escueto.' },
    { t: 'Más largo no es mejor', d: 'Cada pieza debe responder a algo que Claude no sabe. Lo demás es ruido: ocupa contexto, cuesta tokens y diluye lo importante. El buen prompt es el más corto que no deja nada por adivinar.' },
  ];

  // ---------- Etapa 2 · Decidir: ¿cuánto prompt necesita esta tarea? ----------
  const COMPARATIVA = {
    titulo: 'Seis niveles de prompt, frente a frente',
    cols: ['Qué es', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Una frase', celdas: ['“Reformula este correo en tono cordial.”', 'Es puntual y sabrás de un vistazo si la respuesta está bien.', 'El resultado lo lee otra persona o hay cifras que deben cuadrar.'] },
      { nombre: 'Frase + criterio', celdas: ['La tarea y cómo reconocer una buena respuesta.', 'Lo usas tú, pero no sabrías juzgarlo de un vistazo (una fórmula DAX, un resumen técnico).', 'Lo lee otra persona: entonces falta decir quién y para qué.'] },
      { nombre: 'Frase + contexto', celdas: ['La tarea, para quién es y para qué.', 'El resultado sale hacia otro lector y no hay cifras que cuadrar: un correo, una explicación.', 'Hay datos o métricas: falta fijar tus definiciones.'] },
      { nombre: 'Prompt completo (seis piezas)', celdas: ['Contexto, datos, definiciones, tarea, criterio y formato con sus porqués.', 'Análisis con datos que lee dirección o un cliente y que debe poder comprobarse.', 'La tarea es trivial: es sobreingeniería y cuesta tokens.'] },
      { nombre: 'Prompt de producción', celdas: ['Archivo versionado con variables ({{MES}}), medido contra un conjunto de referencia.', 'Se repite cada mes o lo ejecuta un script; lo usan otras personas.', 'Aún no lo has validado a mano: primero que funcione una vez.'] },
      { nombre: 'Instrucciones permanentes', celdas: ['Lo que vale para todos los prompts del proyecto, en CLAUDE.md o en el Project.', 'Te descubres repitiendo lo mismo en cada prompt: definiciones, privacidad.', 'Es específico de una tarea: va en su prompt (lección de CLAUDE.md).'] },
    ],
    nota: '<span class="text-white">El rol (“eres un analista…”) no es un nivel:</span> es un complemento breve que enfoca el tono. Nunca sustituye al contexto ni al criterio.',
  };

  const ARBOL = {
    id: 'anatomia-cuanto',
    titulo: '¿Cuánto prompt necesita esta tarea?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Vas a repetir esta tarea o la ejecutará un script?', ayuda: 'Cada mes, cada semana, o dentro de un proceso automático.', si: 'q2', no: 'q3' },
      q2: { p: '¿Lo que repites vale para todas las tareas del proyecto?', ayuda: 'Definiciones de KPI, reglas de privacidad, cómo se llama cada columna.', si: 'permanente', no: 'produccion' },
      q3: { p: '¿Leerá el resultado otra persona?', ayuda: 'Dirección, un cliente, un compañero, la mesa de igualdad.', si: 'q4', no: 'q5' },
      q4: { p: '¿Hay cifras o datos que deben cuadrar con tus definiciones?', si: 'completo', no: 'contexto' },
      q5: { p: '¿Sabrás de un vistazo si la respuesta está bien?', ayuda: 'Un correo reformulado, sí. Una fórmula DAX o un resumen técnico, quizá no.', si: 'frase', no: 'criterio' },
    },
    resultados: {
      frase: { t: 'Una frase basta', porque: 'Tú revisas el resultado al momento y lo corriges si hace falta. Añadir piezas solo cuesta tiempo y tokens.', ojo: 'Si te ves pidiendo tres correcciones seguidas, faltaba contexto o criterio: añádelo.' },
      criterio: { t: 'Frase + criterio de calidad', porque: 'No sabrías juzgarlo de un vistazo, así que dile cómo es una buena respuesta (y pídele que muestre cómo llegó a ella).', ojo: 'Comprueba igualmente una parte: el criterio orienta, no garantiza.' },
      contexto: { t: 'Frase + contexto', porque: 'Otro lector necesita otro tono, otra extensión y otro vocabulario. Decir para quién es y para qué cambia la respuesta más que cualquier rol.', ojo: 'Si aparecen cifras, sube al prompt completo: necesitarás tus definiciones.' },
      completo: { t: 'Prompt completo, con las seis piezas', porque: 'Lo leerá otra persona y las cifras tienen que cuadrar: sin definiciones y criterio, el resultado será genérico o no coincidirá con tu Power BI.', ojo: 'Si lo vas a repetir, guárdalo como archivo desde el primer día.' },
      produccion: { t: 'Prompt de producción', porque: 'Se repite: archivo versionado en prompts/, con variables para lo que cambia y medido contra un conjunto de referencia (lecciones siguientes).', ojo: 'Valídalo primero a mano con datos ficticios; automatizar un prompt flojo solo repite el error más rápido.' },
      permanente: { t: 'Instrucciones permanentes', porque: 'Lo que vale para todo el proyecto va una vez en CLAUDE.md o en el Project, y cada prompt queda más corto.', ojo: 'No metas ahí lo de una sola tarea: ocuparía contexto en todas las sesiones.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Me da una respuesta correcta pero genérica.', causa: 'Falta contexto (quién lo lee y para qué) o criterio de calidad.', arreglo: 'Añade el lector, el propósito y cómo es una buena respuesta, con un ejemplo de frase que no sirve.' },
    { sintoma: 'Las cifras no cuadran con mi Power BI.', causa: 'No le diste tus definiciones y eligió una fórmula razonable, pero distinta.', arreglo: 'Escribe la fórmula exacta en &lt;definiciones&gt; (y en CLAUDE.md si se repite en todo el proyecto).' },
    { sintoma: 'La respuesta es larguísima.', causa: 'Formato ausente o vago (“breve”).', arreglo: 'Formato concreto: “una tabla y cinco frases como máximo, sin introducción”.' },
    { sintoma: 'Ha tratado un comentario de la encuesta como si fuera una orden.', causa: 'Datos e instrucciones mezclados.', arreglo: 'Datos dentro de su etiqueta y una frase que diga que son datos (lección de etiquetas).' },
    { sintoma: 'Cada mes el informe sale distinto.', causa: 'Reescribes el prompt en el chat cada vez.', arreglo: 'Conviértelo en un archivo versionado con variables: un prompt de producción.' },
    { sintoma: 'He escrito una página de prompt para reformular un correo.', causa: 'Sobreingeniería: más piezas de las que la tarea necesita.', arreglo: 'Recorre el árbol: si tú revisas al momento, basta una frase.' },
    { sintoma: 'Se salta una regla de privacidad en un caso que no preví.', causa: 'La regla no explica su porqué y Claude no puede generalizarla.', arreglo: 'Añade la razón (“porque identificaría a alguien”) para que la aplique también a casos nuevos.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const NIVELES = { frase: 'Una frase', criterio: 'Frase + criterio', contexto: 'Frase + contexto', completo: 'Prompt completo', produccion: 'Prompt de producción', permanente: 'Instrucciones permanentes' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading ·</span> Que te recuerde qué es el ratio de Sharpe para repasar antes de la defensa del TFM.', ok: 'frase', por: 'Es para ti y sabrás si la explicación tiene sentido. No hace falta más.' },
    { s: '<span class="text-tenue">Trading ·</span> El informe semanal del modelo sobre el SPY que genera un script cada lunes.', ok: 'produccion', por: 'Se repite y lo ejecuta código: archivo versionado con variables y medido.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Una nota para LinkedIn que compara la asequibilidad de España con la media de la UE usando cifras de Eurostat.', ok: 'completo', por: 'La leerá otra gente y las cifras deben cuadrar con tus definiciones (año base, nominal o real).' },
    { s: '<span class="text-tenue">Vivienda ·</span> Que todas las sesiones del proyecto usen series deflactadas con base 2015.', ok: 'permanente', por: 'Vale para todas las tareas del proyecto: va una vez en CLAUDE.md.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Un correo para explicar a un compañero de operaciones qué es la brecha ajustada; lo enviarás tú después de leerlo.', ok: 'contexto', por: 'Lo lee otra persona, pero no hay cifras que cuadrar: basta con decir para quién es y qué nivel tiene.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Informe para dirección con la brecha por grupo profesional a partir de datos agregados.', ok: 'completo', por: 'Lector exigente, cifras normativas y privacidad: las seis piezas.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Clasificar cada semana 300 incidencias de mantenimiento con el mismo criterio.', ok: 'produccion', por: 'Tarea repetida y de volumen: plantilla versionada y medida.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Una medida DAX para calcular el tiempo medio de resolución de incidencias, que usarás tú en tu panel.', ok: 'criterio', por: 'Es para ti, pero no sabrás de un vistazo si está bien: di cómo comprobarla (“debe dar X con estos datos de prueba”).' },
  ];

  const DIAGNOSTICO = { bien: 'Está bien', sobra: 'Sobra', contexto: 'Le falta contexto', definicion: 'Le falta una definición', vaga: 'Es vaga', privacidad: 'Riesgo de privacidad' };
  const CASOS_3 = [
    { s: '“Eres el mejor analista de RR. HH. del mundo.”', ok: 'sobra', por: 'Un rol inflado no aporta información. Mejor gastar esa línea en decir quién leerá el informe.' },
    { s: '“Analiza el absentismo.”', ok: 'contexto', por: '¿Para quién y para qué? Un análisis para el comité y otro para un responsable de planta no se parecen.' },
    { s: '“Calcula la tasa de absentismo.”', ok: 'definicion', por: 'Hay varias formas de calcularla (qué ausencias cuentan, sobre qué horas). Si no la fijas, elegirá una.' },
    { s: '“Hazlo breve.”', ok: 'vaga', por: '¿Cuánto es breve? “Una tabla y cinco frases” se puede comprobar; “breve”, no.' },
    { s: '“Incluye los nombres de quienes más faltan para poder hablar con ellos.”', ok: 'privacidad', por: 'Datos de salud y ausencias de personas concretas: no se piden a la IA. El análisis va agregado y la gestión individual la hace una persona por su canal.' },
    { s: '“Datos: exportación de ausencias de People Connect de octubre, con las columnas id, centro, fecha_inicio, fecha_fin y tipo_ausencia.”', ok: 'bien', por: 'Dice de dónde salen los datos y qué significa cada columna.' },
    { s: '“Si falta un dato para calcular algo, dilo en lugar de estimarlo.”', ok: 'bien', por: 'Es criterio de calidad: corta las cifras inventadas.' },
  ];

  const RETO_SOLUCION = `<contexto>
Preparo el análisis mensual de absentismo para el comité de dirección. Los datos son una
exportación de ausencias de People Connect (nuestro SAP de RR. HH.). El comité lo leerá en
cinco minutos para decidir si hay que actuar en algún centro.
</contexto>

<datos>
Columnas: id, centro, fecha_inicio, fecha_fin, tipo_ausencia, horas_ausencia.
Horas teóricas de octubre por centro: {{HORAS_TEORICAS_POR_CENTRO}}
{{AUSENCIAS_OCTUBRE_AGREGADAS}}
</datos>

<definiciones>
Tasa de absentismo = horas de ausencia no planificada / horas teóricas de trabajo × 100.
No cuentan vacaciones ni permisos planificados. (Definición de ejemplo: usa la de tu empresa.)
</definiciones>

<tarea>
Calcula la tasa total y por centro, señala los tres centros que más se separan de la media
y di qué tipo de ausencia explica la mayor parte de la diferencia.
</tarea>

<criterio>
Muestra el cálculo de cada cifra. Si falta un dato, dilo en lugar de estimarlo.
“Hay que mejorar el bienestar” no es una conclusión: di dónde, cuánto y qué se podría mirar.
</criterio>

<formato>
Una tabla (centro | horas de ausencia | tasa %) y cinco frases como máximo, sin introducción.
No nombres a nadie ni muestres grupos de menos de 5 personas, porque son datos de salud
y podría identificarse a alguien.
</formato>`;

  window.LECCIONES['prompting/anatomia'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // para la ficha (una sola fuente)
    html: ({ pilar }) => `
      ${encargo(pilar.encargo)}

      ${etapa(1, 'Entender', 'Las seis piezas de un prompt que funciona, dónde vive el prompt en un proyecto real y por qué cada pieza cambia la respuesta.')}

      <section class="space-y-4">
        ${apartado('Las seis piezas de un prompt que funciona')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">La prueba que propone la guía oficial: <span class="text-white">enséñale tu prompt a un compañero que no conoce la tarea</span>. Si él se confundiría, Claude también. Un buen prompt le da lo que ese compañero necesitaría.</p>
        ${dondeVa(PARTES, ['contexto', 'criterio'], '<span class="text-white">Sobre el “rol”:</span> una frase como “eres un analista de People Analytics” ayuda a enfocar, pero no sustituye al contexto. La audiencia, el propósito y el criterio de calidad dicen mucho más que cualquier identidad.')}
      </section>

      ${esquema({
        titulo: 'dónde vive el prompt en un proyecto real',
        nodos: [
          { quien: 'Datos', t: 'Exportación', d: 'People Connect u otra fuente.' },
          { quien: 'Código', t: 'Limpiar y anonimizar', d: 'Python: sin nombres ni ids.' },
          { quien: 'Tú', t: 'Prompt', d: 'Seis piezas, guardado en un archivo.' },
          { quien: 'Claude', t: 'Analiza y redacta', d: 'Cita la cifra de cada conclusión.' },
          { quien: 'Código', t: 'Verificar', d: 'Cada cifra existe en los datos.' },
          { quien: 'Tú', t: 'Revisar y entregar', d: 'Nada sale sin tu visto bueno.' },
        ],
        nota: 'El prompt es solo una pieza del sistema. Lo que hace fiable el resultado está antes (datos limpios y sin datos personales) y después (verificación por código y tu revisión). Un arquitecto diseña el viaje entero, no solo la frase.',
      })}

      ${aFondo('Por qué funcionan las seis piezas', A_FONDO)}

      ${etapa(2, 'Decidir', 'No todas las tareas necesitan las seis piezas. Lo difícil es saber cuánto prompt merece cada una: ni una frase cuando hay cifras en juego, ni una página para reformular un correo.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de un prompt mal dimensionado', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto sin ayuda: reconocer consejos anticuados, dimensionar prompts de otros ámbitos y diagnosticar un prompt flojo.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · ¿Prompt de 2023 o de 2026?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Muchos consejos que circulan se escribieron para modelos antiguos. La guía oficial de Anthropic los marca como contraproducentes en los modelos actuales.</p>
        ${decide({
          id: 'anatomia-1',
          titulo: 'Seis frases que encontrarás en prompts ajenos',
          opciones: { actual: 'Actual: mantenla', anticuado: 'Anticuada: cámbiala' },
          casos: [
            { s: '“IMPORTANTE: DEBES responder SIEMPRE en el formato indicado.”', ok: 'anticuado', por: 'El tono de alarma sobra en los modelos actuales y puede volverlos rígidos. Dilo con normalidad: “Responde con este formato”.' },
            { s: '“Piensa paso a paso antes de responder.”', ok: 'anticuado', por: 'Los modelos actuales razonan por sí mismos (pensamiento adaptativo). La profundidad se regula con el parámetro effort, no con esta frase.' },
            { s: '“Lo leerá el comité, que no es técnico: explica cada sigla.”', ok: 'actual', por: 'Da contexto y el porqué. Es exactamente lo que recomienda la guía oficial.' },
            { s: '“Eres un asistente útil.” (y nada más de contexto)', ok: 'anticuado', por: 'Una identidad genérica no sustituye a la audiencia, el propósito y el criterio de calidad.' },
            { s: '“PASO 1: lee. PASO 2: analiza. PASO 3: concluye.” para redactar conclusiones.', ok: 'anticuado', por: 'En tareas de criterio, la coreografía paso a paso suele empeorar el resultado: describe el objetivo y cómo comprobarlo, no el método.' },
            { s: '“Una conclusión es buena si cita la cifra que la respalda.”', ok: 'actual', por: 'Es un criterio de calidad comprobable: describe cómo es el éxito.' },
          ],
        })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · ¿Cuánto prompt necesita cada tarea?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Ocho tareas de cuatro ámbitos. Si dudas, recorre el árbol de decisión de arriba.</p>
        ${decide({ id: 'anatomia-2', titulo: 'Ocho tareas, seis niveles de prompt', opciones: NIVELES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica un prompt flojo')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Un compañero te pasa su prompt para el informe de absentismo de octubre. Decide qué le pasa a cada línea.</p>
        ${decide({ id: 'anatomia-3', titulo: 'Siete líneas del prompt de absentismo', opciones: DIAGNOSTICO, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Reescribe el prompt de absentismo',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Con lo que has diagnosticado en el nivel 3, reescribe el prompt de absentismo de tu compañero con las seis piezas. Debe servir para el comité de dirección, usar una exportación de ausencias de People Connect (agregada o ficticia) y no exponer a nadie. Después compáralo con la solución.',
        pistas: [
          '¿Qué ausencias cuentan para la tasa y sobre qué horas se calcula? Fíjalo tú antes que Claude.',
          '¿Qué tiene que poder hacer el comité con la respuesta en cinco minutos?',
          'La regla de privacidad funciona mejor con su porqué: aquí son datos de salud.',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Desaparece el rol inflado y en su lugar hay contexto: quién lo lee, en cuánto tiempo y para decidir qué.',
          'La definición dice qué no cuenta (vacaciones, permisos planificados): es donde más difieren dos cálculos “correctos”.',
          'Los datos llegan agregados por centro: el análisis no necesita a las personas, y así no hay datos de salud individuales en el prompt.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora en tu proyecto: construye el prompt pieza a pieza, mide la mejora frente al prompt de siempre y guárdalo como archivo.')}

      <section class="space-y-4">
        ${apartado('Constrúyelo pieza a pieza')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Empieza con el prompt que casi todo el mundo escribe y añade piezas. Mira cómo cambia lo que le pides de verdad.</p>
        <div class="grid rounded-lg border border-borde bg-panel lg:grid-cols-[15rem_minmax(0,1fr)]">
          <div class="min-w-0 space-y-2 p-5 text-sm">
            ${ORDEN.filter(k => k !== 'tarea').map(k => `<label class="flex items-center gap-2"><input type="checkbox" data-pz="${k}" class="accent-[#C2410C]"> ${PARTES.find(p => p.id === k).donde}</label>`).join('')}
          </div>
          <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
            <pre id="an-prompt" class="whitespace-pre-wrap rounded-lg border border-borde bg-black/40 p-4 font-mono text-[12.5px] leading-6 text-white"></pre>
            <p id="an-nota" class="mt-3 text-sm leading-relaxed" aria-live="polite"></p>
          </div>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Así lo haría yo: un caso real, pieza a pieza')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Antes de escribir una línea, cuatro preguntas. Después, cada parte del prompt responde a una de ellas.</p>
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Del resumen genérico al resumen para el comité',
        tiempo: '25 min',
        donde: 'En people-analytics, con Claude Code. Datos ficticios.',
        pasos: [
          { t: 'Prepara la tabla de entrada', copiar: 'Si no existe salidas/temas.csv, genera con Python uno ficticio que clasifique en temas los comentarios de datos/procesados/comentarios_para_ia.csv. Después crea salidas/temas_por_departamento.csv con el porcentaje de cada tema por departamento, ocultando grupos de menos de 5 respuestas.', espera: 'Una tabla pequeña: departamentos por temas, en porcentaje.' },
          { t: 'Versión 0: el prompt de siempre', copiar: 'Resume los resultados de salidas/temas_por_departamento.csv. Guarda el resumen en salidas/resumen_v0.md.', espera: 'Un resumen correcto pero, casi seguro, genérico. Guárdalo: es tu punto de comparación.' },
          { t: 'Escribe el prompt bueno como archivo', detalle: 'Activa las seis piezas en el constructor de arriba, copia el resultado y guárdalo en prompts/resumen_direccion.md. Los prompts del proyecto son archivos, como el código.', espera: 'El archivo prompts/resumen_direccion.md con las seis piezas.' },
          { t: 'Versión 1 en una sesión limpia', detalle: 'Haz /clear para que la versión 0 no influya, y escribe:', copiar: 'Sigue las instrucciones de prompts/resumen_direccion.md usando como datos salidas/temas_por_departamento.csv. Guarda el resultado en salidas/resumen_v1.md.', espera: 'Tres conclusiones con cifra y lugar, un riesgo y una pregunta.' },
          { t: 'Compara con el criterio, no con el gusto', copiar: 'Compara salidas/resumen_v0.md y salidas/resumen_v1.md con estos criterios: ¿cada conclusión cita una cifra?, ¿dice dónde ocurre?, ¿sugiere una acción?, ¿lo entendería alguien sin formación en datos? Dame una tabla con sí o no por conclusión.', espera: 'Una tabla que muestra, con criterios explícitos, cuánto ha mejorado la versión 1.' },
        ],
      })}

      ${plantilla('Plantilla: estructura de un prompt de análisis', ORDEN.map(k => BLOQUES[k]).join('\n\n'), 'Sustituye el contenido de cada pieza por tu caso. El orden importa poco; que estén todas, mucho.')}

      ${hazloAhora({
        minutos: 15,
        texto: 'Coge el último prompt que usaste en el trabajo y que te dio una respuesta floja. Recorre el árbol de decisión para saber cuánto prompt necesitaba, reescríbelo con las piezas que le faltaban (sobre todo el contexto y el criterio de calidad), lánzalo en Claude.ai junto al original y compara.',
        entregable: 'tu primer prompt “de antes y después” con tu trabajo real: el mejor argumento para enseñar a tu equipo a usar la IA.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('anatomia-prompt', 'Anatomía de un prompt profesional', 'Las cuatro preguntas, las seis piezas, el esqueleto y la checklist en una página.')}
      ${fichaEnlace('cuanto-prompt', '¿Cuánto prompt necesita esta tarea?', 'Los seis niveles, de una frase al prompt de producción, con las preguntas para elegir y los síntomas.')}

      ${versionCliente('Un cliente no compra “usar IA”, compra resúmenes que su comité pueda usar. El prompt con criterio de calidad es parte de tu propiedad intelectual: se afina con cada cliente y se reutiliza. Y saber dimensionarlo (ni una frase ni una página de más) es lo que hace que tu equipo lo adopte.')}

      ${piezaInsignia('Primer prompt de la biblioteca del Copiloto: prompts/resumen_direccion.md, con su comparación medida frente al prompt genérico.')}

      ${repaso([
        { p: '¿Cuál es la prueba rápida de un buen prompt?', r: 'Enseñárselo a un compañero que no conoce la tarea: si él se confundiría, Claude también.' },
        { p: '¿Qué pieza del prompt convierte un resumen genérico en uno útil?', r: 'El criterio de calidad: cómo es una buena respuesta (cifra, lugar, acción), además del contexto de quién la lee.' },
        { p: '¿Por qué conviene explicar el porqué de una regla?', r: 'Porque Claude generaliza a partir de la razón y acierta también en casos que la regla no previó.' },
        { p: '¿Qué haces hoy con “piensa paso a paso”?', r: 'Quitarla: los modelos actuales razonan por sí mismos y la profundidad se regula con effort.' },
        { p: '¿Cuándo basta una frase?', r: 'Cuando la tarea es puntual, el resultado es para ti y sabrás de un vistazo si está bien.' },
        { p: '¿Cuándo un prompt debe convertirse en archivo?', r: 'Cuando se repite o lo ejecuta un script: archivo versionado con variables y medido. Y lo que vale para todo el proyecto, a CLAUDE.md.' },
      ])}

      ${fuente('guía oficial “Prompting best practices” (platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) y guía oficial de auditoría de prompts de la API de Claude, consultadas en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const pintar = () => {
        const on = new Set([...raiz.querySelectorAll('[data-pz]:checked')].map(c => c.dataset.pz));
        on.add('tarea');
        $('#an-prompt').textContent = on.size === 1 ? 'Resume los comentarios de la encuesta.' : ORDEN.filter(k => on.has(k)).map(k => BLOQUES[k]).join('\n\n');
        const falta = ORDEN.filter(k => !on.has(k)).map(k => PARTES.find(p => p.id === k).donde.toLowerCase());
        const n = $('#an-nota');
        n.textContent = falta.length ? `Le falta: ${falta.join(', ')}.` : 'Las seis piezas. Un compañero nuevo sabría exactamente qué entregar.';
        n.className = `mt-3 text-sm leading-relaxed ${falta.length ? 'text-tenue' : 'text-ok'}`;
      };
      raiz.querySelectorAll('[data-pz]').forEach(c => (c.onchange = pintar));
      pintar();
    },
  };
})();
