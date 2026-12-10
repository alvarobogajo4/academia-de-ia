// Lección 08.6 · Transparencia retributiva con IA — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: la propuesta más urgente de la cartera, porque la marca una norma con plazos (empresa y cifras ficticias).
// Fuente: BOE · Real Decreto-ley 39/2026, de 17 de noviembre (BOE-A-2026-24121), contrastado de nuevo el 2026-12-02.
// No es asesoramiento jurídico: cada empresa lo aplica con su asesoría laboral.
window.LECCIONES_V5['08-06'] = {
  id: '08-06', modulo: '08', orden: 6, formato: 7,
  titulo: 'Transparencia retributiva con IA',
  subtitulo: 'Qué exige el Real Decreto-ley 39/2026 y cómo preparar con IA las cifras, las respuestas y las ofertas sin equivocarte',
  minutos: 30, minPractica: 55, dominios: ['D5'],
  aprender: [
    ['Saber qué exige la norma', 'Ofertas de empleo, derecho a la información, registro retributivo e información sobre la brecha, con sus fechas.'],
    ['Preparar las cifras con IA', 'Con datos seudonimizados, grupos mínimos y cada cifra trazable.'],
    ['Saber dónde no decide la IA', 'Las justificaciones, las respuestas individuales y lo que se envía: personas, Legal y la representación legal.'],
  ],

  apertura: {
    encargo: [
      'De toda la cartera, una propuesta no es opcional: la marca una norma con plazos. Tu empresa (ficticia) tiene <strong>600 personas</strong> en España, y dirección pregunta qué hay que hacer con la <strong>transparencia retributiva</strong> y cuándo. Te encarga preparar las cifras con IA.',
      'Tienes la exportación de retribución del sistema de RR. HH. del año anterior (para practicar, una ficticia con la misma forma) y Claude Code aprobado para trabajar con datos seudonimizados. Esta lección explica la norma para preparar los datos; no es asesoramiento jurídico.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'En un grupo, la diferencia entre promedios por sexo es del 5,9 %. ¿Qué hace la IA?',
        o: [
          ['Redactar la justificación para el registro', false, 'Una justificación inventada con buena redacción es peor que ninguna: las causas las conocen personas.'],
          ['Marcar el grupo y preparar el detalle para que lo justifiquen las personas responsables', true, 'La IA señala; las personas, con Legal, justifican. Sesión 3.'],
          ['Ocultar el grupo para no generar problemas', false, 'Con 100 o más personas, a partir del 5 % hay que justificarlo en el registro.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué exige', minutos: 10,
      titulo: 'Cuatro obligaciones, y a quién tocan',
      pregunta: '¿Qué cambia el Real Decreto-ley 39/2026 para RR. HH.?',
      problema: 'Dirección quiere saber en una página qué obligaciones tiene una empresa de 600 personas y desde cuándo.',
      idea: [
        'El <strong>Real Decreto-ley 39/2026</strong> (BOE de 18 de noviembre de 2026, en vigor desde el día siguiente) traslada a España la directiva europea de transparencia retributiva. Para RR. HH. cambia cuatro cosas: las <strong>ofertas de empleo</strong> deben incluir la retribución inicial y el convenio aplicable, sin preguntar el historial retributivo; cada persona puede <strong>pedir por escrito</strong> su retribución y las medias por sexo, con respuesta en dos meses; el <strong>registro retributivo</strong> exige justificar las diferencias a partir de ciertos umbrales; y las empresas de 50 o más personas <strong>informan sobre la brecha</strong> a una nueva Comisión.',
        'Con 600 personas, a tu empresa le tocan las cuatro: la primera información sobre la brecha, <strong>antes del 8 de junio de 2027</strong>, y después cada año. Todo esto es, sobre todo, un trabajo de datos: cifras por sexo, grupo y banda que tienen que cuadrar y poder defenderse.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué exige y a quién (según el articulado)', ancho: 700, cab: ['Obligación', 'Quién', 'Dónde lo dice'], filas: [
        ['Ofertas con retribución inicial y convenio; sin preguntar el historial retributivo', 'Empresas e intermediarios de empleo', 'Ley de Empleo, art. 5'],
        ['Responder por escrito a quien pide su retribución y las medias por sexo, en dos meses', 'Todas las empresas', 'RD 902/2020, art. 10'],
        ['Justificar en el registro la diferencia entre promedios por sexo', '50 o más: si es del 25 % o más · 100 o más: si es de al menos el 5 %', 'Estatuto de los Trabajadores, art. 28.3'],
        ['Informar sobre la brecha a la Comisión, tras consultar a la representación legal', '250 o más: cada año · 50 a 249: cada tres años; primera vez antes del 8/6/2027 (150 o más) o del 8/6/2031 (50 a 149)', 'RD 902/2020, art. 11 y disp. transitoria segunda'],
      ] },
      porDentro: [
        'La información sobre la brecha se facilita a la <strong>Comisión para el seguimiento de la transparencia retributiva</strong>, previa consulta a la representación legal de los trabajadores. Esa consulta lleva tiempo: tiene que estar en el calendario desde el principio.',
        'El preámbulo del real decreto-ley habla del 7 de junio de 2027 (el calendario de la directiva), mientras que el articulado fija «antes del 8 de junio de 2027». Para planificar manda el articulado, y Legal lo confirma.',
      ],
      dilo: {
        termino: 'Registro retributivo', en: 'pay register',
        define: 'Registro obligatorio con los valores medios de la retribución desagregados por sexo, en el que hay que justificar las diferencias que superan los umbrales legales.',
        equipo: 'Las cifras del registro tienen que cuadrar y, si una diferencia supera el umbral, alguien tiene que explicar por qué.',
        tecnico: 'Medias por sexo, grupo y concepto, con umbrales de justificación del 25 % (50+) y del 5 % (100+) según el art. 28.3 ET.',
        direccion: 'Tenemos una primera entrega antes del 8 de junio de 2027 y después cada año: los datos tienen que estar listos con tiempo.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué le toca a una empresa de 600 personas?',
          cajas: ['Le toca', 'No le toca así'],
          items: [
            ['Primera información sobre la brecha antes del 8 de junio de 2027', 0, 'Empresas de 150 o más.'],
            ['Informar sobre la brecha cada tres años', 1, 'Con 250 o más, cada año.'],
            ['Justificar diferencias de al menos el 5 %', 0, 'Empresas de 100 o más.'],
            ['Incluir en las ofertas la retribución inicial y el convenio', 0, 'Todas las ofertas.'],
          ] },
      ],
      llevate: 'Ofertas con retribución inicial y convenio; respuesta en dos meses; justificar diferencias del 5 % (100 o más) o del 25 % (50 o más); brecha a la Comisión, primera vez antes del 8/6/2027 si son 150 o más.',
    },
    {
      id: 's2', corto: 'Las cifras', minutos: 10,
      recuerda: { h: 'datos',
        p: "Vas a calcular diferencias salariales por sexo con IA. Según 02.6, ¿qué datos le das?",
        r: "Solo los que la pregunta necesita, sobre una copia seudonimizada: código, sexo, grupo, jornada y conceptos. Ni nombres ni DNI. Y cada cifra con su fórmula, su perímetro y su fuente." },
      titulo: 'Preparar las cifras sin exponer a nadie',
      pregunta: '¿Cómo se calculan con IA unas cifras que se puedan defender?',
      problema: 'La exportación trae nombre, DNI y salario de cada persona. Y en algunos grupos solo hay tres personas: cualquiera podría deducir lo que cobra cada una.',
      idea: [
        'Tres reglas. <strong>Datos mínimos y seudonimizados</strong>: código, sexo, grupo profesional, jornada y conceptos retributivos. <strong>Grupo mínimo</strong>: ninguna tabla con menos de 5 personas, porque con 3 se puede deducir el salario de alguien; un hook lo impide siempre (lección 06.11). Y el método de las <strong>cifras defendibles</strong> (lección 04.A1): perfil de los datos, definición escrita de qué conceptos entran (validada con Legal), cálculo con código y cuadre con la nómina total.',
        'Con eso la IA hace lo que mejor sabe: calcular, cuadrar y <strong>marcar los grupos</strong> cuya diferencia supera el umbral. Por ejemplo, en un grupo el promedio de los hombres es de 40.600 € y el de las mujeres de 38.200 €: un 5,9 % sobre el de los hombres o un 6,3 % sobre el de las mujeres. Supera el 5 % se mida como se mida; cómo se mide en tu empresa lo fija Legal.',
      ],
      porDentro: [
        'La definición de qué conceptos entran y cómo se trata la jornada parcial cambia el resultado más que cualquier cálculo. Por eso va escrita y validada antes de calcular: si cambia después, las cifras no se pueden comparar.',
        'El cuadre con la nómina total, con lo excluido y su motivo, es lo que permite responder a la pregunta «¿y por qué esta cifra no coincide con la de Nóminas?» en treinta segundos.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Claude, calcula la brecha salarial de la empresa con esta exportación».',
         'Copia seudonimizada (código, sexo, grupo, jornada, conceptos); definición de conceptos validada por Legal; cálculo con código por grupo; cuadre con la nómina total; ningún grupo de menos de 5 personas; grupos por encima del umbral, marcados.',
         'datos mínimos, definición escrita, cuadre y grupo mínimo impuesto.'],
      ] },
      dilo: {
        termino: 'Grupo mínimo de publicación', en: 'minimum cell size',
        define: 'Número mínimo de personas que debe tener un grupo para mostrar sus cifras, de modo que no se pueda deducir el dato de nadie.',
        equipo: 'Ningún grupo de menos de cinco personas sale en ninguna tabla.',
        tecnico: 'Supresión de celdas con n < 5 aplicada por hook, no por instrucción; agregación del grupo si hace falta.',
        direccion: 'Las cifras se pueden publicar sin que nadie pueda deducir el salario de otra persona.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué paso de este cálculo hay que corregir?',
          lineas: [
            'Copia seudonimizada: código, sexo, grupo, jornada y conceptos.',
            'Definición de conceptos validada con Legal antes de calcular.',
            'Tabla por grupo, incluido el grupo 7, con 3 personas.',
            'Cuadre con la nómina total, con lo excluido y su motivo.',
          ],
          fallo: 2, porque: 'Con 3 personas se puede deducir el salario de alguien.', arreglo: 'Agrupar o marcar como «no publicable»; un hook que impida tablas con menos de 5.' },
      ],
      llevate: 'Datos seudonimizados, definición validada, cálculo con código y cuadre, y ningún grupo de menos de 5. La IA marca los grupos por encima del umbral.',
    },
    {
      id: 's3', corto: 'Quién decide', minutos: 10,
      recuerda: { h: 'regla',
        p: "Cada solicitud de información hay que responderla en dos meses. Según 11.6, ¿controlar ese plazo es trabajo de IA o de una regla?",
        r: "De una regla: fecha de entrada más dos meses, con aviso antes del vencimiento. La IA, como mucho, prepara el borrador; la respuesta la revisa y la firma una persona." },
      titulo: 'Dónde no decide la IA',
      pregunta: '¿Quién escribe, revisa y firma cada cosa?',
      problema: 'Con las cifras listas, la tentación es pedirle a Claude que redacte también las justificaciones y las respuestas a cada persona.',
      idea: [
        'La regla de la lección: la IA <strong>prepara y comprueba</strong>; las <strong>justificaciones</strong>, las <strong>respuestas individuales</strong> y lo que se <strong>envía</strong> lo deciden personas, con Legal y tras consultar a la representación legal. Claude marca los grupos por encima del umbral y prepara el detalle (antigüedad, complementos, jornada) para que las personas responsables expliquen las causas.',
        'Las <strong>solicitudes individuales</strong> se controlan con un flujo que registra la fecha y avisa antes del plazo de dos meses (lección 09.3); la respuesta la revisa y la firma una persona. Y las <strong>ofertas</strong> pasan una comprobación en su flujo de revisión: retribución inicial igual a la de la ficha, convenio presente y ninguna pregunta de historial retributivo en el formulario.',
      ],
      porDentro: [
        'Si algún día se usara IA para decidir salarios o promociones de personas concretas, eso entraría en los usos de alto riesgo del ámbito del empleo (lección 08.2). Preparar cifras agregadas para que decidan personas es otra cosa.',
        'La norma también declara nulas las cláusulas que impidan a una persona revelar su propia retribución, y fija en tres años la prescripción de las acciones por discriminación retributiva desde que cesa la situación (Estatuto de los Trabajadores, arts. 28.4 y 59.3).',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El plan de trabajo de la empresa de 600 personas',
        situacion: 'Dirección quiere qué se hace, cuándo y quién decide cada cosa, en una página.',
        decisiones: [
          ['¿Qué nos toca y cuándo?', 'Primera información sobre la brecha antes del 8 de junio de 2027 y después cada año; justificar diferencias de al menos el 5 %. Confirmado con Legal antes de planificar.'],
          ['¿Qué hace la IA?', 'Calcula con datos seudonimizados y la definición validada, cuadra, impide grupos de menos de 5 y marca los grupos por encima del umbral con su detalle.'],
          ['¿Qué deciden personas?', 'Las justificaciones, las respuestas individuales y el envío, tras la consulta a la representación legal.'],
        ],
        resultado: { nombre: 'Plan de trabajo · transparencia retributiva (empresa ficticia de 600 personas)',
          texto: 'OBLIGACIONES (confirmar con Legal)\n- Primera información sobre la brecha: antes del 8/6/2027; después, anual\n- Destino: Comisión para el seguimiento de la transparencia retributiva, previa consulta a la representación legal\n- Registro: justificar diferencias entre promedios por sexo de al menos el 5 %\n- Solicitudes individuales: respuesta por escrito en un máximo de 2 meses\n- Ofertas: retribución inicial y convenio; ninguna pregunta de historial retributivo\n\nDATOS Y CÁLCULO (Claude Code)\n- Copia seudonimizada (código, sexo, grupo, jornada, conceptos); sin nombres ni DNI\n- Definición de conceptos escrita y validada con Legal\n- Cálculo con código, cuadre con la nómina total y ficha de cada cifra (04.A1)\n- Hook: ninguna tabla con grupos de menos de 5 (06.11)\n\nQUIÉN DECIDE\n- Grupos por encima del umbral: los marca Claude; los justifican las personas responsables\n- Revisión de Legal y consulta a la representación legal antes de enviar\n- Respuestas individuales: flujo con aviso de plazo + revisión y firma de una persona\n- Ofertas: comprobación en el flujo de revisión (retribución = ficha, convenio, sin historial)' },
        clave: 'el valor del analista con IA no es «hacer el informe», sino tener las cifras cuadradas, trazables y sin exponer a nadie, a tiempo para que decidan personas sobre datos sólidos.' },
      dilo: {
        termino: 'Justificación objetiva', en: 'objective justification',
        define: 'Explicación, basada en criterios objetivos y no relacionados con el sexo, de por qué existe una diferencia retributiva que supera el umbral legal; la escriben personas que conocen las causas.',
        equipo: 'La IA nos dice dónde hay que justificar; las causas las explicamos nosotros con Legal.',
        tecnico: 'Flag de grupos por encima del umbral con desglose por antigüedad, complementos y jornada; redacción humana y revisión legal.',
        direccion: 'Cada diferencia que supere el umbral llegará con su explicación, escrita por quien conoce la causa y revisada por Legal.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Lo hace la IA o lo decide una persona?',
          cajas: ['La IA prepara', 'Decide una persona'],
          items: [
            ['Calcular las medias por sexo y grupo con la definición validada', 0, 'Cálculo con código y cuadre.'],
            ['Explicar por qué un grupo supera el 5 %', 1, 'Las causas las conocen personas.'],
            ['Avisar de que una solicitud vence en dos semanas', 0, 'Una regla en un flujo.'],
            ['Enviar la información a la Comisión', 1, 'Tras Legal y la consulta a la representación.'],
          ] },
      ],
      llevate: 'La IA calcula, cuadra, marca y avisa; justificaciones, respuestas y envíos los deciden personas, con Legal y la representación legal.',
    },
  ],

  taller: {
    intro: 'Primero, corrige un encargo peligroso. Después, el plan de tu empresa.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo a Claude Code.',
        original: 'Te adjunto la exportación de nóminas con nombres. Calcula la brecha salarial por departamento y redacta las justificaciones de las diferencias.',
        modelo: 'Te adjunto una copia seudonimizada: código, sexo, grupo profesional, jornada y conceptos.\n1. Perfil sin calcular: filas, repetidos, vacíos y jornadas no completas.\n2. Usa la definición validada por Legal: conceptos que entran = [ ]; agrupación = [ ].\n3. Calcula con código el promedio por sexo y grupo, y la diferencia en %.\n4. Cuadra con la nómina total, con lo excluido y su motivo.\n5. Marca los grupos con diferencia ≥ 5 % y prepara su detalle. NO escribas justificaciones.\nNunca muestres un grupo con menos de 5 personas.',
        mira: [
          'Datos seudonimizados y mínimos.',
          'Definición validada antes de calcular.',
          'Cuadre y grupo mínimo.',
          'La IA marca; no justifica.',
        ] },
    ],
  },

  practica: [
    ['Sitúa a tu empresa', 'Con la tabla de la lección, escribe qué obligaciones le tocarían a tu empresa según su plantilla y en qué fechas. Anota las dudas para Legal.', 10],
    ['Calcula con datos ficticios', 'Con una exportación ficticia, calcula con el método 04.A1 la diferencia entre promedios por sexo en tres grupos y marca cuáles superan el 5 %.', 25],
    ['Revisa una oferta', 'Toma una oferta de empleo antigua y anota qué le falta o le sobra según la Ley de Empleo reformada.', 10],
  ],
  entregable: {
    titulo: 'El plan de transparencia retributiva de tu empresa',
    enunciado: 'Prepara, para tu empresa o para una ficticia de tamaño parecido, el plan de trabajo como en el ejemplo: qué obligaciones tiene y cuándo, cómo se prepararán los datos con IA, quién decide cada cosa y cómo se revisarán las ofertas. Sin datos reales: cifras ficticias o seudonimizadas. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Las obligaciones según la plantilla, con fechas y el artículo de donde salen.',
      'El tratamiento de los datos: qué columnas, seudonimización, grupo mínimo y cuadre.',
      'Quién decide qué: justificaciones, respuestas individuales, envío; y la revisión de ofertas.',
    ],
    rubrica: [
      ['Obligaciones', 'Genéricas o sacadas de un resumen.', 'Según la plantilla, con fechas y artículo.', 'Y una lista de dudas concretas para Legal.'],
      ['Datos', 'Datos identificables o todas las columnas.', 'Seudonimizados, solo lo necesario, con grupo mínimo.', 'Y un hook o comprobación automática que lo garantiza.'],
      ['Cálculo', 'Cifras sin definición ni cuadre.', 'Definición validada, código y cuadre con la nómina.', 'Y una ficha por cifra (definición, perímetro, fuente).'],
      ['Decisiones humanas', 'La IA justifica o responde sola.', 'La IA señala; personas justifican, revisan y firman.', 'Y la consulta a la representación legal está en el calendario.'],
      ['Ofertas y solicitudes', 'No se tratan.', 'Ofertas con retribución inicial y convenio; plazo de dos meses controlado.', 'Y sin preguntas de historial retributivo en ningún formulario.'],
    ],
    revisar: 'Actúa como responsable de compensación y beneficios de una multinacional, con buen conocimiento de la transparencia retributiva en España. Evalúa mi plan con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<plan>\n[pega aquí tu plan de transparencia retributiva]\n</plan>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi plan que lo justifique y una mejora concreta.\nDime también qué pregunta le harías a Legal que yo no he anotado.\nNo reescribas el plan y no des asesoramiento jurídico: señala.',
  },

  errores: [
    ['Pedir a la IA que justifique las diferencias.', 'La IA las señala; las personas las explican.'],
    ['Calcular con nombres y DNI.', 'Datos seudonimizados y solo las columnas necesarias.'],
    ['Publicar grupos de 2 o 3 personas.', 'Grupo mínimo de 5, impuesto con un hook.'],
    ['Fiarse de un resumen de la norma.', 'El articulado en el BOE y Legal.'],
  ],
  esencial: {
    resumen: [
      'RDL 39/2026: ofertas con retribución inicial y convenio; sin preguntar el historial retributivo.',
      'Derecho a pedir por escrito la retribución y las medias por sexo: respuesta en dos meses.',
      'Registro: justificar diferencias del 25 % (50 o más) o del 5 % (100 o más).',
      'Brecha a la Comisión: primera vez antes del 8/6/2027 (150 o más) o del 8/6/2031 (50 a 149).',
      'La IA prepara y comprueba; personas, Legal y la representación legal deciden.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['No sabes qué obligaciones tiene tu empresa', 'Plantilla + tabla de la lección, confirmado con Legal.'],
      ['Vas a calcular la brecha', 'Datos seudonimizados, definición validada y cuadre.'],
      ['Una diferencia supera el umbral', 'Marcarla y pasar el detalle a las personas responsables.'],
      ['Llega una solicitud individual', 'Registrar la fecha y responder por escrito antes de dos meses.'],
      ['Revisas ofertas de empleo', 'Retribución inicial, convenio y nada sobre el historial retributivo.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Cálculo de diferencias por sexo con datos seudonimizados', uso: 'En Claude Code, sobre una exportación seudonimizada.',
        texto: 'Te adjunto [exportación seudonimizada de retribución]: código, sexo, grupo profesional, jornada y conceptos.\n1. PERFIL sin calcular: filas, códigos repetidos, vacíos y jornadas distintas de la completa.\n2. Usa esta definición validada por Legal: conceptos que entran = [ ]; agrupación = [ ]; [cómo se trata la jornada parcial].\n3. Calcula con código, por grupo, el promedio por sexo y la diferencia en % sobre [referencia].\n4. CUADRA: la suma de lo usado frente a la nómina total, con lo excluido y su motivo.\n5. Marca los grupos con diferencia ≥ [5 % / 25 %]. NO escribas justificaciones: prepara solo el detalle (antigüedad, complementos, jornada) para quien las redacte.\nNunca muestres un grupo con menos de 5 personas; agrúpalo o indícalo como «no publicable».' },
    ],
  },
  repaso: [
    ['¿Qué deben incluir las ofertas de empleo según la Ley de Empleo reformada?', 'La retribución inicial del puesto y el convenio colectivo aplicable; y no se puede preguntar por el historial retributivo.'],
    ['¿En cuánto tiempo hay que responder a una solicitud de información retributiva?', 'Por escrito y en un máximo de dos meses desde la recepción.'],
    ['¿Cuándo debe una empresa de 600 personas dar por primera vez la información sobre la brecha?', 'Antes del 8 de junio de 2027 (empresas de 150 o más) y después cada año (250 o más).'],
    ['¿Quién escribe las justificaciones de las diferencias?', 'Las personas responsables, con Legal; la IA solo señala y prepara el detalle.'],
  ],
  masAlla: [
    ['Una fecha, dos versiones', 'El preámbulo habla del 7 de junio de 2027 (el calendario de la directiva) y el articulado de la disposición transitoria fija «antes del 8 de junio de 2027». Para planificar, manda el articulado, y Legal lo confirma.'],
    ['Encaje con el AI Act', 'Si algún día se usa IA para decidir salarios o promociones de personas concretas, eso entra en los usos de alto riesgo del ámbito del empleo (lección 08.2).'],
    ['No es asesoramiento jurídico', 'Cómo se agrupan los puestos, qué conceptos entran y qué se considera justificado lo decide tu empresa con su asesoría laboral. La norma es reciente: revisa siempre el texto vigente en el BOE.'],
  ],
  glosario: [
    ['Registro retributivo', 'Registro con los valores medios de la retribución desagregados por sexo que la empresa debe llevar.'],
    ['Brecha retributiva', 'Diferencia entre la retribución media de mujeres y hombres.'],
    ['Retribución inicial', 'Lo que se pagará al empezar en el puesto, que ahora debe figurar en la oferta.'],
    ['Grupo mínimo', 'Número mínimo de personas para mostrar las cifras de un grupo.'],
    ['Comisión para el seguimiento de la transparencia retributiva', 'Órgano nuevo al que las empresas de 50 o más facilitan la información sobre la brecha.'],
  ],
  fuentes: [
    ['BOE · Real Decreto-ley 39/2026, de 17 de noviembre (BOE-A-2026-24121)', 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24121'],
    ['EUR-Lex · Directiva (UE) 2023/970 de transparencia retributiva', 'https://eur-lex.europa.eu/eli/dir/2023/970/oj'],
  ],
};
