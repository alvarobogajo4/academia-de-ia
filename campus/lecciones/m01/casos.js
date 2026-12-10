// Casos por familia de puesto del módulo 01 (js/casos.js). Datos ficticios; sin nombres reales de personas, empresas ni sistemas.
// La familia A (Personas y RR. HH.) es el caso base de cada lección. Cada caso: «pendiente de revisión por una persona del ámbito».
window.CASOS = window.CASOS || {};
// 01-02 (Tokens) y 01-05 (Fiabilidad): temas v9 desde el 2026-12-10, ya mezclan sectores; sin casos por familia.

// ---------- 01-00 · La brújula y 01-02 · Tokens (añadidos el 2026-11-29) ----------
(function () {
  const c = (f, o) => ({ familia: f, revision: 'pendiente', ...o });
  // 01-00: tres peticiones (un texto, unir doce archivos, algo que se repita solo). La pregunta es siempre la de la petición 2.
  const brujula = (f, d) => c(f, {
    apertura: {
      encargo: [
        'Lunes, 9:00. Tu responsable te deja tres peticiones antes de entrar a una reunión:',
        `<strong>1.</strong> ${d.p1} <strong>2.</strong> ${d.p2} <strong>3.</strong> ${d.p3}`,
        'Las tres se pueden hacer con Claude. Pero no en el mismo sitio, ni pidiéndolas igual. Esta lección es la brújula de todo el máster: antes de escribir un prompt, saber dónde estás y en qué momento.',
      ],
      preguntas: [{ tipo: 'elegir', p: `¿Cómo pedirías la petición 2, la de ${d.corto2}?`, o: [
        ['Como una pregunta: «únemelos en un Excel», y ya veré qué sale', false, 'Claude lo hará (en la misma conversación pasa a trabajar con archivos), pero sin saber cuándo está terminado ni qué no debe tocar: no podrás comprobar el resultado.'],
        ['Como un encargo a un agente: Claude trabajando con copias de los archivos, con criterio de terminado y plan antes de actuar', true, 'Hay que crear un archivo a partir de otros doce, en varios pasos: es trabajo de agente, en la conversación de Claude o en Claude Code. Lo verás en las sesiones 1 y 3.'],
        ['En un flujo automático de Power Automate', false, 'Se hace una vez: montar un flujo para algo que no se repite es más caro que hacerlo.'],
      ] }],
    },
    sesiones: {
      s1: { problema: `Las tres peticiones de tu responsable parecen iguales: «hazme esto con Claude». Pero una pide un texto, otra pide crear un archivo a partir de doce y la tercera pide algo que se repita solo, ${d.cadencia}, sin ti.` },
      s2: { problema: `${d.texto} ya está hecho, pero quieres que el segundo párrafo sea más corto. Tu primer impulso es pegar otra vez todo el contexto «para que lo tenga claro». O, al revés, escribir solo «mejóralo».` },
      s3: { problema: `Le das a Claude acceso a la carpeta y escribes: «Mira la carpeta de ${d.carpeta} y a ver qué puedes hacer». El agente hace algo: crea un Excel, quizá renombra archivos… y no sabes si ${d.cuadra} ni si ha tocado los originales.` },
    },
    taller: { intro: `Primero, la tercera petición de tu responsable, la de ${d.corto3}, para pensarla sin ayuda. Después, tus casos reales.` },
  });
  Object.assign(window.CASOS, {
    'B:01-00': brujula('B', {
      p1: 'Un texto para el boletín interno sobre la nueva política de gastos de viaje.',
      p2: 'Unir en un Excel los doce extractos mensuales de gastos exportados del sistema contable, con una pestaña por mes y el total por centro de coste.',
      p3: 'Que, a partir de ahora, cada factura de proveedor que llegue al buzón de cuentas a pagar se clasifique sola y vaya a la persona que la aprueba.',
      corto2: 'unir los doce extractos', corto3: 'las facturas del buzón', cadencia: 'con cada factura que llegue', texto: 'El texto del boletín',
      carpeta: 'extractos', cuadra: 'el total cuadra con la contabilidad',
    }),
    'C:01-00': brujula('C', {
      p1: 'Un texto para la intranet que explique los indicadores nuevos del cuadro de mando comercial.',
      p2: 'Unir en un Excel los doce archivos mensuales de ventas exportados del sistema de clientes, con una pestaña por mes y el total por región.',
      p3: 'Que, a partir de ahora, cada petición de datos que llegue al buzón del equipo se clasifique sola y vaya a la persona que la atiende.',
      corto2: 'unir los doce archivos de ventas', corto3: 'las peticiones de datos', cadencia: 'cada día', texto: 'El texto de la intranet',
      carpeta: 'ventas', cuadra: 'el total cuadra con el cuadro de mando',
    }),
    'D:01-00': brujula('D', {
      p1: 'Un texto para el canal del equipo que anuncie la nueva solicitud de compras por formulario.',
      p2: 'Unir en un Excel los doce registros mensuales de solicitudes de compra exportados del sistema, con una pestaña por mes y el tiempo medio de aprobación por sede.',
      p3: 'Que, a partir de ahora, cada solicitud que llegue al buzón de compras se clasifique sola y vaya a la persona que la aprueba.',
      corto2: 'unir los doce registros', corto3: 'las solicitudes del buzón', cadencia: 'con cada solicitud que llegue', texto: 'El anuncio',
      carpeta: 'solicitudes', cuadra: 'los tiempos están bien calculados',
    }),
    'E:01-00': brujula('E', {
      p1: 'Un texto para la propuesta de un cliente que presente vuestra forma de trabajar.',
      p2: 'Unir en un Excel las doce hojas de horas mensuales del proyecto, con una pestaña por mes y el total por consultor y fase.',
      p3: 'Que, a partir de ahora, cada petición que el cliente envíe al buzón del proyecto se clasifique sola y vaya a la persona responsable.',
      corto2: 'unir las doce hojas de horas', corto3: 'el buzón del proyecto', cadencia: 'con cada petición que llegue', texto: 'El texto de la propuesta',
      carpeta: 'horas', cuadra: 'el total cuadra con lo facturado',
    }),
    'F:01-00': brujula('F', {
      p1: 'Un texto para el boletín interno sobre el nuevo plan de formación.',
      p2: 'Unir en un Excel los doce informes mensuales de asistencia exportados de la plataforma de formación, con una pestaña por mes y el total de horas por departamento.',
      p3: 'Que, a partir de ahora, cada inscripción o duda que llegue al buzón de formación se clasifique sola y vaya a la persona que la gestiona.',
      corto2: 'unir los doce informes de asistencia', corto3: 'el buzón de formación', cadencia: 'cada día', texto: 'El texto del boletín',
      carpeta: 'asistencia', cuadra: 'el total de horas cuadra',
    }),

  });
})();
