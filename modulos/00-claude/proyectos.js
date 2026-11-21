// Pilar 00, lección "Proyectos: un espacio de trabajo con sus reglas y sus documentos" (formato v4, explicación primero)
// Qué comparte un proyecto (instrucciones, conocimiento, memoria) y qué no (las conversaciones), cuándo crearlo y cómo compartirlo.
// Fuentes: support.claude.com/en/articles/9517075 y /9519177 (proyectos), /11473015 (RAG), /11817273 (memoria por proyecto). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const IDEAS = [
    { t: '1. Un proyecto es un contexto fijo', d: `
      <p>Un proyecto agrupa conversaciones que comparten tres cosas: unas <span class="text-white">instrucciones</span>, unos <span class="text-white">archivos de conocimiento</span> y su propia <span class="text-white">memoria</span>. Cada chat nuevo del proyecto empieza ya con todo eso delante.</p>
      <p>Es la respuesta a “estoy harto de pegar lo mismo en cada chat”: lo que repetías, vive en el proyecto.</p>` },
    { t: '2. Lo que no se comparte: las conversaciones', d: `
      <p>Los chats de un mismo proyecto no se ven entre sí. Lo que decidiste ayer en un chat no está en el de hoy, salvo que lo pongas en las instrucciones o en los archivos, o que lo haya guardado la memoria del proyecto.</p>
      <p class="text-white">Es la pregunta más frecuente sobre proyectos, y se responde con esta idea.</p>` },
    { t: '3. Instrucciones del proyecto: cómo trabajar en este tema', d: `
      <p>Van en “Set project instructions” y se aplican a todos los chats del proyecto. Sirven para el contexto del tema, las reglas de trabajo, los requisitos de un tipo de tarea o el papel que debe adoptar Claude.</p>
      <p>Se suman a tus instrucciones de cuenta: no repitas aquí quién eres; di cómo se trabaja en este tema.</p>` },
    { t: '4. Conocimiento: documentos de referencia', d: `
      <p>Los archivos del proyecto se usan en todos sus chats: políticas, plantillas, guías, ejemplos buenos. Cuando el conocimiento crece mucho, en los planes de pago Claude pasa solo a un modo de búsqueda (RAG) que amplía la capacidad hasta unas diez veces: en lugar de leerlo todo, busca los fragmentos relevantes para cada pregunta.</p>
      <p class="text-white">Consecuencia práctica: con mucho conocimiento, pide que cite el documento y el apartado. Así sabes que lo ha encontrado y no lo ha supuesto.</p>` },
    { t: '5. Pocos documentos buenos', d: `
      <p>Más archivos no es mejor. Versiones antiguas, borradores y duplicados hacen que Claude encuentre información contradictoria. Un proyecto se cuida como una carpeta compartida: una versión de cada documento, con nombre claro y fecha.</p>` },
    { t: '6. Memoria propia del proyecto', d: `
      <p>Cada proyecto tiene su memoria. Dentro, Claude usa la del proyecto y la de tu cuenta, nunca la de otros proyectos. Si el proyecto debe estar aislado (evaluaciones, un tema delicado), desactiva “Use account memory” en su página. Al borrar el proyecto, se borra su memoria.</p>` },
    { t: '7. Compartir con el equipo', d: `
      <p>En Team y Enterprise un proyecto se comparte con dos niveles: con permiso de lectura (“Can view”) se ven instrucciones y conocimiento y se puede chatear, pero no editar; con permiso de edición (“Can edit”) se pueden cambiar. Los chats de cada persona siguen siendo suyos.</p>
      <p class="text-white">Un proyecto compartido es la forma más sencilla de que todo el equipo trabaje con las mismas reglas y los mismos documentos.</p>` },
    { t: '8. Cuándo no hace falta', d: `
      <p>Para algo puntual, un chat basta. Para un procedimiento que aplicas en temas distintos (un formato de informe, la plantilla de marca), una skill encaja mejor que un proyecto: viaja contigo a cualquier chat.</p>` },
  ];

  const SESION = {
    id: 'pj-consultas',
    donde: 'Claude',
    titulo: 'El proyecto “Consultas de empleados”',
    situacion: 'Cada semana respondes consultas parecidas sobre vacaciones y permisos. Montas un proyecto con la política de vacaciones y el calendario laboral, y unas instrucciones.',
    turnos: [
      { de: 'tu', t: 'Un empleado de planta pregunta si puede partir sus vacaciones de verano en tres bloques.' },
      { de: 'claude', t: '<p>Según la política de vacaciones (apartado 4.2), las vacaciones de verano pueden dividirse en un máximo de dos periodos, uno de ellos de al menos 14 días naturales. Tres bloques no estarían permitidos salvo acuerdo con el responsable (apartado 4.5).</p><p>Borrador de respuesta: […]</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Cita el documento y el apartado: así sabes que lo ha encontrado en el conocimiento del proyecto y no lo ha supuesto (idea 4). Y entrega un borrador, como dicen las instrucciones.' },
      { de: 'tu', t: '¿Y cuántos días de permiso le corresponden por el nacimiento de un nieto?' },
      { de: 'claude', t: '<p>No encuentro en los documentos del proyecto nada sobre permisos por nacimiento de nietos. Puede estar en el convenio colectivo, que no está en el proyecto. Te sugiero consultarlo con [contacto] o añadir el convenio al proyecto.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Dice que no lo sabe en lugar de inventarlo, porque las instrucciones lo piden. Y señala qué falta en el conocimiento: así se mejora un proyecto.' },
      { de: 'tu', t: 'En el chat de ayer te expliqué cómo respondemos a los de turno de noche. Aplícalo.' },
      { de: 'claude', t: '<p>No tengo acceso a lo que hablamos en otro chat de este proyecto. Si me lo explicas, puedo aplicarlo; y si es una regla fija, te sugiero añadirla a las instrucciones del proyecto.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'El malentendido clásico: los chats del proyecto no se comparten (idea 2). Lo que debe valer siempre va en las instrucciones del proyecto.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para trabajar en proyectos',
    intro: 'Para montar, usar y mejorar un proyecto.',
    frases: [
      { idea: 'Que cite el conocimiento', frase: 'Responde con los documentos del proyecto y cita el documento y el apartado. Si no está, dilo.', nota: 'Así distingues lo encontrado de lo supuesto.' },
      { idea: 'Detectar huecos', frase: '¿Qué preguntas de este tipo no podrías responder con los documentos del proyecto? ¿Qué documento faltaría?', nota: 'Para mejorar el conocimiento.' },
      { idea: 'Revisar las instrucciones', frase: 'Lee las instrucciones de este proyecto y dime qué es ambiguo, qué se contradice con los documentos y qué falta.', nota: 'Claude revisa muy bien su propio contexto.' },
      { idea: 'Pasar algo a fijo', frase: 'Esto que te he explicado es una regla fija: redáctala para añadirla a las instrucciones del proyecto.', nota: 'Lo que se repite no se dice en cada chat.' },
      { idea: 'Comprobar documentos contradictorios', frase: '¿Hay documentos del proyecto que digan cosas distintas sobre {tema}? Enséñame dónde.', nota: 'Versiones antiguas: el enemigo de un buen proyecto.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const OPCIONES = {
    proyecto: { t: 'Un proyecto', porque: 'Trabajas a menudo en el mismo tema, con los mismos documentos y reglas: el proyecto los tiene listos en cada chat.', ojo: 'Pocas versiones, bien nombradas, y pide que cite.' },
    compartido: { t: 'Un proyecto compartido con el equipo', porque: 'Varias personas trabajan el mismo tema: todas con las mismas reglas y documentos.', ojo: 'Permiso de lectura para la mayoría; de edición solo para quien mantiene el proyecto.' },
    aislado: { t: 'Un proyecto aislado', porque: 'Es un tema delicado que no debe mezclarse con lo demás.', ojo: 'Desactiva “Use account memory” en la página del proyecto.' },
    skill: { t: 'Mejor una skill', porque: 'Es un procedimiento que aplicas en temas distintos: la skill viaja contigo a cualquier chat.', ojo: 'Lección de skills.' },
    chat: { t: 'Un chat basta', porque: 'Es puntual: no merece montar un proyecto.', ojo: 'Si se repite, conviértelo en proyecto.' },
  };
  const REGLAS = [
    ['aislado', /(evaluacion(es)? de desempeno|conflicto|sancion|delicad|confidencial|despido)/],
    ['compartido', /(todo el equipo|mis companeros|varias personas|el equipo (entero|de))/],
    ['skill', /(formato de|plantilla de|marca|en cualquier tema|siempre que (haga|redacte))/],
    ['proyecto', /(cada semana|cada mes|siempre (con|los mismos)|consultas|seleccion|onboarding|acogida|politica|convenio|documentos)/],
    ['chat', /(una vez|hoy|puntual|rapido)/],
  ];
  const RESPONDEDOR = {
    id: 'pj-cual',
    titulo: '¿Proyecto, skill o chat?',
    etiqueta: 'Lo que toca',
    intro: 'Describe el trabajo y te digo si merece un proyecto (y de qué tipo), una skill o un chat. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: responder cada semana consultas sobre vacaciones',
    ejemplos: ['Responder cada semana consultas sobre vacaciones y permisos', 'Las consultas las respondemos todo el equipo', 'Preparar evaluaciones de desempeño', 'Aplicar el formato de informe de la empresa en cualquier tema', 'Traducir un correo hoy'],
    responder: (texto) => { const r = REGLAS.find(([, re]) => re.test(norm(texto))); return r ? OPCIONES[r[0]] : null; },
    preguntaClaude: (texto) => `Quiero organizar este trabajo: "${texto}". ¿Me conviene un proyecto (con qué instrucciones y documentos), una skill o simplemente un chat? Si es un proyecto, ¿debería compartirse o aislarse de mi memoria?`,
  };

  const PROYECTO_MALO = {
    id: 'pj-malo',
    titulo: 'El proyecto “RRHH general” que heredas',
    intro: 'Así estaba montado el proyecto del equipo. Pulsa cada línea con un problema.',
    lineas: [
      { t: 'Nombre: RRHH general', fallo: 'Un proyecto para todo es un chat con archivos: mezcla temas y reglas. Mejor uno por tema (consultas, selección, formación).' },
      { t: 'Instrucciones: "Soy técnica de RR. HH. y me gusta que me respondan en tablas."', fallo: 'Eso es de tus instrucciones de cuenta. Las del proyecto dicen cómo se trabaja en este tema.' },
      { t: 'Archivos: politica_vacaciones_2023.pdf, politica_vacaciones_2025.pdf', fallo: 'Dos versiones: Claude puede citar la antigua. Una sola versión vigente.' },
      { t: 'Archivos: listado_empleados_con_DNI.xlsx', fallo: 'Datos personales en el conocimiento compartido: fuera, y la política de datos manda.' },
      { t: 'Archivos: calendario_laboral_2026.pdf' },
      { t: 'Compartido con todo el departamento con permiso de edición', fallo: 'Cualquiera puede cambiar instrucciones o archivos. Lectura para la mayoría; edición para quien lo mantiene.' },
      { t: 'Instrucciones: "Responde siempre."', fallo: 'Sin “si no está en los documentos, dilo”, rellenará los huecos con lo más probable.' },
    ],
  };

  const COMPARATIVA = {
    titulo: 'Proyecto frente a las otras piezas',
    cols: ['Qué guarda', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Chat suelto', celdas: ['Solo esa conversación.', 'Algo puntual.', 'Repites el mismo contexto cada vez.'] },
      { nombre: 'Proyecto', celdas: ['Instrucciones, documentos y memoria de un tema.', 'Un tema recurrente con documentos y reglas.', 'Es un procedimiento que usas en temas distintos.'] },
      { nombre: 'Proyecto compartido', celdas: ['Lo mismo, para varias personas.', 'El equipo trabaja el mismo tema.', 'Cada persona necesita reglas distintas.'] },
      { nombre: 'Instrucciones de cuenta', celdas: ['Quién eres y cómo quieres las respuestas.', 'Vale para todos tus chats.', 'Solo vale en un tema.'] },
      { nombre: 'Skill', celdas: ['Un procedimiento que Claude carga cuando hace falta.', 'Lo aplicas en cualquier chat o proyecto.', 'Es información de un tema concreto.'] },
    ],
    nota: 'Pregunta clave: ¿es información de un tema (proyecto) o una forma de hacer algo en cualquier tema (skill)?',
  };
  const ARBOL = {
    id: 'pj-arbol',
    titulo: '¿Necesito un proyecto?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es algo puntual?', si: 'chat', no: 'q2' },
      q2: { p: '¿Es un procedimiento que aplicas en temas distintos?', si: 'skill', no: 'q3' },
      q3: { p: '¿Lo trabajan varias personas?', si: 'compartido', no: 'q4' },
      q4: { p: '¿Es un tema delicado que no debe mezclarse con lo demás?', si: 'aislado', no: 'proyecto' },
    },
    resultados: {
      chat: { t: 'Un chat', porque: 'No merece un proyecto.', ojo: 'Si vuelve, conviértelo.' },
      skill: { t: 'Una skill', porque: 'Viaja contigo a cualquier chat o proyecto.', ojo: 'La descripción decide cuándo se usa.' },
      compartido: { t: 'Proyecto compartido', porque: 'Mismas reglas y documentos para todos.', ojo: 'Edición solo para quien lo mantiene.' },
      aislado: { t: 'Proyecto aislado', porque: 'Sin mezclarse con tu memoria de cuenta.', ojo: '“Use account memory” desactivado.' },
      proyecto: { t: 'Proyecto personal', porque: 'Tu contexto de un tema, listo en cada chat.', ojo: 'Una versión de cada documento.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'No sabe lo que expliqué en otro chat del proyecto.', causa: 'Los chats del proyecto no se comparten.', arreglo: 'A las instrucciones o a los archivos del proyecto.' },
    { sintoma: 'Cita una política antigua.', causa: 'Hay varias versiones en el conocimiento.', arreglo: 'Deja solo la vigente.' },
    { sintoma: 'Responde cosas que no están en los documentos.', causa: 'Las instrucciones no dicen qué hacer si no está.', arreglo: '“Si no está en los documentos, dilo y no lo supongas.”' },
    { sintoma: 'Mezcla temas de otros trabajos.', causa: 'Usa tu memoria de cuenta.', arreglo: 'Desactiva “Use account memory” o separa por temas.' },
  ];
  const AMBITOS = {
    intro: 'Un proyecto por tema recurrente.',
    casos: [
      { ambito: 'Selección', caso: 'Preparar descripciones de puesto y guías de entrevista.', cambia: 'Conocimiento: modelo de competencias y descripciones aprobadas. Instrucciones: nada de preguntas sobre vida personal.', riesgo: 'CV reales en el conocimiento: no, salvo proceso aprobado.' },
      { ambito: 'Formación', caso: 'Diseñar acciones formativas.', cambia: 'Conocimiento: catálogo y plantilla de ficha de curso.', riesgo: 'Catálogos de años anteriores mezclados con el vigente.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Las instrucciones de un proyecto compartido',
    encargo: 'El equipo de administración de personal va a usar un proyecto común para consultas.',
    planteamiento: [
      '¿Qué deben conseguir? Respuestas iguales, sea quien sea quien pregunte.',
      '¿Qué no sabe Claude? Qué está fuera del alcance y a quién derivar.',
      '¿Cómo se verifica? Cada respuesta cita su documento.',
      '¿Riesgos? Inventar cuando no está, o responder casos individuales sensibles.',
    ],
    partes: [
      { etiqueta: 'Para qué es', texto: 'Este proyecto sirve para preparar borradores de respuesta a consultas habituales de empleados sobre vacaciones, permisos y procedimientos de administración de personal.', por: 'El alcance, en una frase.' },
      { etiqueta: 'Cómo responder', texto: 'Responde solo a partir de los documentos del proyecto y cita el documento y el apartado. Si no está en ellos, dilo y sugiere a quién preguntar.', por: 'Exactitud verificable y nada inventado.' },
      { etiqueta: 'Límites', texto: 'Nunca respondas sobre casos individuales de salud, conflictos, sanciones o despidos: indica que lo gestiona una persona de RR. HH.', por: 'Lo sensible no se automatiza.' },
      { etiqueta: 'Formato', texto: 'Tono cercano, en el idioma de la consulta. Entrega siempre un borrador para revisar, no una respuesta final.', por: 'La persona revisa y envía.' },
    ],
    descartado: 'Meter en las instrucciones quién es cada miembro del equipo y cómo le gusta trabajar: eso va en las instrucciones de cuenta de cada uno.',
    cierre: 'Alcance, cómo responder, límites y formato: el esqueleto de cualquier proyecto compartido.',
  };
  const RECAMARA = [
    {
      id: 'pj-montar',
      titulo: 'Montar un proyecto nuevo',
      cuando: 'Un tema recurrente con documentos y reglas propias.',
      texto: `Quiero montar un proyecto para {{TEMA}}. Lo usarán {{QUIÉN}}. Los documentos de referencia son {{DOCUMENTOS}}.

Propón las instrucciones del proyecto: para qué es, cómo responder (solo con los documentos y citando el apartado), qué está fuera de su [[alcance|alcance]] y el formato. Dime también qué documentos faltan y si debería aislarse de la memoria de cuenta. Sin datos de personas en el conocimiento ([[minimización de datos|minimizacion]]).`,
    },
    {
      id: 'pj-revisar',
      titulo: 'Revisar un proyecto que funciona regular',
      cuando: 'Respuestas que citan cosas antiguas, se inventan o mezclan temas.',
      texto: `Revisa este proyecto: lee sus instrucciones y sus documentos. Dime qué instrucciones son ambiguas, qué documentos se contradicen o están desactualizados, y qué preguntas habituales no podrías responder con lo que hay. Propón los cambios en una tabla. No cambies nada.`,
    },
  ];

  window.LECCIONES['claude/proyectos'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },
    html: () => `
      ${encargo({
        cita: 'Si creo un proyecto, ¿Claude sabe lo que hablé en todos los chats? ¿Cuántos documentos le subo? ¿Lo puede usar mi equipo?',
        quien: 'Las preguntas en cuanto alguien crea su primer proyecto.',
        texto: 'Un proyecto es un espacio de trabajo con contexto fijo: unas instrucciones, unos documentos y su propia memoria, presentes en cada chat del proyecto. Entender qué comparte y qué no (las conversaciones, no) es lo que separa un proyecto útil de una carpeta de archivos que confunde a Claude.',
      })}

      ${enUnMinuto([
        { t: 'Contexto fijo', d: 'Instrucciones, documentos y memoria, presentes en cada chat del proyecto.' },
        { t: 'Los chats no se ven', d: 'Lo que debe valer siempre, a las instrucciones o a los archivos.' },
        { t: 'Pocos documentos buenos', d: 'Una versión de cada cosa, y que cite el apartado.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'claude/proyectos',
        items: [
          { id: 'entiende', t: 'Entiéndelo', sub: 'Qué comparte un proyecto', html: `
            ${esquema({
              titulo: 'lo que ve un chat dentro de un proyecto',
              nodos: [
                { quien: 'Tú', t: 'Tus instrucciones', d: 'De cuenta.' },
                { quien: 'Tú', t: 'Instrucciones del proyecto', d: 'Cómo trabajar en este tema.' },
                { quien: 'Datos', t: 'Conocimiento', d: 'Los documentos del proyecto.' },
                { quien: 'Claude', t: 'Memoria del proyecto', d: 'Más la de cuenta, salvo que se aísle.' },
                { quien: 'Tú', t: 'Este chat', d: 'No ve los otros chats.' },
              ],
              nota: 'Lo único que no viaja entre chats del proyecto es la conversación.',
            })}
            ${aFondo('Ocho ideas para entender los proyectos', IDEAS)}
            ${comparativa(COMPARATIVA)}
            ${caja('Para explicarlo en la formación', `<p><span class="text-white">“Un proyecto es una mesa de trabajo con sus carpetas y sus normas pegadas en la pared. Cada vez que te sientas (un chat nuevo), están ahí. Lo que hablaste ayer en esa mesa, no.”</span></p>`)}
          ` },
          { id: 'mira', t: 'Míralo', sub: 'El proyecto de consultas', html: sesionReal(SESION) },
          { id: 'dice', t: 'Cómo se dice', sub: 'Frases para proyectos', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Proyecto, skill o chat?', html: `${respondedor(RESPONDEDOR)}${arbolDecision(ARBOL)}` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un proyecto heredado', html: `${encuentraFallos(PROYECTO_MALO)}${sintomas('Síntomas de un proyecto mal montado', SINTOMAS)}${otrosAmbitos(AMBITOS)}` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu primer proyecto bueno', html: `
            <section class="space-y-4">${apartado('Así lo haría yo: un proyecto compartido')}${promptComentado(COMENTADO)}</section>
            ${construimos({
              titulo: 'Montamos un proyecto de tu trabajo',
              tiempo: '30 min',
              donde: 'En Claude, con documentos públicos de la empresa (sin datos de personas).',
              pasos: [
                { t: 'Elige el tema', detalle: 'El trabajo que más repites con los mismos documentos.', espera: 'Un tema concreto, no “RR. HH. general”.' },
                { t: 'Prepara el conocimiento', detalle: 'Solo la versión vigente de cada documento, con nombre claro.', espera: '3-6 documentos.' },
                { t: 'Instrucciones', detalle: 'Con el prompt “Montar un proyecto nuevo” de la recámara.', espera: 'Alcance, cómo responder, límites y formato.' },
                { t: 'Prueba los dos casos', detalle: 'Una pregunta que está en los documentos y otra que no.', espera: 'La primera con cita; la segunda con “no lo encuentro”.' },
                { t: 'Busca huecos', copiar: '¿Qué preguntas habituales de este tema no podrías responder con los documentos del proyecto?', espera: 'La lista de documentos que faltan.' },
              ],
            })}
            ${hazloAhora({ minutos: 10, texto: 'Mira tus últimos 20 chats: ¿cuántos empiezan pegando el mismo contexto o los mismos documentos? Esos son tus proyectos.', entregable: 'la lista de proyectos que te ahorrarían tiempo.' })}
            ${retoConSolucion({
              titulo: 'El proyecto de onboarding',
              nivel: 'sin ayuda',
              enunciado: 'Quieres que tú y dos compañeras preparéis los planes de acogida con Claude. Tenéis la guía de acogida, el organigrama general y la plantilla de plan. Diseña el proyecto: nombre, instrucciones (resumidas), conocimiento, permisos y memoria.',
              pistas: ['¿Quién edita?', '¿Qué no debe entrar en el conocimiento?', '¿Qué hace si falta información del puesto?'],
              solucion: `Nombre: Planes de acogida
Instrucciones: prepara el borrador del plan de acogida con la
plantilla y la guía; cita la guía; si falta algo del puesto,
pregunta; nada de datos personales de la persona que se incorpora
más allá del puesto y la fecha.
Conocimiento: guía de acogida vigente, plantilla de plan,
organigrama general (sin datos personales).
Permisos: tú con edición; tus compañeras con lectura.
Memoria: puede usar la de cuenta (no es un tema delicado).`,
              comentarios: ['Edición solo para quien mantiene el proyecto.', 'Organigrama general, no listado de personas.'],
            })}
            ${fichaEnlace('proyectos-claude', 'Proyectos en Claude', 'Proyecto frente a las otras piezas, las preguntas para decidir y los síntomas de un proyecto mal montado.')}
            ${repaso([
              { p: '¿Qué comparten los chats de un proyecto?', r: 'Instrucciones, conocimiento y memoria del proyecto. Las conversaciones, no.' },
              { p: '¿Qué pasa cuando el conocimiento es muy grande?', r: 'En planes de pago, Claude pasa a buscar los fragmentos relevantes (RAG), con hasta unas diez veces más capacidad. Conviene pedir que cite.' },
              { p: '¿Qué diferencia hay entre permiso de lectura y de edición?', r: 'Lectura: ver instrucciones y conocimiento y chatear. Edición: además, cambiarlos.' },
              { p: '¿Proyecto o skill para el formato de informe de la empresa?', r: 'Skill: es un procedimiento que se aplica en cualquier tema.' },
            ])}
          ` },
        ],
      })}

      ${fuente('centro de ayuda de Claude: proyectos (support.claude.com/en/articles/9517075 y /9519177), RAG en proyectos (/11473015) y memoria por proyecto (/11817273), consultados en noviembre de 2026. Las respuestas de la sesión son ilustrativas.')}
    `,
  };
})();
