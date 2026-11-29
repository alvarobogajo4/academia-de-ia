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
