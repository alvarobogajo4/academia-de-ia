// Casos por familia de puesto del módulo 02 (js/casos.js). Datos ficticios; sin nombres reales de personas, empresas ni sistemas.
// La familia A (Personas y RR. HH.) es el caso base de cada lección. Cada caso: «pendiente de revisión por una persona del ámbito».
window.CASOS = window.CASOS || {};
(function () {

// 02-01 · Las piezas de una buena petición. Mismo esquema en todas las familias: un informe largo, «resúmemelo» y una decisión que el correo no dice.
const piezas0201 = (f, d) => ({
  familia: f, revision: 'pendiente',
  apertura: {
    encargo: [
      `${d.cuando} ${d.quien} te reenvía ${d.informe} con una línea: <strong>«${d.pide}»</strong>.`,
      `Sabes algo que el correo no dice: ${d.decision}, y solo habrá cinco minutos para el punto. Esa diferencia entre lo que te piden y lo que de verdad se necesita es justo lo que Claude no puede adivinar.`,
    ],
    preguntas: [{ tipo: 'elegir', p: '¿Qué es lo más probable si le pasas a Claude el informe con «Resume este informe»?', o: [
      ['Un resumen malo, porque la petición es corta', false, 'La extensión no es el problema: una petición corta puede ser perfecta si la tarea es sencilla.'],
      ['Un resumen correcto que no sirve para la decisión', true, `Claude resumirá lo que parece importante en general. Sin saber para qué es, no puede priorizar lo que afecta a ${d.foco}. Es la pieza que más se olvida: el contexto.`],
      ['Que Claude pregunte para qué es el resumen', false, 'Puede pasar, pero no es lo habitual: los modelos recientes hacen lo que se les pide con precisión. Si quieres que pregunte, díselo.'],
    ] }],
  },
  sesiones: {
    s1: { problema: `Para ti, «${d.pide.toLowerCase()}» está clarísimo: conoces ${d.contexto}. Claude solo tiene el informe y esa frase.` },
    s2: { problema: `Quieres pedir el resumen bien, pero ¿qué le cuentas? ¿Lo de ${d.foco}? ¿Cuántos puntos? ¿Que cite las páginas? ¿Qué hace si un dato no está en el informe?` },
    s3: { problema: `El resumen es importante, así que la tentación es escribir una petición de media página «para que no falte nada». Pero ${d.quien2} también te pide un correo de dos líneas para ${d.correo}, y es igual de urgente.` },
  },
  entregable: { enunciado: `Elige un encargo de tu semana que te hayan pedido con poco contexto (${d.ejemplos}) y escribe la petición completa para Claude. Usa datos ficticios o seudonimizados. Pásale después la prueba del compañero y revísala con el prompt de abajo.` },
});

// 02-02 · Esquemas de prompt. Un encargo grande con una exportación y tres trampas: mezclar material e instrucciones, suponer y calcular antes de entender.
const esquemas0202 = (f, d) => ({
  familia: f, revision: 'pendiente',
  apertura: {
    encargo: [
      `Lunes, 9:10. ${d.quien} te escribe: <strong>«${d.pide}»</strong>.`,
      `Tienes ${d.material} y tres días. En esta lección vas a convertir ese encargo en peticiones que Claude pueda resolver bien y que tú puedas comprobar.`,
    ],
    preguntas: [{ tipo: 'elegir', p: '¿Cómo se lo pedirías a Claude?', o: [
      ['Un único prompt muy detallado, con todo lo que debe tener el análisis', false, 'Cuanto más metes en una sola petición, más compiten las instrucciones por la atención del modelo, y no hay ningún punto intermedio en el que puedas corregir. Si falla, lo rehaces todo.'],
      ['Varios prompts cortos en secuencia, revisando el resultado de cada uno antes de seguir', true, 'Es un encadenamiento de prompts: cada paso tiene un objetivo único y deja algo que revisas en minutos. Lo verás en las sesiones 2 y 3.'],
      [`Pegar ${d.corto} con el mensaje tal cual y corregir sobre la marcha`, false, `Claude rellenará los huecos con suposiciones razonables, pero no tienen por qué ser las tuyas (${d.huecos}). Corregir después cuesta más que preguntar antes.`],
    ] }],
  },
  sesiones: {
    s1: { problema: `Tu primer impulso: adjuntar ${d.corto} y pegar el mensaje. Claude devuelve un informe correcto en apariencia, pero mezcla tus instrucciones con el texto del correo, ${d.supone} y no sabes en qué se ha basado.` },
    s2: { problema: `Con lo aprendido, escribes un prompt por secciones impecable para «${d.pideCorto}». Ocupa una página. Claude entrega diez páginas razonables, pero no puedes saber si las cifras ${d.porGrupo} son correctas, y ${d.recomendacion}.` },
    s3: { problema: `Ya sabes que el encargo pide varios prompts. Pero ¿cuáles, y en qué orden? Si empiezas por «${d.calcula}», Claude calculará sobre lo que supone que significan las columnas.` },
  },
  entregable: { enunciado: `Elige una tarea de tu trabajo que no quepa en un solo prompt (por ejemplo, ${d.ejemplos}) y escribe su cadena de prompts. Usa datos ficticios o seudonimizados. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.` },
});

Object.assign(window.CASOS, {
  // ---------- 02-01 ----------
  'B:02-01': piezas0201('B', {
    cuando: 'Miércoles, 16:40.', quien: 'El director financiero', quien2: 'el director financiero', informe: 'el informe de seguimiento presupuestario del tercer trimestre (15 páginas)',
    pide: 'Resúmemelo para el comité de dirección de mañana', decision: 'el comité tiene que decidir si recorta el gasto de marketing del cuarto trimestre',
    foco: 'el gasto de marketing', contexto: 'las partidas, quién las gestiona y lo que se discutió en el último comité',
    correo: 'convocar a los responsables de presupuesto', ejemplos: 'un resumen para un comité, una tabla de desviaciones, un correo a un responsable de presupuesto',
  }),
  'C:02-01': piezas0201('C', {
    cuando: 'Miércoles, 16:40.', quien: 'La directora comercial', quien2: 'la directora comercial', informe: 'el informe de calidad de datos del sistema de clientes (14 páginas)',
    pide: 'Resúmemelo para la reunión de mañana', decision: 'en la reunión se decide si la campaña de enero sale con la base de clientes actual o se limpia primero',
    foco: 'la campaña de enero', contexto: 'la base de clientes, los duplicados de siempre y la fecha de la campaña',
    correo: 'convocar a los responsables del sistema de clientes', ejemplos: 'un resumen para una reunión, una tabla de indicadores, un correo a otra área',
  }),
  'D:02-01': piezas0201('D', {
    cuando: 'Miércoles, 16:40.', quien: 'El responsable de operaciones', quien2: 'el responsable de operaciones', informe: 'el informe del piloto de automatización de facturas (12 páginas)',
    pide: 'Resúmemelo para el comité de mañana', decision: 'el comité tiene que decidir si el piloto se amplía a todas las sedes',
    foco: 'la ampliación a las sedes', contexto: 'el piloto, sus incidencias y lo que preocupa a las sedes',
    correo: 'convocar a los usuarios clave de cada sede', ejemplos: 'un resumen para un comité, la especificación de un flujo, un correo a los usuarios de un proceso',
  }),
  'E:02-01': piezas0201('E', {
    cuando: 'Miércoles, 16:40.', quien: 'La socia del proyecto', quien2: 'la socia', informe: 'las notas de las veinte entrevistas del diagnóstico (30 páginas)',
    pide: 'Resúmemelo para la reunión de mañana con el cliente', decision: 'en la reunión el cliente elige qué dos procesos se abordan primero',
    foco: 'la elección de los dos procesos', contexto: 'al cliente, sus prioridades y lo que se habló en la reunión de arranque',
    correo: 'confirmar los asistentes con el cliente', ejemplos: 'un resumen para un cliente, una tabla de hallazgos, un correo de seguimiento',
  }),
  'F:02-01': piezas0201('F', {
    cuando: 'Miércoles, 16:40.', quien: 'La responsable de formación', quien2: 'la responsable de formación', informe: 'el informe de evaluación del programa de mandos (12 páginas)',
    pide: 'Resúmemelo para el comité de mañana', decision: 'el comité tiene que decidir si el programa se repite el año que viene',
    foco: 'la renovación del programa', contexto: 'el programa, a los formadores y las quejas de la última edición',
    correo: 'convocar a los formadores', ejemplos: 'un resumen para un comité, una tabla de resultados de un curso, un correo a los participantes',
  }),

  // ---------- 02-02 ----------
  'B:02-02': esquemas0202('B', {
    quien: 'El director financiero', pide: 'Para el comité del jueves necesito un análisis de las desviaciones del gasto frente al presupuesto, con conclusiones y recomendaciones',
    pideCorto: 'el análisis de las desviaciones, con conclusiones y recomendaciones',
    material: 'la exportación de gastos del sistema contable (aquí, una ficticia con la misma forma: <em>gastos_2026_ficticio.xlsx</em>, 2.300 apuntes en 14 centros de coste y 3 países)',
    corto: 'la exportación', huecos: 'qué es «desviación», si los importes llevan impuestos, en qué moneda está cada país',
    supone: 'suma importes de tres monedas como si todos estuvieran en euros', porGrupo: 'por centro de coste',
    recomendacion: 'la recomendación sobre uno de los centros parte de una suposición sobre el tipo de cambio que nunca validaste',
    calcula: 'calcula la desviación por centro de coste', ejemplos: 'preparar el comentario del cierre, revisar la previsión del trimestre o analizar los costes de un proyecto',
  }),
  'C:02-02': esquemas0202('C', {
    quien: 'La directora de marketing', pide: 'Para el comité del jueves necesito un análisis de la caída de la conversión de la web, con conclusiones y recomendaciones',
    pideCorto: 'el análisis de la conversión, con conclusiones y recomendaciones',
    material: 'la exportación de sesiones de la web (aquí, una ficticia con la misma forma: <em>sesiones_2026_ficticio.csv</em>, 48.000 sesiones de 6 canales y 3 mercados)',
    corto: 'la exportación', huecos: 'qué es «conversión», qué ventana de tiempo, qué canales cuentan',
    supone: 'toma «conversión» como compra cuando en tu empresa es el registro', porGrupo: 'por canal',
    recomendacion: 'la recomendación sobre uno de los canales parte de una suposición sobre cómo se atribuyen las visitas que nunca validaste',
    calcula: 'calcula la conversión por canal', ejemplos: 'rehacer un cuadro de mando, analizar una caída de ventas o auditar la calidad de una tabla',
  }),
  'D:02-02': esquemas0202('D', {
    quien: 'El responsable de operaciones', pide: 'Para el comité del jueves necesito un análisis de dónde se pierde tiempo en la aprobación de facturas, con una propuesta de qué automatizar',
    pideCorto: 'el análisis del proceso, con la propuesta de qué automatizar',
    material: 'el registro de eventos del proceso (aquí, uno ficticio con la misma forma: <em>facturas_eventos_2026_ficticio.csv</em>, 3.100 facturas, 7 pasos y 3 sedes)',
    corto: 'el registro', huecos: 'qué cuenta como «tiempo perdido», qué fecha marca el inicio, qué pasos son obligatorios',
    supone: 'toma la fecha de registro como si fuera la de recepción de la factura', porGrupo: 'por paso',
    recomendacion: 'la propuesta de automatizar uno de los pasos parte de una suposición sobre el calendario laboral de una sede que nunca validaste',
    calcula: 'calcula el tiempo medio de cada paso', ejemplos: 'especificar un flujo automatizado, evaluar un piloto o preparar la puesta en marcha de un asistente',
  }),
  'E:02-02': esquemas0202('E', {
    quien: 'La socia del proyecto', pide: 'Para el comité de seguimiento del cliente necesito el diagnóstico de su atención al cliente, con hallazgos y recomendaciones',
    pideCorto: 'el diagnóstico, con hallazgos y recomendaciones',
    material: 'las transcripciones de veinte entrevistas y la exportación de incidencias del cliente (aquí, ficticias con la misma forma: <em>incidencias_2026_ficticio.xlsx</em>, 5.600 incidencias de 4 líneas de servicio)',
    corto: 'las entrevistas y la exportación', huecos: 'qué es «resuelta», qué líneas entran, qué pesa más, lo que dicen las personas o lo que dicen los datos',
    supone: 'toma «cerrada» como si fuera «resuelta»', porGrupo: 'por línea de servicio',
    recomendacion: 'la recomendación sobre una de las líneas parte de una suposición sobre los horarios de atención que nunca validaste',
    calcula: 'calcula el tiempo de resolución por línea', ejemplos: 'preparar un diagnóstico, redactar una propuesta o analizar las entrevistas de un proyecto',
  }),
  'F:02-02': esquemas0202('F', {
    quien: 'La responsable de formación', pide: 'Para el comité del jueves necesito un análisis de la encuesta de satisfacción de los cursos del año, con conclusiones y recomendaciones',
    pideCorto: 'el análisis de la encuesta, con conclusiones y recomendaciones',
    material: 'la exportación de la plataforma de formación (aquí, una ficticia con la misma forma: <em>encuesta_cursos_2026_ficticio.xlsx</em>, 1.240 respuestas de 38 cursos en 3 modalidades)',
    corto: 'la exportación', huecos: 'qué escala, qué cursos comparar, qué cuenta como «satisfecho»',
    supone: 'asume una escala de 1 a 10 cuando la vuestra es de 1 a 5', porGrupo: 'por modalidad',
    recomendacion: 'la recomendación sobre los cursos en línea parte de una suposición sobre una edición con otra escala que nunca validaste',
    calcula: 'calcula la satisfacción media por curso', ejemplos: 'rediseñar un curso, evaluar un programa o preparar el informe anual de formación',
  }),
});
})();
