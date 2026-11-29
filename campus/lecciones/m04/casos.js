// Casos por familia de puesto del módulo 04 (js/casos.js). Datos ficticios; sin nombres reales de personas, empresas ni sistemas.
// La familia A (Personas y RR. HH.) es el caso base de cada lección. Cada caso: «pendiente de revisión por una persona del ámbito».
// Las preguntas del encargo son generales: se mantienen las de la lección.
window.CASOS = window.CASOS || {};
(function () {
  const c = (f, o) => ({ familia: f, revision: 'pendiente', ...o });

  // 04-03 · Excel, Word y PowerPoint: un archivo del que dependen otros, uno nuevo y una presentación sobre la anterior
  const office = (f, d) => c(f, {
    apertura: { encargo: [
      `Cada mes actualizas ${d.excel}: una hoja por mes, una hoja «Resumen» con fórmulas y unos rangos con nombre que alimentan ${d.dependen}. Y cada trimestre, una <strong>presentación</strong> para ${d.publico} con esas cifras.`,
      `Este mes pruebas a pedirle a Claude en el chat «${d.pide}». El archivo que te devuelve está muy bien hecho… y ${d.rompe}.`,
    ] },
    sesiones: {
      s1: { problema: `Tienes tres tareas este mes: ${d.corto} que ya existe, ${d.word} en Word y la presentación trimestral, que se monta sobre la del trimestre anterior.` },
      s2: { problema: `Ahora sí, con el complemento abierto en ${d.corto}. Vas a pedir que añada ${d.mes}. ¿Qué le dices para que no toque lo que no debe?` },
      s3: { problema: 'Cada trimestre copias a mano veinte cifras del Excel a la presentación. El trimestre pasado, una se quedó con el valor del anterior y nadie lo vio hasta la reunión.' },
    },
    entregable: { enunciado: `Elige un Excel o una presentación que tu equipo usa cada mes y de la que dependen otros (${d.ejemplos}). Escribe el encargo para actualizarlo con el complemento, con datos ficticios.` },
  });

  // 04-06 · Uso eficiente: la semana de más trabajo y el aviso de límite
  const uso = (f, d) => c(f, {
    apertura: { encargo: [
      `Es la semana ${d.semana}: ${d.entregas}. El <strong>martes</strong> por la tarde Claude te avisa de que te acercas a tu límite semanal.`,
      'Revisas tu lunes: una conversación de cuatro horas en la que lo hiciste todo, con diez conectores activos, el modelo más potente y el esfuerzo al máximo para todo, y unas treinta correcciones del tipo «más corto», «ahora con tabla», «quita la introducción».',
    ] },
    sesiones: {
      s3: { problema: `Te quedan tres días ${d.quedan} y ${d.importante}. Necesitas que el uso te alcance sin trabajar peor.` },
    },
  });

  Object.assign(window.CASOS, {
    'B:04-03': office('B', {
      excel: 'el <strong>Excel de seguimiento presupuestario</strong>', dependen: 'el cuadro de mando de dirección y los informes de dos áreas de negocio', publico: 'el comité de dirección',
      pide: 'un Excel de seguimiento con los datos de noviembre', rompe: 'el cuadro de mando de dirección deja de cargar', corto: 'el Excel de seguimiento',
      word: 'una nota nueva sobre las desviaciones del mes', mes: 'noviembre', ejemplos: 'un seguimiento presupuestario, una previsión, un informe de costes',
    }),
    'C:04-03': office('C', {
      excel: 'el <strong>Excel de ventas por región</strong>', dependen: 'tu modelo de BI y las previsiones de otro departamento', publico: 'el comité comercial',
      pide: 'un Excel de ventas con los datos de noviembre', rompe: 'el modelo de BI deja de actualizarse', corto: 'el Excel de ventas',
      word: 'un informe nuevo de calidad de datos', mes: 'noviembre', ejemplos: 'un Excel que alimenta un modelo de BI, una tabla maestra, un informe de otra área',
    }),
    'D:04-03': office('D', {
      excel: 'el <strong>Excel de seguimiento de automatizaciones</strong> (ejecuciones, errores y horas ahorradas)', dependen: 'el informe de resultados del programa y un flujo que avisa a los responsables', publico: 'dirección de operaciones',
      pide: 'un Excel de seguimiento con los datos de noviembre', rompe: 'el flujo de avisos falla porque no encuentra la tabla', corto: 'el Excel de seguimiento',
      word: 'la especificación de una automatización nueva', mes: 'noviembre', ejemplos: 'una tabla que lee un flujo, un registro de incidencias, un informe de piloto',
    }),
    'E:04-03': office('E', {
      excel: 'el <strong>Excel de control del proyecto</strong> (horas, hitos y facturación) de un cliente', dependen: 'el informe de rentabilidad de tu firma y el resumen que se envía al cliente', publico: 'el comité de seguimiento del cliente',
      pide: 'un Excel de control con los datos de noviembre', rompe: 'el informe de rentabilidad deja de cuadrar', corto: 'el Excel de control',
      word: 'un informe nuevo de hallazgos', mes: 'noviembre', ejemplos: 'un control de proyecto, una plantilla de propuesta, un informe para el cliente',
    }),
    'F:04-03': office('F', {
      excel: 'el <strong>Excel de seguimiento de formación</strong>', dependen: 'el cuadro de mando de formación y el informe de formación obligatoria de prevención', publico: 'dirección',
      pide: 'un Excel de formación con los datos de noviembre', rompe: 'el cuadro de mando deja de cargar', corto: 'el Excel de seguimiento',
      word: 'un informe nuevo de evaluación de un curso', mes: 'noviembre', ejemplos: 'un seguimiento de formación, un catálogo de cursos, un informe de evaluación',
    }),

    'B:04-06': uso('B', { semana: 'del <strong>cierre trimestral</strong>', entregas: 'comentario del cierre, previsión del trimestre siguiente y presentación para el comité', quedan: 'de cierre', importante: 'la previsión, que es lo más importante' }),
    'C:04-06': uso('C', { semana: 'de la <strong>revisión trimestral de ventas</strong>', entregas: 'actualizar el modelo, rehacer tres informes y preparar la presentación para el comité comercial', quedan: 'de revisión', importante: 'la presentación, que es lo más importante' }),
    'D:04-06': uso('D', { semana: 'de la <strong>puesta en marcha</strong> de una automatización', entregas: 'documentación del flujo, pruebas con casos reales y la guía para los usuarios', quedan: 'antes de la puesta en marcha', importante: 'las pruebas, que son lo más importante' }),
    'E:04-06': uso('E', { semana: 'de la <strong>entrega del diagnóstico</strong> a un cliente', entregas: 'análisis de las entrevistas, informe de hallazgos y presentación para su comité', quedan: 'antes de la entrega', importante: 'el informe de hallazgos, que es lo más importante' }),
    'F:04-06': uso('F', { semana: 'del <strong>cierre del plan anual de formación</strong>', entregas: 'informe de evaluación, propuesta de catálogo y presentación para dirección', quedan: 'de cierre', importante: 'la propuesta de catálogo, que es lo más importante' }),
  });
})();
