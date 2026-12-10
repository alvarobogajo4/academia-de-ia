// Lección 11.7 · Seguridad y costes de una app — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: la revisión final antes de abrir la app de vacaciones y permisos a 40 personas (datos ficticios).
// Integra 11.1-11.6 y 09.4-09.5. Fuentes verificadas el 2026-11-29: Supabase · API keys y Row Level Security, Stripe ·
// Integration security guide y OWASP · Cross Site Scripting Prevention Cheat Sheet.
window.LECCIONES_V5['11-06'] = {
  id: '11-06', modulo: '11', orden: 7, formato: 7,
  titulo: 'Seguridad y costes de una app',
  subtitulo: 'La lista que revisas antes de dar por buena cualquier app, propia o de un proveedor',
  minutos: 24, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Revisar la seguridad sin programar', 'Diez comprobaciones con su evidencia.'],
    ['Entender de qué se compone el coste', 'Alojamiento, base de datos, IA, pagos y, sobre todo, personas.'],
    ['Preguntar «qué pasa si…»', 'Las preguntas que haría TI o un comprador experto, y revisar tras cada cambio.'],
  ],

  apertura: {
    encargo: [
      'La <strong>app de vacaciones y permisos</strong> está construida: piezas nombradas (11.1), permisos probados (11.3), sitio decidido (11.5) e IA solo donde aporta (11.6). El lunes se abre a las 40 personas del departamento. El proveedor te escribe: «Todo está listo y es seguro, somos una empresa seria».',
      'Tu directora te pide una sola cosa antes del lunes: que puedas firmar que está lista.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué te permite firmar que está lista?',
        o: [
          ['La palabra del proveedor y su reputación', false, 'La reputación no es evidencia: las empresas serias también dejan tablas sin reglas o copias sin probar.'],
          ['Una lista de comprobaciones con la evidencia de cada punto y el coste de mantenerla', true, 'Evidencia por punto y coste completo. Sesiones 1 a 3.'],
          ['Que la hayas usado tú una semana sin problemas', false, 'Ayuda, pero no ve lo que no se usa a diario: accesos de otros perfiles, copias o claves.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'La lista', minutos: 9,
      recuerda: { h: 'verificar',
        p: "«Es seguro», dice el proveedor. Según 01.5, ¿qué haces con esa afirmación?",
        r: "Convertirla en puntos comprobables, cada uno con su evidencia. Lo crítico se verifica a fondo; una afirmación no prueba nada." },
      titulo: 'Diez comprobaciones, cada una con su evidencia',
      pregunta: '¿Qué reviso antes de aceptar una app, sin leer el código?',
      problema: '«Es seguro» es una afirmación. Necesitas convertirla en puntos que se puedan comprobar uno a uno.',
      idea: [
        'Ya conoces las piezas, los usuarios, los pagos y la IA. Esta lección las junta en una <strong>lista de revisión</strong>: diez comprobaciones, y para cada una, <strong>la evidencia</strong> que pides. No necesitas entender el código, solo exigir que cada punto se demuestre (como en la revisión de la lección 10.3).',
        'Si un punto no tiene evidencia, la app <strong>no se usa con datos reales</strong> hasta tenerla. Y si es de un proveedor, la lista va en el contrato o en la aceptación: es lo que te permite firmar.',
      ],
      visual: { tipo: 'tabla', titulo: 'Lista de seguridad (pide evidencia de cada punto)', ancho: 680, cab: ['Comprobación', 'Evidencia'], filas: [
        ['1 HTTPS · 2 Ninguna clave secreta en la web · 3 Reglas por usuario en todas las tablas', 'Candado · búsqueda en el código publicado · prueba de ataque con otros perfiles y sin sesión'],
        ['4 Registro controlado · 5 Datos personales mínimos · 6 Texto ajeno escapado', 'Intento de registro libre · lista de campos guardados · prueba con texto «raro»'],
        ['7 Pagos con página alojada y aviso firmado · 8 Cabeceras de seguridad', 'Pago de prueba correcto y rechazado · revisión de cabeceras'],
        ['9 Copias de seguridad · 10 Responsable y registro de errores', 'Fecha de la última y prueba de restauración · nombre y dónde se ven los errores'],
      ] },
      porDentro: [
        'El punto 6 es el menos conocido: si la app muestra texto escrito por otros (un comentario en una solicitud), ese texto tiene que «escaparse» para que no se ejecute como código en el navegador de quien lo lee. Es el ataque más clásico de la web, y OWASP mantiene la guía de referencia.',
        'El punto 9 se olvida aún más: tener copias no basta; hay que haber probado a <strong>restaurar</strong> una. Una copia que nunca se ha restaurado es una suposición.',
      ],
      dilo: {
        termino: 'Lista de verificación de seguridad', en: 'security checklist',
        define: 'Conjunto de controles que se comprueban uno a uno, con su evidencia, antes de poner un sistema en uso o tras cambiarlo.',
        equipo: 'Antes de abrirla, pasamos la lista de diez puntos y cada uno tiene su prueba.',
        tecnico: 'Checklist de controles (TLS, secretos, RLS, alta de usuarios, minimización, XSS, pagos, cabeceras, backups, observabilidad) con evidencia adjunta.',
        direccion: 'La aceptamos cuando cada control está demostrado, no porque el proveedor lo afirme.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué evidencia pides para cada punto?',
          cajas: ['Prueba con usuarios', 'Revisión de lo publicado', 'Prueba de restauración'],
          items: [
            ['Que un responsable no vea otros equipos', 0, 'Prueba de ataque con otro perfil.'],
            ['Que no haya ninguna clave secreta en la web', 1, 'Búsqueda en el código que llega al navegador.'],
            ['Que se puedan recuperar las solicitudes si se borran', 2, 'Restaurar una copia de verdad.'],
            ['Que sin sesión no se vea nada', 0, 'Probar sin iniciar sesión.'],
          ] },
      ],
      llevate: 'Diez comprobaciones, cada una con su evidencia. Si falta la de un punto, no se usa con datos reales. Con un proveedor, la lista va en la aceptación.',
    },
    {
      id: 's2', corto: 'Costes', minutos: 7,
      titulo: 'De qué se compone el coste',
      pregunta: '¿Cuánto cuesta de verdad mantener la app?',
      problema: 'El presupuesto del proveedor dice «coste mensual: 25 €». Tu directora quiere saber si es todo.',
      idea: [
        'El coste tiene piezas: <strong>alojamiento</strong> (a menudo gratis al principio), <strong>base de datos</strong> (planes por uso), <strong>IA</strong> (por token, si va dentro), <strong>pagos</strong> (comisión por cobro, si cobra) y, la que más pesa y más se olvida, <strong>personas</strong>: mantener, revisar permisos, atender incidencias y actualizar.',
        'Se calcula <strong>al mes y por usuario</strong>, y se mira cómo crece: una app que cuesta 25 € con 40 personas puede costar mucho más con 400 si la IA va dentro o el plan de base de datos cambia de tramo.',
      ],
      porDentro: [
        'Las horas de personas son el coste real de casi cualquier herramienta interna: dos horas al mes de un responsable que revisa accesos y atiende dudas suelen valer más que todo lo demás junto. Ponerlas en el presupuesto es lo que diferencia una propuesta seria.',
        'Una app sin responsable no está lista, aunque cueste cero: alguien tiene que dar de baja accesos, revisar las copias y decidir cuándo se retira (lección 09.7).',
      ],
      dilo: {
        termino: 'Coste total de propiedad', en: 'total cost of ownership (TCO)',
        define: 'Suma de todos los costes de un sistema durante su vida: infraestructura, servicios por uso, licencias y, sobre todo, las horas de las personas que lo mantienen.',
        equipo: 'No cuesta 25 €: cuesta 25 € más las dos horas al mes de quien la mantiene.',
        tecnico: 'TCO mensual por usuario: hosting, base de datos, inferencia, comisiones y horas de operación.',
        direccion: 'Sabemos lo que cuesta mantenerla de verdad y cómo crece si se amplía.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué falta en «coste mensual: 25 € (alojamiento y base de datos)»?',
          o: [
            ['Nada: es una app pequeña', false, 'Le falta la pieza que más pesa.'],
            ['Las horas de quien la mantiene, y la IA si va dentro', true, 'Personas e IA por uso, que crece con el volumen.'],
            ['El coste de construirla', false, 'Es otro coste (único); aquí se habla de mantenerla.'],
          ] },
      ],
      llevate: 'Coste = alojamiento + base de datos + IA + pagos + personas, al mes y por usuario, y cómo crece. Sin responsable, no está lista.',
    },
    {
      id: 's3', corto: 'Qué pasa si', minutos: 8,
      recuerda: { h: 'probar',
        p: "Todo cumple hoy. Según 03.2, ¿qué pasa con las comprobaciones cuando cambie algo?",
        r: "Se repiten tras cada cambio grande: lo que funcionaba puede dejar de hacerlo." },
      titulo: '«Qué pasa si…» y revisar tras cada cambio',
      pregunta: '¿Qué preguntas hago para que la app aguante lo que no está previsto?',
      problema: 'Todo cumple. Pero nadie ha pensado qué pasa si el proveedor cierra, si se filtra una clave o si quien la construyó cambia de empresa.',
      idea: [
        'Tres preguntas que hace TI o un comprador experto. <strong>¿Qué pasa si se cae o desaparece el proveedor?</strong> (¿podemos sacar los datos?). <strong>¿Qué pasa si se filtra una clave?</strong> (¿quién la cambia y en cuánto tiempo?). <strong>¿Qué pasa si se va quien la hizo?</strong> (¿está documentada y hay otra persona que sepa?).',
        'Y la seguridad no se comprueba una vez: cada <strong>cambio grande</strong> (tablas nuevas, perfiles nuevos, un proveedor nuevo, IA nueva) obliga a repasar la lista. Lo resumes todo en <strong>una página</strong>: piezas, riesgos, costes, responsable y fecha de la próxima revisión.',
      ],
      porDentro: [
        'Esta academia es un buen ejemplo: cada cambio que toca usuarios o datos vuelve a pasar la prueba de otro usuario y sin sesión, y la bitácora deja escrito qué se comprobó. Es la misma disciplina, a escala pequeña.',
        'Poder auditar una app con esta lista, sin programar, es exactamente lo que una empresa espera de un responsable de automatización e IA: saber qué pedir y cómo comprobarlo.',
      ],
      dilo: {
        termino: 'Plan de continuidad', en: 'continuity plan',
        define: 'Respuestas preparadas para los fallos que pueden parar un sistema (caída del proveedor, filtración de credenciales, pérdida de conocimiento), con responsables y tiempos.',
        equipo: 'Sabemos qué hacer si se cae, si se filtra una clave o si se va quien la hizo.',
        tecnico: 'Exportación de datos acordada, rotación de secretos documentada, runbook y segundo responsable técnico.',
        direccion: 'La herramienta no depende de una sola persona ni de un solo proveedor sin salida.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de esta ficha de la app es un riesgo?',
          lineas: [
            'App de vacaciones y permisos · 40 usuarios · Power Apps y SharePoint.',
            'Lista de seguridad: 10 de 10 con evidencia (revisada el 25/11).',
            'Coste: 25 €/mes + 2 h/mes de mantenimiento.',
            'Responsable: la persona que la construyó; no hay nadie más que sepa cómo funciona.',
            'Próxima revisión: tras cualquier cambio grande y, como mínimo, cada seis meses.',
          ],
          fallo: 3, porque: 'Si esa persona se va, nadie sabe mantenerla: depende de una sola persona.',
          arreglo: 'Responsable: [nombre]; suplente: [nombre], con la documentación en el repositorio del equipo.' },
      ],
      llevate: 'Pregunta qué pasa si cae el proveedor, se filtra una clave o se va quien la hizo. Repasa la lista tras cada cambio grande y resúmelo en una página.',
    },
  ],

  taller: {
    intro: 'Primero, una aceptación por confianza para convertir en revisión. Después, la auditoría de una app real.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta aceptación.',
        original: 'El proveedor dice que es segura y el coste es bajo. La aceptamos y la abrimos el lunes.',
        modelo: 'Aceptación de la app de vacaciones (fecha):\nSeguridad: 10 puntos de la lista; 9 con evidencia; el 9 (copias) sin prueba de restauración → no se abre hasta restaurar una copia de prueba.\nCoste: 25 €/mes de servicios + 2 h/mes de mantenimiento; sin IA dentro.\nQué pasa si: exportación de datos acordada con el proveedor; rotación de claves documentada; responsable y suplente con nombre.\nPróxima revisión: tras cualquier cambio grande y cada seis meses.',
        mira: [
          'Evidencia por punto en lugar de confianza.',
          'Lo que falta bloquea la apertura.',
          'Coste completo, con las horas.',
          'Continuidad y fecha de la próxima revisión.',
        ] },
    ],
  },

  practica: [
    ['Pasa la lista a esta academia', 'Con la tabla, marca qué puntos cumple esta academia y busca la evidencia de cada uno en la bitácora y en las lecciones.', 15],
    ['Coste de un proyecto tuyo', 'Estima el coste mensual de un proyecto tuyo por piezas, incluidas las horas.', 10],
  ],
  entregable: {
    titulo: 'La auditoría de una app en una página',
    enunciado: 'Elige una app (una herramienta de tu equipo, una que te proponga un proveedor o esta academia) y haz su auditoría de seguridad y costes en una página, con la evidencia de cada punto. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Los diez puntos de la lista, cada uno con su evidencia o con «sin evidencia».',
      'El coste mensual por piezas, incluidas las horas de personas, y cómo crece con el uso.',
      'Las tres preguntas de «qué pasa si…» con su respuesta, el responsable y la próxima revisión.',
    ],
    rubrica: [
      ['Seguridad', 'Se fía de la reputación.', 'Diez puntos con evidencia.', 'Y lo que no tiene evidencia bloquea el uso con datos reales.'],
      ['Coste', 'Solo el alojamiento.', 'Todas las piezas, incluidas las personas.', 'Y cómo crece con 10 veces más usuarios.'],
      ['Continuidad', 'Sin responsable.', 'Responsable y respuestas a «qué pasa si…».', 'Y un suplente y la fecha de la próxima revisión.'],
    ],
    revisar: 'Actúa como responsable de seguridad y compras que debe aprobar una app interna de RR. HH. Evalúa mi auditoría con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<auditoria>\n[pega aquí los diez puntos con su evidencia, el coste y las respuestas de continuidad]\n</auditoria>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué punto no aceptarías sin más evidencia.',
  },

  errores: [
    ['Fiarse de la reputación.', 'Evidencia por punto.'],
    ['Contar solo el alojamiento.', 'Todas las piezas y las personas.'],
    ['Una app que depende de una persona.', 'Responsable, suplente y documentación.'],
    ['Revisar una sola vez.', 'Tras cada cambio grande y cada seis meses.'],
  ],
  esencial: {
    resumen: [
      'Diez comprobaciones con evidencia antes de aceptar una app; sin evidencia, no hay datos reales.',
      'Coste = alojamiento + base de datos + IA + pagos + personas, al mes y por usuario.',
      'Preguntar qué pasa si cae el proveedor, se filtra una clave o se va quien la hizo.',
      'Repasar tras cada cambio grande; todo en una página con responsable y próxima revisión.',
    ],
    tabla: { titulo: 'Al aceptar una app, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Falta evidencia de un punto', 'No se usa con datos reales hasta tenerla.'],
      ['El coste por usuario crece mucho', 'Revisa la IA dentro y el plan de base de datos.'],
      ['No hay responsable ni suplente', 'No está lista.'],
      ['Es de un proveedor', 'La lista va en el contrato o en la aceptación.'],
      ['Ha habido un cambio grande', 'Vuelve a pasar la lista.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Auditoría de seguridad en lenguaje llano', uso: 'Para revisar una app con un agente antes de aceptarla.',
        texto: 'Revisa [app / este proyecto] con esta lista y, para cada punto, dime CUMPLE / NO CUMPLE / NO SÉ y la evidencia:\n1. HTTPS · 2. Claves secretas fuera de la web · 3. Reglas por usuario en todas las tablas (prueba con otro usuario y sin sesión) · 4. Registro controlado · 5. Datos personales mínimos · 6. Texto ajeno escapado · 7. Pagos con página alojada y aviso firmado · 8. Cabeceras de seguridad · 9. Copias de seguridad (y prueba de restauración) · 10. Responsable y registro de errores.\nNo cambies nada; explícalo para alguien que no programa.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Ficha de una app en una página', uso: 'Para dejar la revisión documentada.',
        texto: 'App: [nombre] · Usuarios: [n] · Dónde vive: [plataforma]\nSeguridad: [n]/10 con evidencia · Pendientes: [...]\nCoste mensual: [servicios] + [horas de personas] · Con 10× usuarios: [...]\nQué pasa si cae el proveedor: [...] · Si se filtra una clave: [...] · Si se va quien la hizo: [...]\nResponsable: [nombre] · Suplente: [nombre] · Próxima revisión: [fecha]' },
    ],
  },
  repaso: [
    ['¿Qué es lo primero que compruebas de una app con usuarios?', 'Que todas las tablas tengan reglas por usuario, probándolo con otro usuario y sin sesión.'],
    ['¿Cuál es el coste que más se olvida?', 'El de las personas que la mantienen y revisan.'],
    ['¿Por qué no basta con tener copias de seguridad?', 'Porque hasta que no restauras una, no sabes si sirven.'],
    ['¿Cuándo repites la revisión?', 'Tras cada cambio grande y, como mínimo, de forma periódica.'],
  ],
  masAlla: [
    ['De esta lista a tu CV', 'Poder auditar una app con esta lista, sin programar, es exactamente lo que una empresa espera de un responsable de automatización e IA: saber qué pedir y cómo comprobarlo.'],
    ['Texto ajeno escapado', 'La guía de OWASP sobre XSS explica por qué el texto que escribe un usuario nunca debe insertarse tal cual en una página. Por eso, en esta academia, los signos de las etiquetas que aparecen en los textos se guardan como códigos especiales: se muestran, pero no se ejecutan.'],
  ],
  glosario: [
    ['Auditoría', 'Revisión sistemática con evidencia de cada punto.'],
    ['Copia de seguridad', 'Duplicado de los datos para recuperarlos si se pierden.'],
    ['Coste total de propiedad', 'Todos los costes de un sistema durante su vida, incluidas las personas.'],
    ['Plan de continuidad', 'Respuestas preparadas para los fallos que pueden parar un sistema.'],
  ],
  fuentes: [
    ['Supabase · API keys', 'https://supabase.com/docs/guides/getting-started/api-keys'],
    ['Supabase · Row Level Security', 'https://supabase.com/docs/guides/database/postgres/row-level-security'],
    ['Stripe · Integration security guide', 'https://docs.stripe.com/security/guide'],
    ['OWASP · Cross Site Scripting Prevention Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html'],
  ],
};
