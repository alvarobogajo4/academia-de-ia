// Casos por familia de puesto del módulo 03 (js/casos.js). Datos ficticios; sin nombres reales de personas, empresas ni sistemas.
// La familia A (Personas y RR. HH.) es el caso base de cada lección. Cada caso: «pendiente de revisión por una persona del ámbito».
window.CASOS = window.CASOS || {};
(function () {
  const c = (f, o) => ({ familia: f, revision: 'pendiente', ...o });

  // 03-01 · Dónde va cada cosa: 60 líneas de instrucciones del perfil que estorban en todas partes
  const dondeVa = (f, d) => c(f, {
    apertura: { encargo: [
      `Hace meses empezaste a escribir en las <strong>instrucciones de tu perfil</strong> todo lo que no querías repetir: tus preferencias, ${d.definiciones}, ${d.estilo} y hasta ${d.procedimiento}. Ya son <strong>60 líneas</strong>.`,
      `Y ha empezado a pasar algo raro: pides un correo personal para felicitar a una compañera y Claude lo escribe con ${d.sintoma}. Las instrucciones que te ayudaban en un sitio estorban en todos los demás.`,
    ] },
    sesiones: {
      s1: { problema: `Tus 60 líneas mezclan cuatro tipos de información: preferencias tuyas, ${d.reglas}, ${d.estilo} y un procedimiento. Cada una tiene un sitio mejor que el perfil.` },
      s2: { problema: `${d.estiloMay}: ¿va en el perfil (lo usas en muchos documentos), en el proyecto de ${d.proyecto} o en una skill? Cada opción tiene un coste.` },
      s3: { problema: `Al repartir tus 60 líneas descubres que ${d.definicion} está en tres sitios: el perfil, el proyecto y la memoria. Y no es la misma en los tres: ${d.cambio} y solo la actualizaste en uno.` },
    },
  });

  // 03-03 · Proyectos: un proyecto compartido para responder dudas frecuentes con documentos que cambian
  const proyecto = (f, d) => c(f, {
    apertura: {
      encargo: [
        `${d.equipo} responde cada semana <strong>${d.dudas}</strong>: ${d.ejemplos}. Las respuestas dependen de ${d.fuentes}.`,
        `Te piden montar un proyecto de Claude que las ${d.n} personas del equipo usen para preparar las respuestas. Si sale mal, ${d.riesgo}. Si sale bien, ahorrará horas cada semana.`,
      ],
      preguntas: [{ tipo: 'elegir', p: '¿Qué subirías al conocimiento del proyecto?', o: [
        [`Todo lo que tenga que ver con el tema, incluidas versiones antiguas y ${d.personales}`, false, `Las versiones antiguas pueden citarse por error y ${d.personales} son datos que verían las ${d.n} personas.`],
        [`Solo lo vigente que se consulta siempre: ${d.vigente}`, true, 'Conocimiento vigente, de uso constante y sin datos personales. Lo verás en la sesión 2.'],
        ['Nada: mejor que cada uno adjunte lo que necesite en cada conversación', false, 'Así cada persona trabajaría con versiones distintas: es justo lo que un proyecto evita.'],
      ] }],
    },
    sesiones: {
      s1: { problema: `Hoy cada persona del equipo abre una conversación, pega ${d.documento} que tiene en su carpeta (cada una, de una fecha distinta) y explica las reglas a su manera. Salen respuestas distintas para la misma pregunta.` },
      s2: { problema: `Tienes que decidir qué entra y qué no, qué dicen las instrucciones y qué no debe hacer nunca Claude dentro del proyecto. Cada decisión tiene consecuencias para ${d.n} personas.` },
      s3: { problema: `El proyecto parece bien montado. Pero en cuanto lo usen ${d.n} personas, aparecerán las preguntas que no habías previsto: ${d.imprevistos}.` },
    },
    entregable: { enunciado: `Monta un proyecto de Claude para un tema estable de tu trabajo que usen varias personas (${d.temas}). Usa documentos sin datos personales. Pruébalo con diez preguntas de respuesta conocida antes de darlo por bueno. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.` },
  });

  // 03-04 · Skills: cinco personas, un mismo entregable, cinco formatos
  const skill = (f, d) => c(f, {
    apertura: { encargo: [
      `${d.informe} lo preparan cinco personas, ${d.reparto}, y cada una se lo pide a Claude a su manera. Resultado: <strong>cinco ${d.piezas} con cinco formatos distintos</strong>, unas cifras con fuente y otras sin ella, y una tarde entera de ${d.quien} unificándolos.`,
      'Ya intentaste resolverlo enviando a todos «el prompt bueno» por correo. Dos semanas después, cada uno lo había modificado a su manera.',
    ] },
    sesiones: {
      s1: { problema: `El procedimiento de ${d.corto} tiene doce pasos, una plantilla y unas comprobaciones de cifras. No cabe bien en unas instrucciones de proyecto, y no tiene sentido que esté cargado en todas las conversaciones.` },
      s2: { problema: `Escribes la skill de ${d.corto} y la subes. Pero cuando alguien pide «${d.peticion}», Claude no la usa: lo hace a su manera.` },
      s3: { problema: `Tu skill funciona. Ahora quieres que la usen las cinco personas. Y una compañera te pasa otra skill que encontró en internet, «${d.ajena}», con un script dentro.` },
    },
    entregable: { enunciado: `Elige un procedimiento que expliques a Claude una y otra vez (${d.ejemplos}) y conviértelo en una skill. Pruébala con peticiones que no la nombren y documenta el resultado.` },
  });

  Object.assign(window.CASOS, {
    'B:03-01': dondeVa('B', {
      definiciones: 'las definiciones de margen y desviación', estilo: 'el estilo de los informes a dirección', estiloMay: 'El estilo de los informes a dirección',
      procedimiento: 'el procedimiento del cierre mensual', sintoma: 'tono de informe financiero y una nota sobre «fuentes de los datos»',
      reglas: 'reglas de control de gestión', proyecto: 'cierre mensual', definicion: 'la definición de margen',
      cambio: 'dirección la cambió hace dos meses para excluir los ingresos extraordinarios',
    }),
    'C:03-01': dondeVa('C', {
      definiciones: 'las definiciones de cliente activo y conversión', estilo: 'el estilo de las notas del cuadro de mando', estiloMay: 'El estilo de las notas del cuadro de mando',
      procedimiento: 'el procedimiento de la carga semanal', sintoma: 'viñetas de indicadores y una nota sobre «fuentes de los datos»',
      reglas: 'reglas de calidad del dato', proyecto: 'cuadro de mando', definicion: 'la definición de cliente activo',
      cambio: 'el comité de datos la cambió hace dos meses',
    }),
    'D:03-01': dondeVa('D', {
      definiciones: 'las reglas de nombres de tus flujos', estilo: 'el formato de las especificaciones', estiloMay: 'El formato de las especificaciones',
      procedimiento: 'el procedimiento para probar un flujo antes de publicarlo', sintoma: 'formato de especificación técnica y una lista de «criterios de aceptación»',
      reglas: 'reglas de automatización', proyecto: 'automatizaciones', definicion: 'el importe límite de aprobación automática',
      cambio: 'compras lo cambió hace dos meses',
    }),
    'E:03-01': dondeVa('E', {
      definiciones: 'la metodología de tu firma', estilo: 'el estilo de las propuestas', estiloMay: 'El estilo de las propuestas',
      procedimiento: 'el procedimiento del informe de diagnóstico', sintoma: 'tono de propuesta comercial y una sección de «siguientes pasos»',
      reglas: 'datos de dos clientes distintos', proyecto: 'propuestas', definicion: 'la tarifa por día de consultor',
      cambio: 'la firma la actualizó hace dos meses',
    }),
    'F:03-01': dondeVa('F', {
      definiciones: 'las definiciones de finalización y horas de formación', estilo: 'el estilo de los mensajes a participantes', estiloMay: 'El estilo de los mensajes a participantes',
      procedimiento: 'el procedimiento para diseñar un curso', sintoma: 'tono de bienvenida a un curso y unos «objetivos de aprendizaje»',
      reglas: 'reglas de diseño de cursos', proyecto: 'formación', definicion: 'la definición de «curso finalizado»',
      cambio: 'se cambió hace dos meses para exigir el 80 % de asistencia',
    }),

    'B:03-03': proyecto('B', {
      equipo: 'El equipo de cuentas a pagar', dudas: 'decenas de dudas sobre gastos y facturas', n: 'ocho',
      ejemplos: 'qué se puede pasar como gasto, qué documento hace falta, quién aprueba cada importe',
      fuentes: 'la política de gastos, la tabla de límites de aprobación y el calendario de cierres', riesgo: 'se pagarán gastos que no tocan o se rechazarán los que sí',
      personales: 'los gastos de cada persona', vigente: 'política de gastos, límites de aprobación, calendario de cierres y procedimiento',
      documento: 'la política de gastos', imprevistos: 'un gasto en otra moneda, una excepción aprobada por dirección, un viaje que cruza dos meses',
      temas: 'consultas de gastos, cierres mensuales, informes de costes',
    }),
    'C:03-03': proyecto('C', {
      equipo: 'El equipo de datos', dudas: 'decenas de preguntas sobre los indicadores', n: 'seis',
      ejemplos: 'qué incluye cada cifra, de dónde sale, por qué no coincide con la de otro informe',
      fuentes: 'el diccionario de indicadores, la documentación del modelo de datos y el calendario de cargas', riesgo: 'medio negocio leerá mal las cifras',
      personales: 'las extracciones con datos de clientes', vigente: 'diccionario de indicadores, documentación del modelo, calendario de cargas y procedimiento',
      documento: 'el diccionario de indicadores', imprevistos: 'un indicador que cambió de definición, una región con otro calendario, una cifra que no cuadra',
      temas: 'preguntas sobre indicadores, peticiones de datos, documentación de un modelo',
    }),
    'D:03-03': proyecto('D', {
      equipo: 'El equipo de soporte de automatizaciones', dudas: 'decenas de dudas sobre los flujos', n: 'cinco',
      ejemplos: 'por qué un flujo no se ejecutó, qué hace cada paso, a quién se avisa si falla',
      fuentes: 'la documentación de cada flujo, la tabla de responsables y el registro de cambios', riesgo: 'se tocará un flujo que no había que tocar',
      personales: 'los registros de ejecución con datos de personas', vigente: 'documentación de los flujos, responsables, registro de cambios y procedimiento de incidencias',
      documento: 'la documentación del flujo', imprevistos: 'un flujo que cambió la semana pasada, una sede con otro proceso, un error que nadie había visto',
      temas: 'soporte de flujos, documentación de procesos, incidencias',
    }),
    'E:03-03': proyecto('E', {
      equipo: 'El equipo del proyecto con un cliente', dudas: 'decenas de dudas sobre el alcance', n: 'siete',
      ejemplos: 'si una petición del cliente entra en el contrato, qué se ha acordado en cada reunión, qué toca en cada fase',
      fuentes: 'la propuesta firmada, las actas de las reuniones y el plan del proyecto', riesgo: 'el equipo trabajará fuera de alcance o le dirá al cliente algo que no se acordó',
      personales: 'las notas de las entrevistas con nombres', vigente: 'propuesta firmada, actas aprobadas, plan del proyecto y procedimiento de cambios',
      documento: 'la propuesta', imprevistos: 'un cambio de alcance aprobado por correo, una fase que se retrasó, una petición en zona gris',
      temas: 'alcance de un proyecto, metodología de la firma, propuestas',
    }),
    'F:03-03': proyecto('F', {
      equipo: 'El equipo de formación', dudas: 'decenas de dudas sobre los cursos', n: 'seis',
      ejemplos: 'cómo se inscribe uno, qué cursos son obligatorios para cada puesto, cómo se obtiene el certificado',
      fuentes: 'el catálogo de cursos, el plan anual de formación y el calendario de ediciones', riesgo: 'la gente se apuntará a cursos que no le tocan o perderá un plazo',
      personales: 'el historial de formación de cada persona', vigente: 'catálogo vigente, plan anual, calendario de ediciones y procedimiento de inscripción',
      documento: 'el catálogo', imprevistos: 'un curso que cambió de fecha, un puesto con requisitos propios, una persona que viene de otra sede',
      temas: 'dudas de formación, diseño de cursos, onboarding',
    }),

    'B:03-04': skill('B', {
      informe: 'El comentario del cierre mensual', reparto: 'una por área de negocio', piezas: 'comentarios', quien: 'tu director financiero',
      corto: 'el comentario del cierre', peticion: 'prepárame el comentario del mes', ajena: 'para conciliar cuentas',
      ejemplos: 'un comentario de cierre, una conciliación, un informe de desviaciones',
    }),
    'C:03-04': skill('C', {
      informe: 'El informe semanal de ventas', reparto: 'una por región', piezas: 'informes', quien: 'tu responsable',
      corto: 'el informe semanal', peticion: 'prepárame el informe de la semana', ajena: 'para limpiar datos',
      ejemplos: 'un informe semanal, una limpieza de datos, la documentación de un indicador',
    }),
    'D:03-04': skill('D', {
      informe: 'La especificación de cada automatización nueva', reparto: 'una por área', piezas: 'especificaciones', quien: 'tu responsable',
      corto: 'la especificación', peticion: 'especifícame este flujo', ajena: 'para automatizar correos',
      ejemplos: 'una especificación, una prueba de un flujo, un informe de piloto',
    }),
    'E:03-04': skill('E', {
      informe: 'El informe de avance para el cliente', reparto: 'una por línea de trabajo', piezas: 'informes', quien: 'tu socia',
      corto: 'el informe de avance', peticion: 'prepárame el avance de esta semana', ajena: 'para analizar entrevistas',
      ejemplos: 'un informe de avance, un acta, el resumen de unas entrevistas',
    }),
    'F:03-04': skill('F', {
      informe: 'La ficha de cada curso nuevo', reparto: 'una por área de formación', piezas: 'fichas', quien: 'tu responsable',
      corto: 'la ficha del curso', peticion: 'prepárame la ficha de este curso', ajena: 'para crear cuestionarios',
      ejemplos: 'una ficha de curso, un cuestionario de evaluación, un informe de una edición',
    }),
  });
})();
