// Pilar 00, lección "Instrucciones y memoria: qué sabe Claude de ti y dónde se guarda" (formato v4, explicación primero)
// Instrucciones de cuenta y de proyecto (las escribes tú), memoria de cuenta y de proyecto (la escribe Claude), incógnito y controles de Enterprise.
// Fuentes: support.claude.com/en/articles/10185728 (personalización), /11817273 (memoria y búsqueda de chats), /12123587 (importar memoria). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  // ---------- Entiéndelo ----------
  const IDEAS = [
    { t: '1. Dos autores: tú y Claude', d: `
      <p>Lo que Claude “sabe de ti” viene de dos sitios con autores distintos. Las <span class="text-white">instrucciones</span> las escribes tú: son fijas, explícitas y no cambian hasta que las cambies. La <span class="text-white">memoria</span> la escribe Claude a partir de tus conversaciones: cambia sola, acierta casi siempre y a veces se queda con algo que ya no vale.</p>
      <p class="text-white">De ahí la regla: lo que quieres garantizar, en instrucciones; lo que es contexto que cambia (en qué estás trabajando, con quién), deja que lo lleve la memoria.</p>` },
    { t: '2. Todo se suma', d: `
      <p>Cuando escribes, Claude tiene delante a la vez tus instrucciones de cuenta, las del proyecto (si estás en uno), lo que recuerda la memoria y la conversación. No se sustituyen: se suman.</p>
      <p>La ayuda oficial no documenta un orden de prioridad entre ellas. Si se contradicen (“respuestas breves” en tus instrucciones y “le gustan las explicaciones largas” en la memoria), Claude tiene que elegir, y no siempre elegirá lo que esperas.</p>
      <p class="text-white">Por eso, la tarea de un experto no es escribir más instrucciones, sino eliminar las contradicciones.</p>` },
    { t: '3. Las instrucciones de cuenta se aplican a todo', d: `
      <p>Lo que pones en Ajustes › Your Claude › Instrucciones se aplica a todas tus conversaciones: un correo, un análisis, una duda rápida. Cada frase pesa en todo lo que haces.</p>
      <p>La ayuda oficial sugiere cuatro tipos de contenido: tus enfoques o métodos preferidos, los términos que usas, las situaciones típicas que te encuentras y cómo quieres que se comunique contigo.</p>
      <p class="text-white">Lo que solo vale para un tema (selección, nóminas) no va aquí: va en un proyecto. Si no, contamina todo lo demás.</p>` },
    { t: '4. Una instrucción útil se puede comprobar', d: `
      <p>“Sé claro y profesional” no cambia casi nada: Claude ya intenta serlo. “Cuando compares opciones, usa una tabla” sí cambia algo, y puedes ver si lo cumple.</p>
      <p>Prueba: si no puedes imaginar una respuesta que incumpla la instrucción, esa instrucción no está aportando nada.</p>` },
    { t: '5. Cómo funciona la memoria ahora', d: `
      <p>Claude guarda recuerdos por temas mientras conversas (no un resumen al final del día), por iniciativa propia o cuando le dices “recuerda esto”. Guarda contexto de trabajo: tu puesto y tus proyectos, las personas y lugares con los que trabajas, tus preferencias y tu forma de trabajar.</p>
      <p>Hay límites que conviene saber: los temas sensibles (salud, religión, política, identidad…) no se guardan salvo que actives “Include sensitive topics in memory”; y nunca se guardan, aunque lo pidas, números de documentos de identidad, antecedentes penales, números de cuentas financieras ni la situación migratoria.</p>
      <p class="text-white">Un detalle que casi nadie sabe: borrar una conversación no borra lo que la memoria aprendió de ella. Para eso hay que borrar el recuerdo.</p>` },
    { t: '6. Memoria y proyectos', d: `
      <p>Cada proyecto tiene su propia memoria. Dentro de un proyecto, Claude usa la memoria de ese proyecto y la de tu cuenta, pero no la de otros proyectos. Lo que aprende en un proyecto se guarda en ese proyecto.</p>
      <p>Si un proyecto tiene que estar completamente separado de todo lo demás, en su página puedes desactivar “Use account memory”. Y al borrar el proyecto, se borra su memoria.</p>` },
    { t: '7. Búsqueda de chats no es memoria', d: `
      <p>Son dos cosas distintas. La memoria son recuerdos guardados. La búsqueda de chats permite a Claude buscar en tus conversaciones pasadas cuando le preguntas por algo (“¿qué decidimos sobre…?”), y aparece como una búsqueda dentro del chat, con enlaces a las conversaciones de origen.</p>
      <p>Las dos se controlan aparte en Ajustes › Your Claude.</p>` },
    { t: '8. Tres formas de que algo no se recuerde', d: `
      <p><span class="text-white">Memoria desactivada en un chat</span>: en un chat nuevo, en el botón “+”, desactiva Memoria antes del primer mensaje. Claude no usa ni guarda memoria en ese chat, pero el chat queda en tu historial.</p>
      <p><span class="text-white">Incógnito</span>: no se guarda en tu historial ni en la memoria. Pero en Team y Enterprise se conserva al menos 30 días por seguridad y entra en las exportaciones de datos de la organización: no es un espacio secreto.</p>
      <p><span class="text-white">Pausar o restablecer</span>: pausar deja de usar y crear recuerdos sin borrarlos; restablecer los borra todos, también los de los proyectos, y no se puede deshacer.</p>` },
    { t: '9. Lo que decide tu empresa (Enterprise)', d: `
      <p>Los propietarios de la organización activan o desactivan la memoria para todos. Si la desactivan, nadie la usa ni la puede ver, aunque los recuerdos no se borran. Los propietarios no pueden ver ni editar la memoria de nadie, y los temas sensibles los activa cada persona.</p>
      <p>Las organizaciones creadas desde el 31 de octubre de 2026 empiezan con la memoria activada; en las anteriores, cada persona tiene que activarla. Pregunta a IT en cuál estáis.</p>` },
    { t: '10. Importar no es copiar', d: `
      <p>El importador no copia tu historial de ChatGPT: lee un texto que tú pegas y extrae recuerdos de él. Por eso funciona con cualquier asistente al que puedas pedir “lista lo que sabes de mí”, también Copilot, aunque no tenga un importador oficial.</p>
      <p>Es experimental, se centra en lo laboral y puede descartar cosas. Revisa siempre qué ha guardado después de importar.</p>` },
  ];

  // ---------- Míralo ----------
  const SESION = {
    id: 'in-auditoria',
    donde: 'Claude',
    titulo: '¿Qué sabes de mí, y de dónde lo sacas?',
    situacion: 'Llevas meses usando Claude. Antes de enseñar a tu equipo a configurarlo, revisas qué sabe de ti y por qué.',
    turnos: [
      { de: 'tu', t: '¿Qué sabes de mí? Para cada cosa, dime de dónde la sacas: mis instrucciones, tu memoria o esta conversación.' },
      { de: 'claude', t: '<p><b>De tus instrucciones</b>: eres analista de datos de RR. HH., trabajas con People Connect, Excel y Power BI; quieres respuestas breves y en español.</p><p><b>De mi memoria</b>: estás preparando la encuesta de clima de 2025; tu responsable te pide los informes los lunes; te gustan las explicaciones detalladas con ejemplos.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Dos problemas que no se ven hasta que preguntas. Un recuerdo caducado (la encuesta de 2025 ya terminó) y una contradicción: “breves” en tus instrucciones frente a “detalladas” en la memoria. Cada día Claude tiene que elegir entre las dos (idea 2).' },
      { de: 'tu', t: 'Olvida lo de la encuesta de 2025: terminó. Y sobre la extensión: breve por defecto; detallado solo cuando te lo pida.' },
      { de: 'claude', t: '<p>He borrado el recuerdo de la encuesta de 2025 y he actualizado el de la extensión. Te sugiero además poner “breve por defecto; detallado solo cuando lo pida” en tus instrucciones: así no depende de mi memoria.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Lo estable y que decides tú, a instrucciones. La memoria, para el contexto que cambia. Así la contradicción no vuelve a aparecer (idea 1).' },
      { de: 'tu', t: 'Mañana voy a revisar con Claude unos cálculos de nómina de un caso concreto. ¿Qué se guardará?' },
      { de: 'claude', t: '<p>Los números de cuentas financieras no se guardan nunca en memoria, pero el contexto del caso sí podría guardarse. Antes de nada, comprueba que la política de la empresa permite usar esos datos aquí.</p><p>Si se permite, abre un chat nuevo y desactiva Memoria en el botón “+” antes del primer mensaje. El incógnito también evita la memoria, pero en Enterprise se conserva al menos 30 días y entra en las exportaciones de la organización.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Respuesta de experto: primero la política, después la herramienta adecuada, y sin vender el incógnito como algo que no es (idea 8).' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para gestionar lo que Claude sabe de ti',
    intro: 'Unas van en el chat y otras son dónde ir en los ajustes.',
    frases: [
      { idea: 'Auditar lo que sabe', frase: '¿Qué sabes de mí? Para cada cosa, dime si sale de mis instrucciones, de tu memoria o de esta conversación.', nota: 'Saca a la luz contradicciones y recuerdos caducados.' },
      { idea: 'Ver la memoria literal', frase: 'Escribe tus recuerdos sobre mí literalmente, tal como están en tu memoria.', nota: 'Es la forma oficial de verla entera desde el chat. También en Ajustes › Your Claude › Manage.' },
      { idea: 'Que recuerde algo', frase: 'Recuerda que {dato de contexto de trabajo}.', nota: 'Para contexto que cambia. Si es una regla que quieres garantizar, a instrucciones.' },
      { idea: 'Que olvide algo', frase: 'Olvida {recuerdo}: ya no es válido.', nota: 'Borrar el chat de donde salió no basta.' },
      { idea: 'Algo solo para hoy', frase: 'Solo para esta conversación: {instrucción}. No lo guardes en la memoria.', nota: 'Así no se convierte en una regla de los próximos meses.' },
      { idea: 'Comprobar tus instrucciones', frase: '¿Cómo vas a responderme según mis instrucciones? Dame un ejemplo de lo que harías distinto si no las tuvieras.', nota: 'En un chat nuevo: si no cambia nada, tus instrucciones no aportan.' },
    ],
  };

  // ---------- Pruébalo ----------
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const SITIOS = {
    nada: { t: 'En ningún sitio (o un chat con memoria desactivada)', porque: 'Son datos identificables o sensibles de otras personas. Solo si la política de la empresa lo permite, y entonces en un chat con la memoria desactivada antes del primer mensaje.', ojo: 'Algunos datos (números de cuentas, de documentos de identidad) no se guardan nunca en memoria, pero sí quedan en el historial del chat.' },
    hoy: { t: 'En el chat, diciendo que no lo guarde', porque: 'Es puntual: vale para esta tarea.', ojo: 'Si no lo dices, la memoria podría quedarse con ello.' },
    proyecto: { t: 'Instrucciones de un proyecto', porque: 'Solo importa en un tema concreto: en tus instrucciones de cuenta contaminaría todo lo demás.', ojo: 'Si el proyecto debe estar aislado, desactiva “Use account memory” en su página.' },
    cuenta: { t: 'Tus instrucciones de cuenta', porque: 'Es sobre ti o sobre cómo quieres las respuestas, es estable y quieres garantizarlo: lo escribes tú y vale para todo.', ojo: 'Comprobable y corto. Revisa que no contradiga a la memoria.' },
    memoria: { t: 'Deja que lo lleve la memoria', porque: 'Es contexto que cambia (en qué estás, con quién trabajas, qué se ha decidido): la memoria lo actualiza sola.', ojo: 'Revísala de vez en cuando: los recuerdos caducan.' },
  };
  const REGLAS = [
    ['nada', /(dni|nie|nomina de|salario de|baja medica|diagnostic|expediente|datos de (un|una) (empleado|candidato)|numero de cuenta|iban)/],
    ['hoy', /(solo (hoy|para hoy|esta vez|en este)|este informe|esta tarea|por ahora)/],
    ['memoria', /(estoy (trabajando|preparando|con)|este trimestre|mi responsable (pide|quiere)|ahora (llevo|hago)|esta semana)/],
    ['proyecto', /(seleccion|nominas|onboarding|acogida|encuesta|formacion|cuando (trabaje|haga) (en|el|la)|para el (tema|proyecto))/],
    ['cuenta', /(soy |mi puesto|prefiero|respondeme|en tablas|breve|idioma|en espanol|tono|no uses|siempre que (compares|redactes))/],
  ];
  const RESPONDEDOR = {
    id: 'in-donde',
    titulo: '¿Instrucciones, memoria, proyecto o nada?',
    etiqueta: 'Va en',
    intro: 'Escribe algo que quieras que Claude sepa de ti y te digo dónde debería vivir. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: prefiero tablas cuando comparo opciones',
    ejemplos: ['Prefiero tablas cuando comparo opciones', 'Estoy preparando la encuesta de clima de este año', 'En selección, nunca preguntes por la vida personal', 'Solo para este informe, excluye a los becarios', 'El salario de un empleado concreto'],
    responder: (texto) => { const r = REGLAS.find(([, re]) => re.test(norm(texto))); return r ? SITIOS[r[0]] : null; },
    preguntaClaude: (texto) => `Quiero que tengas en cuenta esto: "${texto}". ¿Lo pongo en mis instrucciones de cuenta, en las de un proyecto, dejo que lo recuerde tu memoria o solo lo uso en este chat? Explícame por qué y si contradice algo que ya sabes de mí.`,
  };

  const INSTRUCCIONES_MALAS = {
    id: 'in-malas',
    titulo: 'Las instrucciones de cuenta de un compañero',
    intro: 'Así tenía escritas sus instrucciones un técnico de selección. Pulsa cada línea con un problema.',
    lineas: [
      { t: 'Soy técnico de selección en una empresa industrial.' },
      { t: 'Sé siempre claro, profesional y útil.', fallo: 'No se puede comprobar: Claude ya intenta serlo. No cambia nada.' },
      { t: 'Este mes estoy con la campaña de becarios de verano.', fallo: 'Es contexto que caduca: en instrucciones seguirá ahí en diciembre. Déjalo a la memoria o dilo en el chat.' },
      { t: 'En las entrevistas de almacén pregunto siempre por carretillas.', fallo: 'Solo vale para un tema: va en un proyecto de selección. Aquí se aplicaría también a un correo de vacaciones.' },
      { t: 'Respóndeme muy breve.' },
      { t: 'Explícamelo todo con mucho detalle y ejemplos.', fallo: 'Contradice la línea anterior. Claude tendrá que elegir cada vez. Mejor: “breve por defecto; detallado cuando lo pida”.' },
      { t: 'Mi responsable es Ana López y su móvil es 6XX XXX XXX.', fallo: 'Datos personales de otra persona en tus instrucciones: no aportan nada al trabajo de Claude. Fuera.' },
      { t: 'NUNCA JAMÁS inventes nada.', fallo: 'Las mayúsculas no aportan. Mejor una instrucción concreta: “si no tienes el dato, dilo y no lo supongas”.' },
      { t: 'Escribe en español de España; con empleados, tono cercano.' },
    ],
  };

  // ---------- Decidir y diagnosticar (la ficha "instrucciones-memoria" los lee de aquí) ----------
  const COMPARATIVA = {
    titulo: 'Dónde vive lo que Claude sabe de ti',
    cols: ['Quién lo escribe y alcance', 'Úsalo para', 'No lo uses para'],
    filas: [
      { nombre: 'Instrucciones de cuenta', celdas: ['Tú. Todas tus conversaciones.', 'Quién eres y cómo quieres las respuestas, de forma estable.', 'Temas concretos, contexto que caduca o datos de otras personas.'] },
      { nombre: 'Instrucciones de proyecto', celdas: ['Tú (o quien edite el proyecto). Solo los chats de ese proyecto.', 'Cómo trabajar en un tema: reglas, tono, qué no hacer.', 'Lo que vale para todo: a tu cuenta.'] },
      { nombre: 'Memoria de cuenta', celdas: ['Claude, a partir de tus chats. Todo lo que no es de un proyecto.', 'Contexto que cambia: en qué estás, con quién trabajas.', 'Reglas que quieres garantizar: pueden cambiar sin avisar.'] },
      { nombre: 'Memoria de proyecto', celdas: ['Claude, a partir de los chats del proyecto. Ese proyecto.', 'Lo que se va decidiendo en un tema.', 'Proyectos que deben estar aislados: desactiva “Use account memory”.'] },
      { nombre: 'Chat con memoria desactivada', celdas: ['Nadie guarda nada. Queda en el historial.', 'Temas delicados, si la política lo permite.', 'Algo que quieres que se recuerde.'] },
      { nombre: 'Incógnito', celdas: ['Ni historial ni memoria (en Enterprise se conserva 30 días y entra en exportaciones).', 'Una consulta que no quieres en tu historial.', 'Algo que debería ser confidencial: no lo es.'] },
    ],
    nota: 'Instrucciones: lo que garantizas tú. Memoria: lo que Claude va aprendiendo. Si se contradicen, Claude elige.',
  };
  const ARBOL = {
    id: 'in-arbol',
    titulo: '¿Dónde guardo esto que quiero que Claude sepa?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Son datos identificables o sensibles de otras personas?', si: 'nada', no: 'q2' },
      q2: { p: '¿Vale solo para la tarea de hoy?', si: 'hoy', no: 'q3' },
      q3: { p: '¿Solo importa en un tema concreto?', si: 'proyecto', no: 'q4' },
      q4: { p: '¿Es estable y quieres garantizarlo?', ayuda: 'Tu puesto, tu idioma, cómo quieres las respuestas.', si: 'cuenta', no: 'memoria' },
    },
    resultados: {
      nada: { t: 'En ningún sitio, salvo que la política lo permita', porque: 'Y entonces en un chat con la memoria desactivada antes del primer mensaje.', ojo: 'El incógnito no es confidencial en Enterprise: se conserva 30 días y entra en exportaciones.' },
      hoy: { t: 'En el chat, diciendo que no lo guarde', porque: 'Puntual: que no se convierta en regla.', ojo: 'Revisa la memoria si luego reaparece.' },
      proyecto: { t: 'Instrucciones del proyecto', porque: 'Así no contamina el resto de tus conversaciones.', ojo: 'Para aislarlo del todo, desactiva “Use account memory”.' },
      cuenta: { t: 'Tus instrucciones de cuenta', porque: 'Lo escribes tú, no cambia solo y vale para todo.', ojo: 'Corto, comprobable y sin contradicciones con la memoria.' },
      memoria: { t: 'Déjalo a la memoria', porque: 'Contexto que cambia: la memoria lo actualiza.', ojo: 'Revisa sus temas cada pocas semanas.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Claude aplica algo que ya no es cierto.', causa: 'Un recuerdo caducado en la memoria.', arreglo: '“Olvida X” o bórralo en Ajustes › Your Claude › Manage. Borrar el chat de origen no basta.' },
    { sintoma: 'Unas veces responde breve y otras largo.', causa: 'Instrucciones y memoria se contradicen.', arreglo: 'Pregunta de dónde saca cada cosa y deja una sola regla, en instrucciones.' },
    { sintoma: 'En el proyecto de selección mezcla cosas de otros temas.', causa: 'Usa la memoria de tu cuenta dentro del proyecto.', arreglo: 'Desactiva “Use account memory” en la página del proyecto.' },
    { sintoma: 'Mis instrucciones no parecen cambiar nada.', causa: 'Son genéricas (“sé claro”) y no se pueden comprobar.', arreglo: 'Instrucciones concretas que se vean en la respuesta.' },
    { sintoma: 'No me aparece la memoria en los ajustes.', causa: 'La organización la tiene desactivada, o tienes que activarla tú.', arreglo: 'Pregunta a IT: en Enterprise la controla el propietario.' },
  ];
  const AMBITOS = {
    intro: 'Las mismas capas, configuradas según quién eres.',
    casos: [
      { ambito: 'Responsable de equipo', caso: 'Usa Claude para correos, evaluaciones y reuniones.', cambia: 'Instrucciones: tono con su equipo y con dirección. Proyecto aparte para evaluaciones, aislado de la memoria de cuenta.', riesgo: 'Que la memoria guarde opiniones sobre personas de su equipo: revisarla y usar chats con memoria desactivada.' },
      { ambito: 'Técnico de nóminas', caso: 'Consultas de convenio y cálculos.', cambia: 'Instrucciones: convenio de referencia y formato de los cálculos. Nada de datos individuales.', riesgo: 'Pegar nóminas reales: la política primero, y nunca en un chat que guarde memoria.' },
    ],
  };

  // ---------- Aplícalo ----------
  const COMENTADO = {
    titulo: 'Escribir tus instrucciones de cuenta con Claude',
    encargo: 'Antes de la formación, quieres tus instrucciones a la altura de un experto, para enseñarlas como ejemplo.',
    planteamiento: [
      '¿Qué deben conseguir? Que cualquier respuesta, sea del tema que sea, salga como la quieres.',
      '¿Qué no sabe Claude? Lo que hay en tu cabeza; lo que hay en su memoria sí lo sabe.',
      '¿Cómo se verifica? En un chat nuevo, comparando con y sin instrucciones.',
      '¿Riesgos? Meter temas concretos o contexto que caduca, y contradecir a la memoria.',
    ],
    partes: [
      { etiqueta: 'Partir de lo que ya sabe', texto: 'Vamos a escribir mis instrucciones de cuenta. Primero, escribe literalmente lo que hay en tu memoria sobre mí.', por: 'Así ves contradicciones y recuerdos caducados antes de escribir nada.' },
      { etiqueta: 'Que pregunte', texto: 'Después, hazme las preguntas que necesites sobre mi trabajo y cómo quiero las respuestas, de una en una, máximo cinco.', por: 'Lo que está en tu cabeza no lo puede adivinar.' },
      { etiqueta: 'Criterio', texto: 'Redáctalas en menos de 150 palabras: solo lo estable y que vale para cualquier conversación. Cada frase tiene que poder comprobarse en una respuesta. Lo que solo vale para un tema, en una lista aparte para proyectos. Nada de datos de otras personas.', por: 'Alcance total, por eso cortas y comprobables.' },
      { etiqueta: 'Coherencia', texto: 'Señala cualquier contradicción entre lo que propones y tu memoria, y dime qué recuerdos debería borrar.', por: 'Lo que más falla no es lo que falta, sino lo que se contradice.' },
    ],
    descartado: 'Escribirlas yo de corrido: acabaría con frases genéricas (“sé claro”) y con cosas de selección que no pintan nada en un correo de vacaciones.',
    cierre: 'Este es el mismo proceso que seguirá tu equipo con el manual previo, pero partiendo de la memoria.',
  };
  const EJEMPLO = `Soy analista de datos de RR. HH. (People Analytics) en una empresa industrial internacional. Trabajo con exportaciones de People Connect (SAP), Excel, Power BI y Python.

Cómo quiero las respuestas: en español de España; breves por defecto y detalladas solo cuando lo pida; tablas cuando compares opciones o cifras; si hay un cálculo, muestra la fórmula.

Cuando redactes para otras personas: tono cercano con empleados, formal y breve con dirección.

Si te falta contexto, pregúntame antes de suponer. Si no tienes un dato, dilo: no lo estimes. Las cifras las verifico yo.`;

  const RECAMARA = [
    {
      id: 'inst-auditar',
      titulo: 'Auditar lo que Claude sabe de ti',
      cuando: 'Cada pocas semanas, o cuando una respuesta suene rara.',
      texto: `Escribe literalmente lo que hay en tu memoria sobre mí y, aparte, lo que sacas de mis instrucciones.

Señala: recuerdos que parezcan caducados, contradicciones entre la memoria y las instrucciones, y cosas que solo valen para un tema (irían en un proyecto). Propón qué borrar y qué pasar a instrucciones, con el [[alcance|alcance]] de cada cosa. No cambies nada todavía.`,
    },
    {
      id: 'inst-redactar',
      titulo: 'Redactar tus instrucciones de cuenta',
      cuando: 'La primera vez, o cuando las tuyas no parezcan cambiar nada.',
      texto: `Vamos a escribir mis instrucciones de cuenta. Primero, escribe lo que hay en tu memoria sobre mí. Después, hazme hasta cinco preguntas, de una en una.

Redáctalas en menos de 150 palabras: solo lo estable y válido para cualquier conversación, cada frase [[comprobable|comprobable]]. Lo de un solo tema, en una lista aparte para proyectos. Nada de datos de otras personas.`,
    },
    {
      id: 'inst-probar',
      titulo: 'Comprobar que tus instrucciones funcionan',
      cuando: 'Justo después de cambiarlas, en un chat nuevo.',
      texto: `Según mis instrucciones, ¿cómo vas a responderme? Dame dos ejemplos concretos de algo que harías distinto si no las tuvieras. Si alguna de mis instrucciones no cambia nada, dímelo.`,
    },
  ];

  window.LECCIONES['claude/instrucciones'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "instrucciones-memoria" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: '¿Por qué Claude se acuerda de algo que le dije hace dos meses? ¿Y por qué no se acuerda de lo que le dije ayer en otro chat? ¿Dónde pongo lo que quiero que sepa siempre?',
        quien: 'Las dudas que aparecerán en cuanto tu equipo configure sus instrucciones.',
        texto: 'Claude sabe de ti por dos vías con autores distintos: las instrucciones, que escribes tú, y la memoria, que escribe él a partir de tus chats. Entender quién escribe cada cosa, dónde se guarda, cuándo se usa y qué controla tu empresa es lo que te permite responder cualquier pregunta sobre “por qué Claude sabe (o no sabe) esto”.',
      })}

      ${enUnMinuto([
        { t: 'Dos autores', d: 'Instrucciones: las escribes tú y no cambian. Memoria: la escribe Claude y se actualiza sola.' },
        { t: 'Todo se suma', d: 'Instrucciones, proyecto, memoria y conversación, a la vez. Si se contradicen, Claude elige.' },
        { t: 'Saber qué no se recuerda', d: 'Memoria desactivada en un chat, incógnito (que en Enterprise no es secreto) y lo que tu empresa decide.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'claude/instrucciones',
        items: [
          { id: 'entiende', t: 'Entiéndelo', sub: 'Quién escribe qué y dónde', html: `
            ${esquema({
              titulo: 'lo que Claude sabe de ti en un chat de proyecto',
              nodos: [
                { quien: 'Tú', t: 'Instrucciones de cuenta', d: 'En todos tus chats.' },
                { quien: 'Tú', t: 'Instrucciones del proyecto', d: 'Solo en este proyecto.' },
                { quien: 'Claude', t: 'Memoria de cuenta', d: 'Salvo que el proyecto la desactive.' },
                { quien: 'Claude', t: 'Memoria del proyecto', d: 'Solo la de este proyecto.' },
                { quien: 'Tú', t: 'Conversación', d: 'Lo de hoy.' },
              ],
              nota: 'Fuera de un proyecto, solo cuentan tus instrucciones de cuenta, la memoria de cuenta y la conversación. La memoria de otros proyectos nunca entra.',
            })}
            ${aFondo('Diez ideas para entender instrucciones y memoria', IDEAS)}
            ${comparativa(COMPARATIVA)}
            ${caja('Para explicarlo en la formación', `
              <p><span class="text-white">“Las instrucciones son tu ficha; la memoria, las notas que toma Claude.”</span> La ficha la escribes tú y dice lo que quieres siempre. Las notas las toma él y hay que repasarlas de vez en cuando.</p>
              <p><span class="text-white">“Si dos cosas se contradicen, Claude elige.”</span> Por eso, cuando algo sale raro, la primera pregunta es: “¿qué sabes de mí y de dónde lo sacas?”.</p>
              <p><span class="text-white">“Incógnito no es secreto.”</span> No queda en tu historial ni en la memoria, pero la empresa lo conserva un tiempo. Los datos de personas siguen la política, siempre.</p>`)}
          ` },
          { id: 'mira', t: 'Míralo', sub: 'Auditar lo que Claude sabe de ti', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">“¿De dónde lo sacas?”</span> distingue instrucciones, memoria y conversación.</p>
              <p><span class="text-white">Lo estable, a instrucciones</span>; el contexto que cambia, a la memoria.</p>
              <p><span class="text-white">Datos delicados</span>: primero la política, después un chat con la memoria desactivada.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para la memoria', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Dónde vive esto?', html: `
            ${respondedor(RESPONDEDOR)}
            ${arbolDecision(ARBOL)}
          ` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Unas instrucciones mal escritas', html: `
            ${encuentraFallos(INSTRUCCIONES_MALAS)}
            ${sintomas('Síntomas de instrucciones o memoria desordenadas', SINTOMAS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu Claude, de experto', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: mis instrucciones, partiendo de la memoria')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Dejamos tu Claude como el de un experto',
              tiempo: '30 min',
              donde: 'En Claude, con tu cuenta de trabajo.',
              pasos: [
                { t: 'Comprueba qué tienes activado', detalle: 'Abre Ajustes › Your Claude: ¿ves Instrucciones, la memoria (“Generate memory from chats”) y la búsqueda de chats? Si la memoria no aparece, anótalo para IT.', espera: 'Sabes qué depende de ti y qué de la organización.' },
                { t: 'Audita', detalle: 'Usa el prompt “Auditar lo que Claude sabe de ti” de la recámara.', espera: 'Una lista de recuerdos caducados, contradicciones y cosas de un solo tema.' },
                { t: 'Limpia la memoria', detalle: 'En Ajustes › Your Claude › Manage, borra o corrige lo que la auditoría señaló.', espera: 'Una memoria sin contradicciones con lo que vas a escribir.' },
                { t: 'Escribe tus instrucciones', detalle: 'Con el prompt comentado de arriba. Pega el resultado en Ajustes › Your Claude › Instrucciones.', espera: 'Menos de 150 palabras, comprobables.' },
                { t: 'Compruébalas', detalle: 'En un chat nuevo, usa el prompt “Comprobar que tus instrucciones funcionan”.', espera: 'Dos ejemplos de cambios visibles. Si alguna frase no cambia nada, quítala.' },
              ],
            })}
            ${plantilla('Ejemplo: instrucciones de cuenta de un analista de RR. HH.', EJEMPLO, 'Fíjate en lo que no hay: ni temas concretos, ni contexto que caduca, ni datos de otras personas. Cada frase se nota en una respuesta.')}
            ${hazloAhora({
              minutos: 10,
              texto: 'Escribe en un chat nuevo “¿Qué sabes de mí y de dónde lo sacas?”. Cuenta cuántas cosas vienen de instrucciones y cuántas de memoria, y si hay alguna contradicción.',
              entregable: 'tu primer caso real para explicar en la formación la diferencia entre instrucciones y memoria.',
            })}
            ${retoConSolucion({
              titulo: 'Ordena lo que una responsable quiere que Claude sepa',
              nivel: 'sin ayuda',
              enunciado: 'Una responsable de formación quiere que Claude sepa: (1) que es responsable de formación; (2) que este trimestre lanza el plan de idiomas; (3) que en los temarios siempre usa objetivos medibles; (4) que en el proyecto de evaluaciones de desempeño no quiere mezclar nada de otros temas; (5) las notas de evaluación de un empleado concreto; (6) que prefiere respuestas en tablas. ¿Dónde va cada cosa?',
              pistas: ['¿Qué es estable y vale para todo?', '¿Qué caduca?', '¿Qué no debería estar en ningún sitio?'],
              solucion: `1 → instrucciones de cuenta (estable, vale para todo)
2 → memoria o el chat (caduca al acabar el trimestre)
3 → instrucciones de un proyecto de temarios (solo ese tema)
4 → proyecto de evaluaciones con "Use account memory" desactivado
5 → en ningún sitio, salvo que la política lo permita; y entonces
    en un chat con la memoria desactivada
6 → instrucciones de cuenta`,
              comentarios: ['La 3 es la trampa: suena a preferencia, pero solo vale para un tema.', 'La 4 se resuelve con un ajuste del proyecto, no con una instrucción.'],
            })}
            ${fichaEnlace('instrucciones-memoria', 'Instrucciones y memoria', 'Dónde vive lo que Claude sabe de ti, las preguntas para decidir dónde guardar algo y los síntomas de una configuración desordenada.')}
            ${repaso([
              { p: '¿Qué diferencia hay entre instrucciones y memoria?', r: 'Las instrucciones las escribes tú y no cambian solas; la memoria la escribe Claude a partir de tus chats y se actualiza.' },
              { p: 'Si borro una conversación, ¿se borra lo que la memoria aprendió de ella?', r: 'No. Hay que borrar el recuerdo (Ajustes › Your Claude › Manage, o pedírselo en el chat).' },
              { p: '¿Usa Claude la memoria de otros proyectos dentro de un proyecto?', r: 'No: usa la del proyecto y la de tu cuenta (salvo que el proyecto desactive “Use account memory”).' },
              { p: '¿Es confidencial un chat de incógnito en Enterprise?', r: 'No del todo: no va a tu historial ni a la memoria, pero se conserva al menos 30 días y entra en las exportaciones de la organización.' },
              { p: '¿Quién controla la memoria en Enterprise?', r: 'Los propietarios la activan o desactivan para toda la organización; después, cada persona decide. Los propietarios no pueden ver la memoria de nadie.' },
              { p: '¿Cómo detectas una contradicción entre instrucciones y memoria?', r: 'Preguntando “¿qué sabes de mí y de dónde lo sacas?” en un chat nuevo.' },
            ])}
          ` },
        ],
      })}

      ${fuente('centro de ayuda de Claude: personalización (support.claude.com/en/articles/10185728), búsqueda de chats y memoria (/11817273) e importar memoria (/12123587), consultados en noviembre de 2026. Los nombres de los menús pueden cambiar. Las respuestas de la sesión son ilustrativas.')}
    `,
  };
})();
