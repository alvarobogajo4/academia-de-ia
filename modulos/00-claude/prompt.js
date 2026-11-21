// Pilar 00, lección "El prompt a fondo: cómo lee Claude lo que le escribes" (formato v4, con la explicación primero)
// Objetivo: entender por qué funciona un buen prompt, para poder razonar cualquier pregunta sobre prompts.
// Fuentes: guía oficial de prompting de Anthropic (platform.claude.com/docs/.../claude-prompting-best-practices) y
// centro de ayuda de Claude (support.claude.com). Ver docs/fuentes.md (pilares 03 y 00).

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  // ---------- Entiéndelo: diez ideas para entender un prompt ----------
  const IDEAS = [
    { t: '1. Claude solo sabe lo que ve', d: `
      <p>Cuando escribes, Claude no ve tu pantalla, tu correo ni lo que pasó ayer en la reunión. Ve un texto: unas instrucciones de base de Anthropic, tus instrucciones de cuenta, las del proyecto si estás en uno, lo que recuerde la memoria, los archivos adjuntos, la conversación hasta ahora y tu mensaje. Nada más.</p>
      <p>Todo lo que no esté ahí, lo rellena con lo más habitual. Por eso, sin contexto, las respuestas suenan “a manual”: no es falta de inteligencia, es falta de información.</p>
      <p class="text-white">Cómo se comprueba: la prueba del compañero nuevo. Si una persona brillante que empezó hoy en tu equipo no podría hacer la tarea solo con tu mensaje, a Claude le falta lo mismo.</p>` },
    { t: '2. Por defecto, lo más probable', d: `
      <p>Un modelo de lenguaje genera, palabra a palabra, la continuación más plausible de todo lo que ve. Ante “escribe un correo de convocatoria”, lo más plausible es el correo de convocatoria medio de internet.</p>
      <p>Cada dato concreto que añades desplaza esa probabilidad hacia tu caso: “para operarios del turno de noche que lo leerán en el móvil durante la pausa” cambia el tono, la longitud y el vocabulario sin que tengas que pedirlo.</p>
      <p class="text-white">Consecuencia práctica: los detalles de la situación valen más que los adjetivos. “Claro y profesional” cambia poco; “lo lee alguien que no conoce el proceso” cambia mucho.</p>` },
    { t: '3. El porqué se generaliza', d: `
      <p>Una regla suelta se aplica a lo que dice. Una regla con su motivo se aplica también a todo lo que se deduce de él. “No uses tablas” evita tablas; “lo van a leer en el móvil, así que nada de tablas” evita tablas y, además, frases largas, columnas y párrafos densos.</p>
      <p>La guía oficial de Anthropic lo dice así: dar el porqué ayuda a Claude a entender el objetivo y a generalizar a partir de la explicación.</p>
      <p class="text-white">Cuando corrijas, añade siempre el motivo: corriges esa respuesta y también las siguientes.</p>` },
    { t: '4. Los modelos actuales te toman al pie de la letra', d: `
      <p>Los modelos recientes siguen las instrucciones con precisión. Si pides “sugiere cambios”, sugerirá, no cambiará el texto. Si pides “un resumen”, no añadirá recomendaciones que no pediste.</p>
      <p>Dos consecuencias. Si quieres que vaya más allá, pídelo (“y si ves algo mejorable que no he mencionado, dímelo”). Y di qué hacer en lugar de qué no hacer: “escribe en párrafos” funciona mejor que “no uses viñetas”, porque nombrar lo que no quieres también lo pone sobre la mesa.</p>` },
    { t: '5. Los ejemplos mandan más que las instrucciones', d: `
      <p>Un ejemplo es la instrucción más fuerte que puedes dar: Claude copia su longitud, su tono, su estructura… y también lo que no querías que copiara (si tu ejemplo habla de vacaciones, tenderá a hablar de vacaciones).</p>
      <p>Por eso: o das varios ejemplos distintos entre sí (la guía oficial recomienda entre 3 y 5, variados) o describes el formato en lugar de mostrar uno solo. Y marca bien qué es ejemplo y qué es la tarea.</p>` },
    { t: '6. Estructura y orden', d: `
      <p>Cuando hay material (un documento, unos datos, un correo), sepáralo de la petición: un título, unas comillas o líneas de separación bastan. Así Claude no confunde lo que tiene que leer con lo que tiene que hacer.</p>
      <p>Con documentos largos, el material primero y la pregunta al final: según Anthropic, poner la consulta al final mejora la calidad de la respuesta (hasta un 30 % en sus pruebas con documentos largos).</p>
      <p>Y si la tarea tiene varias partes, numéralas: el orden se respeta mejor cuando está escrito.</p>` },
    { t: '7. El estilo del prompt se contagia', d: `
      <p>La forma en que escribes influye en la forma en que te responden. Un prompt lleno de viñetas invita a respuestas en viñetas; uno escrito en párrafos, a párrafos. Si quieres un formato concreto, pídelo explícitamente: “en tres párrafos”, “en una tabla con estas columnas”, “máximo 120 palabras”.</p>` },
    { t: '8. Pensar antes de responder', d: `
      <p>En tareas de análisis o de criterio (comparar opciones, detectar problemas, decidir), la respuesta mejora si Claude razona antes de concluir. Puedes activarlo con el modo de razonamiento cuando tu cuenta lo ofrezca, o pedirlo: “primero analiza cada opción con sus pros y contras; después recomienda una”.</p>
      <p>En tareas sencillas (un correo, un resumen) no aporta nada y alarga la espera.</p>` },
    { t: '9. La conversación es su memoria de trabajo', d: `
      <p>Cada mensaje de la conversación sigue ahí e influye en el siguiente. Eso es una ventaja (no repites el contexto) y un riesgo: el primer enfoque <span class="text-white">ancla</span> todo lo que viene después, y las correcciones se acumulan.</p>
      <p>Si el enfoque está mal desde el principio, editar tu primer mensaje (o empezar un chat nuevo con un resumen) suele ser mejor que corregir cinco veces. Y en conversaciones muy largas Claude rinde peor: hay demasiado acumulado compitiendo por su atención.</p>` },
    { t: '10. Fluidez no es exactitud', d: `
      <p>Claude escribe igual de bien cuando acierta que cuando se equivoca: el tono seguro no es una señal de que el dato sea cierto. Cuando importa, dale las fuentes, pídele que cite de dónde sale cada afirmación y que diga “no lo sé” si no está en el material.</p>
      <p>Y las cifras se comprueban siempre: un modelo de lenguaje no calcula como una hoja de cálculo.</p>` },
  ];

  const PRIMER_MENSAJE = [
    { t: 'Lo que no puede adivinar', d: 'Objetivo, para quién es, qué material hay y qué formato necesitas. Esto va en el primer mensaje, siempre.' },
    { t: 'Lo que descubrirás al ver el borrador', d: 'Si el tono es el adecuado, si sobra un párrafo, si falta un dato. Esto no hace falta preverlo: se corrige conversando.' },
    { t: 'Por qué funciona así', d: 'Es más fácil reaccionar a un borrador que describir en abstracto lo que quieres: reconocer es más fácil que recordar. Pero el primer borrador ancla la conversación, así que lo que cambia el enfoque tiene que ir desde el principio.' },
  ];

  // ---------- Míralo: una sesión en el chat de Claude ----------
  const SESION = {
    id: 'pr-horario',
    donde: 'Claude',
    titulo: 'El comunicado del horario de verano',
    situacion: 'Hay que avisar a la plantilla de planta del cambio al horario de verano. Mira qué pasa con un prompt de una línea y cómo cambia todo al darle lo que no puede adivinar.',
    turnos: [
      { de: 'tu', t: 'Escribe un comunicado sobre el horario de verano.' },
      { de: 'claude', t: '<p><b>Comunicado: horario de verano</b></p><p>Estimados empleados: Nos complace informarles de que, con la llegada del verano, la empresa implantará un horario especial con el objetivo de favorecer la conciliación… [cuatro párrafos genéricos, sin fechas ni horas concretas]</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'No es un mal texto: es el comunicado medio de internet. No sabe para quién es, qué cambia, desde cuándo ni cómo se va a leer. Lo ha rellenado con lo más probable (idea 2).' },
      { de: 'tu', t: 'Soy de RR. HH. Del 1 de julio al 31 de agosto la planta pasa a jornada intensiva: turno de mañana de 6:00 a 14:00 y turno de tarde de 14:00 a 22:00; el turno de noche no cambia. Lo leerán los operarios en el móvil, en el canal de Teams de planta, durante la pausa.\n\nRedacta el comunicado: máximo 120 palabras, tono cercano y directo, con las horas en una lista. Si falta algún dato que necesiten saber, déjalo entre corchetes en lugar de inventarlo.' },
      { de: 'claude', t: '<p><b>Horario de verano en planta ☀</b></p><p>Del 1 de julio al 31 de agosto cambiamos a jornada intensiva:</p><p>· Mañana: 6:00 a 14:00<br>· Tarde: 14:00 a 22:00<br>· Noche: sin cambios</p><p>El comedor abrirá de [hora] a [hora]. Si tienes dudas, habla con tu responsable de turno o escribe a [contacto de RR. HH.].</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Contexto (quién, qué cambia, cómo se lee), tarea, formato y un criterio (“déjalo entre corchetes en lugar de inventarlo”). Los corchetes del comedor son la prueba de que no se ha inventado nada.' },
      { de: 'tu', t: 'Quita el emoji: en algunos móviles de empresa sale un cuadrado. Y antes de darlo por bueno, ¿qué dudas tendría alguien del turno de noche al leerlo?' },
      { de: 'claude', t: '<p>Hecho, sin emoji. Dudas probables del turno de noche:</p><p>1. Si hay rotación entre turnos, ¿en qué turno estaré en julio?<br>2. El turno de noche que empieza el 30 de junio, ¿con qué horario termina?<br>3. ¿Cambia algo en el transporte de empresa?</p><p>Si quieres, añado una línea al final que responda a las que sepas.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Dos movimientos de experto. La corrección lleva su porqué, así que no volverá a usar emojis en este chat (idea 3). Y pedirle que critique su propio texto desde el lector saca lo que tú no habías pensado.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases que usa un experto',
    intro: 'Cada una aplica una de las diez ideas. Cópialas y cambia lo que está entre llaves.',
    frases: [
      { idea: 'Dar lo que no puede adivinar', frase: '{Quién soy}. {Situación y qué cambia}. Lo leerá {quién}, {dónde y cómo}. {Tarea}: {formato}. {Criterio}.', nota: 'El esqueleto del primer mensaje. Ideas 1 y 2.' },
      { idea: 'Que te pregunte antes', frase: 'Quiero {objetivo}. Antes de responder, hazme las preguntas que necesites, de una en una.', nota: 'Cuando no sabes qué contexto darle: te enseña qué le falta.' },
      { idea: 'Corregir con el porqué', frase: '{Cambio}: {motivo}.', nota: '“Más corto: lo leerán en el móvil.” El motivo corrige también lo que viene después. Idea 3.' },
      { idea: 'Pedir que vaya más allá', frase: 'Y si ves algo mejorable que no te he pedido, dímelo aparte.', nota: 'Los modelos actuales hacen lo que pides, ni más ni menos. Idea 4.' },
      { idea: 'Separar el material', frase: 'Aquí tienes el documento:\n---\n{documento}\n---\nCon lo anterior, {pregunta}.', nota: 'Material arriba, pregunta al final. Idea 6.' },
      { idea: 'Pedir razonamiento', frase: 'Primero analiza cada opción con sus pros y contras; después recomienda una y explica por qué.', nota: 'Para decidir o comparar, no para redactar un correo. Idea 8.' },
      { idea: 'Anclar a las fuentes', frase: 'Responde solo con lo que está en el documento, cita el apartado de cada afirmación y, si no está, dilo.', nota: 'La fluidez no es exactitud. Idea 10.' },
      { idea: 'Empezar de nuevo sin perder lo bueno', frase: 'Resume en diez líneas lo que hemos decidido en esta conversación, para empezar un chat nuevo con ello.', nota: 'Cuando el enfoque se ha torcido o la conversación es muy larga. Idea 9.' },
    ],
  };

  // ---------- Pruébalo: el revisor de prompts (reglas, sin IA) ----------
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const PARTES = [
    { id: 'contexto', t: 'contexto', re: /(soy |trabajo|mi (equipo|jefa|jefe|empresa)|para (la|el|los|las|un|una) |plantilla|empleados|operarios|candidat|direccion|comite|lo (leera|leeran)|situacion|porque )/, consejo: 'Di para quién es y en qué situación: quién lo leerá y para qué.' },
    { id: 'tarea', t: 'tarea', re: /(redacta|escribe|resume|analiza|compara|prepara|crea|propon|revisa|clasifica|traduce|genera|explica|dame|hazme|ayudame)/, consejo: 'Empieza por un verbo claro: redacta, resume, compara, propón…' },
    { id: 'formato', t: 'formato', re: /(palabras|lineas|tabla|puntos|lista|parrafo|tono|formal|cercano|breve|maximo|minimo|formato|en (espanol|ingles)|columnas|viñetas|vinetas)/, consejo: 'Di cómo lo quieres recibir: extensión, estructura y tono.' },
    { id: 'criterio', t: 'criterio', re: /(que no |sin |no (incluyas|inventes|prometas)|si (falta|no sabes|no esta)|evita|asegurate|cita|comprueba|debe)/, consejo: 'Di cómo sabrás que está bien o qué no debe hacer (por ejemplo: “si falta un dato, déjalo entre corchetes”).' },
  ];
  const RESPONDEDOR = {
    id: 'pr-doctor',
    titulo: 'El revisor de prompts',
    etiqueta: 'Diagnóstico',
    intro: 'Pega un prompt tuyo y te digo cuáles de las cuatro partes tiene y qué le falta. Funciona por reglas, sin IA: es una primera revisión. Debajo tienes la frase para que Claude lo mejore contigo.',
    placeholder: 'Pega aquí tu prompt',
    ejemplos: ['Escribe un comunicado sobre el horario de verano.', 'Resume este informe.', 'Soy técnica de selección. Redacta el correo de convocatoria para los finalistas de almacén, máximo 120 palabras, tono cercano. Si falta algún dato, déjalo entre corchetes.', 'Analiza los datos de absentismo de todos los empleados con nombre y DNI'],
    responder(texto) {
      const n = norm(texto);
      const tiene = PARTES.filter(p => p.re.test(n));
      const faltan = PARTES.filter(p => !p.re.test(n));
      const sensible = /(dni|nie|nombre y apellidos|con nombres?|salario de|diagnostic|baja medica)/.test(n);
      const palabras = texto.trim().split(/\s+/).length;
      return {
        t: faltan.length ? `Le falta: ${faltan.map(p => p.t).join(', ')}` : 'Tiene las cuatro partes',
        porque: faltan.length
          ? `Tiene ${tiene.length ? tiene.map(p => p.t).join(', ') : 'poco más que la petición'}. ${faltan.map(p => p.consejo).join(' ')}`
          : 'Contexto, tarea, formato y criterio. Ahora mira el borrador y corrige conversando, siempre con el porqué.',
        ojo: sensible ? 'Lleva datos identificables de personas: no los pegues en Claude salvo en un proceso aprobado. Trabaja con datos agregados o anonimizados.'
          : (palabras < 8 ? 'Es muy corto: casi seguro que la respuesta será genérica. Pasa la prueba del compañero nuevo.' : ''),
      };
    },
    preguntaClaude: (texto) => `Este es mi prompt: "${texto}". Antes de responderlo, dime qué contexto, formato o criterio le falta para que la respuesta sea buena a la primera, y hazme las preguntas que necesites, de una en una. Después, reescríbelo.`,
  };

  // ---------- Arréglalo: un prompt largo que no funciona ----------
  const PROMPT_MALO = {
    id: 'pr-malo',
    titulo: 'El prompt de dos páginas que da respuestas peores',
    intro: 'Una compañera escribió este prompt para analizar la encuesta de clima y dice que “cuanto más escribe, peor responde”. Pulsa cada línea con un problema.',
    lineas: [
      { t: 'Eres el mejor experto del mundo en recursos humanos.', fallo: 'Un rol grandilocuente aporta poco. Ayuda más decir para quién es el análisis y qué decisión apoya.' },
      { t: 'Es MUY IMPORTANTE que NUNCA te equivoques.', fallo: 'Las mayúsculas y la presión no hacen que acierte más. Lo que reduce errores es darle el material y pedirle que cite.' },
      { t: 'No uses viñetas, no seas largo, no uses tecnicismos, no inventes.', fallo: 'Cuatro prohibiciones y ninguna indicación de qué sí hacer. Mejor: “tres párrafos, lenguaje llano, solo con datos del informe”.' },
      { t: 'Analiza la encuesta.', fallo: 'La tarea está escondida en la cuarta línea y es vaga: ¿qué parte?, ¿para qué decisión?' },
      { t: 'Ejemplo de lo que quiero: [un único resumen de la encuesta de 2023]', fallo: 'Un solo ejemplo se copia entero, incluidos sus temas de 2023. Mejor describir el formato o dar varios ejemplos distintos.' },
      { t: 'Tiene que ser breve pero muy completo y detallado.', fallo: 'Instrucciones contradictorias: Claude tendrá que elegir una, y quizá no la que querías.' },
      { t: '[Pega aquí el informe de 40 páginas]', fallo: 'El documento largo va al final, después de la pregunta. Al revés funciona mejor: material primero, pregunta al final.' },
      { t: 'Gracias, eres el mejor.' },
    ],
  };
  const SESION_ARREGLO = {
    id: 'pr-arreglo',
    donde: 'Claude',
    titulo: 'Rehacer el prompt con Claude, en lugar de a ojo',
    situacion: 'No hace falta reescribirlo tú desde cero: Claude es muy bueno revisando prompts, si le dices para qué es.',
    turnos: [
      { de: 'tu', t: 'Este prompt me da respuestas peores cuanto más lo alargo. Es para resumir la encuesta de clima a un comité de dirección que tiene 10 minutos para el tema. Dime qué le sobra, qué le falta y qué se contradice, y después reescríbelo.\n---\n[el prompt]\n---' },
      { de: 'claude', t: '<p><b>Sobra</b>: el rol grandilocuente, las mayúsculas y el “gracias”. <b>Se contradice</b>: “breve” y “muy detallado”. <b>Falta</b>: para quién y para qué decisión, qué formato y qué hacer si algo no está en el informe.</p><p><b>Reescrito</b>: [informe primero] · “Con el informe anterior, prepara un resumen para el comité de dirección, que dedicará 10 minutos al tema: los 3 problemas principales con su dato, qué ha cambiado respecto al año pasado y una pregunta que debería responder el comité. Tres párrafos, lenguaje llano. Si algo no está en el informe, no lo deduzcas.”</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Más corto y mucho mejor. No ganó por longitud, sino porque ahora dice lo que no se puede adivinar: quién lo lee, para qué y cuánto tiempo tiene. Y el material va primero.' },
    ],
  };

  // ---------- Decidir y diagnosticar (datos: la ficha "prompt-a-fondo" los lee de aquí) ----------
  const COMPARATIVA = {
    titulo: 'Cinco formas de empezar una conversación',
    cols: ['Qué es', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Una línea', celdas: ['“Resume esto”, “tradúcelo”.', 'La tarea es obvia y el contexto está en el material.', 'Hay un lector concreto o un formato que importa.'] },
      { nombre: 'Prompt de cuatro partes', celdas: ['Contexto, tarea, formato y criterio.', 'Casi siempre: es el punto de partida por defecto.', 'No sabes aún qué quieres: pide que te pregunte.'] },
      { nombre: 'Pedir que te pregunte', celdas: ['El objetivo y “hazme preguntas antes”.', 'Tarea nueva o difusa; no sabes qué contexto importa.', 'Es algo rutinario: te hará preguntas que ya sabes.'] },
      { nombre: 'Prompt largo con reglas', celdas: ['Muchas instrucciones en un solo mensaje.', 'Rara vez: tareas muy delicadas con requisitos fijos.', 'Las reglas son genéricas: diluyen lo importante.'] },
      { nombre: 'Guardado (proyecto o skill)', celdas: ['El contexto fijo vive en un proyecto o una skill.', 'Lo repites cada semana con el mismo contexto.', 'Es algo puntual.'] },
    ],
    nota: 'La longitud no es el objetivo: lo es que esté lo que no se puede adivinar.',
  };
  const ARBOL = {
    id: 'pr-arbol',
    titulo: '¿Cómo empiezo esta conversación?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es algo que harás muchas veces con el mismo contexto?', si: 'guardar', no: 'q2' },
      q2: { p: '¿Tienes claro qué quieres y para quién?', si: 'q3', no: 'preguntar' },
      q3: { p: '¿Hay un documento o unos datos largos?', si: 'material', no: 'q4' },
      q4: { p: '¿Hay que analizar, comparar o decidir?', si: 'pensar', no: 'cuatro' },
    },
    resultados: {
      guardar: { t: 'Guárdalo: proyecto o skill', porque: 'El contexto que repites cada vez debe vivir en un sitio fijo: instrucciones de proyecto o una skill.', ojo: 'El mensaje de cada día queda corto: solo lo que cambia.' },
      preguntar: { t: 'Pide que te pregunte', porque: 'Si no sabes qué contexto dar, Claude te enseña qué le falta con sus preguntas.', ojo: 'Pide que pregunte de una en una: es más fácil responder.' },
      material: { t: 'Material primero, pregunta al final', porque: 'Con documentos largos, la consulta al final da mejores respuestas, y separar material y petición evita confusiones.', ojo: 'Pide que cite el apartado de cada afirmación.' },
      pensar: { t: 'Cuatro partes y razonamiento antes de concluir', porque: 'En tareas de criterio, razonar primero mejora la respuesta.', ojo: 'Para algo sencillo, no hace falta: solo alarga.' },
      cuatro: { t: 'Prompt de cuatro partes', porque: 'Contexto, tarea, formato y criterio: lo que no puede adivinar.', ojo: 'Después, corrige conversando y con el porqué.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'La respuesta es correcta pero genérica.', causa: 'Falta contexto: lo ha rellenado con lo más probable.', arreglo: 'Quién lo lee, para qué y en qué situación.' },
    { sintoma: 'Ignora una de mis instrucciones.', causa: 'Estaba enterrada, contradecía otra o era una prohibición sin alternativa.', arreglo: 'Una instrucción clara, en positivo, y sin contradicciones.' },
    { sintoma: 'Copia demasiado el ejemplo que le di.', causa: 'Un único ejemplo es la instrucción más fuerte.', arreglo: 'Varios ejemplos distintos, o describe el formato.' },
    { sintoma: 'Cada corrección lo empeora.', causa: 'El primer enfoque ancla la conversación y las correcciones se acumulan.', arreglo: 'Edita el primer mensaje o empieza un chat nuevo con un resumen.' },
    { sintoma: 'Se inventa un dato con mucha seguridad.', causa: 'Generar no es consultar: la fluidez no indica exactitud.', arreglo: 'Dale el material, pide que cite y que diga “no lo sé”.' },
    { sintoma: 'Responde en viñetas aunque quería párrafos.', causa: 'El estilo de tu prompt se contagia, o no pediste formato.', arreglo: 'Pide el formato explícito y escribe el prompt en ese estilo.' },
  ];
  const AMBITOS = {
    intro: 'Las diez ideas valen para cualquier tema; cambia lo que no se puede adivinar.',
    casos: [
      { ambito: 'Formación', caso: 'Preparar el temario de un curso de acogida.', cambia: 'El contexto es el público: puesto, nivel, tiempo disponible y qué deben saber hacer al terminar.', riesgo: 'Un temario genérico de “bienvenida” si no dices qué es específico de la empresa.' },
      { ambito: 'Comunicación interna', caso: 'Un anuncio de cambio organizativo.', cambia: 'Quién lo lee, qué preocupa a cada grupo y qué no se puede decir todavía.', riesgo: 'Que rellene con promesas: criterio “no afirmes nada que no esté en la nota”.' },
      { ambito: 'Finanzas', caso: 'Explicar el presupuesto de formación a dirección.', cambia: 'Las cifras van en el material y el cálculo lo haces tú; Claude explica y estructura.', riesgo: 'Cifras recalculadas por el modelo: compruébalas siempre.' },
    ],
  };

  // ---------- Aplícalo ----------
  const COMENTADO = {
    titulo: 'Resumir la encuesta de clima para el comité',
    encargo: 'El comité de dirección quiere los resultados de la encuesta de clima en la reunión del jueves.',
    planteamiento: [
      '¿Qué decisión apoya? En qué dos o tres temas actuar este año.',
      '¿Qué no sabe Claude? Quién es el comité, cuánto tiempo tiene y qué pasó el año pasado.',
      '¿Cómo se verifica? Cada dato del resumen está en el informe.',
      '¿Riesgos? Que deduzca causas que el informe no dice, o que un dato identifique a un equipo pequeño.',
    ],
    partes: [
      { etiqueta: 'Material primero', texto: 'Informe de resultados de la encuesta de clima 2026 (agregado por departamento):\n---\n[pega aquí el informe]\n---', por: 'Separado y arriba: Claude distingue el material de la petición, y la pregunta al final funciona mejor.' },
      { etiqueta: 'Contexto', texto: 'Es para el comité de dirección, que dedicará 10 minutos al tema el jueves y tiene que decidir en qué dos o tres temas actuar este año. El año pasado el problema principal fue la carga de trabajo.', por: 'Para quién, para qué decisión y qué saben ya. Es lo que no puede adivinar.' },
      { etiqueta: 'Tarea y formato', texto: 'Prepara un resumen de una página: los 3 problemas principales, cada uno con su dato; qué ha mejorado o empeorado respecto al año pasado; y dos preguntas que el comité debería responder. Tres bloques con un titular cada uno y lenguaje llano.', por: 'Formato pensado para 10 minutos de lectura.' },
      { etiqueta: 'Criterio', texto: 'Usa solo datos del informe y cita el apartado de cada uno. No deduzcas causas que el informe no dice. Si algún dato se refiere a un grupo de menos de 5 personas, no lo incluyas.', por: 'Exactitud verificable y protección de las personas.' },
    ],
    descartado: '“Resume la encuesta para dirección”: saldría un resumen genérico de todo el informe. También descarté pedirle que “sea muy crítico”: un adjetivo cambia poco; la decisión que apoya cambia mucho.',
    cierre: 'Material, contexto, tarea y formato, criterio. Después, revisa el borrador y corrige con el porqué.',
  };
  const PLANTILLA = `[Material, si lo hay, entre separadores]
---
...
---

Contexto: soy [puesto]. [Situación]. Es para [quién], que [para qué lo usará / qué decisión].
Tarea: [verbo] [qué exactamente].
Formato: [extensión], [estructura], [tono], [idioma].
Criterio: [cómo sabré que está bien / qué no debe hacer]. Si falta un dato, [déjalo entre corchetes / pregúntame].`;

  const RECAMARA = [
    {
      id: 'prompt-mejorar',
      titulo: 'Mejorar un prompt antes de usarlo',
      cuando: 'Tienes un prompt que no termina de funcionar, o vas a guardarlo para reutilizarlo.',
      texto: `Este es mi prompt para {{TAREA}}. Lo leerá {{QUIÉN}} y sirve para {{DECISIÓN}}.
---
{{PROMPT}}
---
Antes de reescribirlo, dime qué le sobra, qué le falta y qué se contradice. Aplica la [[prueba del compañero nuevo|prueba-companero]]: ¿qué preguntaría alguien que empezó hoy? Después, reescríbelo en positivo, con un [[criterio de aceptación|aceptacion]] claro.`,
    },
    {
      id: 'prompt-preguntame',
      titulo: 'Que Claude te pregunte antes de responder',
      cuando: 'Una tarea nueva o difusa, y no sabes qué contexto darle.',
      texto: `Quiero {{OBJETIVO}}. Antes de responder, hazme las preguntas que necesites para hacerlo bien a la primera, de una en una y empezando por la más importante. Cuando tengas suficiente, dime qué has entendido en tres líneas y espera a que lo confirme.`,
    },
    {
      id: 'prompt-critica',
      titulo: 'Pedir una crítica desde el lector',
      cuando: 'Antes de enviar algo importante.',
      texto: `Lee este texto como lo leería {{LECTOR}}, que {{QUÉ LE PREOCUPA O CUÁNTO TIEMPO TIENE}}.
---
{{TEXTO}}
---
Dime: qué no entendería, qué preguntas le surgirían y qué le sobra. Que cada observación sea [[comprobable|comprobable]]: señala la frase concreta. No lo reescribas todavía.`,
    },
    {
      id: 'prompt-reiniciar',
      titulo: 'Empezar de nuevo sin perder lo bueno',
      cuando: 'La conversación se ha torcido o es muy larga.',
      texto: `Resume en diez líneas lo que hemos decidido en esta conversación: objetivo, para quién, formato acordado y correcciones que te he hecho con su porqué. Lo usaré para empezar un chat nuevo sin el [[anclaje del primer borrador|anclaje]].`,
    },
  ];

  window.LECCIONES['claude/prompt'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "prompt-a-fondo" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: '¿Por qué a ti te responde tan bien y a mí tan genérico? ¿Le escribo mucho o poco? ¿Y cuando no me gusta, qué hago?',
        quien: 'Las tres preguntas que más te harán en la formación.',
        texto: 'Escribir buenos prompts no es memorizar plantillas: es entender cómo lee Claude lo que le escribes. Con diez ideas sobre cómo funciona por dentro puedes razonar cualquier caso: por qué una respuesta salió genérica, por qué ignoró una instrucción, cuándo conviene empezar de nuevo. Esta lección empieza por esas ideas; la práctica viene después.',
      })}

      ${enUnMinuto([
        { t: 'Solo sabe lo que ve', d: 'Lo que no está en el texto lo rellena con lo más probable. El contexto concreto vale más que los adjetivos.' },
        { t: 'Completo, no largo', d: 'El primer mensaje lleva lo que no se puede adivinar; lo demás se descubre al ver el borrador.' },
        { t: 'Conversar es la herramienta', d: 'Corrige con el porqué, pide crítica y, si el enfoque se tuerce, empieza de nuevo con un resumen.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'claude/prompt',
        items: [
          { id: 'entiende', t: 'Entiéndelo', sub: 'Diez ideas sobre cómo lee Claude', html: `
            ${esquema({
              titulo: 'lo que Claude ve cuando le escribes',
              nodos: [
                { quien: 'Claude', t: 'Base', d: 'Instrucciones de Anthropic.' },
                { quien: 'Tú', t: 'Tus instrucciones', d: 'De cuenta y de proyecto.' },
                { quien: 'Claude', t: 'Memoria', d: 'Si está activada.' },
                { quien: 'Datos', t: 'Archivos', d: 'Adjuntos y conocimiento del proyecto.' },
                { quien: 'Tú', t: 'Conversación', d: 'Todo lo anterior y tu mensaje.' },
              ],
              nota: 'Esto es todo. Lo que no esté aquí no existe para Claude: lo deduce o lo rellena con lo más habitual.',
            })}
            ${aFondo('Diez ideas para entender un prompt', IDEAS)}
            <section class="space-y-3">
              ${apartado('¿Prompt inicial largo o corto? Ninguno de los dos')}
              <div class="grid gap-3 sm:grid-cols-3">${PRIMER_MENSAJE.map(x => `<div class="rounded-lg border border-borde bg-panel p-4"><p class="font-medium text-white">${x.t}</p><p class="mt-1 text-sm leading-relaxed text-tinta/90">${x.d}</p></div>`).join('')}</div>
            </section>
            ${comparativa(COMPARATIVA)}
            ${caja('Para explicarlo en la formación', `
              <p><span class="text-white">“Claude es un compañero brillante que empezó hoy.”</span> Sabe muchísimo en general y nada de tu empresa, de tu equipo ni de lo que pasó ayer. Todo lo que le dirías a esa persona para que hiciera bien el encargo, díselo a Claude.</p>
              <p><span class="text-white">“Si no lo dices, elige lo más normal.”</span> Por eso las respuestas genéricas no son un fallo de la herramienta: son la respuesta media a una petición sin detalles.</p>
              <p><span class="text-white">“Corregir con el porqué es enseñar.”</span> “Más corto” arregla un texto; “más corto, que lo leen en el móvil” arregla todos los que vienen después.</p>`)}
          ` },
          { id: 'mira', t: 'Míralo', sub: 'El comunicado del horario de verano', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">De una línea a cuatro partes</span>: el cambio no es la longitud, es el contexto que no se podía adivinar.</p>
              <p><span class="text-white">Los corchetes</span> son un criterio que evita inventar.</p>
              <p><span class="text-white">Pedir crítica desde el lector</span> saca lo que no habías pensado.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases de un experto', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: 'Revisa tus prompts', html: `
            ${respondedor(RESPONDEDOR)}
            ${arbolDecision(ARBOL)}
          ` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un prompt largo que no funciona', html: `
            ${encuentraFallos(PROMPT_MALO)}
            ${sesionReal(SESION_ARREGLO)}
            ${sintomas('Síntomas de un prompt que falla, y su causa', SINTOMAS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tus prompts, a otro nivel', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: un resumen para el comité')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Rescatamos tres prompts tuyos',
              tiempo: '25 min',
              donde: 'En Claude, con prompts reales de tu trabajo (sin datos de personas).',
              pasos: [
                { t: 'Elige tres prompts', detalle: 'Busca en tu historial de Claude, ChatGPT o Copilot tres prompts cuya respuesta no te convenció.', espera: 'Tres prompts reales.' },
                { t: 'Pásalos por el revisor', detalle: 'En la pestaña Pruébalo. Anota qué parte le faltaba a cada uno.', espera: 'Un patrón: casi siempre falta lo mismo (suele ser el contexto o el criterio).' },
                { t: 'Reescríbelos tú', detalle: 'Con la plantilla de abajo, sin ayuda.', espera: 'Tres prompts de cuatro partes.' },
                { t: 'Compara con Claude', detalle: 'Usa el prompt “Mejorar un prompt antes de usarlo” de la recámara con uno de ellos.', espera: 'Lo que Claude añadió y tú no es lo siguiente que tienes que aprender.' },
                { t: 'Lanza los dos', detalle: 'Prueba tu versión original y la nueva en dos chats nuevos y compara las respuestas.', espera: 'Una comparación que podrás enseñar en la formación.' },
              ],
            })}
            ${plantilla('Plantilla: el primer mensaje', PLANTILLA, 'No hace falta rellenarlo todo: es la lista de lo que Claude no puede adivinar.')}
            ${hazloAhora({
              minutos: 10,
              texto: 'Durante una semana, cada vez que una respuesta no te convenza, escribe en una nota: qué faltaba en tu prompt y cuál de las diez ideas lo explica.',
              entregable: 'tus propios ejemplos de antes y después para la formación.',
            })}
            ${retoConSolucion({
              titulo: 'El prompt para preparar una entrevista',
              nivel: 'sin ayuda',
              enunciado: 'Un responsable de almacén te pide ayuda para preparar la entrevista de un candidato a jefe de turno. Escribe el primer mensaje para Claude.',
              pistas: ['¿Qué no puede adivinar Claude del puesto?', '¿Qué formato le sirve al responsable durante la entrevista?', '¿Qué no debe hacer nunca en una entrevista?'],
              solucion: `[Descripción del puesto, entre separadores]
---
...
---
Contexto: soy de RR. HH. Un responsable de almacén va a
entrevistar a un candidato a jefe de turno (30 personas a su
cargo, turnos rotativos). No tiene experiencia entrevistando.
Tarea: prepara una guía de entrevista de 45 minutos.
Formato: 8 preguntas agrupadas por competencia (liderazgo,
gestión de conflictos, organización del turno), cada una con
qué buscar en una buena respuesta. Una página, lenguaje llano.
Criterio: preguntas sobre experiencias concretas ("cuéntame una
vez que…"), nunca sobre vida personal, familia, salud, edad u
origen. Si falta algo del puesto, pregúntame.`,
              comentarios: ['El contexto incluye al lector real: alguien sin experiencia entrevistando.', 'El formato está pensado para usarlo durante la entrevista.', 'El criterio protege al candidato y a la empresa: preguntas prohibidas fuera.'],
            })}
            ${fichaEnlace('prompt-a-fondo', 'El prompt a fondo', 'Cinco formas de empezar, las preguntas para decidir cómo y los síntomas de un prompt que falla, con su causa.')}
            ${repaso([
              { p: '¿Por qué una respuesta sin contexto suena “a manual”?', r: 'Porque Claude rellena lo que no ve con lo más probable: el caso medio. No es falta de capacidad, es falta de información.' },
              { p: '¿Qué va siempre en el primer mensaje y qué puede esperar?', r: 'Siempre: objetivo, para quién, material y formato (lo que no se puede adivinar). Puede esperar: los ajustes que descubrirás al ver el borrador.' },
              { p: '¿Por qué conviene corregir con el porqué?', r: 'Porque Claude generaliza el motivo: corrige esa respuesta y también las siguientes.' },
              { p: '¿Cuándo es mejor empezar de nuevo que seguir corrigiendo?', r: 'Cuando el enfoque está mal desde el principio (el primer borrador ancla la conversación) o la conversación es muy larga.' },
              { p: '¿Por qué un único ejemplo puede ser peligroso?', r: 'Porque es la instrucción más fuerte: copia también lo que no querías. Mejor varios distintos o describir el formato.' },
              { p: '¿Qué haces para que no se invente datos?', r: 'Dar el material, pedir que cite de dónde sale cada afirmación y que diga “no lo sé” si no está. Y comprobar las cifras.' },
            ])}
            <p class="text-sm leading-relaxed text-tenue">¿Quieres ir más allá? El <a href="#prompting" class="text-senal underline underline-offset-4">pilar 03</a> profundiza en ejemplos, razonamiento y salidas estructuradas para proyectos más grandes.</p>
          ` },
        ],
      })}

      ${fuente('guía oficial de prompting de Anthropic (platform.claude.com/docs, “Prompting best practices”: claridad, contexto y porqué, ejemplos variados, estructura, documentos largos con la consulta al final, citas) y centro de ayuda de Claude (support.claude.com), consultados en noviembre de 2026. Las respuestas de las sesiones son ilustrativas.')}
    `,
  };
})();
