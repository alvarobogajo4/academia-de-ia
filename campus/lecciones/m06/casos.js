// Casos por familia de puesto del módulo 06 (js/casos.js). Datos ficticios; sin nombres reales de personas, empresas ni sistemas.
// La familia A (Personas y RR. HH.) es el caso base de cada lección. Cada caso: «pendiente de revisión por una persona del ámbito».
// Sin afirmaciones legales nuevas: las comprobaciones delicadas se apoyan en políticas internas de «tu empresa».
window.CASOS = window.CASOS || {};
(function () {
  const c = (f, o) => ({ familia: f, revision: 'pendiente', ...o });

  // 06-01 · Qué es un agente: un informe de pasos fijos (flujo), 400 textos que resumir (llamada) y un «por qué» abierto (agente)
  const agente = (f, d) => c(f, {
    apertura: {
      encargo: [
        `${d.quien} vuelve de un congreso con una idea fija: «Necesitamos agentes de IA». Te pide <strong>«un agente»</strong> para tres cosas: ${d.informe}, resumir ${d.textos} y averiguar <strong>${d.porque}</strong>.`,
        'Las tres suenan a lo mismo: «que la IA lo haga». Pero no tienen nada que ver entre sí, y montar un agente para todo sería caro, lento y, en algún caso, menos fiable que lo que ya tienes.',
      ],
      preguntas: [{ tipo: 'elegir', diferida: true, p: '¿Cuál de las tres necesita de verdad un agente?', o: [
        [d.informeMay, false, 'Sus pasos son siempre los mismos: es un flujo de trabajo, más barato y predecible.'],
        [`Resumir ${d.textos}`, false, 'Es una tarea de una o pocas llamadas bien preparadas; no hay pasos que decidir.'],
        [`Averiguar ${d.porque}`, true, 'No se sabe de antemano qué cruzar ni cuándo se tendrá la respuesta: los pasos dependen de lo que se encuentre. Sesión 1.'],
      ] }],
    },
    sesiones: {
      s1: { problema: `Para responder a ${d.quienMin} necesitas una forma rápida de clasificar las tres tareas.` },
      s2: { problema: `${d.quien} insiste: «¿Y por qué no un agente para todo? Así no hay que programar flujos».` },
      s3: { problema: `El agente que investigue ${d.corto} va a leer ${d.lee}. Puede tardar veinte pasos o doscientos. ¿Cómo sabes que parará y que no tocará lo que no debe?` },
    },
  });

  // 06-02 · Patrones: un documento que se genera desde una fuente, una revisión delicada (votación), un informe de ocho países y textos farragosos
  const patrones = (f, d) => c(f, {
    apertura: {
      encargo: [
        `${d.equipo} prepara unas <strong>${d.cuantos}</strong>. Cada una sale de ${d.fuente} y la revisan dos personas: ${d.revisan}.`,
        `${d.quien} te pide <strong>«un agente que lo haga»</strong>. Tú ya sabes (lección 06.1) que los pasos son siempre los mismos. Pero «un flujo» tampoco dice mucho: ¿cómo se monta exactamente?`,
      ],
      preguntas: [{ tipo: 'elegir', diferida: true, p: `¿Cómo revisarías ${d.delicado}?`, o: [
        ['Una sola revisión del modelo, con un buen prompt', false, `Un único fallo decide; en esta revisión, un falso «todo bien» sale caro.`],
        ['Varias revisiones independientes, y si cualquiera marca algo, pasa a una persona', true, 'Es la paralelización por votación: más confianza donde equivocarse sale caro. Sesión 2.'],
        ['Que el agente decida cuántas veces revisarla', false, 'Deja en manos del modelo justo lo que quieres controlar.'],
      ] }],
    },
    sesiones: {
      s1: { problema: `La revisión tiene pasos que van en orden: redactar desde ${d.fuente}, comprobar, revisar ${d.delicadoCorto} y enviar. Y el buzón del equipo, además, recibe consultas de tipos muy distintos.` },
      s2: { problema: `Además de la revisión, te piden un informe trimestral con ${d.ocho}. Y la revisión de ${d.delicadoCorto} te preocupa: una sola revisión puede dejar pasar algo.` },
      s3: { problema: `${d.salen} correctas pero farragosas: 700 palabras, ${d.desorden} y siglas internas. Quieres que el sistema las mejore solo, sin dar vueltas eternas.` },
    },
    entregable: { enunciado: `Elige un proceso de tu trabajo que alguien quiera «automatizar con un agente» (${d.ejemplos}) y diseña su flujo con los patrones de la lección, como en el ejemplo. No hace falta construirlo. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.` },
  });

  // 06-08 · Permisos: una semana diciendo «sí, no volver a preguntar» en un proyecto que se va a compartir
  const permisos = (f, d) => c(f, {
    apertura: { encargo: [
      `Llevas una semana con el proyecto ${d.proyecto} en Claude Code, en tu portátil de empresa con <strong>Windows</strong>. Cada vez que Claude preguntaba, pulsabas «Sí, no volver a preguntar». Hoy abres .claude/settings.local.json y tiene <strong>40 reglas</strong> que no recuerdas haber aprobado.`,
      'La semana que viene se unen dos compañeros al proyecto. Necesitas una política de permisos que compartir, y alguien de TI te ha dicho que «actives el sandbox y listo».',
    ] },
    entregable: { enunciado: `Para un proyecto de Claude Code con ${d.datos} que vayas a compartir con más personas, escribe la política de permisos y explica qué protege cada capa en tu equipo (Windows, macOS o WSL2).` },
  });

  Object.assign(window.CASOS, {
    'B:06-01': agente('B', {
      quien: 'Tu director financiero', quienMin: 'tu director financiero', informe: 'el informe mensual de desviaciones', informeMay: 'El informe mensual de desviaciones',
      textos: 'los 400 comentarios de los responsables de presupuesto', porque: 'por qué sube el coste de transporte desde el verano', corto: 'el coste de transporte',
      lee: 'facturas, contratos de transporte y datos de envíos',
    }),
    'C:06-01': agente('C', {
      quien: 'Tu directora comercial', quienMin: 'tu directora comercial', informe: 'el informe semanal de ventas', informeMay: 'El informe semanal de ventas',
      textos: 'los 400 comentarios de la encuesta de clientes', porque: 'por qué cae la conversión en un mercado desde el verano', corto: 'la conversión',
      lee: 'sesiones de la web, campañas y datos de clientes',
    }),
    'D:06-01': agente('D', {
      quien: 'Tu director de operaciones', quienMin: 'tu director de operaciones', informe: 'el informe mensual de ejecuciones de los flujos', informeMay: 'El informe mensual de ejecuciones',
      textos: 'las 400 sugerencias del buzón de mejoras', porque: 'por qué fallan más las solicitudes de una sede desde el verano', corto: 'los fallos de la sede',
      lee: 'registros de ejecución, correos de incidencias y la configuración de los flujos',
    }),
    'E:06-01': agente('E', {
      quien: 'El director general de tu cliente', quienMin: 'tu cliente', informe: 'el informe semanal de avance', informeMay: 'El informe semanal de avance',
      textos: 'las 400 respuestas abiertas de su encuesta', porque: 'por qué pierde clientes en una línea de servicio desde el verano', corto: 'la pérdida de clientes',
      lee: 'incidencias, encuestas y contratos del cliente',
    }),
    'F:06-01': agente('F', {
      quien: 'Tu directora', quienMin: 'tu directora', informe: 'el informe mensual de asistencia', informeMay: 'El informe mensual de asistencia',
      textos: 'los 400 comentarios de los cursos', porque: 'por qué cae la finalización de la formación obligatoria en una sede', corto: 'la finalización en la sede',
      lee: 'registros de la plataforma de formación, encuestas y calendarios de turnos',
    }),

    'B:06-02': patrones('B', {
      equipo: 'Control de gestión', cuantos: '30 notas de cierre al mes, una por área', fuente: 'el informe del sistema contable', quien: 'Tu director financiero',
      revisan: 'que las cifras coincidan con el informe, que la causa de cada desviación esté confirmada por el responsable y que no aparezca información confidencial (márgenes por cliente, operaciones no anunciadas) en un documento que circula por toda el área',
      delicado: 'que una nota no revela información confidencial', delicadoCorto: 'la información confidencial', ocho: 'los cierres de las filiales de ocho países',
      salen: 'Las notas salen', desorden: 'cifras antes que conclusiones', ejemplos: 'las notas de cierre, la revisión de facturas, el informe de desviaciones',
    }),
    'C:06-02': patrones('C', {
      equipo: 'El equipo de datos', cuantos: '25 fichas de indicadores al mes', fuente: 'la documentación del modelo de datos', quien: 'Tu responsable',
      revisan: 'que la fórmula coincida con el modelo, que la ficha diga qué incluye y qué no, y que los ejemplos no muestren datos personales de clientes',
      delicado: 'que una ficha no muestra datos personales de clientes', delicadoCorto: 'los datos personales', ocho: 'los indicadores de ocho mercados',
      salen: 'Las fichas salen', desorden: 'detalles técnicos antes que qué significa la cifra', ejemplos: 'las fichas de indicadores, las peticiones de datos, el informe semanal',
    }),
    'D:06-02': patrones('D', {
      equipo: 'Compras', cuantos: '20 altas de proveedores al mes', fuente: 'la solicitud del área y el contrato del proveedor', quien: 'Tu responsable',
      revisan: 'que los datos coincidan con la documentación del proveedor, que el contrato no tenga cláusulas que la política de compras de tu empresa no admite y que el área tenga presupuesto',
      delicado: 'que un contrato no tiene cláusulas de riesgo', delicadoCorto: 'las cláusulas de riesgo', ocho: 'los proveedores de ocho países',
      salen: 'Las fichas de alta salen', desorden: 'condiciones generales antes que lo que hay que aprobar', ejemplos: 'las altas de proveedores, las solicitudes de compra, el soporte interno',
    }),
    'E:06-02': patrones('E', {
      equipo: 'Tu firma', cuantos: '20 propuestas comerciales al mes', fuente: 'la plantilla de propuesta y las notas de la primera reunión', quien: 'Tu socia',
      revisan: 'que el alcance coincida con lo hablado, que no se prometa nada que la firma no hace y que no aparezca ningún dato de otro cliente',
      delicado: 'que una propuesta no incluye datos de otro cliente', delicadoCorto: 'los datos de otros clientes', ocho: 'las oportunidades de ocho países',
      salen: 'Las propuestas salen', desorden: 'la presentación de la firma antes que el problema del cliente', ejemplos: 'las propuestas, los informes de avance, el análisis de entrevistas',
    }),
    'F:06-02': patrones('F', {
      equipo: 'Formación', cuantos: '20 fichas de cursos nuevos al mes', fuente: 'la propuesta del proveedor o del formador', quien: 'Tu responsable',
      revisan: 'que horas y requisitos coincidan con la propuesta, que el certificado esté bien descrito y que el lenguaje de la ficha y de los materiales sea inclusivo, como pide la guía de estilo de tu empresa',
      delicado: 'que una ficha no contiene lenguaje excluyente', delicadoCorto: 'el lenguaje excluyente', ocho: 'los cursos de ocho países',
      salen: 'Las fichas salen', desorden: 'el temario antes que para qué sirve el curso', ejemplos: 'las fichas de cursos, las inscripciones, el informe de evaluación',
    }),

    'B:06-08': permisos('B', { proyecto: 'de <strong>rentabilidad por producto</strong>', datos: 'datos financieros' }),
    'C:06-08': permisos('C', { proyecto: 'de <strong>segmentación de clientes</strong>', datos: 'datos de clientes' }),
    'D:06-08': permisos('D', { proyecto: 'de <strong>automatización de compras</strong>', datos: 'acceso a sistemas de la empresa' }),
    'E:06-08': permisos('E', { proyecto: 'del <strong>diagnóstico de un cliente</strong>', datos: 'datos de un cliente' }),
    'F:06-08': permisos('F', { proyecto: 'del <strong>informe anual de formación</strong>', datos: 'datos de participantes' }),
  });
})();
