// Casos por familia de puesto del módulo 05 (js/casos.js). Datos ficticios; sin nombres reales de personas, empresas ni sistemas.
// La familia A (Personas y RR. HH.) es el caso base de cada lección. Cada caso: «pendiente de revisión por una persona del ámbito».
window.CASOS = window.CASOS || {};
(function () {
  const c = (f, o) => ({ familia: f, revision: 'pendiente', ...o });

  // 05-01 (Qué es Claude Code y arrancar un proyecto): tema v9 desde el 2026-12-10, ya mezcla sectores; sin casos por familia.

  // 05-02 · Especificar: «hazme algo con IA que detecte los errores» de una revisión manual mensual
  const especificar = (f, d) => c(f, {
    apertura: { encargo: [
      `Cada mes, ${d.quien} revisa a mano ${d.fuente} buscando errores: ${d.errores}. Tarda unas <strong>6 horas</strong>.`,
      `Tu responsable te dice: «Hazme algo con IA que detecte ${d.pide}». Abres Claude Code y estás a punto de escribir exactamente esa frase.`,
    ] },
    sesiones: {
      s1: { problema: `«Detecta ${d.pide}» parece claro. Pero ¿qué errores?, ¿en qué campos?, ¿y qué hace el sistema con ellos: los corrige o solo los lista?` },
      s3: { problema: `Te sientas a escribir la SPEC.md y te das cuenta de que no sabes cosas: ${d.dudas}` },
    },
    entregable: { enunciado: `Escribe la especificación de una o dos páginas de una automatización que podrías hacer en tu trabajo (por ejemplo, ${d.ejemplos}). Primero deja que Claude te entreviste; después escríbela tú. Datos ficticios.` },
  });

  // 05-05 · Fases: un cuadro con dos fuentes que no comparten identificador
  const fases = (f, d) => c(f, {
    apertura: {
      encargo: [
        `${d.quien} quiere ${d.cuadro}. Los datos vienen de dos sitios: ${d.fuentes}, que no usan el mismo identificador.`,
        `Tienes la SPEC y el andamiaje (lecciones 05.7 y 05.8). Tu primer impulso es pedir en Claude Code: «Hazme el cuadro completo: carga, limpieza, cruce, indicadores y el modelo para ${d.destino}».`,
      ],
      preguntas: [{ tipo: 'elegir', diferida: true, p: '¿Qué pondrías en la primera fase?', o: [
        ['Todo el diseño visual del cuadro, para que dirección lo vea pronto', false, 'Es lo más vistoso y lo menos incierto. Si después el cruce de datos falla, el diseño no sirve de nada.'],
        [`El cruce de las dos fuentes con un solo indicador (${d.indicador}), comprobado contra un total conocido`, true, 'Lo más incierto es unir dos sistemas con identificadores distintos: mejor saberlo al principio, y con algo que se usa de principio a fin. Sesión 1.'],
        ['Todos los indicadores a la vez, para no tener que volver sobre los datos', false, 'Es la forma de no poder comprobar nada hasta el final.'],
      ] }],
    },
    sesiones: {
      s2: { problema: `Claude termina la fase 1 y te dice: «He cruzado las dos fuentes y calculado ${d.indicador}. Todo funciona correctamente». ¿Lo das por bueno?` },
      s3: { problema: `En la fase 3, el cálculo de ${d.falla} sale mal. Lo corriges: sale mal de otra forma. Lo vuelves a corregir: ahora también falla ${d.funcionaba}, que funcionaba.` },
    },
    entregable: { enunciado: `Para un proyecto tuyo que dure varias semanas (${d.ejemplos}), escribe el plan por fases y el encargo completo de la primera.` },
  });

  Object.assign(window.CASOS, {
    'B:05-02': especificar('B', {
      quien: 'una persona de cuentas a pagar', fuente: 'las facturas registradas en el sistema contable', errores: 'facturas duplicadas, centros de coste que no existen, importes de impuestos que no cuadran con la base',
      pide: 'las facturas con errores', dudas: '¿qué hacer con las facturas de otra moneda?, ¿quién recibe la lista?, ¿hay que guardar el histórico?',
      ejemplos: 'la revisión de facturas, la conciliación bancaria o el aviso de presupuestos que se van a superar',
    }),
    'C:05-02': especificar('C', {
      quien: 'una persona del equipo de datos', fuente: 'la tabla maestra de clientes', errores: 'clientes duplicados, códigos postales que no corresponden a la provincia, fechas de alta posteriores a la primera compra',
      pide: 'los errores de la tabla de clientes', dudas: '¿qué hacer con los clientes sin provincia?, ¿quién recibe la lista?, ¿hay que guardar el histórico?',
      ejemplos: 'la revisión de una tabla maestra, el aviso de cargas fallidas o la detección de cifras anómalas',
    }),
    'D:05-02': especificar('D', {
      quien: 'una persona de operaciones', fuente: 'el registro de ejecuciones de los flujos automatizados', errores: 'ejecuciones que fallaron sin aviso, solicitudes que se quedaron a medias, aprobaciones fuera de plazo',
      pide: 'los fallos de las automatizaciones', dudas: '¿qué hacer con los flujos en pruebas?, ¿quién recibe el aviso?, ¿hay que guardar el histórico?',
      ejemplos: 'la vigilancia de los flujos, el aviso de solicitudes atascadas o el registro de incidencias',
    }),
    'E:05-02': especificar('E', {
      quien: 'una persona del equipo del proyecto', fuente: 'las hojas de horas del proyecto con un cliente', errores: 'horas imputadas a fases cerradas, días con más de doce horas, tareas fuera del alcance del contrato',
      pide: 'los errores de las hojas de horas', dudas: '¿qué hacer con las horas de una fase en negociación?, ¿quién recibe la lista?, ¿hay que guardar el histórico?',
      ejemplos: 'la revisión de horas, el control del alcance o el informe de avance para el cliente',
    }),
    'F:05-02': especificar('F', {
      quien: 'una persona de formación', fuente: 'la exportación de la plataforma de formación', errores: 'personas inscritas en cursos de otro puesto, certificados emitidos sin el examen aprobado, formación obligatoria caducada sin aviso',
      pide: 'los errores de los registros de formación', dudas: '¿qué hacer con las personas de baja?, ¿quién recibe la lista?, ¿hay que guardar el histórico?',
      ejemplos: 'la revisión de los registros de formación, el aviso de formación obligatoria caducada o la emisión de certificados',
    }),

    'B:05-05': fases('B', {
      quien: 'Dirección financiera', cuadro: 'un <strong>cuadro de rentabilidad por cliente</strong>: ventas, coste del servicio, margen y cobro medio', fuentes: 'la exportación de ventas del sistema de clientes y la del sistema contable',
      destino: 'tu herramienta de BI', indicador: 'ventas por cliente', falla: 'el coste del servicio', funcionaba: 'el margen',
      ejemplos: 'el cuadro de rentabilidad, la previsión anual, el análisis de costes',
    }),
    'C:05-05': fases('C', {
      quien: 'Marketing', cuadro: 'un <strong>cuadro de campañas</strong>: inversión, visitas, registros y ventas por campaña', fuentes: 'la exportación de la herramienta de campañas y la del sistema de clientes',
      destino: 'tu herramienta de BI', indicador: 'registros por campaña', falla: 'las ventas atribuidas', funcionaba: 'el coste por registro',
      ejemplos: 'el cuadro de campañas, un modelo de ventas, una auditoría de datos',
    }),
    'D:05-05': fases('D', {
      quien: 'Operaciones', cuadro: 'un <strong>cuadro de resultados de las automatizaciones</strong>: ejecuciones, errores, horas ahorradas y coste', fuentes: 'el registro de la plataforma de automatización y la exportación del sistema de compras',
      destino: 'el informe de dirección', indicador: 'solicitudes tramitadas por sede', falla: 'las horas ahorradas', funcionaba: 'el recuento de errores',
      ejemplos: 'el cuadro de automatizaciones, la ampliación de un piloto, un asistente interno',
    }),
    'E:05-05': fases('E', {
      quien: 'Un cliente', cuadro: 'un <strong>cuadro de su servicio de atención</strong>: incidencias, tiempos, satisfacción y coste por línea', fuentes: 'su sistema de incidencias y su encuesta de satisfacción',
      destino: 'su herramienta de BI', indicador: 'incidencias por línea de servicio', falla: 'el tiempo de resolución', funcionaba: 'la satisfacción por línea',
      ejemplos: 'el cuadro de un cliente, un diagnóstico, la medición de una mejora',
    }),
    'F:05-05': fases('F', {
      quien: 'Dirección de formación', cuadro: 'un <strong>cuadro de formación</strong>: horas por persona y área, coste por curso, formación obligatoria pendiente y satisfacción', fuentes: 'la exportación de plantilla y la de la plataforma de formación',
      destino: 'tu herramienta de BI', indicador: 'horas por área', falla: 'la formación obligatoria', funcionaba: 'el coste por curso',
      ejemplos: 'el cuadro de formación, el informe anual, la evaluación de un programa',
    }),
  });
})();
