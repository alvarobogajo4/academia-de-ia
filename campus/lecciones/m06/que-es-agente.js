// Tema 8.1 · Flujo fijo o agente — formato de tema v8 (docs/plan-estudios-v8.md; rehecho el 2026-12-08 sobre la lección 06.1).
// Bloque 8 · Agentes y orquestación. Casos en cuatro sectores (finanzas, mercados, educación, RR. HH.); datos ficticios.
// Fuentes verificadas el 2026-12-08:
// - Anthropic · Building effective agents (19-12-2024): sistemas agénticos; flujos con rutas de código predefinidas frente a agentes
//   que dirigen su proceso; empezar por lo más simple y añadir complejidad solo si mejora el resultado medido; coste y latencia a
//   cambio de rendimiento; agentes para problemas abiertos con pasos impredecibles, en entornos de confianza; errores que se
//   acumulan; pruebas en entornos aislados con barreras; «verdad del entorno» en cada paso; condiciones de parada (máximo de
//   iteraciones); principios: simplicidad, transparencia e interfaz agente-ordenador; apéndice: atención al cliente y programación
//   como usos con criterios de éxito claros, bucles de retroalimentación y supervisión humana.
// - Anthropic · How we built our multi-agent research system (13-06-2025): agentes ≈4× tokens de un chat; multiagente ≈15×.
// El cálculo de errores en cascada (0,95^20) es aritmética ilustrativa, no un dato de una fuente.
window.LECCIONES_V5['06-01'] = {
  id: '06-01', modulo: '06', orden: 1, formato: 7,
  titulo: 'Flujo fijo o agente',
  subtitulo: 'La decisión que más dinero y más riesgo mueve en un proyecto con IA: cuánta autonomía darle al modelo',
  minutos: 44, minPractica: 45, dominios: ['D1'],
  aprender: [
    ['Definir con precisión', 'Llamada, flujo y agente, y la escalera de autonomía entre ellos, con el vocabulario que usa un arquitecto.'],
    ['Decidir con criterios', 'Seis criterios para saber si un agente compensa, con su coste (≈4 veces los tokens de un chat) y sus riesgos.'],
    ['Diseñar la autonomía', 'Condición de parada, límites, herramientas mínimas, puntos de aprobación y trazabilidad, y cómo defender la decisión ante un cliente.'],
  ],

  apertura: {
    encargo: [
      'Es tu primera semana como consultor de IA y tres clientes te piden lo mismo: <strong>«queremos un agente»</strong>. Una gestora quiere el informe mensual de su fondo. Una cadena de academias quiere responder dudas de alumnos sobre matrículas. Y un director financiero quiere entender <strong>por qué el margen bajó tres puntos</strong> en el trimestre.',
      'Si contestas «sí» a los tres, montarás dos sistemas caros, lentos e impredecibles y quizá uno bueno. Si sabes decidir el nivel de autonomía, entregarás tres soluciones baratas y fiables, y podrás explicar por qué. Esa es la decisión de este tema.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cuál de los tres encargos necesita de verdad un agente?',
        o: [
          ['El informe mensual del fondo', false, 'Sus pasos son siempre los mismos y debe salir igual cada mes: flujo. Sesión 1.'],
          ['Las dudas de los alumnos sobre matrículas', false, 'Tipos de pregunta conocidos y una fuente cerrada: una llamada bien preparada o un enrutador. Sesión 2.'],
          ['Por qué bajó el margen', true, 'Los pasos dependen de lo que se vaya encontrando: no se pueden escribir antes. Sesión 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Definición', minutos: 11,
      titulo: 'Llamada, flujo o agente: la escalera de autonomía',
      pregunta: '¿Qué es exactamente un agente, y qué no lo es?',
      problema: 'Los tres clientes usan la palabra «agente» para cosas distintas. Antes de decidir, necesitas una definición que puedas defender ante un perfil técnico.',
      idea: [
        'Anthropic llama <strong>sistemas agénticos</strong> a todo lo que combina un modelo con herramientas, y los divide en dos. En un <strong>flujo</strong> (workflow), el código fija el camino: paso 1, paso 2, paso 3, siempre igual. En un <strong>agente</strong>, el modelo decide el camino: elige una herramienta, mira el resultado y decide el siguiente paso, hasta cumplir el objetivo o llegar a un límite.',
        'Entre los dos hay una escalera. Abajo, una <strong>llamada</strong> bien preparada. Después, el flujo. Después, el <strong>agente acotado</strong>: decide sus pasos, pero con solo lectura, un máximo de pasos y aprobación antes de cualquier acción. Arriba, el <strong>agente autónomo</strong>, que actúa sin pedir permiso. La prueba para saber dónde estás: si puedes escribir los pasos antes de empezar, no necesitas un agente.',
      ],
      visual: { tipo: 'tabla', titulo: 'La escalera de autonomía', ancho: 700, cab: ['Nivel', 'Quién decide los pasos', 'Ejemplo'], filas: [
        ['Llamada', 'Nadie: una petición, una respuesta', 'Responder una duda con el reglamento de matrícula'],
        ['Flujo', 'El código, fijado en el diseño', 'El informe mensual del fondo: datos → cálculo → comentario'],
        ['Agente acotado', 'El modelo, con límites y aprobación', 'Investigar la caída del margen en solo lectura'],
        ['Agente autónomo', 'El modelo, actuando sin pedir permiso', 'Rara vez justificable en procesos de empresa'],
      ] },
      porDentro: [
        'La pieza común es el <strong>modelo aumentado</strong>: un modelo con acceso a búsqueda, herramientas y memoria. Lo que cambia entre niveles es <strong>quién decide el orden</strong> en que se usan esas capacidades. Por eso «usa IA» no dice nada del nivel: un flujo de cinco pasos con tres llamadas al modelo sigue siendo un flujo.',
        'Un agente funciona porque en cada paso recibe una <strong>señal real del entorno</strong>: el resultado de una consulta, el contenido de un archivo, una prueba que pasa o falla. Sin esa «verdad del entorno», va a ciegas: decide el siguiente paso sobre lo que imagina, no sobre lo que ha visto.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«El informe del fondo lo hace un agente de IA».',
         '«El informe del fondo es un flujo de cuatro pasos: carga de datos, cálculo de rentabilidades en código, comprobación de cuadre y comentario redactado por el modelo. Ningún paso lo decide el modelo».',
         'el nivel queda claro y defendible: el modelo redacta, pero el camino lo fija el diseño.'],
      ] },
      dilo: {
        termino: 'Sistema agéntico', en: 'agentic system',
        define: 'Sistema que combina un modelo de lenguaje con herramientas. Incluye los flujos (rutas fijadas en código) y los agentes (el modelo dirige de forma dinámica sus pasos y el uso de herramientas).',
        equipo: 'No todo lo que usa IA es un agente: si los pasos son siempre los mismos, es un flujo.',
        tecnico: 'Distinguimos workflows con rutas de código predefinidas de agentes que dirigen su propio uso de herramientas en bucle, con verdad del entorno en cada iteración.',
        direccion: 'Damos autonomía a la IA solo donde los pasos no se pueden prever; en lo repetitivo, flujos más baratos y controlables.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿En qué escalón está cada sistema?',
          cajas: ['Llamada', 'Flujo', 'Agente acotado'],
          items: [
            ['Resumir un informe anual de 40 páginas para un comité', 0, 'Una petición, una respuesta.'],
            ['Cada lunes: descargar precios, calcular la rentabilidad de la cartera y redactar el comentario', 1, 'Pasos fijos, aunque uno use el modelo.'],
            ['Averiguar por qué cae la finalización de un curso online cruzando registros, encuestas y calendarios', 2, 'Qué cruzar depende de lo que se encuentre.'],
            ['Clasificar cada factura y mandarla a su bandeja según el tipo', 1, 'Un enrutador es un flujo: el camino está diseñado.'],
          ] },
      ],
      llevate: 'Llamada, flujo, agente acotado, agente autónomo. Si puedes escribir los pasos antes de empezar, no necesitas un agente.',
    },
    {
      id: 's2', corto: 'Cuándo compensa', minutos: 12,
      recuerda: { h: 'escalon',
        p: '«¿Por qué no un agente para todo?» Según 01.4, ¿con qué criterio eliges el nivel?',
        r: 'El nivel más pequeño que resuelve bien la tarea: menos coste, menos tiempo y menos errores acumulados. Y se decide con una muestra, no con impresiones.' },
      titulo: 'Seis criterios para decidir, y lo que cuesta equivocarse',
      pregunta: '¿Cuándo compensa un agente y cuándo es un error caro?',
      problema: 'El cliente de las academias insiste: «Un agente es más moderno, y así no hay que programar flujos». Necesitas argumentos que se puedan defender con cifras.',
      idea: [
        'La regla de Anthropic: <strong>la solución más simple que funcione</strong>, y subir solo si una evaluación demuestra que mejora. Un agente compensa cuando se cumplen a la vez estas condiciones: los <strong>pasos no se pueden prever</strong>; el entorno da <strong>señales comprobables</strong> en cada paso (datos, pruebas, resultados); la tarea <strong>vale lo que cuesta</strong>; los errores son <strong>detectables y reversibles</strong>; <strong>no hace falta</strong> que el resultado sea idéntico cada vez; y hay <strong>supervisión humana</strong> en los puntos críticos.',
        'Si falla uno, se baja un escalón o se acota más. Los usos donde Anthropic ve más valor (programación y atención al cliente) comparten tres rasgos: criterios de éxito claros, retroalimentación que comprueba el avance y una persona que supervisa.',
      ],
      visual: { tipo: 'tabla', titulo: 'El coste de subir un escalón', ancho: 700, cab: ['', 'Flujo', 'Agente'], filas: [
        ['Tokens', 'Los de sus pasos, previsibles', 'Del orden de 4 veces un chat; con varios agentes, unas 15'],
        ['Tiempo', 'Fijo y conocido', 'Variable: de 10 pasos a 100'],
        ['Errores', 'Se detienen en una puerta entre pasos', 'Se acumulan si nada los detecta'],
        ['Auditoría', 'Cada ejecución sigue el mismo camino', 'Cada ejecución puede ser distinta: hacen falta trazas'],
      ] },
      porDentro: [
        'Los <strong>errores en cascada</strong> son matemáticas. Si cada paso acierta el 95 % de las veces y no hay comprobaciones, una tarea de 20 pasos sale bien entera solo un 36 % de las veces (0,95 elevado a 20). Por eso un flujo con puertas en código es más fiable para lo repetitivo, y por eso un agente necesita señales del entorno en cada paso: corrigen el rumbo antes de que el error se propague.',
        'Anthropic midió que un agente usa del orden de <strong>4 veces los tokens de un chat</strong>, y un sistema de varios agentes unas <strong>15 veces</strong>. Multiplicado por miles de ejecuciones al mes, elegir mal el escalón es una partida de presupuesto, no un matiz técnico.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Un agente para las dudas de matrícula: así se adapta a cualquier pregunta».',
         '«Las dudas son de 6 tipos conocidos y la fuente es un reglamento de 30 páginas. Propuesta: una llamada con el reglamento en contexto y respuesta con cita literal; lo que no esté en el reglamento, a secretaría. Un agente costaría varias veces más por consulta y no resolvería ningún fallo concreto».',
         'criterios en lugar de moda, y una cifra de coste que el cliente entiende.'],
      ] },
      dilo: {
        termino: 'Errores en cascada', en: 'compounding errors',
        define: 'Fenómeno por el que un error en un paso temprano de un proceso de varios pasos se propaga y amplifica en los siguientes cuando ningún control intermedio lo detecta.',
        equipo: 'En un proceso largo, un dato mal leído al principio contamina todo: por eso comprobamos entre pasos.',
        tecnico: 'Mitigamos la propagación de errores con gates deterministas en los flujos y con verificación contra el entorno en cada iteración del agente.',
        direccion: 'Elegimos la opción más simple que funciona: cuesta menos, falla menos y se puede auditar.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Un banco quiere un sistema que prepare el expediente de cada solicitud de préstamo de pymes.',
          datos: [
            ['Pasos', 'Siempre los mismos: documentación, ratios, alertas de riesgo y resumen'],
            ['Volumen', '400 expedientes al mes'],
            ['Regulación', 'Cada expediente debe poder auditarse igual'],
            ['Decisión final', 'La toma un analista de riesgos'],
          ],
          o: [
            ['Un agente que decida qué revisar en cada expediente', false, 'Pasos fijos y auditoría exigente: la variabilidad del agente es justo lo que no se quiere.'],
            ['Un flujo: extracción con el modelo, ratios en código, alertas con reglas y resumen del modelo; decide el analista', true, 'Pasos conocidos, cálculos exactos en código y el mismo camino para cada expediente.'],
            ['Un agente autónomo que apruebe los préstamos pequeños', false, 'Una decisión de crédito sobre una empresa sin una persona: riesgo regulatorio y reputacional.'],
          ],
          experto: 'Lo primero que miro es si los pasos se pueden escribir: aquí sí. Lo segundo, la auditoría: cada expediente tiene que seguir el mismo camino. Las dos cosas apuntan a un flujo; el modelo se queda en extraer y redactar.' },
      ],
      llevate: 'Agente solo si: pasos imprevisibles, señales comprobables, valor que justifica ≈4 veces el coste, errores detectables, sin necesidad de resultado idéntico y con supervisión. Si falla uno, baja un escalón.',
    },
    {
      id: 's3', corto: 'Diseñar la autonomía', minutos: 12,
      recuerda: { h: 'terminado',
        p: 'El agente puede tardar diez pasos o cien. Según 01.0, ¿qué tiene que estar escrito antes de que empiece?',
        r: 'Cuándo está terminado, qué no tocar, plan antes de actuar e informe final. Un agente añade dos más: límite de pasos y herramientas mínimas.' },
      titulo: 'Finanzas: un agente acotado para investigar el margen',
      pregunta: 'Cuando sí hace falta un agente, ¿qué se decide antes de dejarlo trabajar?',
      problema: 'El director financiero quiere saber por qué el margen bruto bajó del 41 % al 38 % en el trimestre. Hay contabilidad, ventas por producto, compras y tipos de cambio. Nadie sabe por dónde empezar: aquí sí hay agente.',
      idea: [
        'Un agente profesional se diseña con seis decisiones: <strong>objetivo</strong> comprobable; <strong>condición de parada</strong> (qué es «terminado» y un límite de pasos, tiempo o coste); <strong>herramientas mínimas</strong> (aquí, solo lectura); <strong>qué no puede tocar</strong>; <strong>cuándo pregunta</strong> (si se bloquea, si necesita otros datos, antes de cualquier acción); y <strong>trazabilidad</strong>: muestra su plan y cada conclusión lleva la consulta y la cifra que la apoyan.',
        'Anthropic resume el diseño en tres principios: <strong>simplicidad</strong>, <strong>transparencia</strong> (que se vea el plan y los pasos) y una buena <strong>interfaz con sus herramientas</strong>. Y recomienda probar mucho en entornos aislados, con barreras, antes de dejarlo trabajar con datos reales.',
      ],
      porDentro: [
        'La condición de parada es lo que separa un agente útil de uno que da vueltas o termina antes de tiempo. «Cuando tengas suficiente» deja la decisión al modelo; «tres hipótesis, cada una con su cifra y su consulta, o 40 pasos» la deja en tu diseño.',
        '<strong>Solo lectura</strong> no es un detalle. Un agente que investiga no necesita escribir en la contabilidad. Quitarle esa capacidad elimina de raíz el peor error posible, que es modificar datos financieros, en lugar de confiar en que no lo haga.',
      ],
      recorrido: {
        titulo: 'El agente del margen, de principio a fin',
        situacion: 'Empresa ficticia de distribución. El agente trabaja en Claude Code sobre copias de solo lectura de cuatro exportaciones. Así se ve cada paso.',
        pasos: [
          ['Tú', 'El encargo al agente (ficha convertida en prompt)',
            'Objetivo: explicar por qué el margen bruto bajó del 41 % al 38 % entre el 2.º y el 3.er trimestre.\n\nDatos (solo lectura, en datos/): contabilidad.csv, ventas_producto.csv, compras.csv, tipos_cambio.csv. No modifiques ningún archivo; escribe solo en salidas/.\nDiccionario de datos en datos/LEEME.md: léelo antes de nada.\n\nAntes de empezar, enséñame tu plan en pasos y espera mi visto bueno.\n\nReglas:\n- Toda cifra se calcula con código y se guarda la consulta en salidas/consultas/.\n- Separa hechos (cifra calculada) de hipótesis (interpretación).\n- Si un dato no está, escríbelo como «falta»; no lo supongas.\n\nTerminas cuando tengas hasta tres causas que expliquen al menos 2 de los 3 puntos, cada una con su cifra, su consulta y su peso en puntos de margen. Máximo 40 pasos.\nSi te bloqueas o necesitas otros datos, para y pregúntame.\nInforme final: salidas/margen.md con causas, cifras, lo que descartaste y lo que no has podido comprobar.',
            'Cada línea viene de una de las seis decisiones: objetivo, parada, herramientas, qué no tocar, cuándo preguntar y trazabilidad.'],
          ['Claude', 'El plan que propone el agente',
            '1. Leer LEEME.md y perfilar los cuatro archivos (filas, periodos, vacíos).\n2. Descomponer el margen: efecto precio, efecto coste y efecto mezcla de productos.\n3. Según lo que pese más, profundizar: por proveedor (coste), por familia (mezcla) o por divisa (compras en dólares).\n4. Comprobar que la suma de efectos explica la caída total.\n5. Informe.',
            'El paso 3 es la razón de que esto sea un agente: lo que haga depende de lo que salga en el 2. En un flujo tendrías que hacer los tres análisis siempre.'],
          ['Claude', 'Paso 2: la descomposición (con su consulta)',
            'Margen T2: 41,0 % · T3: 38,0 % · caída: 3,0 puntos\nEfecto coste: −2,1 p · efecto mezcla: −0,8 p · efecto precio: +0,1 p · residuo: −0,2 p\nConsulta guardada: salidas/consultas/02_descomposicion.py',
            'Señal del entorno: ahora sabe dónde mirar. Sin esta cifra, iría a ciegas.'],
          ['Claude', 'Paso 3: profundiza en el coste, descarta una hipótesis',
            'Compras en USD: 34 % del coste. Tipo de cambio medio T2 1,09 → T3 1,05 (euro más débil): explica −1,4 p.\nProveedor de embalaje: subida del 12 % desde julio: −0,6 p.\nHipótesis descartada: «subieron los portes». Los portes por pedido son estables (+0,3 %).',
            'Descartar con datos es tan valioso como encontrar: va en el informe para que nadie pierda tiempo en ello.'],
          ['Claude', 'Informe final (extracto)',
            'Causas (explican 2,8 de 3,0 puntos):\n1. Divisa: −1,4 p (hecho: compras en USD y tipo de cambio; consulta 03a)\n2. Mezcla: −0,8 p (hecho: más peso de la familia de menor margen; consulta 02)\n3. Embalaje: −0,6 p (hecho: subida del proveedor; consulta 03b)\nDescartado: portes.\nNo comprobado: si el cambio de mezcla es estacional (falta el histórico de 2025).\nPasos usados: 23 de 40.',
            null],
          ['Persona', 'Revisión del analista antes de ir a dirección',
            'Comprueba dos cifras a mano contra la contabilidad: cuadran. Pide el histórico de 2025 para la mezcla. Presenta las causas 1 y 3 como confirmadas y la 2 como «a confirmar».',
            'El agente investiga; la conclusión que llega a dirección la firma una persona que ha comprobado las cifras clave.'],
        ],
        clave: 'agente sí, pero acotado: solo lectura, plan visible, cifras con su consulta, hipótesis separadas de hechos, parada comprobable con límite de pasos y una persona que firma la conclusión.',
      },
      dilo: {
        termino: 'Condición de parada', en: 'stopping condition',
        define: 'Regla explícita que determina cuándo debe terminar un agente: al cumplirse un criterio de éxito comprobable o al alcanzar un límite de seguridad (pasos, tiempo o coste).',
        equipo: 'El agente sabe cuándo ha terminado y tiene un tope: no da vueltas sin fin.',
        tecnico: 'Criterio de éxito verificable y max_iterations, con plan expuesto, herramientas de solo lectura y confirmación humana antes de acciones con efectos.',
        direccion: 'El agente tiene un objetivo, un límite de coste y puntos donde decide una persona.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'La ficha de diseño de un agente que investiga la caída de matrículas en una academia. ¿Qué línea falla?',
          lineas: [
            'Objetivo: explicar la caída de matrículas de octubre frente al año anterior.',
            'Herramientas: lectura de matrículas, campañas y encuestas (copias sin datos personales).',
            'Termina cuando: considere que tiene suficiente información.',
            'Me pregunta antes de: escribir fuera de salidas/ o pedir otros datos.',
          ],
          fallo: 2,
          porque: '«Cuando considere» deja la parada a criterio del modelo: puede terminar antes de tiempo o no terminar nunca.',
          arreglo: 'Hasta tres causas que expliquen la mayor parte de la caída, cada una con su cifra y su consulta; máximo 40 pasos.' },
      ],
      llevate: 'Seis decisiones antes de dejar trabajar a un agente: objetivo, parada con límite, herramientas mínimas, qué no tocar, cuándo pregunta y trazabilidad.',
    },
    {
      id: 's4', corto: 'Defenderlo', minutos: 9,
      titulo: 'Defender la decisión ante un cliente o ante dirección',
      pregunta: '¿Cómo se presenta «no necesitáis un agente» sin perder el proyecto?',
      problema: 'Tienes la respuesta para los tres clientes: un flujo, una llamada y un agente acotado. Ahora hay que contárselo a personas que venían convencidas de querer «agentes».',
      idea: [
        'Un consultor no discute la palabra «agente»: <strong>traduce la petición a resultados</strong>. El cliente quiere que el informe salga solo, que las dudas se respondan bien o entender el margen. La propuesta se presenta como la forma más barata y fiable de conseguirlo, con su coste, su riesgo y cómo se medirá.',
        'La herramienta es un <strong>memo de decisión</strong> de una página: qué se pidió, qué se propone, por qué ese nivel y no uno más alto, coste estimado, riesgos con su control y cuándo se revisaría la decisión. La última parte es la que más confianza genera: «si el volumen se multiplica o aparecen pasos imprevisibles, subiremos un escalón».',
      ],
      porDentro: [
        'Decir «agente» vende, pero entregar un sistema impredecible destruye la confianza en el segundo mes. Proponer el escalón correcto, con la puerta abierta a subir, protege el proyecto y tu reputación. Y es exactamente lo que se evalúa en una entrevista de arquitectura: que sepas decir que no con argumentos.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Memo de decisión para la gestora',
        situacion: 'La gestora pidió «un agente para el informe mensual del fondo». Datos ficticios.',
        decisiones: [
          ['¿Qué resultado quieren de verdad?', 'Que el informe esté el día 3 de cada mes, sin errores en las rentabilidades y con un comentario que el gestor solo tenga que revisar.'],
          ['¿Qué nivel propongo?', 'Flujo: los pasos son siempre los mismos y el informe debe poder auditarse igual cada mes.'],
          ['¿Qué digo del agente?', 'Que no resuelve ningún fallo concreto de este caso, cuesta varias veces más por ejecución y hace cada informe distinto.'],
          ['¿Cuándo revisaríamos la decisión?', 'Si añaden análisis a medida que cambian cada mes: eso sí sería un agente acotado.'],
        ],
        resultado: { nombre: 'Memo de decisión · informe mensual del fondo',
          texto: 'Petición: «un agente para el informe mensual».\nResultado buscado: informe el día 3, rentabilidades sin errores, comentario listo para revisar.\nPropuesta: flujo de 4 pasos — carga de datos → rentabilidades en código → comprobación de cuadre con el administrador del fondo → comentario redactado por el modelo y revisado por el gestor.\nPor qué no un agente: pasos fijos, auditoría igual cada mes; un agente costaría varias veces más por ejecución y sería menos predecible.\nRiesgos y control: cifra errónea → cuadre automático; comentario impreciso → revisión del gestor; caída de un proveedor de datos → aviso y carga manual.\nMedición: días hasta el informe, errores detectados en el cuadre, cambios del gestor al comentario.\nRevisión de la decisión: si se añaden análisis a medida mensuales, se evaluará un agente acotado.' },
        clave: 'se traduce «agente» a resultados, se justifica el escalón con coste y riesgo, y se deja abierta la puerta a subir con un criterio claro.' },
      dilo: {
        termino: 'Memo de decisión', en: 'decision memo',
        define: 'Documento breve que registra una decisión de arquitectura: qué se pidió, qué se propone, alternativas descartadas con su motivo, coste, riesgos con su control y cuándo se revisará.',
        equipo: 'Dejamos por escrito por qué elegimos esto y cuándo lo cambiaríamos.',
        tecnico: 'Decision record con alternativas, trade-offs de coste, latencia y riesgo, y criterio de revisión.',
        direccion: 'Os proponemos la opción más fiable y barata que consigue el resultado, y os decimos cuándo convendría ir más allá.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el memo de decisión.',
          pasos: [
            ['Qué se pidió y qué resultado se busca', 'la petición traducida a resultados.'],
            ['La propuesta y su nivel de autonomía', 'el escalón elegido.'],
            ['Por qué no un escalón más alto', 'la alternativa descartada con su coste y su riesgo.'],
            ['Riesgos con su control y medición', 'cómo se sabrá que funciona.'],
            ['Cuándo se revisará la decisión', 'el criterio para subir de escalón.'],
          ] },
      ],
      llevate: 'No discutas la palabra: traduce la petición a resultados y presenta el escalón con su coste, su riesgo y cuándo subirías.',
    },
  ],

  taller: {
    intro: 'Cuatro escenarios de sectores distintos, una auditoría de una ficha de agente y un encargo que acotar. Todo se puede hacer leyendo, sin gastar tokens.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Mercados. Un family office quiere un sistema que ejecute órdenes de compra cuando una acción caiga un 10 %.',
        datos: [
          ['Regla', 'Fija y escrita: caída del 10 % frente al cierre anterior'],
          ['Acción', 'Comprar: mueve dinero real'],
          ['Frecuencia', 'Diaria'],
          ['Riesgo', 'Muy alto: una orden errónea no se deshace'],
        ],
        o: [
          ['Un agente que analice el mercado y decida cuándo comprar', false, 'La regla ya existe; dejar decidir al modelo una orden con dinero real es autonomía sin necesidad y con el máximo riesgo.'],
          ['Una regla en código que detecta la caída y prepara la orden; la confirma una persona', true, 'Es una regla fija: ni siquiera necesita modelo. Y una orden de dinero real lleva aprobación humana.'],
          ['Un flujo que redacte un informe y ejecute la orden sin confirmación', false, 'Ejecutar sin confirmación es el error irreversible que el diseño debe impedir.'],
        ],
        experto: 'Antes de elegir el nivel de IA pregunto si hace falta IA: una regla fija se programa. Y nada que mueva dinero real se ejecuta sin una persona, sea cual sea el nivel.' },
      { tipo: 'escenario', p: 'Escenario 2 · Educación. Una universidad quiere ayudar a 2.000 alumnos a elegir optativas según su expediente y sus intereses.',
        datos: [
          ['Entrada', 'Expediente, intereses y horarios: cada alumno distinto'],
          ['Pasos', 'Conocidos: requisitos, plazas, compatibilidad horaria y recomendación'],
          ['Riesgo', 'Medio: una recomendación errónea se corrige en secretaría'],
          ['Decisión', 'La matrícula la hace el alumno'],
        ],
        o: [
          ['Un agente por alumno que investigue el plan de estudios', false, 'Los pasos son conocidos aunque cada alumno sea distinto: variar los datos no convierte una tarea en abierta.'],
          ['Un flujo: requisitos, plazas y horarios en código; el modelo explica la recomendación con los datos de cada alumno', true, 'Las comprobaciones exactas en código y el modelo donde aporta: explicar en lenguaje claro.'],
          ['Una sola llamada con todo el plan de estudios y el expediente', false, 'Dejaría al modelo comprobar plazas y requisitos, que tienen respuesta exacta.'],
        ],
        experto: 'Que cada caso sea distinto no significa que los pasos lo sean. La pregunta es si el camino cambia, no si cambian los datos.' },
      { tipo: 'escenario', p: 'Escenario 3 · RR. HH. Un director pide «un agente» que detecte empleados con riesgo de irse y les mande una oferta de retención.',
        datos: [
          ['Datos', 'Evaluación, salario, antigüedad, encuestas'],
          ['Acción pedida', 'Enviar ofertas a personas concretas'],
          ['Marco', 'Decisión sobre personas: alto riesgo según el AI Act (lección 08.2)'],
          ['Uso real', 'Priorizar conversaciones de los managers'],
        ],
        o: [
          ['El agente autónomo que pidieron', false, 'Decisiones sobre personas sin una persona en medio: inaceptable legal y éticamente.'],
          ['Un análisis agregado de factores de rotación y una lista de prioridades que revisan los managers, sin ofertas automáticas', true, 'Se baja la autonomía hasta donde decide una persona, y se consulta al DPD antes de usar datos individuales.'],
          ['Un flujo que envía las ofertas solo a quienes superen un umbral', false, 'Sigue siendo una decisión automatizada sobre personas, aunque sea con regla.'],
        ],
        experto: 'Aquí el nivel de autonomía no lo decide la técnica, sino el riesgo sobre personas. Bajo hasta que decida un humano y llevo la propuesta al DPD antes de tocar datos individuales.' },
      { tipo: 'escenario', p: 'Escenario 4 · Finanzas. Un controller quiere conciliar cada mes 5.000 movimientos bancarios con la contabilidad.',
        datos: [
          ['Coincidencias exactas', 'El 85 % se concilia por importe, fecha y referencia'],
          ['Resto', 'Referencias incompletas, pagos agrupados, comisiones'],
          ['Riesgo', 'Medio: lo no conciliado lo revisa una persona'],
          ['Volumen', 'Alto'],
        ],
        o: [
          ['Un agente que concilie los 5.000 movimientos', false, 'Paga un agente para el 85 % que una regla resuelve gratis y sin errores.'],
          ['Reglas en código para el 85 %; para el 15 %, el modelo propone una conciliación con su motivo y la confirma una persona', true, 'Cada parte en su escalón: reglas para lo exacto, modelo para lo ambiguo, persona para confirmar.'],
          ['Una llamada con los 5.000 movimientos', false, 'No caben bien y el modelo no es fiable para cuadrar importes.'],
        ],
        experto: 'Divido el problema: lo exacto con reglas y lo ambiguo con el modelo. Casi siempre la respuesta profesional es una mezcla de escalones, no un único sistema.' },
      { tipo: 'auditar', p: 'Auditoría · Ficha de diseño de un agente que prepara propuestas de formación para clientes de una academia. Hay cuatro fallos.',
        lineas: [
          'Objetivo: proponer un plan de formación a partir del diagnóstico del cliente.',
          '¿Por qué no basta un flujo?: los módulos dependen de lo que pida cada departamento.',
          'Termina cuando: el plan le parezca completo.',
          'Herramientas: lectura del diagnóstico y del catálogo; escritura en el CRM de clientes.',
          'No puede tocar: los precios del catálogo.',
          'Me pregunta antes de: nada; trabaja de forma autónoma para ahorrar tiempo.',
          'Se prueba en: el primer cliente real que llegue.',
        ],
        fallos: [
          [2, 'Parada a criterio del modelo.', 'Plan con 3-5 módulos, cada uno con su evidencia del diagnóstico; máximo 30 pasos.'],
          [3, 'Escribir en el CRM no es necesario para proponer un plan: es una capacidad que sobra y un riesgo.', 'Solo lectura; la propuesta se guarda como documento y la registra una persona.'],
          [5, 'Sin ningún punto de aprobación, la propuesta podría llegar al cliente sin revisar.', 'Pregunta si le faltan datos y antes de cualquier envío; la propuesta la revisa un consultor.'],
          [6, 'Probar con un cliente real convierte al cliente en conejillo de indias.', 'Probar en un entorno aislado con 5 diagnósticos ficticios, uno con trampa.'],
        ] },
      { tipo: 'mejorar', p: 'Acota este encargo a un agente.',
        original: 'Investiga por qué han subido las devoluciones en la tienda online. Tienes acceso a todo. Avísame cuando lo tengas.',
        modelo: 'Objetivo: explicar la subida de devoluciones de la tienda online en noviembre frente a octubre.\nDatos (solo lectura): pedidos.csv, devoluciones.csv, productos.csv y valoraciones.csv en datos/; no modifiques nada y escribe solo en salidas/.\nAntes de empezar, enséñame tu plan.\nCada cifra, con su consulta guardada; separa hechos de hipótesis; si falta un dato, escribe «falta».\nTerminas cuando tengas hasta tres causas que expliquen la mayor parte de la subida, cada una con su cifra. Máximo 40 pasos.\nSi necesitas otros datos o te bloqueas, para y pregúntame.',
        mira: [
          'Objetivo con periodo y comparación.',
          'Solo lectura y carpeta de salida.',
          'Plan visible y trazabilidad de cada cifra.',
          'Parada comprobable con límite de pasos y cuándo preguntar.',
        ] },
    ],
  },

  practica: [
    ['Clasifica tus procesos (sin gastar tokens)', 'Elige cinco procesos de tu trabajo o de un proyecto personal y sitúa cada uno en la escalera con los seis criterios. Justifica cada uno en una línea.', 15],
    ['Escribe un memo de decisión', 'Para el proceso donde alguien te pediría «un agente», escribe el memo de una página con la plantilla.', 20],
    ['Opcional: acota un agente real', 'Si tienes un caso abierto de verdad, rellena la ficha de diseño y pruébalo con datos ficticios en Claude Code.', 30],
  ],
  entregable: {
    titulo: 'Memo de decisión: flujo o agente',
    enunciado: 'Elige un caso de cualquiera de tus ámbitos (finanzas, mercados, educación, RR. HH. o un proyecto personal) donde alguien pediría «un agente». Escribe el memo de decisión con la plantilla: la petición traducida a resultados, el escalón elegido con los seis criterios, la alternativa descartada con su coste y su riesgo, y cuándo revisarías la decisión. Si el resultado es un agente, añade su ficha de diseño.',
    entrega: [
      'El memo de decisión de una página.',
      'La aplicación de los seis criterios, uno por línea.',
      'Si es un agente, la ficha de diseño con parada, límites, herramientas y aprobaciones.',
    ],
    rubrica: [
      ['Definición del nivel', 'Usa «agente» para cualquier cosa con IA.', 'Sitúa el caso en la escalera con su motivo.', 'Y separa las partes del caso que van en escalones distintos.'],
      ['Criterios', 'Elige por intuición o por moda.', 'Aplica los seis criterios con datos del caso.', 'Y cuantifica el coste de subir un escalón.'],
      ['Diseño de la autonomía', 'Sin parada ni límites.', 'Parada comprobable, límite, herramientas mínimas y aprobaciones.', 'Y trazabilidad: plan visible y cada conclusión con su evidencia.'],
      ['Comunicación', 'Discute la palabra «agente».', 'Traduce la petición a resultados y justifica con coste y riesgo.', 'Y fija cuándo se revisaría la decisión.'],
    ],
    revisar: 'Actúa como socio de una consultora de IA que revisa la propuesta de un consultor antes de enviarla a un cliente. Evalúa este memo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<memo>\n[pega aquí el caso, el memo y, si la hay, la ficha del agente]\n</memo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿el cliente aceptaría la propuesta? ¿Qué objeción pondría y cómo la responderías?\nNo reescribas el memo: señala.',
  },

  errores: [
    ['Llamar «agente» a cualquier sistema con IA.', 'Situarlo en la escalera: llamada, flujo, agente acotado o autónomo.'],
    ['Un agente para pasos que se pueden escribir de antemano.', 'Flujo con puertas en código: más barato, predecible y auditable.'],
    ['Agente sin condición de parada ni límite de pasos.', 'Criterio comprobable y máximo de pasos, tiempo o coste.'],
    ['Dar al agente capacidades que no necesita.', 'Herramientas mínimas: solo lectura si investiga; aprobación antes de cualquier acción.'],
  ],
  clave: {
    frases: [
      { cuando: 'Te piden «un agente»', frase: '¿Puedo escribir los pasos antes de empezar? Si sí, es un flujo.', evita: 'Aceptar la palabra sin decidir el nivel.' },
      { cuando: 'Sí hace falta un agente', frase: 'Termina cuando [criterio comprobable]. Máximo [n] pasos.', evita: '«Avísame cuando lo tengas».' },
      { cuando: 'El agente investiga datos', frase: 'Solo lectura; escribe solo en salidas/. Cada cifra, con su consulta.', evita: 'Acceso a todo «por si acaso».' },
      { cuando: 'Lo presentas a un cliente', frase: 'La opción más fiable y barata que consigue el resultado; subiremos de escalón si [criterio].', evita: 'Discutir si «agente» es la palabra correcta.' },
    ],
    ejemplos: [
      ['Un agente para el informe mensual.', 'Flujo de 4 pasos con cálculos en código y comentario del modelo.', 'pasos fijos, el escalón más bajo.'],
      ['Investiga el margen; tienes acceso a todo.', 'Solo lectura, plan primero, cifras con su consulta, tres causas o 40 pasos.', 'agente acotado y trazable.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Los datos de cada caso cambian, pero los pasos son siempre los mismos. ¿Qué nivel?',
        o: [['Agente', false, 'Que cambien los datos no cambia el camino.'], ['Flujo', true, 'El camino se puede escribir de antemano.'], ['Agente autónomo', false, 'Más autonomía sin ningún motivo.']] },
      { tipo: 'detectar', p: '¿Qué línea del encargo al agente es un riesgo?',
        lineas: ['Objetivo: explicar la caída de ventas de octubre.', 'Tienes permiso para editar las tablas de ventas si encuentras errores.', 'Cada cifra con su consulta.', 'Máximo 30 pasos.'],
        fallo: 1, porque: 'Un agente que investiga no debe modificar los datos que analiza.', arreglo: 'Solo lectura; los errores se listan en salidas/ para que los corrija una persona.' },
    ],
  },
  chuleta: {
    titulo: 'Flujo fijo o agente',
    puntos: [
      'Escalera: llamada → flujo → agente acotado → agente autónomo. Si puedes escribir los pasos, no es un agente.',
      'Seis criterios: pasos imprevisibles, señales comprobables, valor frente a ≈4 veces el coste, errores detectables, sin necesidad de resultado idéntico, supervisión.',
      'Seis decisiones: objetivo, parada con límite, herramientas mínimas, qué no tocar, cuándo pregunta, trazabilidad.',
    ],
    plantilla: 'Encargo a un agente con límites',
  },
  entrevista: [
    ['¿Cuál es la diferencia entre un flujo y un agente, y cómo decides cuál usar?',
     'En un flujo, el código fija la ruta y el modelo ejecuta pasos concretos; en un agente, el modelo decide en bucle qué herramienta usar y cuándo ha terminado. Decido con una prueba simple: si puedo escribir los pasos de antemano, es un flujo. Solo subo a un agente si los pasos dependen de lo que se encuentre, hay señales comprobables en cada paso y el valor justifica un coste del orden de cuatro veces el de un chat. Y casi siempre acoto: solo lectura, máximo de pasos y aprobación humana antes de acciones con efectos.',
     'Que no confundas «usa IA» con «es un agente» y que justifiques con coste, fiabilidad y riesgo, no con moda.'],
    ['Un cliente te pide un agente para un proceso repetitivo. ¿Qué haces?',
     'Traduzco la petición a resultados (qué quiere conseguir y cómo lo medirá) y propongo el escalón más bajo que lo consigue, normalmente un flujo con comprobaciones en código y el modelo en los pasos de lectura o redacción. Lo presento en un memo con la alternativa descartada, su coste y su riesgo, y un criterio para revisar la decisión si el proceso cambia. No discuto la palabra: entrego el resultado.',
     'Orientación a negocio y capacidad de decir que no con argumentos sin perder al cliente.'],
    ['¿Cuáles son los principales riesgos de un agente en producción y cómo los mitigas?',
     'Errores que se acumulan entre pasos, que no pare o pare antes de tiempo, que use capacidades que no necesita, coste variable y ejecuciones difíciles de auditar. Los mitigo con señales del entorno en cada paso, condición de parada comprobable con límite de pasos, herramientas mínimas (solo lectura si investiga), aprobación humana antes de acciones irreversibles, trazas de cada ejecución y pruebas en un entorno aislado antes de los datos reales.',
     'Que pienses en producción y en control, no solo en la demo.'],
    ['¿Cómo estimas si un agente compensa económicamente?',
     'Comparo el coste por ejecución del agente frente al flujo (tokens por paso por número de pasos esperado; como referencia, un agente consume del orden de 4 veces los tokens de un chat), multiplico por el volumen mensual y lo pongo frente al valor de la tarea y al coste de sus errores. Si un flujo resuelve el 90 % de los casos, suelo combinar: flujo para lo previsible y agente acotado solo para las excepciones abiertas.',
     'Que sepas convertir una decisión técnica en una cifra de negocio.'],
  ],
  esencial: {
    resumen: [
      'Sistema agéntico = modelo + herramientas. Flujo: el código decide la ruta. Agente: la decide el modelo en bucle.',
      'Escalera: llamada → flujo → agente acotado → agente autónomo. Si los pasos se pueden escribir, no es un agente.',
      'Agente solo si se cumplen los seis criterios; cuesta del orden de 4 veces un chat y sus errores se acumulan.',
      'Diseño: objetivo, parada con límite, herramientas mínimas, qué no tocar, cuándo pregunta y trazabilidad; pruebas en entorno aislado.',
      'Ante un cliente: traducir la petición a resultados y presentar el escalón en un memo de decisión.',
    ],
    tabla: { titulo: 'Qué nivel elegir', cab: ['Si la tarea…', 'Elige', 'Ojo con'], filas: [
      ['Se resuelve con una respuesta y una fuente', 'Una llamada bien preparada', 'Citas y «no lo sé» si falta información'],
      ['Tiene pasos fijos, aunque los datos cambien', 'Flujo con puertas en código', 'Que el modelo calcule lo exacto'],
      ['Mezcla una parte exacta y otra ambigua', 'Reglas para lo exacto y modelo para lo ambiguo', 'Un único sistema para todo'],
      ['Tiene pasos que dependen de lo que se encuentra', 'Agente acotado', 'Solo lectura, parada con límite y trazas'],
      ['Necesita resultados idénticos y auditables', 'Flujo', 'La variabilidad del agente'],
      ['Decide sobre personas, dinero o clientes', 'Baja la autonomía hasta que decida una persona', 'Riesgo legal (AI Act, RGPD) y reputacional'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Encargo a un agente con límites', uso: 'Para delegar una tarea abierta en Claude Code o en Claude con archivos.',
        texto: 'Objetivo: [qué quiero saber o conseguir, con periodo y comparación].\nDatos (solo lectura): [archivos o carpeta]. No modifiques nada; escribe solo en [carpeta de salida].\nContexto: [diccionario de datos o dónde está].\nAntes de empezar, enséñame tu plan en pasos y espera mi visto bueno.\nReglas: cada cifra con su consulta guardada; separa hechos de hipótesis; si falta un dato, escribe «falta».\nTerminas cuando [criterio comprobable]. Máximo [n] pasos.\nPara y pregúntame si [condición de bloqueo] o antes de [acción con efectos].\nInforme final en [archivo]: conclusiones con evidencia, lo descartado y lo no comprobado.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Ficha de diseño de un agente', uso: 'Antes de montar cualquier agente.',
        texto: 'Objetivo: [qué debe conseguir, en una frase comprobable]\n¿Por qué no basta un flujo?: [qué pasos no se pueden prever]\nCriterios (6): pasos imprevisibles [ ] · señales comprobables [ ] · valor frente al coste [ ] · errores detectables [ ] · no exige resultado idéntico [ ] · supervisión [ ]\nTermina cuando: [resultado + cómo se comprueba]\nLímite de seguridad: [máx. pasos / tiempo / coste]\nHerramientas: [solo las necesarias; solo lectura si investiga]\nNo puede tocar: [carpetas, datos, acciones]\nMe pregunta antes de: [enviar, escribir, borrar, cuando se bloquea]\nTrazabilidad: [plan visible, consultas guardadas, informe final]\nSe prueba en: [entorno aislado con datos ficticios, con un caso trampa]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Memo de decisión: flujo o agente', uso: 'Para presentar la decisión a un cliente o a dirección.',
        texto: 'Petición: [lo que pidieron, con sus palabras]\nResultado buscado: [qué quieren conseguir y cómo lo medirán]\nPropuesta: [escalón elegido y sus pasos]\nPor qué no un escalón más alto: [coste, previsibilidad, riesgo]\nRiesgos y control: [riesgo → control]\nCoste estimado: [por ejecución y por mes]\nMedición: [indicadores]\nRevisión de la decisión: [cuándo subiríamos de escalón]' },
    ],
  },
  repaso: [
    ['¿Qué diferencia un flujo de un agente?', 'En el flujo, el código fija la ruta; en el agente, el modelo decide sus pasos y herramientas en bucle según lo que encuentra.'],
    ['¿Cuáles son los cuatro escalones de autonomía?', 'Llamada, flujo, agente acotado y agente autónomo.'],
    ['¿Qué seis criterios deben cumplirse para un agente?', 'Pasos imprevisibles, señales comprobables, valor que justifica el coste, errores detectables y reversibles, sin necesidad de resultado idéntico y supervisión humana.'],
    ['¿Por qué se acumulan los errores en un proceso largo?', 'Porque un error en un paso contamina los siguientes si nada lo detecta: con un 95 % de acierto por paso, 20 pasos salen bien solo un 36 % de las veces.'],
    ['¿Qué seis decisiones se toman antes de dejar trabajar a un agente?', 'Objetivo, condición de parada con límite, herramientas mínimas, qué no puede tocar, cuándo pregunta y trazabilidad.'],
  ],
  masAlla: [
    ['El modelo aumentado', 'La pieza de partida de todo sistema agéntico: un modelo que puede buscar, usar herramientas y recordar. MCP es una de las formas de conectarle herramientas (bloque de herramientas e integración).'],
    ['Una guía con años', 'El artículo de Anthropic sobre agentes es de finales de 2024, y la propia página avisa de que parte de lo que dice sobre herramientas concretas ha quedado superado. Los principios (simplicidad, transparencia y buenas herramientas) siguen vigentes.'],
    ['Lo que viene en el bloque', 'Por dentro de un agente (el bucle y las herramientas), patrones de orquestación, subagentes, contexto y memoria, plataformas (Claude.ai, sin código y Agent SDK), control y evaluación.'],
  ],
  glosario: [
    ['Sistema agéntico', 'Modelo de lenguaje combinado con herramientas; incluye flujos y agentes.'],
    ['Agente acotado', 'Agente que decide sus pasos con límites: herramientas mínimas, parada con límite y aprobación humana.'],
    ['Errores en cascada', 'Propagación de un error temprano a los pasos siguientes de un proceso.'],
    ['Condición de parada', 'Criterio comprobable o límite de seguridad que hace terminar a un agente.'],
    ['Memo de decisión', 'Documento breve que registra una decisión de arquitectura con alternativas, coste, riesgos y criterio de revisión.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Anthropic · How we built our multi-agent research system', 'https://www.anthropic.com/engineering/multi-agent-research-system'],
  ],
};
