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

  // 06-02 · Patrones de orquestación: desde el piloto v8 (2026-12-08) la lección ya mezcla cuatro sectores; sin casos por familia.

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

    'B:06-08': permisos('B', { proyecto: 'de <strong>rentabilidad por producto</strong>', datos: 'datos financieros' }),
    'C:06-08': permisos('C', { proyecto: 'de <strong>segmentación de clientes</strong>', datos: 'datos de clientes' }),
    'D:06-08': permisos('D', { proyecto: 'de <strong>automatización de compras</strong>', datos: 'acceso a sistemas de la empresa' }),
    'E:06-08': permisos('E', { proyecto: 'del <strong>diagnóstico de un cliente</strong>', datos: 'datos de un cliente' }),
    'F:06-08': permisos('F', { proyecto: 'del <strong>informe anual de formación</strong>', datos: 'datos de participantes' }),
  });
})();
