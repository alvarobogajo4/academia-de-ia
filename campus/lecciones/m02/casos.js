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
// Pregunta inicial común de cada lección (la explicación no depende del caso; solo cambia el ejemplo cuando hace falta)
const P = (p, o) => [{ tipo: 'elegir', p, o }];
const mejoralo = P('¿Qué pasará si respondes «Mejóralo»?', [
  ['Claude entenderá qué es lo que falla', false, 'No tiene cómo saberlo: «mejor» puede ser más corto, más completo, más formal o más cercano.'],
  ['Hará cambios, pero adivinando qué querías', true, 'Cambiará algo (probablemente lo hará más largo o más pulido) sin saber qué fallaba. Lo que funciona es nombrar el fallo y darle la información que le faltaba.'],
  ['Nada: devolverá el mismo texto', false, 'Casi siempre cambia algo. El problema no es que no cambie, sino que no sabe qué cambiar.'],
]);
const tono = (quien) => P(`Los textos no suenan como ${quien}. ¿Qué harías?`, [
  ['Describir mejor el tono: «claro, cercano, profesional, con energía»', false, 'Esos adjetivos significan cosas distintas para cada persona. Es difícil describir un tono con palabras.'],
  ['Pegar dos o tres textos reales que te gusten y pedir que imite su tono', true, 'El tono se enseña mejor que se describe. Es la primera palanca de la lección: los ejemplos.'],
  ['Decirle que es el mejor redactor del mundo', false, 'Un superlativo no le da ninguna información sobre cómo escribís vosotros.'],
]);
const contrato = (herr) => P('¿Qué ha fallado?', [
  [`Claude no sabe hacer tablas para ${herr}`, false, 'Sabe perfectamente. Lo que no sabía es qué forma exacta necesitaba tu destino.'],
  ['La petición no fijaba los campos, los tipos ni los valores permitidos', true, 'Si una máquina va a leer el resultado, su forma se define como un contrato. Lo verás en la sesión 2.'],
  ['Había demasiados documentos para una sola petición', false, 'Puede ser un problema aparte, pero no explica que los valores salgan en formatos distintos.'],
]);
const minimo = (agrega) => P('¿Qué subes a Claude?', [
  ['La exportación completa: la cuenta de empresa es segura', false, 'Que la cuenta esté aprobada no cambia el principio de minimización: solo los datos necesarios para la pregunta.'],
  [`Una copia con solo las columnas necesarias, un ID en lugar del nombre y ${agrega}`, true, 'Minimizar, seudonimizar y agregar los grupos pequeños. Es la sesión 1.'],
  ['La exportación completa, pidiendo a Claude que no mire los nombres', false, 'Pedir que no mire no reduce lo que has compartido. Lo que no hace falta no se sube.'],
]);
const c = (f, o) => ({ familia: f, revision: 'pendiente', ...o });

