// Casos por familia de puesto del módulo 01 (js/casos.js). Datos ficticios; sin nombres reales de personas, empresas ni sistemas.
// La familia A (Personas y RR. HH.) es el caso base de cada lección. Cada caso: «pendiente de revisión por una persona del ámbito».
window.CASOS = window.CASOS || {};
Object.assign(window.CASOS, {
  // ---------- 01-05 · Qué hace bien y cómo verificar ----------
  'B:01-05': {
    familia: 'B', revision: 'pendiente',
    apertura: {
      encargo: [
        'Mañana se envía a dirección el <strong>comentario del cierre de octubre</strong>: la explicación de cada desviación frente al presupuesto y, en la primera línea, <strong>el margen del mes</strong>. Lo ha redactado Claude a partir de la exportación del sistema contable (aquí, una ficticia: <em>cierre_2026_10_ficticio.xlsx</em>) y se lee muy bien.',
        'Pero si una desviación está mal explicada, dirección tomará una decisión sobre una causa falsa, y el margen lo citará el comité. No tienes tiempo de revisarlo todo línea a línea. ¿Qué compruebas, y cómo?',
      ],
      preguntas: [{ tipo: 'elegir', p: '¿Por dónde empiezas a revisar?', o: [
        ['Releer todo el comentario con atención', false, 'Cansa, lleva mucho tiempo y no garantiza nada: un error bien redactado pasa desapercibido.'],
        ['El margen y las tres desviaciones mayores, contra la exportación', true, 'Es lo crítico: si fuera falso, tendría consecuencias. Lo demás (tono, orden) se revisa por encima. Lo verás en la sesión 3.'],
        ['Pedirle a Claude que confirme que las cifras cuadran', false, 'Le estás pidiendo que evalúe su propio trabajo sin fuente: tenderá a confirmarlo.'],
      ] }],
    },
    sesiones: {
      s1: { problema: 'El comentario mezcla dos cosas: la redacción (clara, ordenada, con buen tono) y los datos (importes, porcentajes y la causa de cada desviación). Las dos parecen igual de fiables. No lo son: las causas que no salen de tus datos las ha puesto Claude de memoria.' },
      s2: { problema: 'Quieres rehacer el comentario de forma que cada importe salga de la exportación y cada causa, de una nota tuya o de un responsable de presupuesto, y que se pueda comprobar en segundos.' },
      s3: { problema: 'El comentario tiene catorce partidas y una cifra de margen. Revisarlo todo con lupa lleva una tarde. No comprobar nada es un riesgo inaceptable.' },
    },
    entregable: { enunciado: 'Elige un documento que prepares con Claude y que vaya a dirección o a un comité (un comentario de cierre, una previsión, un informe de costes). Diseña su verificación: qué es crítico, cómo se comprueba cada cosa y la petición que lo hace verificable. Datos ficticios.' },
  },
  'C:01-05': {
    familia: 'C', revision: 'pendiente',
    apertura: {
      encargo: [
        'Mañana se publica el <strong>cuadro de mando comercial</strong> con una página de <strong>preguntas frecuentes sobre los indicadores</strong> (cómo se calcula cada uno, de dónde sale, cada cuánto se actualiza) y, en la portada, <strong>las ventas del trimestre</strong>. La página la ha redactado Claude y se lee muy bien.',
        'Pero si una definición está mal, cien personas leerán mal el cuadro, y la cifra de ventas la citará dirección. No tienes tiempo de revisarlo todo línea a línea. ¿Qué compruebas, y cómo?',
      ],
      preguntas: [{ tipo: 'elegir', p: '¿Por dónde empiezas a revisar?', o: [
        ['Releer todas las preguntas frecuentes con atención', false, 'Cansa, lleva mucho tiempo y no garantiza nada: un error bien redactado pasa desapercibido.'],
        ['Cada definición contra el modelo de datos y la cifra de ventas contra la tabla de origen', true, 'Es lo crítico: si fuera falso, tendría consecuencias. Lo demás (tono, orden) se revisa por encima. Lo verás en la sesión 3.'],
        ['Pedirle a Claude que confirme que las definiciones son correctas', false, 'Le estás pidiendo que evalúe su propio trabajo sin fuente: tenderá a confirmarlo.'],
      ] }],
    },
    sesiones: {
      s1: { problema: 'La página mezcla dos cosas: la redacción (clara, ordenada, bien escrita) y los datos (fórmulas, filtros, fechas de corte). Las dos parecen igual de fiables. No lo son: una definición «estándar» de un indicador puede no ser la de tu empresa.' },
      s2: { problema: 'Quieres rehacer la página de forma que cada definición salga de la documentación del modelo de datos y se pueda comprobar en segundos.' },
      s3: { problema: 'La página tiene doce indicadores y la portada, una cifra. Revisarlo todo con lupa lleva una tarde. No comprobar nada es un riesgo inaceptable.' },
    },
    entregable: { enunciado: 'Elige un documento que prepares con Claude y que lean otras áreas o dirección (las definiciones de un cuadro de mando, un informe de ventas, una nota de calidad del dato). Diseña su verificación: qué es crítico, cómo se comprueba cada cosa y la petición que lo hace verificable. Datos ficticios.' },
  },
  'D:01-05': {
    familia: 'D', revision: 'pendiente',
    apertura: {
      encargo: [
        'Mañana se abre a toda la oficina un <strong>asistente que responde dudas sobre el proceso de compras</strong> (quién aprueba, qué límites hay, qué documentos hacen falta) y, en el anuncio, <strong>las horas ahorradas en el piloto</strong>. Las respuestas modelo y el anuncio los ha preparado Claude y se leen muy bien.',
        'Pero si un límite de aprobación está mal, decenas de pedidos se tramitarán mal, y la cifra de horas la citará dirección para decidir si se amplía. No tienes tiempo de revisarlo todo línea a línea. ¿Qué compruebas, y cómo?',
      ],
      preguntas: [{ tipo: 'elegir', p: '¿Por dónde empiezas a revisar?', o: [
        ['Releer todas las respuestas modelo con atención', false, 'Cansa, lleva mucho tiempo y no garantiza nada: un error bien redactado pasa desapercibido.'],
        ['Los límites y aprobadores contra la política de compras, y las horas contra el registro del piloto', true, 'Es lo crítico: si fuera falso, tendría consecuencias. Lo demás (tono, orden) se revisa por encima. Lo verás en la sesión 3.'],
        ['Pedirle al asistente que confirme que sus respuestas son correctas', false, 'Le estás pidiendo que evalúe su propio trabajo sin fuente: tenderá a confirmarlo.'],
      ] }],
    },
    sesiones: {
      s1: { problema: 'Las respuestas modelo mezclan dos cosas: la redacción (clara, amable, bien ordenada) y los datos (importes límite, aprobadores, plazos). Las dos parecen igual de fiables. No lo son.' },
      s2: { problema: 'Quieres rehacer las respuestas de forma que cada límite y cada aprobador salga de la política de compras y se pueda comprobar en segundos.' },
      s3: { problema: 'Hay veinte respuestas modelo y una cifra de horas ahorradas. Revisarlo todo con lupa lleva una tarde. No comprobar nada es un riesgo inaceptable.' },
    },
    entregable: { enunciado: 'Elige algo que prepares con Claude y que vaya a usar mucha gente (las respuestas de un asistente, la guía de un proceso automatizado, el informe de un piloto). Diseña su verificación: qué es crítico, cómo se comprueba cada cosa y la petición que lo hace verificable. Datos ficticios.' },
  },
  'E:01-05': {
    familia: 'E', revision: 'pendiente',
    apertura: {
      encargo: [
        'Mañana se entrega al cliente el <strong>informe de diagnóstico</strong>: los hallazgos de las entrevistas, las buenas prácticas del sector con las que se comparan y, en el resumen ejecutivo, <strong>el ahorro potencial estimado</strong>. Lo ha redactado Claude y se lee muy bien.',
        'Pero si un hallazgo no está en las entrevistas o una «buena práctica» no existe, el cliente lo detectará y perderéis credibilidad; la cifra de ahorro la citará su comité. No tienes tiempo de revisarlo todo línea a línea. ¿Qué compruebas, y cómo?',
      ],
      preguntas: [{ tipo: 'elegir', p: '¿Por dónde empiezas a revisar?', o: [
        ['Releer todo el informe con atención', false, 'Cansa, lleva mucho tiempo y no garantiza nada: un error bien redactado pasa desapercibido.'],
        ['Cada hallazgo contra las notas de las entrevistas y la cifra de ahorro contra tu hoja de cálculo', true, 'Es lo crítico: si fuera falso, tendría consecuencias. Lo demás (tono, orden) se revisa por encima. Lo verás en la sesión 3.'],
        ['Pedirle a Claude que confirme que el informe es riguroso', false, 'Le estás pidiendo que evalúe su propio trabajo sin fuente: tenderá a confirmarlo.'],
      ] }],
    },
    sesiones: {
      s1: { problema: 'El informe mezcla dos cosas: la redacción (clara, ordenada, con tono de consultora) y los datos (hallazgos, citas de entrevistas, referencias del sector, cifras). Las dos parecen igual de fiables. No lo son: las referencias del sector las ha puesto Claude de memoria.' },
      s2: { problema: 'Quieres rehacer el informe de forma que cada hallazgo salga de una entrevista concreta y se pueda comprobar en segundos.' },
      s3: { problema: 'El informe tiene doce hallazgos y una cifra de ahorro. Revisarlo todo con lupa lleva una tarde. No comprobar nada es un riesgo inaceptable.' },
    },
    entregable: { enunciado: 'Elige un documento que prepares con Claude y que vaya a un cliente o a un comité (un diagnóstico, una propuesta, un caso de negocio). Diseña su verificación: qué es crítico, cómo se comprueba cada cosa y la petición que lo hace verificable. Datos ficticios.' },
  },
  'F:01-05': {
    familia: 'F', revision: 'pendiente',
    apertura: {
      encargo: [
        'Mañana se envía a los participantes la <strong>guía del programa de formación de mandos</strong> (requisitos, calendario, cómo se obtiene el certificado) y, en el informe para dirección, <strong>la tasa de finalización de la edición anterior</strong>. Los ha preparado Claude y se leen muy bien.',
        'Pero si un requisito del certificado está mal, cincuenta personas no lo obtendrán, y la tasa de finalización la citará dirección para decidir si se repite. No tienes tiempo de revisarlo todo línea a línea. ¿Qué compruebas, y cómo?',
      ],
      preguntas: [{ tipo: 'elegir', p: '¿Por dónde empiezas a revisar?', o: [
        ['Releer toda la guía con atención', false, 'Cansa, lleva mucho tiempo y no garantiza nada: un error bien redactado pasa desapercibido.'],
        ['Los requisitos y fechas contra la ficha del programa, y la tasa contra la exportación de la plataforma de formación', true, 'Es lo crítico: si fuera falso, tendría consecuencias. Lo demás (tono, orden) se revisa por encima. Lo verás en la sesión 3.'],
        ['Pedirle a Claude que confirme que la guía está bien', false, 'Le estás pidiendo que evalúe su propio trabajo sin fuente: tenderá a confirmarlo.'],
      ] }],
    },
    sesiones: {
      s1: { problema: 'La guía mezcla dos cosas: la redacción (clara, motivadora, bien ordenada) y los datos (horas mínimas de asistencia, fechas, requisitos del certificado). Las dos parecen igual de fiables. No lo son.' },
      s2: { problema: 'Quieres rehacer la guía de forma que cada requisito salga de la ficha del programa y se pueda comprobar en segundos.' },
      s3: { problema: 'La guía tiene doce apartados y el informe, una cifra. Revisarlo todo con lupa lleva una tarde. No comprobar nada es un riesgo inaceptable.' },
    },
    entregable: { enunciado: 'Elige un documento que prepares con Claude y que vaya a los participantes o a dirección (una guía de curso, un informe de evaluación, un comunicado con cifras). Diseña su verificación: qué es crítico, cómo se comprueba cada cosa y la petición que lo hace verificable. Datos ficticios.' },
  },
});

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
  // 01-02: 2.000 textos cortos para clasificar por la API (mismo volumen que el caso base: el cálculo de la lección sigue valiendo)
  const tokens = (f, d) => c(f, {
    apertura: {
      encargo: [
        `${d.que} Quieres clasificarlos ${d.como} con Claude, a través de la API, para ${d.destino}. Antes de dar el visto bueno, Informática te pregunta dos cosas: <strong>¿cabe?</strong> y <strong>¿cuánto va a costar?</strong>`,
        'Para responder con criterio necesitas tres conceptos: el token, la ventana de contexto y el precio por token. Al final de la lección harás el cálculo tú.',
      ],
      preguntas: [{ tipo: 'elegir', p: `A ojo, ¿cuánto crees que costaría clasificar los 2.000 ${d.items} con un modelo intermedio?`, o: [
        ['Unos pocos dólares', true, `Con ${d.items} cortos y respuestas cortas, son en torno a un millón de tokens: con Sonnet 5.5, menos de 3 $. Lo calcularás en la sesión 3.`],
        ['Unos cientos de dólares', false, 'Es un error de intuición habitual: se piensa en «documentos» y no en tokens. Lo comprobarás con el cálculo.'],
        ['Miles de dólares', false, 'Muy por encima: el volumen de tokens de esta tarea es pequeño.'],
      ] }],
    },
    sesiones: {
      s1: { problema: `Para saber si los 2.000 ${d.items} caben y cuánto cuestan, no sirve contar páginas ni archivos. Hay que contar en la unidad con la que Claude trabaja.` },
      s2: { problema: `Tu idea inicial era pegar los 2.000 ${d.items} en una sola conversación y pedir la clasificación de todos de golpe. ¿Cabe? ¿Y conviene?` },
      s3: { problema: `Informática necesita una cifra: ¿cuánto cuesta clasificar los 2.000 ${d.items}? ¿Y si se repite ${d.repite}?` },
    },
    entregable: { enunciado: `Elige una tarea de tu área que se repite y que podría hacerse con la API (${d.ejemplos}). Haz su ficha de coste con datos ficticios realistas y la recomendación de modelo.` },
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

    'B:01-02': tokens('B', {
      que: 'El trimestre ha dejado <strong>2.000 notas de gasto</strong> con su concepto escrito a mano por cada persona («cena cliente», «taxi aeropuerto»…).',
      como: 'por tipo de gasto y si cumplen la política', destino: 'cargarlas en tu hoja de control', items: 'conceptos',
      repite: 'cada trimestre', ejemplos: 'clasificar facturas, revisar notas de gasto, resumir contratos de proveedores',
    }),
    'C:01-02': tokens('C', {
      que: 'La encuesta de satisfacción de clientes ha recogido <strong>2.000 comentarios abiertos</strong>.',
      como: 'por tema y tono', destino: 'cargarlos en tu herramienta de BI', items: 'comentarios',
      repite: 'cada mes', ejemplos: 'clasificar comentarios, etiquetar productos, normalizar descripciones',
    }),
    'D:01-02': tokens('D', {
      que: 'El buzón de soporte interno ha recibido <strong>2.000 solicitudes</strong> este trimestre.',
      como: 'por tipo y urgencia', destino: 'que un flujo las envíe a la persona adecuada', items: 'solicitudes',
      repite: 'cada semana, de forma automática', ejemplos: 'clasificar solicitudes, extraer datos de formularios, resumir tiques',
    }),
    'E:01-02': tokens('E', {
      que: 'El cliente te ha pasado <strong>2.000 respuestas abiertas</strong> de su encuesta a empleados.',
      como: 'por tema y tono', destino: 'presentarlas en el diagnóstico', items: 'respuestas',
      repite: 'en cada cliente con un diagnóstico parecido', ejemplos: 'clasificar respuestas de encuestas, resumir entrevistas, etiquetar documentos de un cliente',
    }),
    'F:01-02': tokens('F', {
      que: 'Las encuestas de los cursos del año han recogido <strong>2.000 comentarios abiertos</strong>.',
      como: 'por tema y tono', destino: 'cargarlos en el informe anual de formación', items: 'comentarios',
      repite: 'después de cada edición', ejemplos: 'clasificar comentarios de cursos, resumir evaluaciones, etiquetar fichas de cursos',
    }),
  });
})();
