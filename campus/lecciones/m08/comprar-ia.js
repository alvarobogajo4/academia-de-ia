// Lección 08.7 · Comprar IA — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: dos propuestas de la cartera llegan como ofertas de proveedores (proveedores y cifras ficticios).
// Lección de método: aplica a la compra 08.1 (RGPD), 08.2 (AI Act), 07.1 (evaluaciones), 08.3 (caso de negocio) y 07.3 (seguridad).
window.LECCIONES_V5['08-07'] = {
  id: '08-07', modulo: '08', orden: 7, formato: 7,
  titulo: 'Comprar IA',
  subtitulo: 'Evaluar la propuesta de un proveedor con tus datos, tus riesgos y tus números, no con su demostración',
  minutos: 27, minPractica: 55, dominios: ['D1', 'D5'],
  aprender: [
    ['Clasificar antes de evaluar', 'Qué riesgo tiene el uso (AI Act y RGPD) y, con eso, qué hay que exigir.'],
    ['Preguntar por escrito', 'Datos, seguridad, coste completo y cómo se sale.'],
    ['Probar y decidir', 'Con tus casos, una matriz escrita antes y quien debe firmar.'],
  ],

  apertura: {
    encargo: [
      'Dos propuestas de la cartera llegan ya como ofertas de proveedores (ficticios). <strong>«Talentia»</strong> ofrece puntuar automáticamente las candidaturas y ordenar a las personas candidatas. <strong>«Respondo»</strong> ofrece un asistente en Teams que responde las consultas de vacaciones y permisos con la política de la empresa.',
      'Las dos demostraciones fueron impecables. Dirección te pide una recomendación en dos semanas.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Talentia ofrece puntuar y ordenar candidaturas. ¿Qué haces primero?',
        o: [
          ['Pedir otra demostración más larga', false, 'La demostración se hace con sus casos fáciles; no responde a lo que importa.'],
          ['Clasificar el uso: es alto riesgo en empleo, y eso fija qué hay que exigir', true, 'La clasificación decide las preguntas, la prueba y quién firma. Sesión 1.'],
          ['Probarla con las candidaturas reales del último proceso', false, 'Nunca datos reales en una prueba sin contrato ni visto bueno del DPD.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Clasificar', minutos: 8,
      titulo: 'Primero, qué riesgo tiene el uso',
      pregunta: '¿Por dónde empieza la evaluación de una herramienta de IA?',
      problema: 'Las dos ofertas usan IA y las dos son para RR. HH. Pero una decide sobre personas y la otra informa.',
      idea: [
        'Cada vez más, el trabajo de un referente de IA no es construir, sino <strong>decidir qué se compra</strong>. Y la primera pregunta no es si funciona, sino <strong>qué riesgo tiene el uso</strong>, porque eso fija todo lo demás.',
        'Talentia puntúa y ordena candidaturas: es un uso de <strong>alto riesgo</strong> en empleo según el AI Act (lección 08.2), con supervisión humana e información a la representación; y por el RGPD (08.1), contrato de encargo, evaluación de impacto y cuidado con las decisiones solo automatizadas. Respondo <strong>informa</strong>, no decide sobre personas: riesgo menor, con transparencia (avisar de que es una IA), aunque maneja consultas que pueden incluir datos personales.',
      ],
      porDentro: [
        'Clasificar primero evita dos errores caros: comprar algo que luego no se puede usar como se pensaba, o dedicar semanas a probar una herramienta cuyo uso la empresa aún no ha decidido si quiere asumir.',
        'Lo que se compra también compite con lo que se puede construir: un proyecto, un flujo o un subagente del máster. Van en la misma matriz.',
      ],
      dilo: {
        termino: 'Clasificación del caso de uso', en: 'use case risk classification',
        define: 'Determinar, antes de evaluar una herramienta, qué riesgo regulatorio y para las personas tiene el uso concreto que se le va a dar, porque eso fija qué se exige.',
        equipo: 'No miramos la herramienta hasta saber qué riesgo tiene lo que queremos hacer con ella.',
        tecnico: 'Triage regulatorio (AI Act anexo III, RGPD arts. 22, 28 y 35) previo a la due diligence técnica.',
        direccion: 'Antes de comparar precios, sabemos qué exigiría cada herramienta para poder usarla.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué exige cada uso, sobre todo?',
          cajas: ['Alto riesgo: gobierno previo', 'Riesgo menor: datos y transparencia'],
          items: [
            ['Ordenar candidaturas por puntuación', 0, 'Empleo: selección.'],
            ['Responder consultas de vacaciones con la política', 1, 'Informa; avisar de que es una IA.'],
            ['Proponer a quién formar o promocionar', 0, 'Decisiones sobre personas.'],
            ['Resumir documentos internos para el equipo', 1, 'Sin decisiones sobre personas.'],
          ] },
      ],
      llevate: 'Primero se clasifica el uso: si puntúa o evalúa a personas, alto riesgo y gobierno previo; si informa, datos y transparencia.',
    },
    {
      id: 's2', corto: 'Preguntas', minutos: 9,
      recuerda: { h: 'verificar',
        p: "El proveedor asegura que «su IA no tiene sesgos y es totalmente segura». Según 01.5, ¿qué haces con esa frase?",
        r: "El tono seguro no es prueba de nada: lo importante se comprueba contra la fuente. Aquí, por escrito y con evidencias, no de palabra." },
      titulo: 'Las preguntas que importan, por escrito',
      pregunta: '¿Qué hay que preguntar a un proveedor de IA?',
      problema: 'En la demostración todo fueron respuestas tranquilizadoras. Ninguna está escrita.',
      idea: [
        'Cinco bloques de preguntas, siempre <strong>por escrito</strong>. <strong>Datos</strong>: dónde se guardan, cuánto tiempo, si entrenan modelos con ellos y qué subencargados intervienen. <strong>Seguridad</strong>: quién accede y cómo se separan de los de otros clientes. <strong>Personas</strong>: cómo interviene una persona antes de cualquier decisión. <strong>Coste completo</strong>: licencia, integración, mantenimiento y supervisión. Y <strong>salida</strong>: cómo se exportan los datos, cuándo se borran y con qué preaviso.',
        'Por el RGPD, si el proveedor trata datos personales por cuenta de la empresa es un <strong>encargado del tratamiento</strong> y hace falta un contrato (artículo 28). Las respuestas por escrito alimentan ese contrato y la evaluación de impacto.',
      ],
      porDentro: [
        'La cláusula de salida se olvida porque al comprar nadie piensa en irse. Pero sin ella, los datos de tus empleados pueden quedarse en el proveedor años después de terminar.',
        'Al proveedor de un sistema de alto riesgo el AI Act le exige su propia documentación. Pedirla por escrito es parte de la compra, y la necesita quien hace la evaluación de impacto.',
      ],
      dilo: {
        termino: 'Encargado del tratamiento', en: 'data processor',
        define: 'Quien trata datos personales por cuenta de la empresa, con un contrato que fija qué puede hacer con ellos, con quién y hasta cuándo (RGPD, art. 28).',
        equipo: 'Si el proveedor ve datos de empleados, necesitamos contrato y respuestas por escrito.',
        tecnico: 'DPA conforme al art. 28 con subencargados, retención, prohibición de entrenamiento y cláusulas de borrado y portabilidad.',
        direccion: 'No firmamos nada que no diga por escrito qué hace el proveedor con nuestros datos y cómo salimos.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué respuesta del proveedor te haría parar la compra?',
          lineas: [
            'Los datos se guardan en la UE durante 30 días.',
            'Subencargados: listados en el anexo del contrato.',
            'Podemos usar vuestros datos para mejorar nuestros modelos.',
            'Al terminar, exportamos y borramos en 90 días.',
          ],
          fallo: 2, porque: 'Entrenar con datos de empleados o candidatos es una finalidad nueva que la empresa no puede autorizar sin más.', arreglo: 'Exigir por contrato que no se entrena con vuestros datos, o no seguir.' },
      ],
      llevate: 'Por escrito: datos, seguridad, intervención humana, coste completo y salida. Si trata datos personales, contrato de encargo.',
    },
    {
      id: 's3', corto: 'Probar y decidir', minutos: 10,
      recuerda: { h: 'probar',
        p: "La demostración fue impecable. Según 03.2, ¿cómo compruebas si la herramienta funciona para ti?",
        r: "Con tus casos de respuesta conocida, incluidas trampas: no con los suyos. Una demostración se hace con los casos fáciles del proveedor." },
      titulo: 'Probar con tus casos y decidir con una matriz',
      pregunta: '¿Cómo se compara y quién firma?',
      problema: 'Tienes las respuestas por escrito. Falta saber si funciona con vuestros casos y convertirlo todo en una recomendación que se pueda defender.',
      idea: [
        '<strong>Probar con tus casos</strong>: tu conjunto de casos ficticios o seudonimizados, con su respuesta correcta y algunas trampas, y tus criterios de éxito (lección 07.1). Nunca datos reales sin contrato y sin el visto bueno del DPD.',
        'Y decidir con una <strong>matriz de criterios con pesos</strong>, escrita <strong>antes de ver las demostraciones</strong>, para que no gane la mejor presentación. El riesgo pesa tanto como la calidad. La recomendación lleva su criterio de parada y la firman quienes deben: RR. HH., el DPD, Legal, TI y, si toca, la representación. Decir «no por ahora» con argumentos es tan valioso como decir que sí.',
      ],
      porDentro: [
        'Escribir la matriz antes es la versión de compra de los criterios de éxito: si los pesos se ponen después de ver las demostraciones, se ajustan sin querer a la que más gustó.',
        'Una matriz bien hecha es también una pieza de portafolio que se entiende en cualquier entrevista (lección 08.5): demuestra criterio, no solo opinión.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Talentia y Respondo, evaluados',
        situacion: 'Dos semanas, dos propuestas, proveedores y cifras ficticios.',
        decisiones: [
          ['¿Cómo pruebo Respondo?', '40 preguntas ficticias con su respuesta correcta, 10 de ellas trampa: acierta 36 y en las 4 que no sabe, lo dice.'],
          ['¿Y Talentia?', 'La prueba se bloquea hasta resolver si la empresa quiere un uso de alto riesgo y con qué garantías.'],
          ['¿Cuánto cuesta Respondo de verdad?', 'Licencia, 20 h de puesta en marcha, 2 h al mes de mantenimiento de la política y revisión mensual de una muestra. Se paga en el primer año frente a las horas de hoy (08.3).'],
          ['¿Qué recomiendo?', 'Respondo: piloto de tres meses con parada. Talentia: no por ahora, porque exige un gobierno que hay que decidir y preparar antes con Legal, el DPD y la representación.'],
        ],
        resultado: { nombre: 'Matriz de evaluación · dos propuestas de IA para RR. HH. (ficticias)',
          texto: 'CRITERIO (peso)                       | RESPONDO                    | TALENTIA\nRiesgo del uso y garantías (25 %)     | 4 · informa, no decide      | 1 · alto riesgo sin plan de gobierno\nDatos: ubicación, retención (20 %)    | 4 · UE, 30 días, no entrena | 3 · UE, retención sin definir\nCalidad con nuestros casos (25 %)     | 4 · 36/40, dice «no lo sé»  | 0 · sin prueba (bloqueada)\nCoste completo (15 %)                 | 4 · se paga en el año 1     | 2 · gobierno sin estimar\nSalida: exportar, borrar (15 %)       | 3 · borrado a 90 días       | 2 · sin cláusula de borrado\nPUNTUACIÓN (sobre 4)                  | 3,85                        | 1,45\n\nRECOMENDACIÓN\n- Respondo: piloto de 3 meses. Parada si acierta menos de 34/40 o hay un incidente con datos.\n- Talentia: no por ahora. Antes, decidir con Legal, el DPD y la representación si se quiere un uso de alto riesgo y con qué garantías.\nFIRMAN: dirección de RR. HH., DPD, Legal y TI.' },
        clave: 'la matriz se escribe antes de las demostraciones y el riesgo pesa tanto como la calidad. «No por ahora», con argumentos, también es una buena recomendación.' },
      dilo: {
        termino: 'Matriz de evaluación ponderada', en: 'weighted scoring matrix',
        define: 'Tabla de criterios con su peso, fijada antes de ver las alternativas, que permite compararlas de forma objetiva y explicar la decisión.',
        equipo: 'Decidimos con criterios que escribimos antes, no con la demostración que más gustó.',
        tecnico: 'Scoring ponderado con criterios de riesgo, datos, calidad medida con eval set propio, TCO y salida.',
        direccion: 'La recomendación sale de una matriz acordada antes: podéis ver por qué gana cada opción.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena la evaluación de una herramienta de IA.',
          pasos: [
            ['Clasificar el uso', 'fija qué se exige.'],
            ['Escribir la matriz con pesos', 'antes de ver demostraciones.'],
            ['Enviar las preguntas por escrito', 'datos, seguridad, coste y salida.'],
            ['Probar con tus casos ficticios', 'con trampas y criterios de éxito.'],
            ['Puntuar, recomendar y que firmen quienes deben', 'con criterio de parada.'],
          ] },
      ],
      llevate: 'Prueba con tus casos, nunca con datos reales sin contrato. Matriz con pesos escrita antes; recomendación con parada, firmada por RR. HH., DPD, Legal y TI.',
    },
  ],

  taller: {
    intro: 'Primero, convierte una impresión en una evaluación. Después, la de una herramienta de tu área.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta recomendación para dirección.',
        original: 'La demostración de Respondo fue espectacular y el proveedor dice que es seguro. Recomiendo comprarlo.',
        modelo: 'Uso: informa, no decide sobre personas (riesgo menor; avisar de que es una IA).\nDatos (por escrito): UE, 30 días, no entrena con nuestros datos; subencargados en anexo; contrato de encargo.\nCalidad: 36 de 40 preguntas ficticias con respuesta conocida (10 trampa); en las 4 restantes dice «no lo sé».\nCoste completo: licencia + 20 h de puesta en marcha + 2 h/mes; se paga en el primer año.\nSalida: exportación y borrado a 90 días.\nRecomendación: piloto de 3 meses; parada si baja de 34/40 o hay un incidente con datos.\nFirman: RR. HH., DPD, Legal y TI.',
        mira: [
          'Clasificación del uso.',
          'Respuestas por escrito.',
          'Prueba con casos propios.',
          'Coste completo, parada y firmas.',
        ] },
    ],
  },

  practica: [
    ['Clasifica tres herramientas', 'Piensa en tres herramientas con IA que te hayan ofrecido o que conozcas y clasifica su uso con 08.1 y 08.2.', 10],
    ['Tus preguntas por escrito', 'Adapta las preguntas de compra a una de ellas, en forma de correo al proveedor.', 15],
    ['Tu matriz', 'Escribe los criterios y sus pesos antes de ver ninguna demostración.', 10],
  ],
  entregable: {
    titulo: 'La evaluación de una herramienta de IA para tu área',
    enunciado: 'Elige una herramienta de IA que tu área esté valorando o podría valorar (o dos alternativas para el mismo problema) y haz su evaluación como en el ejemplo: clasificación del riesgo, preguntas por escrito, plan de prueba con tus casos, coste completo, matriz con pesos y recomendación. Sin datos reales en ninguna prueba. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La clasificación del uso y lo que exige (AI Act y RGPD).',
      'Las preguntas al proveedor y el plan de prueba con tus casos.',
      'La matriz con pesos, el coste completo, la recomendación y quién firma.',
    ],
    rubrica: [
      ['Riesgo', 'No se clasifica el uso.', 'Uso clasificado y exigencias identificadas.', 'Y si es de alto riesgo, el plan de gobierno previo (evaluación de impacto, supervisión, información).'],
      ['Datos y contrato', 'No se pregunta.', 'Retención, entrenamiento, subencargados y contrato de encargo.', 'Y cláusulas de salida (exportar, borrar, preaviso).'],
      ['Calidad', 'Se fía de la demostración.', 'Prueba con casos propios y criterios de éxito.', 'Con casos trampa y un criterio de tolerancia cero.'],
      ['Coste', 'Solo la licencia.', 'Coste completo.', 'Y comparado con el valor en horas o errores evitados.'],
      ['Decisión', 'Opinión sin criterios.', 'Matriz con pesos escrita antes de las demostraciones.', 'Y recomendación con criterio de parada y quién firma.'],
    ],
    revisar: 'Actúa como el responsable de compras de tecnología de una multinacional, junto a su DPD, exigentes y con poco tiempo. Evalúa mi evaluación de proveedor con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<evaluacion>\n[pega aquí tu evaluación completa]\n</evaluacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi evaluación que lo justifique y una mejora concreta.\nDime también qué respuesta del proveedor te haría parar la compra.\nNo reescribas la evaluación y no des asesoramiento jurídico: señala.',
  },

  errores: [
    ['Decidir por la demostración.', 'Prueba con tus casos.'],
    ['Aceptar «no tiene sesgos» o «es seguro» de palabra.', 'Por escrito y con evidencias.'],
    ['Comparar solo licencias.', 'Coste completo.'],
    ['Olvidar la salida o decidir solo en RR. HH.', 'Cláusulas de salida; firman DPD, Legal y TI.'],
  ],
  esencial: {
    resumen: [
      'Clasificar el uso primero: si puntúa o evalúa a personas, alto riesgo.',
      'Preguntas por escrito: datos, seguridad, personas, coste y salida; contrato de encargo si hay datos personales.',
      'Probar con tus casos, nunca con datos reales sin contrato.',
      'Matriz con pesos escrita antes; firman RR. HH., DPD, Legal y TI.',
    ],
    tabla: { titulo: 'Si la herramienta…', cab: ['Si la herramienta…', 'Exige'], filas: [
      ['Puntúa, criba o evalúa a personas', 'Tratarla como alto riesgo: evaluación de impacto, supervisión humana, información.'],
      ['Trata datos personales de la empresa', 'Contrato de encargo y respuestas por escrito sobre retención y subencargados.'],
      ['Promete calidad', 'Prueba con tu conjunto de casos y tus criterios de éxito.'],
      ['Tiene un precio por licencia', 'Coste completo: integración, mantenimiento y supervisión.'],
      ['Se va a usar mucho tiempo', 'Cláusulas de salida: exportar, borrar y preaviso.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Preguntas por escrito a un proveedor de IA', uso: 'Antes de cualquier prueba.',
        texto: 'Uso: [qué hará la herramienta] · ¿Decide, recomienda o informa sobre personas? [ ]\nDatos: ¿dónde se guardan? ¿cuánto tiempo? ¿entrenáis modelos con nuestros datos? ¿qué subencargados intervienen?\nSeguridad: ¿quién accede a nuestros datos? ¿cómo se separan de los de otros clientes? ¿qué certificaciones tenéis?\nPersonas: ¿cómo interviene una persona antes de cualquier decisión que afecte a alguien?\nCalidad: ¿aceptáis una prueba con nuestros casos y nuestros criterios?\nCoste: licencia, integración, mantenimiento y lo que tendremos que supervisar.\nSalida: ¿cómo exportamos los datos? ¿cuándo y cómo se borran al terminar? ¿preaviso?\nPor favor, respuestas por escrito.' },
    ],
  },
  repaso: [
    ['¿Por qué clasificar el uso antes de evaluar la herramienta?', 'Porque el riesgo del uso fija qué hay que exigir, cómo se prueba y quién firma.'],
    ['¿Qué exige una herramienta que puntúa candidaturas?', 'Tratarla como alto riesgo del AI Act (supervisión humana, información) y, por el RGPD, contrato de encargo y evaluación de impacto.'],
    ['¿Con qué datos se prueba una herramienta antes del contrato?', 'Con casos ficticios o seudonimizados, nunca con datos reales.'],
    ['¿Por qué escribir la matriz antes de ver demostraciones?', 'Para decidir con criterios y pesos propios, no con la mejor presentación.'],
  ],
  masAlla: [
    ['Construir o comprar', 'Lo que has construido en este máster (un proyecto, un flujo, un subagente) también compite con lo que se compra. Ponlo en la misma matriz: a veces lo propio gana en coste y control; a veces el proveedor gana en mantenimiento.'],
    ['Esta lección en tu carrera', 'Evaluar y recomendar compras de IA es una tarea de los roles de gobierno y de producto. Una matriz bien hecha es una pieza de portafolio (lección 08.5).'],
  ],
  glosario: [
    ['Encargado del tratamiento', 'Quien trata datos personales por cuenta de la empresa, con un contrato (RGPD, art. 28).'],
    ['Matriz de evaluación', 'Tabla de criterios con peso para comparar alternativas de forma objetiva.'],
    ['Cláusula de salida', 'Lo que el contrato dice sobre exportar y borrar los datos al terminar.'],
  ],
  fuentes: [
    ['RGPD · Reglamento (UE) 2016/679 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807'],
    ['Reglamento (UE) 2024/1689 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-81079'],
  ],
};
