// Lección 09.7 · Gobierno y caso completo — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: el flujo de certificados lleva tres meses funcionando y te vas de vacaciones (cifras ficticias).
// Lección de método: integra 09.1-09.6 con el caso de negocio (08.3) y el mantenimiento (07.4).
// Fuentes: Microsoft Learn · Overview of cloud flows; NIST · AI Risk Management Framework (verificada el 2026-11-29: de uso
// voluntario; la versión 1.0 está en revisión dentro del plan de acción de IA de la Casa Blanca).
window.LECCIONES_V5['09-07'] = {
  id: '09-07', modulo: '09', orden: 7, formato: 7,
  titulo: 'Gobierno y caso completo',
  subtitulo: 'Que tus automatizaciones sobrevivan a tu ausencia, y cómo contar el caso para tu currículum',
  minutos: 26, minPractica: 45, dominios: ['D1', 'D5'],
  aprender: [
    ['Gobernar lo automatizado', 'Inventario, responsable, conexiones, registros y documentación.'],
    ['Evitar la dependencia de una persona', 'Copropietarios y cuentas de servicio en lugar de tu cuenta personal.'],
    ['Convertirlo en un caso', 'Proceso, decisiones, controles y resultados medidos.'],
  ],

  apertura: {
    encargo: [
      'El <strong>flujo de certificados</strong> lleva tres meses funcionando: de 15 a 4 minutos por solicitud y el 92 % de los certificados aprobados sin cambios (cifras ficticias). Ahora tienes tres flujos más, todos creados con tu cuenta. Te vas dos semanas de vacaciones.',
      'El segundo día, un conector caduca y el flujo de certificados deja de funcionar. Nadie en el equipo sabe qué hace ni dónde mirar.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué faltaba para que esto no pasara?',
        o: [
          ['Que el flujo fuera más robusto técnicamente', false, 'Los conectores caducan y los flujos fallan: lo que falta es quién se entera y quién sabe arreglarlo.'],
          ['Gobierno: responsable y suplente, conexiones que no dependan de ti, avisos de error y documentación', true, 'Una automatización está terminada cuando funciona sin ti. Sesiones 1 y 2.'],
          ['No irse de vacaciones', false, 'Un sistema que depende de que una persona no se vaya es un riesgo para la empresa.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Gobernar', minutos: 9,
      recuerda: { h: 'terminado',
        p: "Los flujos funcionan, pero todos dependen de ti. Según 01.0, ¿qué falta para darlos por terminados?",
        r: "Un criterio de terminado escrito. Y para un proceso, terminado incluye que funcione sin ti: responsable, suplente y documentación." },
      titulo: 'Que funcione sin ti',
      pregunta: '¿Qué necesita una automatización para sobrevivir a tu ausencia?',
      problema: 'Cuatro flujos, todos con tu cuenta, ninguno documentado y los avisos de error llegan a tu correo.',
      idea: [
        'Una automatización que solo entiende quien la hizo es un riesgo para la empresa. Si el flujo y sus conexiones dependen de <strong>tu cuenta</strong>, el día que cambies de puesto o de empresa dejará de funcionar o quedará sin dueño.',
        'Gobernar es lo contrario: un <strong>inventario</strong> de automatizaciones; un <strong>responsable y un suplente</strong> por cada una; conexiones con <strong>cuentas de servicio</strong> o copropietarios, según la política de TI; <strong>avisos de error</strong> a un buzón del equipo; <strong>registros</strong> que alguien revisa; y <strong>documentación</strong> de una página que permita mantenerla.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las piezas del gobierno', items: [
        ['Inventario', 'Cada flujo con proceso, datos y fecha de revisión.', 'Saber qué hay'],
        ['Responsable y suplente', 'Dos personas que saben qué hace.', 'Que no dependa de una'],
        ['Cuentas de servicio', 'Conexiones que no son de una persona.', 'Que no caiga si te vas'],
        ['Avisos y documentación', 'Errores a un buzón del equipo y una página por flujo.', 'Que alguien se entere y sepa actuar'],
      ] },
      porDentro: [
        'En organizaciones con Power Platform gestionado, los flujos se construyen en un entorno de desarrollo y se pasan a producción. Pregunta a TI cómo trabajan: los entornos y las cuentas de servicio forman parte del gobierno.',
        'El inventario también protege a la empresa ante una auditoría o una reclamación: sabe qué automatizaciones tratan datos de personas, quién responde de cada una y cuándo se revisaron.',
      ],
      dilo: {
        termino: 'Gobierno de la automatización', en: 'automation governance',
        define: 'Conjunto de responsables, inventario, controles, registros y revisiones que hacen que las automatizaciones de una organización sean seguras, mantenibles y no dependan de una sola persona.',
        equipo: 'Cada flujo tiene responsable, suplente, documentación y avisos al equipo.',
        tecnico: 'Inventario de flujos, cuentas de servicio, entornos dev/prod, alertas de fallo a buzón compartido y revisión periódica.',
        direccion: 'Las automatizaciones siguen funcionando aunque cambie el equipo, y sabemos quién responde de cada una.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué pieza del gobierno resuelve cada problema?',
          cajas: ['Responsable y suplente', 'Cuenta de servicio', 'Avisos al equipo', 'Documentación'],
          items: [
            ['Nadie más sabe qué hace el flujo', 0, 'Dos personas que lo conocen.'],
            ['El flujo deja de funcionar cuando cambias de puesto', 1, 'Conexiones que no son de una persona.'],
            ['Falla y nadie se entera durante días', 2, 'Errores a un buzón del equipo.'],
            ['El suplente no sabe qué hacer cuando falla', 3, 'Una página con qué hace y qué hacer si falla.'],
          ] },
      ],
      llevate: 'Inventario, responsable y suplente, cuentas de servicio, avisos al equipo, registros revisados y una página por flujo. Si depende de ti, no está terminado.',
    },
    {
      id: 's2', corto: 'Revisar', minutos: 8,
      recuerda: { h: 'verificar',
        p: "No sabes si el flujo va mejor o peor que el mes pasado. Según 01.5, ¿qué necesitas?",
        r: "Cifras comprobadas, no impresiones: fallos, tiempo, correcciones y coste, medidos igual cada mes." },
      titulo: 'Revisar cada mes',
      pregunta: '¿Cómo sé que una automatización sigue aportando?',
      problema: 'El flujo funciona, pero no sabes si el porcentaje de certificados corregidos ha subido ni cuánto cuestan los créditos de IA este mes.',
      idea: [
        'Una revisión mensual corta con cuatro cifras: <strong>ejecuciones fallidas</strong>, <strong>tiempo por caso</strong>, <strong>porcentaje aprobado sin cambios</strong> y <strong>coste</strong> (créditos de IA y licencias). Si una empeora, algo ha cambiado: las solicitudes, la plantilla, el modelo o un conector.',
        'La revisión también decide cuándo <strong>retirar</strong> una automatización: si ya no aporta, si el proceso cambió o si el modelo que usa se retira (lección 07.4). Una automatización abandonada con datos dentro es un riesgo, no un ahorro.',
      ],
      porDentro: [
        'El registro de cada caso que diseñaste en la lección 09.3 es lo que hace posible esta revisión: sin él, solo tendrías impresiones.',
        'Si tu empresa quiere un marco de referencia, el AI Risk Management Framework del NIST es de uso voluntario y organiza el trabajo en gobernar, situar el contexto, medir y gestionar. Está en revisión: consulta la versión vigente antes de citarlo.',
      ],
      dilo: {
        termino: 'Seguimiento en producción', en: 'production monitoring',
        define: 'Revisión periódica de indicadores de un sistema en uso real (fallos, tiempos, calidad, coste) para detectar degradaciones y decidir si mejorarlo, mantenerlo o retirarlo.',
        equipo: 'Cada mes miramos cuatro cifras del flujo; si una empeora, lo revisamos.',
        tecnico: 'KPIs mensuales: tasa de fallo, tiempo de ciclo, tasa de aprobación sin cambios y coste de inferencia.',
        direccion: 'Sabemos cada mes si la automatización sigue aportando y cuánto cuesta.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El porcentaje de certificados aprobados sin cambios baja del 92 % al 70 %. ¿Qué haces?',
          o: [
            ['Nada: sigue ahorrando tiempo', false, 'Más correcciones significa más trabajo y más riesgo de error: algo ha cambiado.'],
            ['Revisar qué ha cambiado (solicitudes, plantilla, modelo o conector) con el registro de casos', true, 'La cifra es la alarma; el registro, la pista.'],
            ['Desactivar la aprobación humana para ganar tiempo', false, 'Justo cuando la calidad baja, la aprobación es lo que evita errores.'],
          ] },
      ],
      llevate: 'Cada mes: fallos, tiempo por caso, porcentaje sin cambios y coste. Si una cifra empeora, algo cambió; si ya no aporta, se retira.',
    },
    {
      id: 's3', corto: 'El caso', minutos: 9,
      titulo: 'Convertirlo en tu caso profesional',
      pregunta: '¿Cómo cuento lo que he hecho para mi carrera?',
      problema: 'En tu perfil pone «Manejo de Power Automate». Lo pone también la mitad de los perfiles de tu sector.',
      idea: [
        'Aquí está tu diferencial. Alguien que sabe usar Power Automate hay mucha gente; alguien que <strong>mapea el proceso, une flujo e IA con aprobación humana, respeta seguridad y legalidad, mide el resultado y deja el sistema gobernado</strong>, mucha menos. Ese recorrido completo, contado como caso, es lo que te permite presentarte como especialista en automatización de procesos con IA.',
        'Se cuenta con la plantilla de la lección 08.5: problema, decisiones, controles y <strong>resultados con cifras</strong>. Y fuera de la empresa (LinkedIn, entrevistas) se cuentan el proceso, las decisiones y las cifras, <strong>nunca datos, capturas, nombres de sistemas internos ni detalles de seguridad</strong>.',
      ],
      visual: { tipo: 'tabla', titulo: 'Caso completo: certificados de empresa (cifras ficticias)', ancho: 660, cab: ['Pieza', 'Qué se hizo', 'Lección'], filas: [
        ['Mapa y medición', '60 solicitudes al mes, 15 min de media; prioridad 8 frente a 5 y −1', '09.1'],
        ['Diseño y seguridad', 'Flujo + prompt con JSON + validación + aprobación; conectores aprobados y datos mínimos', '09.2 a 09.4'],
        ['Legalidad y resultado', 'Administrativa (verde); de 15 a 4 min por solicitud y 92 % aprobados sin cambios', '09.6 y 08.3'],
        ['Gobierno', 'Inventario, responsable y suplente, cuenta de servicio, documentación y revisión mensual', '09.7'],
      ] },
      porDentro: [
        'Las cifras son lo que convierte una afirmación en un caso: «automaticé un proceso» no dice nada; «de 15 a 4 minutos por solicitud, con aprobación humana y gobierno documentado» dice qué sabes hacer.',
        'El hito P2 de Mi plan es exactamente esta lección hecha realidad: un proceso automatizado con IA, gobernado y medido. Será la pieza central de tu perfil.',
      ],
      dilo: {
        termino: 'Caso de éxito', en: 'case study',
        define: 'Relato estructurado de un problema real, las decisiones tomadas, los controles aplicados y los resultados medidos, que demuestra una competencia mejor que una lista de herramientas.',
        equipo: 'Contamos el proyecto con sus cifras y sus decisiones, no con el nombre de la herramienta.',
        tecnico: 'Problema, arquitectura, controles (aprobación, validación, DLP), métricas antes y después y gobierno.',
        direccion: 'Un proceso de 15 h al mes pasó a menos de 4, con control humano y sin riesgos añadidos.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de este caso para LinkedIn no debería publicarse?',
          lineas: [
            'Automaticé las solicitudes de certificados de empresa con Power Automate e IA.',
            'De 15 a 4 minutos por solicitud, con aprobación humana en cada certificado.',
            'Diseño con datos mínimos, conectores aprobados y gobierno documentado.',
            'Captura del flujo con los nombres de los conectores internos y un certificado de ejemplo real.',
            'Revisión mensual de calidad: 92 % aprobados sin cambios.',
          ],
          fallo: 3, porque: 'Una captura con conectores internos y un certificado real expone datos y detalles de seguridad de la empresa.',
          arreglo: 'Un esquema del flujo hecho por ti, sin nombres internos, y ningún documento real.' },
      ],
      llevate: 'Tu diferencial es el recorrido completo con cifras. Fuera de la empresa: proceso, decisiones y resultados; nunca datos, capturas ni detalles de seguridad.',
    },
  ],

  taller: {
    intro: 'Primero, una línea de CV para reescribir. Después, el inventario y la ficha de tus flujos.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta línea de CV.',
        original: 'Manejo avanzado de Power Automate e IA.',
        modelo: 'Automaticé las solicitudes de certificados de empresa con Power Automate e IA: de 15 a 4 minutos por solicitud (60 al mes), con validación de la salida, aprobación humana de cada documento, conectores aprobados por TI y gobierno documentado (responsable, suplente y revisión mensual).',
        mira: [
          'Un proceso concreto en lugar de una herramienta.',
          'Cifras de antes y después y el volumen.',
          'Los controles: validación, aprobación y TI.',
          'El gobierno, que es lo que casi nadie cuenta.',
        ] },
    ],
  },

  practica: [
    ['Inventario', 'Crea el inventario de tus flujos actuales con la plantilla.', 15],
    ['Documenta uno', 'Escribe la ficha de una página de tu flujo principal.', 15],
    ['Escribe el caso', 'Redacta el caso de tu automatización con IA (P2 de tu plan) en media página, con cifras.', 15],
  ],
  entregable: {
    titulo: 'El gobierno y el caso de tu automatización',
    enunciado: 'Para una automatización tuya (real o la de este módulo, con cifras ficticias), prepara su gobierno y su caso profesional. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La ficha de una página: qué hace, responsable y suplente, conexiones, datos, cómo se prueba y qué hacer si falla.',
      'Las cuatro cifras de la revisión mensual y cuándo se retiraría.',
      'El caso en media página y la línea de CV, sin datos de la empresa.',
    ],
    rubrica: [
      ['Gobierno', 'Depende de tu cuenta y de ti.', 'Responsable, suplente, cuentas de servicio y avisos al equipo.', 'Y documentación con la que el suplente puede actuar solo.'],
      ['Revisión', 'Sin cifras.', 'Fallos, tiempo, calidad y coste cada mes.', 'Y un criterio claro para retirarla.'],
      ['Caso', 'Herramientas sin resultados.', 'Problema, decisiones, controles y cifras.', 'Y nada que exponga datos o seguridad de la empresa.'],
    ],
    revisar: 'Actúa como responsable de un centro de automatización y, a la vez, como reclutador de perfiles de automatización con IA. Evalúa mi gobierno y mi caso con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<automatizacion>\n[pega aquí la ficha, la revisión mensual, el caso y la línea de CV]\n</automatizacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pregunta me harías en una entrevista sobre este caso.',
  },

  errores: [
    ['Flujos ligados a tu cuenta personal.', 'Copropietario o cuenta de servicio.'],
    ['Sin documentación ni suplente.', 'Una página por flujo y un suplente.'],
    ['Sin revisión periódica.', 'Cuatro cifras cada mes.'],
    ['Contar herramientas en el CV.', 'Contar resultados y decisiones, sin datos de la empresa.'],
  ],
  esencial: {
    resumen: [
      'Gobierno: inventario, responsable y suplente, conexiones sin depender de ti, avisos al equipo, registros y documentación.',
      'Revisión mensual: fallos, tiempo por caso, porcentaje sin cambios y coste; retirar lo que ya no aporta.',
      'Diferencial: mapa → diseño con IA y aprobación → seguridad y legalidad → cifras → gobierno.',
      'En el CV: resultados y decisiones, nunca datos de la empresa.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['El flujo usa conexiones de tu cuenta', 'Copropietario o cuenta de servicio (según TI).'],
      ['Nadie más sabe qué hace', 'Documentación de una página y suplente.'],
      ['Falla y nadie se entera', 'Avisos de error a un buzón del equipo.'],
      ['No sabes si sigue aportando', 'Revisión mensual de cifras.'],
      ['Quieres contarlo en una entrevista', 'Caso con cifras, sin datos de la empresa.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de una automatización', uso: 'Documentación de una página por flujo.',
        texto: 'Nombre: [flujo] · Proceso: [proceso] · Responsable: [persona] · Suplente: [persona]\nQué hace: [en tres líneas]\nDisparador: [...] · Conectores: [...] · IA: [vía y modelo]\nDatos que trata: [...] · Aprobación humana: [dónde]\nCómo se prueba: [casos de prueba]\nSi falla: [qué hacer, a quién avisar]\nMétricas: [tiempo por caso, % aprobados sin cambios, fallos/mes, coste]\nÚltima revisión: [fecha]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Línea de CV de automatización', uso: 'Para LinkedIn y CV.',
        texto: 'Automaticé [proceso] con [Power Automate + IA]: [cifra antes] → [cifra después], con [aprobación humana / controles de seguridad] y [gobierno: documentación, responsable].' },
    ],
  },
  repaso: [
    ['¿Qué pasa con un flujo que depende de tu cuenta cuando te vas?', 'Puede dejar de funcionar o quedarse sin dueño; por eso se usan copropietarios o cuentas de servicio.'],
    ['¿Qué incluye el gobierno de una automatización?', 'Inventario, responsable y suplente, conexiones sin dependencia personal, avisos al equipo, registros revisados y documentación.'],
    ['¿Qué cuatro cifras revisas cada mes?', 'Ejecuciones fallidas, tiempo por caso, porcentaje aprobado sin cambios y coste.'],
    ['¿Cómo se cuenta una automatización en el CV?', 'Con el resultado medido, los controles y las decisiones, sin datos de la empresa.'],
  ],
  masAlla: [
    ['Un marco reconocido: NIST AI RMF', 'El AI Risk Management Framework del NIST es de uso voluntario y organiza el trabajo en cuatro funciones: gobernar, situar el contexto, medir y gestionar. Su versión 1.0 está en revisión: consulta la vigente antes de citarlo.'],
    ['Entornos', 'En organizaciones con Power Platform gestionado, los flujos se construyen en un entorno de desarrollo y se pasan a producción. Pregunta a TI cómo trabajan; es parte del gobierno.'],
  ],
  glosario: [
    ['Cuenta de servicio', 'Cuenta técnica (no de una persona) para ejecutar automatizaciones.'],
    ['Inventario de automatizaciones', 'Lista de flujos con su responsable, datos y revisión.'],
    ['Seguimiento en producción', 'Revisión periódica de las cifras de un sistema en uso real.'],
    ['Caso de éxito', 'Relato de problema, decisiones, controles y resultados medidos.'],
  ],
  fuentes: [
    ['Microsoft Learn · Overview of cloud flows', 'https://learn.microsoft.com/en-us/power-automate/overview-cloud'],
    ['NIST · AI Risk Management Framework', 'https://www.nist.gov/itl/ai-risk-management-framework'],
  ],
};