Object.assign(window.CASOS, {
  // ---------- 02-05 · Cuando no te gusta el resultado ----------
  'B:02-05': c('B', {
    apertura: { preguntas: mejoralo, encargo: [
      'Desde el 1 de enero cambia la <strong>política de gastos de viaje</strong>: nuevos límites por noche de hotel y un plazo de 15 días para presentar los tiques. Control de Gestión ya la ha cerrado con dirección; a ti te toca <strong>el aviso para las 300 personas que viajan</strong>, que lo leerán en el móvil, a menudo entre dos reuniones.',
      'Le pides a Claude un borrador y te devuelve una página correcta, formal y con párrafos largos. No sirve. Y tu primer impulso es escribir: «Mejóralo».'] },
    sesiones: {
      s1: { problema: 'El borrador es formal y largo. ¿Por qué? Claude no sabía que lo leerán personas con prisa en el móvil, ni que lo único que quieren saber es cuánto pueden gastar y hasta cuándo tienen para pasar los tiques.' },
      s2: { problema: 'Ya sabes que faltaba contexto: el público y dónde se lee. Ahora tienes que decirlo de forma que Claude cambie lo que sobra sin estropear lo que estaba bien, porque los importes y los plazos están aprobados y no se pueden tocar.' },
      s3: { problema: 'Tres rondas después, el tono ya está bien, pero en cada versión vuelve a colarse la frase «de conformidad con la normativa interna de gastos», que no le dice nada a quien viaja. Lo has corregido dos veces.' },
    } }),
  'C:02-05': c('C', {
    apertura: { preguntas: mejoralo, encargo: [
      'El lunes cambia la <strong>definición de «cliente activo»</strong> en el cuadro de mando: pasa de «compra en los últimos 12 meses» a «compra en los últimos 6». Las cifras bajarán de golpe y a ti te toca <strong>la nota para los 60 usuarios del cuadro</strong>, que la verán en el aviso de la portada y en el correo.',
      'Le pides a Claude un borrador y te devuelve una página correcta, técnica y con párrafos largos. No sirve. Y tu primer impulso es escribir: «Mejóralo».'] },
    sesiones: {
      s1: { problema: 'El borrador es técnico y largo. ¿Por qué? Claude no sabía que lo leerán comerciales y responsables de zona, no analistas, ni que tiene que caber en el aviso de la portada del cuadro.' },
      s2: { problema: 'Ya sabes que faltaba contexto: el público y dónde se lee. Ahora tienes que decirlo de forma que Claude cambie lo que sobra sin estropear lo que estaba bien, porque la definición y la fecha del cambio están aprobadas y no se pueden tocar.' },
      s3: { problema: 'Tres rondas después, el tono ya está bien, pero en cada versión vuelve a colarse la frase «tras la revisión del modelo semántico», que a un comercial no le dice nada. Lo has corregido dos veces.' },
    } }),
  'D:02-05': c('D', {
    apertura: { preguntas: mejoralo, encargo: [
      'Desde el lunes, <strong>las solicitudes de material de oficina se piden en un formulario</strong> y se aprueban solas por debajo de un importe; ya no valen los correos. El flujo está probado y aprobado; a ti te toca <strong>el aviso para las 400 personas de la oficina</strong>, que lo leerán en el móvil y en el canal del equipo.',
      'Le pides a Claude un borrador y te devuelve una página correcta, formal y con párrafos largos. No sirve. Y tu primer impulso es escribir: «Mejóralo».'] },
    sesiones: {
      s1: { problema: 'El borrador es formal y largo, y explica cómo funciona la automatización por dentro. ¿Por qué? Claude no sabía que a la gente solo le importa qué tiene que hacer distinto el lunes, ni que se leerá en el móvil.' },
      s2: { problema: 'Ya sabes que faltaba contexto: el público y dónde se lee. Ahora tienes que decirlo de forma que Claude cambie lo que sobra sin estropear lo que estaba bien, porque el enlace, el importe límite y la fecha están validados y no se pueden tocar.' },
      s3: { problema: 'Tres rondas después, el tono ya está bien, pero en cada versión vuelve a colarse la frase «gracias a la nueva solución de automatización inteligente», que a nadie le dice qué hacer. Lo has corregido dos veces.' },
    } }),
  'E:02-05': c('E', {
    apertura: { preguntas: mejoralo, encargo: [
      'Mañana termina la fase de diagnóstico y el cliente quiere <strong>un correo para su comité de dirección</strong> con las tres conclusiones y la propuesta de siguientes pasos. Las conclusiones ya están acordadas con tu socia; el comité lo leerá en el móvil, entre reuniones.',
      'Le pides a Claude un borrador y te devuelve una página correcta, formal y con párrafos largos, como un informe. No sirve. Y tu primer impulso es escribir: «Mejóralo».'] },
    sesiones: {
      s1: { problema: 'El borrador parece un informe resumido. ¿Por qué? Claude no sabía que el comité lo leerá en el móvil, ni que lo que tiene que hacer con el correo es aprobar o no los siguientes pasos.' },
      s2: { problema: 'Ya sabes que faltaba contexto: el público, dónde se lee y para qué. Ahora tienes que decirlo de forma que Claude cambie lo que sobra sin estropear lo que estaba bien, porque las tres conclusiones están acordadas y no se pueden tocar.' },
      s3: { problema: 'Tres rondas después, el tono ya está bien, pero en cada versión vuelve a colarse la frase «en el marco de nuestra metodología propia», que al comité no le dice nada. Lo has corregido dos veces.' },
    } }),
  'F:02-05': c('F', {
    apertura: { preguntas: mejoralo, encargo: [
      'Desde enero, <strong>la formación obligatoria de seguridad pasa a hacerse en la plataforma en línea</strong>, con un plazo de un mes. El contenido y las fechas ya están cerrados; a ti te toca <strong>el aviso para las 250 personas que deben hacerla</strong>, que lo leerán en el móvil y en el tablón.',
      'Le pides a Claude un borrador y te devuelve una página correcta, formal y con párrafos largos. No sirve. Y tu primer impulso es escribir: «Mejóralo».'] },
    sesiones: {
      s1: { problema: 'El borrador es formal y largo. ¿Por qué? Claude no sabía que lo leerán personas que nunca han usado la plataforma, en el móvil, y que lo que necesitan es saber cómo entrar y hasta cuándo tienen.' },
      s2: { problema: 'Ya sabes que faltaba contexto: el público y dónde se lee. Ahora tienes que decirlo de forma que Claude cambie lo que sobra sin estropear lo que estaba bien, porque las fechas y el enlace están validados y no se pueden tocar.' },
      s3: { problema: 'Tres rondas después, el tono ya está bien, pero en cada versión vuelve a colarse la frase «en cumplimiento del plan anual de formación», que a quien tiene que hacer el curso no le dice nada. Lo has corregido dos veces.' },
    } }),

  // ---------- 02-03 · Ejemplos, rol y razonamiento ----------
  'B:02-03': c('B', {
    apertura: { preguntas: tono('los comentarios de cierre de tu equipo'), encargo: [
      'Dirección financiera cambia de <strong>herramienta de planificación presupuestaria</strong> en enero. Te encargan dos cosas. La primera, los comentarios de cierre de las 14 áreas, que deben sonar como los de siempre. La segunda, una recomendación entre las dos herramientas que han presentado propuesta.',
      'Las instrucciones ya las sabes escribir. Pero los primeros comentarios suenan a plantilla genérica, y la comparación de herramientas es un resumen de cada una, sin criterio. Hacen falta otras palancas.'] },
    sesiones: {
      s1: { problema: 'Pides «comentarios claros y concisos» y salen correctos, pero con frases que nunca usaríais: «el desempeño financiero del área refleja una evolución dinámica en un entorno desafiante».' },
      s2: { problema: 'Pides comparar las dos propuestas de herramienta y Claude hace un resumen equilibrado de cada una. Todo es cierto, pero nadie diría con qué quedarse.' },
      s3: { problema: 'Con el rol, Claude ya recomienda la herramienta B. Pero mezcla datos de la propuesta con valoraciones propias («su interfaz es más intuitiva») y no puedes distinguir qué está en el documento y qué es opinión.' },
    },
    entregable: { enunciado: 'Prepara un recurso reutilizable para un tipo de documento que produces a menudo (comentarios de cierre, notas a dirección, informes de desviaciones): tres ejemplos anonimizados, el rol que usarías y una petición que los combine. Revísalo con el prompt de abajo.' } }),
  'C:02-03': c('C', {
    apertura: { preguntas: tono('las notas de tu equipo de datos'), encargo: [
      'Tu equipo publica cada lunes <strong>las notas de novedades del cuadro de mando</strong> y en enero cambia de herramienta de catálogo de datos. Te encargan dos cosas. La primera, las notas de las próximas ocho semanas, que deben sonar como las de siempre. La segunda, una recomendación entre los dos catálogos que han presentado propuesta.',
      'Las instrucciones ya las sabes escribir. Pero las primeras notas suenan a plantilla genérica, y la comparación de catálogos es un resumen de cada uno, sin criterio. Hacen falta otras palancas.'] },
    sesiones: {
      s1: { problema: 'Pides «notas claras y cercanas» y salen correctas, pero con frases que nunca usaríais: «nos complace anunciar emocionantes mejoras en tu experiencia analítica».' },
      s2: { problema: 'Pides comparar las dos propuestas de catálogo y Claude hace un resumen equilibrado de cada una. Todo es cierto, pero nadie diría con cuál quedarse.' },
      s3: { problema: 'Con el rol, Claude ya recomienda el catálogo B. Pero mezcla datos de la propuesta con valoraciones propias («su arquitectura es más moderna») y no puedes distinguir qué está en el documento y qué es opinión.' },
    },
    entregable: { enunciado: 'Prepara un recurso reutilizable para un tipo de documento que produces a menudo (notas de novedades, definiciones de indicadores, informes de calidad del dato): tres ejemplos anonimizados, el rol que usarías y una petición que los combine. Revísalo con el prompt de abajo.' } }),
  'D:02-03': c('D', {
    apertura: { preguntas: tono('las respuestas que daría tu equipo'), encargo: [
      'Vais a lanzar un <strong>asistente interno que responde dudas sobre el proceso de compras</strong>. Te encargan dos cosas. La primera, las 30 respuestas modelo, que deben sonar como las del equipo de compras. La segunda, una recomendación entre las dos plataformas de automatización que han presentado propuesta.',
      'Las instrucciones ya las sabes escribir. Pero las primeras respuestas suenan a plantilla genérica, y la comparación de plataformas es un resumen de cada una, sin criterio. Hacen falta otras palancas.'] },
    sesiones: {
      s1: { problema: 'Pides «respuestas claras y amables» y salen correctas, pero con frases que nunca usaríais: «¡Excelente pregunta! Estaré encantado de acompañarte en este proceso».' },
      s2: { problema: 'Pides comparar las dos propuestas de plataforma y Claude hace un resumen equilibrado de cada una. Todo es cierto, pero nadie diría con cuál quedarse.' },
      s3: { problema: 'Con el rol, Claude ya recomienda la plataforma B. Pero mezcla datos de la propuesta con valoraciones propias («es más escalable») y no puedes distinguir qué está en el documento y qué es opinión.' },
    },
    entregable: { enunciado: 'Prepara un recurso reutilizable para un tipo de texto que produces a menudo (respuestas de un asistente, avisos de un proceso, especificaciones de un flujo): tres ejemplos anonimizados, el rol que usarías y una petición que los combine. Revísalo con el prompt de abajo.' } }),
  'E:02-03': c('E', {
    apertura: { preguntas: tono('las propuestas de tu firma'), encargo: [
      'Un cliente os pide ayuda para <strong>elegir un sistema de gestión de clientes</strong>. Te encargan dos cosas. La primera, la propuesta comercial, que debe sonar como las de tu firma. La segunda, una recomendación entre los dos proveedores que el cliente ha preseleccionado.',
      'Las instrucciones ya las sabes escribir. Pero la propuesta suena a plantilla genérica, y la comparación de proveedores es un resumen de cada uno, sin criterio. Hacen falta otras palancas.'] },
    sesiones: {
      s1: { problema: 'Pides «una propuesta profesional y cercana» y sale correcta, pero con frases que nunca usaríais: «somos tu socio estratégico para impulsar la transformación de tu negocio».' },
      s2: { problema: 'Pides comparar los dos proveedores y Claude hace un resumen equilibrado de cada uno. Todo es cierto, pero el cliente no sabría con cuál quedarse.' },
      s3: { problema: 'Con el rol, Claude ya recomienda el proveedor B. Pero mezcla datos de la propuesta con valoraciones propias («su enfoque es más innovador») y no puedes distinguir qué está en el documento y qué es opinión. Delante del cliente, eso no se sostiene.' },
    },
    entregable: { enunciado: 'Prepara un recurso reutilizable para un tipo de documento que produces a menudo (propuestas, informes de diagnóstico, correos a clientes): tres ejemplos anonimizados, el rol que usarías y una petición que los combine. Revísalo con el prompt de abajo.' } }),
  'F:02-03': c('F', {
    apertura: { preguntas: tono('los mensajes de tu área de formación'), encargo: [
      'Lanzáis en enero un <strong>itinerario de formación para mandos nuevos</strong>. Te encargan dos cosas. La primera, los mensajes de bienvenida a los 24 participantes, que deben sonar como los de la casa. La segunda, una recomendación entre los dos proveedores de formación que han presentado propuesta.',
      'Las instrucciones ya las sabes escribir. Pero los primeros mensajes suenan a plantilla genérica, y la comparación de proveedores es un resumen de cada uno, sin criterio. Hacen falta otras palancas.'] },
    sesiones: {
      s1: { problema: 'Pides «mensajes cálidos y motivadores» y salen correctos, pero con frases que nunca usaríais: «¡bienvenido a este apasionante viaje de crecimiento!».' },
      s2: { problema: 'Pides comparar las dos propuestas de proveedor y Claude hace un resumen equilibrado de cada una. Todo es cierto, pero nadie diría con cuál quedarse.' },
      s3: { problema: 'Con el rol, Claude ya recomienda el proveedor B. Pero mezcla datos de la propuesta con valoraciones propias («su metodología es más moderna») y no puedes distinguir qué está en el documento y qué es opinión.' },
    },
    entregable: { enunciado: 'Prepara un recurso reutilizable para un tipo de documento que produces a menudo (mensajes a participantes, fichas de curso, informes de evaluación): tres ejemplos anonimizados, el rol que usarías y una petición que los combine. Revísalo con el prompt de abajo.' } }),

  // ---------- 02-04 · Salidas estructuradas ----------
  'B:02-04': c('B', {
    apertura: { preguntas: contrato('tu hoja de control'), encargo: [
      'Han llegado <strong>240 facturas de proveedores en PDF</strong> del trimestre y control de gestión quiere una tabla en su hoja de control con proveedor, fecha, base imponible, impuestos, moneda y centro de coste, para cuadrarla con la contabilidad.',
      'Le pides a Claude «saca en una tabla los datos de las facturas». La tabla es preciosa. Pero al pegarla en la hoja, los importes mezclan «1.250,00», «1250.00» y «1.250 €», las fechas salen en tres formatos y en moneda aparecen «EUR», «€» y «euros».'] },
    sesiones: {
      s1: { problema: 'Para leerla en pantalla, la tabla era perfecta. Para la hoja de control, inútil. El mismo contenido sirve o no según adónde vaya.' },
      s2: { problema: 'Necesitas que el importe sea siempre un número con punto decimal, que la fecha tenga un único formato y que la moneda salga de una lista de códigos. ¿Y qué pasa con las facturas que no indican centro de coste?' },
      s3: { problema: 'El CSV parece perfecto. Pero ¿hay 240 filas o 236? ¿La suma de las bases cuadra con el total del registro de facturas? Y hay algo más importante: con esa tabla se van a aprobar pagos.' },
    },
    entregable: { enunciado: 'Elige una extracción que hagas a menudo (de facturas, de contratos, de informes de gastos) y escribe su contrato de datos completo y la petición que lo usa. Pruébala con documentos ficticios y valida la salida.' } }),
  'C:02-04': c('C', {
    apertura: { preguntas: contrato('tu herramienta de BI'), encargo: [
      'Tienes <strong>1.500 comentarios abiertos de la encuesta de clientes</strong> y la directora comercial quiere un panel en tu herramienta de BI con el tema de cada comentario, su tono, el producto que menciona y si pide que le llamen.',
      'Le pides a Claude «clasifica los comentarios en una tabla». La tabla es preciosa. Pero al importarla, la columna de tema tiene 43 valores distintos, el tono mezcla «negativo», «malo» y «−», y en «pide llamada» aparecen siete formas de decir «sí».'] },
    sesiones: {
      s1: { problema: 'Para leerla en pantalla, la tabla era perfecta. Para el panel, inútil. El mismo contenido sirve o no según adónde vaya.' },
      s2: { problema: 'Necesitas que el tema salga de una lista cerrada de ocho, que el tono sea solo positivo, neutro o negativo y que «pide llamada» sea solo «sí» o «no». ¿Y qué pasa con los comentarios que no mencionan ningún producto?' },
      s3: { problema: 'El CSV parece perfecto. Pero ¿hay 1.500 filas o 1.488? ¿Se ha colado algún tema fuera de la lista? Y hay algo más importante: con ese panel se va a decidir a qué clientes se llama primero.' },
    },
    entregable: { enunciado: 'Elige una extracción que hagas a menudo (de comentarios, de correos, de documentos de otras áreas) y escribe su contrato de datos completo y la petición que lo usa. Pruébala con documentos ficticios y valida la salida.' } }),
  'D:02-04': c('D', {
    apertura: { preguntas: contrato('tu flujo automatizado'), encargo: [
      'Quieres automatizar el <strong>buzón de solicitudes de compra</strong>: cada correo se convierte en una fila que el flujo enruta al aprobador. Pruebas con 200 correos y le pides a Claude que extraiga solicitante, artículo, importe, urgencia y centro de coste.',
      'Le pides «saca los datos de los correos en una tabla». La tabla es preciosa. Pero el flujo se rompe: el importe a veces es texto, la urgencia tiene nueve valores distintos y, cuando falta un dato, unas veces sale vacío y otras «no indicado».'] },
    sesiones: {
      s1: { problema: 'Para leerla en pantalla, la tabla era perfecta. Para el flujo, inútil. El mismo contenido sirve o no según adónde vaya.' },
      s2: { problema: 'Necesitas que el importe sea siempre un número, que la urgencia sea solo «alta», «media» o «baja» y que los datos que faltan se marquen siempre igual. ¿Y qué hace el flujo con los correos que no son solicitudes?' },
      s3: { problema: 'El JSON parece perfecto. Pero ¿hay 200 registros o 193? ¿Se ha colado alguna urgencia fuera de la lista? Y hay algo más importante: con esa salida se van a aprobar compras sin que nadie lea el correo.' },
    },
    entregable: { enunciado: 'Elige una extracción que alimente, o pueda alimentar, un flujo automatizado (de correos, de formularios, de documentos) y escribe su contrato de datos completo y la petición que lo usa. Pruébala con documentos ficticios y valida la salida.' } }),
  'E:02-04': c('E', {
    apertura: { preguntas: contrato('tu matriz de análisis'), encargo: [
      'Tienes las <strong>transcripciones de 40 entrevistas</strong> del diagnóstico de un cliente y tu socia quiere una matriz con, para cada entrevista, área, problemas mencionados, su gravedad y las propuestas de mejora, para cruzarla en una hoja de cálculo.',
      'Le pides a Claude «resume las entrevistas en una tabla». La tabla es preciosa. Pero al cruzarla, los problemas están redactados de 40 formas distintas, la gravedad mezcla «alta», «muy grave» y «3», y algunas celdas resumen dos problemas a la vez.'] },
    sesiones: {
      s1: { problema: 'Para leerla en pantalla, la tabla era perfecta. Para la matriz, inútil. El mismo contenido sirve o no según adónde vaya.' },
      s2: { problema: 'Necesitas que cada problema salga de una lista de categorías acordada con tu socia, que la gravedad sea de 1 a 3 y que haya una fila por problema. ¿Y qué pasa con las entrevistas que no proponen ninguna mejora?' },
      s3: { problema: 'La tabla parece perfecta. Pero ¿están las 40 entrevistas o 38? ¿Hay categorías fuera de la lista? Y hay algo más importante: con esa matriz se van a presentar las conclusiones al cliente.' },
    },
    entregable: { enunciado: 'Elige una extracción que hagas a menudo (de entrevistas, de documentos de un cliente, de encuestas) y escribe su contrato de datos completo y la petición que lo usa. Pruébala con documentos ficticios y valida la salida.' } }),
  'F:02-04': c('F', {
    apertura: { preguntas: contrato('tu plataforma de formación'), encargo: [
      'Tienes <strong>las fichas de 120 cursos</strong> de tres proveedores en PDF y quieres cargarlas en la plataforma de formación con título, horas, modalidad, nivel, precio y si da certificado, para que la gente pueda filtrarlas.',
      'Le pides a Claude «saca los datos de las fichas en una tabla». La tabla es preciosa. Pero al importarla, las horas mezclan «20», «veinte horas» y «2 días», la modalidad tiene once valores distintos y en certificado aparecen siete formas de decir «sí».'] },
    sesiones: {
      s1: { problema: 'Para leerla en pantalla, la tabla era perfecta. Para la plataforma, inútil. El mismo contenido sirve o no según adónde vaya.' },
      s2: { problema: 'Necesitas que las horas sean siempre un número, que la modalidad salga de una lista de tres y que el certificado sea solo «sí» o «no». ¿Y qué pasa con las fichas que no indican el precio?' },
      s3: { problema: 'El CSV parece perfecto. Pero ¿hay 120 filas o 117? ¿Se ha colado alguna modalidad fuera de la lista? Y hay algo más importante: con ese catálogo se va a decidir en qué se gasta el presupuesto de formación.' },
    },
    entregable: { enunciado: 'Elige una extracción que hagas a menudo (de fichas de cursos, de evaluaciones, de inscripciones) y escribe su contrato de datos completo y la petición que lo usa. Pruébala con documentos ficticios y valida la salida.' } }),

  // ---------- 02-07 · Peticiones sobre datos de personas ----------
  'B:02-07': c('B', {
    apertura: { preguntas: minimo('los centros de coste con muy pocas personas agregados con otro'), encargo: [
      'El comité de dirección quiere saber <strong>dónde se desvía el coste de personal frente al presupuesto</strong> y si hay algún centro de coste en alarma. Tienes la exportación de nóminas del año (ficticia, con la forma de la real) y dos días.',
      'La exportación trae de todo: nombres, DNI, salario, complementos, bajas médicas y, en algunas filas, embargos judiciales. Y en un centro de coste solo hay dos personas: cualquiera sabría de quién es cada salario.'] },
    sesiones: {
      s1: { problema: 'Para saber dónde se desvía el coste, ¿hace falta el nombre? ¿El DNI? ¿Las bajas médicas? ¿Los embargos?' },
      s2: { problema: 'Claude te dice que el coste de personal de Operaciones se desvía un 9 % del presupuesto. En el cierre del trimestre pasado salía el 4 %. ¿Ha subido o se ha calculado distinto, con o sin cargas sociales?' },
      s3: { problema: 'Tienes la tabla. Operaciones sale con un 8,6 %. Antes del comité, ¿cómo sabes que es correcta? Y alguien del comité pregunta si se podría usar la IA para señalar qué personas «cuestan más de lo que aportan».' },
    },
    entregable: { enunciado: 'Elige una cifra que presentes a menudo con datos de personas (coste de personal, horas extra, desviación de plantilla) y llévala de principio a fin con datos ficticios: preparación, petición, verificación y ficha de la cifra.' } }),
  'C:02-07': c('C', {
    apertura: { preguntas: minimo('los códigos postales con muy pocos clientes agregados por provincia'), encargo: [
      'Marketing quiere saber <strong>qué clientes dejan de comprar y dónde se concentran</strong>. Tienes la exportación del sistema de clientes de 2026 (ficticia, con la forma de la real) y dos días.',
      'La exportación trae de todo: nombres, correos, teléfonos, fecha de nacimiento, dirección completa, historial de compras y, en algunas filas, notas de reclamaciones con datos de salud («no puedo ir a la tienda por mi operación»). Y en algunos códigos postales solo hay un cliente.'] },
    sesiones: {
      s1: { problema: 'Para saber qué clientes dejan de comprar y dónde, ¿hace falta el nombre? ¿El teléfono? ¿La dirección completa? ¿Las notas de las reclamaciones?' },
      s2: { problema: 'Claude te dice que la tasa de abandono del norte es del 22 %. En el informe del año pasado salía el 14 %. ¿Ha subido o se ha calculado distinto, con otra definición de «abandono»?' },
      s3: { problema: 'Tienes la tabla. El norte sale en el 21,4 %. Antes de presentarlo, ¿cómo sabes que es correcta? Y alguien de marketing pregunta si se podría usar la IA para deducir qué clientes tienen problemas de salud a partir de sus compras y reclamaciones.' },
    },
    entregable: { enunciado: 'Elige un indicador que presentes a menudo con datos de personas (abandono de clientes, uso de un servicio, satisfacción) y llévalo de principio a fin con datos ficticios: preparación, petición, verificación y ficha de la cifra.' } }),
  'D:02-07': c('D', {
    apertura: { preguntas: minimo('los equipos con muy pocas personas agregados con otro'), encargo: [
      'Dirección quiere saber <strong>dónde se atascan las solicitudes del servicio interno de soporte</strong> antes de decidir qué automatizar. Tienes el registro de tiques de 2026 (ficticio, con la forma del real) y dos días.',
      'El registro trae de todo: nombre de quien pide y de quien atiende, correo, el texto completo de cada tique (a veces con datos personales o de salud) y las horas de conexión de cada técnico. Y en un equipo solo hay dos técnicos.'] },
    sesiones: {
      s1: { problema: 'Para saber dónde se atascan las solicitudes, ¿hace falta el nombre de quien pide? ¿El texto completo del tique? ¿Las horas de conexión de cada técnico?' },
      s2: { problema: 'Claude te dice que el tiempo medio de resolución de un tipo de tique es de 31 horas. En el informe del piloto salían 12. ¿Ha empeorado o se ha calculado distinto, con horas naturales o laborables?' },
      s3: { problema: 'Tienes la tabla. Ese tipo de tique sale con 29,5 horas. Antes de presentarlo, ¿cómo sabes que es correcto? Y alguien de dirección pregunta si se podría usar la IA para medir la productividad de cada técnico a partir de sus horas de conexión.' },
    },
    entregable: { enunciado: 'Elige un indicador de un proceso que se apoye en datos de personas (tiempos de resolución, carga de trabajo, uso de una herramienta) y llévalo de principio a fin con datos ficticios: preparación, petición, verificación y ficha de la cifra.' } }),
  'E:02-07': c('E', {
    apertura: { preguntas: minimo('los departamentos con muy pocas respuestas agregados con otro'), encargo: [
      'Un cliente os ha contratado para un <strong>diagnóstico de clima laboral</strong> y su comité quiere saber dónde se concentra el malestar. Tienes la exportación de su encuesta (ficticia, con la forma de la real) y dos días.',
      'La exportación trae de todo: nombre, departamento, antigüedad, edad, puntuaciones y comentarios abiertos, algunos con quejas sobre personas concretas. Y en Compras solo han respondido tres personas: el cliente sabría quién ha dicho qué.'] },
    sesiones: {
      s1: { problema: 'Para saber dónde se concentra el malestar, ¿hace falta el nombre? ¿La edad exacta? ¿Los comentarios que citan a personas concretas?' },
      s2: { problema: 'Claude te dice que el índice de clima de Operaciones es de 52 sobre 100. En el informe que el cliente hizo el año pasado salía 68. ¿Ha empeorado o se ha calculado distinto, con otras preguntas o con otra escala?' },
      s3: { problema: 'Tienes la tabla. Operaciones sale con 53,4. Antes del comité del cliente, ¿cómo sabes que es correcta? Y el director general del cliente pregunta si podéis decirle quién escribió los comentarios más duros.' },
    },
    entregable: { enunciado: 'Elige un indicador que presentes a un cliente con datos de personas (clima, satisfacción, carga de trabajo) y llévalo de principio a fin con datos ficticios: preparación, petición, verificación y ficha de la cifra.' } }),
  'F:02-07': c('F', {
    apertura: { preguntas: minimo('los cursos con muy pocos participantes agregados con otro'), encargo: [
      'Dirección quiere saber <strong>dónde se abandona la formación obligatoria</strong> y si hay algún curso en alarma. Tienes la exportación de la plataforma de formación de 2026 (ficticia, con la forma de la real) y dos días.',
      'La exportación trae de todo: nombres, correo, puesto, notas de cada examen, tiempo conectado y, en algunas filas, la causa de la baja («baja médica», «permiso de maternidad»). Y en un curso solo hay tres participantes.'] },
    sesiones: {
      s1: { problema: 'Para saber dónde se abandona la formación, ¿hace falta el nombre? ¿Las notas de cada examen? ¿La causa de la baja?' },
      s2: { problema: 'Claude te dice que la tasa de abandono del curso de prevención es del 26 %. En el informe del año pasado salía el 15 %. ¿Ha subido o se ha calculado distinto, contando o no a quien nunca empezó?' },
      s3: { problema: 'Tienes la tabla. Prevención sale en el 24,8 %. Antes del comité, ¿cómo sabes que es correcta? Y alguien del comité pregunta si se podría usar la IA para decidir qué personas tienen «poco compromiso» según su tiempo conectado.' },
    },
    entregable: { enunciado: 'Elige un indicador de formación que presentes a menudo (finalización, abandono, horas por persona) y llévalo de principio a fin con datos ficticios: preparación, petición, verificación y ficha de la cifra.' } }),
});
})();
