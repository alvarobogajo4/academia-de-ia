// Lección 08.3 · Caso de negocio — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: de la cartera de propuestas, el organigrama mensual de dirección necesita un caso de negocio (cifras ficticias).
// Lección de método: combina el coste (01.2 y 07.A2), la evaluación (07.1) y los riesgos (08.1 y 08.2). Fuentes: Claude Docs · Pricing y Develop tests.
window.LECCIONES_V5['08-03'] = {
  id: '08-03', modulo: '08', orden: 3, formato: 7,
  titulo: 'Caso de negocio',
  subtitulo: 'Convertir una idea de IA en una propuesta que dirección pueda aprobar: valor, coste, riesgo y cómo se medirá',
  minutos: 28, minPractica: 50, dominios: ['D1'],
  aprender: [
    ['Medir antes de prometer', 'La situación de hoy con cifras medidas y el valor que se puede comprobar.'],
    ['Probar y sumar todo el coste', 'Un piloto pequeño con evaluación y el coste completo, con las horas de las personas.'],
    ['Presentar riesgo y parada', 'Cada riesgo con su control, cómo se medirá y cuándo se para.'],
  ],

  apertura: {
    encargo: [
      'De la cartera de propuestas, la que más ilusión le hace a tu responsable es la tuya: el <strong>organigrama mensual de dirección</strong>. Hoy lo preparas a mano en PowerPoint a partir de la exportación del sistema de RR. HH.; quieres que Claude genere el borrador y que Power Automate lo deje en la carpeta de dirección.',
      'Tu responsable dice: «Tráeme algo que pueda llevar al comité». Todas las cifras de esta lección son ficticias.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué hace más creíble tu propuesta ante el comité?',
        o: [
          ['Que con IA se ahorrará muchísimo tiempo', false, 'Una promesa sin cifra no se puede comprobar ni aprobar.'],
          ['Un piloto medido, el coste completo y los riesgos con su control', true, 'Así el comité no tiene que creerte: puede comprobar. Sesiones 2 y 3.'],
          ['Que el coste de la IA es solo de unos euros', false, 'El coste que más pesa son las horas de personas.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Medir hoy', minutos: 8,
      titulo: 'Primero, cuánto cuesta hoy',
      pregunta: '¿Con qué cifras empieza un caso de negocio?',
      problema: 'Si te preguntan cuánto tardas hoy en el organigrama, tu respuesta honesta es «unas quince horas, más o menos». Y no sabes cuántos errores ha tenido.',
      idea: [
        'Una buena idea de IA no se aprueba por ser buena: se aprueba cuando quien tiene presupuesto ve <strong>valor medible</strong>, <strong>coste completo</strong> y <strong>riesgo controlado</strong>. Y todo empieza por la <strong>situación de hoy, medida</strong>: horas, errores, plazos, de las últimas semanas, no estimaciones al aire.',
        'El valor no siempre es tiempo. Puede ser <strong>errores evitados</strong> (un responsable equivocado en el organigrama de dirección) o <strong>decisiones mejores</strong>. Sea cual sea, se define con un indicador que se pueda comprobar antes y después.',
      ],
      porDentro: [
        'Medir dos o tres semanas antes de proponer cuesta poco y cambia la conversación: «12 horas de media en tres meses medidos, con 3 errores en el trimestre» se discute; «muchas horas» no.',
        'Separa siempre lo <strong>medido</strong> de lo <strong>previsto</strong>. Las previsiones se marcan como tales; mezclarlas con lo medido es la forma más rápida de perder credibilidad.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Con IA ahorraremos muchísimo tiempo en el organigrama».',
         '«Hoy cuesta 12 h al mes (media de tres meses medidos: 12, 11 y 13 h) y tuvo 3 errores el último trimestre: un responsable equivocado y dos vacantes sin marcar».',
         'cifras medidas, con su periodo y su fuente.'],
      ] },
      dilo: {
        termino: 'Línea base', en: 'baseline',
        define: 'Medida de la situación actual, con su periodo y su fuente, con la que se compara el resultado del proyecto.',
        equipo: 'Antes de proponer, medimos cuánto nos cuesta hoy.',
        tecnico: 'Baseline de tiempo y tasa de error con tres periodos medidos; previsiones marcadas aparte.',
        direccion: 'Partimos de cifras medidas, no de estimaciones.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Medido o previsto?',
          cajas: ['Medido', 'Previsto (marcar como tal)'],
          items: [
            ['12 h al mes de media en tres meses apuntados', 0, 'Sale de un registro.'],
            ['Con IA tardaremos unas 3 h', 1, 'Hasta el piloto, es una previsión.'],
            ['3 errores en el registro de correcciones del trimestre', 0, 'Sale de un registro.'],
            ['Ahorraremos 100 h al año', 1, 'Es un cálculo sobre previsiones.'],
          ] },
      ],
      llevate: 'Primero la situación de hoy, medida, con periodo y fuente. Lo previsto, marcado aparte.',
    },
    {
      id: 's2', corto: 'Piloto y coste', minutos: 10,
      recuerda: { h: 'probar',
        p: "Antes de pedir la inversión grande, quieres demostrar que funciona. Según 03.2, ¿cómo se comprueba algo antes de darlo por bueno?",
        r: "Con casos de respuesta conocida, incluida alguna trampa. En un caso de negocio eso es un piloto pequeño con evaluación (07.1): cifras de antes y después, no impresiones." },
      titulo: 'Un piloto pequeño y el coste completo',
      pregunta: '¿Qué se prueba antes y qué costes se cuentan?',
      problema: 'Para llevar cifras con IA, no previsiones, necesitas probarlo. Y cuando sumas costes, la tentación es poner solo lo que cuesta la IA.',
      idea: [
        'Un <strong>piloto pequeño con evaluación</strong> antes de la inversión grande: un mes, un área, con cifras de antes y después y una comprobación de calidad (lección 07.1), no solo de tiempo. Así el caso pasa de prometer a demostrar.',
        'Y el <strong>coste completo</strong>. El error típico es presentar solo el coste de la IA y olvidar lo que más pesa: el <strong>desarrollo</strong>, el <strong>mantenimiento</strong> y las horas de <strong>supervisión humana</strong>. Con eso se calcula el ahorro neto y en cuánto tiempo se recupera el desarrollo.',
      ],
      porDentro: [
        'Si la IA va por licencias que la empresa ya tiene (Copilot Chat, Power Automate), su coste adicional puede ser cero; si va por la API, se calcula con tokens por caso y casos al mes (lecciones 01.2 y 07.A2). En los dos casos, las horas de personas suelen pesar más.',
        'El mantenimiento resta del ahorro cada mes. Olvidarlo hace que la inversión parezca recuperarse antes de lo real.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Piloto y coste del organigrama mensual',
        situacion: 'Un mes, un área (Operaciones, 180 personas), con la exportación ficticia del sistema de RR. HH.',
        decisiones: [
          ['¿Qué piloto?', 'Octubre, Operaciones. Cada línea de dependencia del borrador se compara por código con la exportación (07.1). Resultado: de 12 h a 2,5 h, revisión incluida, y 0 errores en la comprobación.'],
          ['¿Qué costes?', 'IA: 0 € adicionales (Copilot Chat y Power Automate ya licenciados). Desarrollo: 16 h. Mantenimiento: 1 h al mes. La revisión humana va dentro de las 2,5 h.'],
          ['¿Ahorro neto?', '12 − 2,5 − 1 = 8,5 h al mes. Las 16 h de desarrollo se recuperan en unos dos meses.'],
        ],
        resultado: { nombre: 'Piloto y coste · organigrama mensual (cifras ficticias)',
          texto: 'Piloto: octubre, Operaciones (180 personas)\nAntes: 12 h/mes (media de 3 meses medidos) · 3 errores/trimestre\nDespués: 2,5 h/mes, revisión incluida · 0 errores en la comprobación automática\nCoste: IA 0 € adicionales (licencias existentes) + desarrollo 16 h + mantenimiento 1 h/mes\nAhorro neto: 12 − 2,5 − 1 = 8,5 h/mes → el desarrollo se recupera en ~2 meses' },
        clave: 'el piloto comprueba también la calidad, no solo el tiempo, y el mantenimiento resta del ahorro cada mes.' },
      dilo: {
        termino: 'Coste total de propiedad', en: 'total cost of ownership',
        define: 'Todo lo que cuesta una solución a lo largo de su vida: licencias o uso, desarrollo, mantenimiento, supervisión y formación, no solo el precio de la herramienta.',
        equipo: 'El coste de verdad son nuestras horas, no los euros de la IA.',
        tecnico: 'TCO con desarrollo, mantenimiento mensual, revisión humana y coste variable de uso; payback sobre ahorro neto.',
        direccion: 'Os presentamos el coste completo y cuándo se recupera, con cifras de un piloto real.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El organigrama pasa de 12 h a 2,5 h, con 1 h al mes de mantenimiento y 16 h de desarrollo. ¿En cuánto se recupera?',
          o: [
            ['En unos 2 meses (8,5 h netas al mes)', true, '12 − 2,5 − 1 = 8,5; 16 / 8,5 ≈ 1,9 meses.'],
            ['En algo más de 1 mes (9,5 h al mes)', false, 'Te has olvidado de restar el mantenimiento.'],
            ['No se puede saber sin el precio de la API', false, 'Aquí la IA va por licencias existentes; lo que cuenta son las horas.'],
          ] },
      ],
      llevate: 'Piloto pequeño con evaluación antes de la inversión grande. Coste completo: IA, desarrollo, mantenimiento y supervisión; ahorro neto y plazo de recuperación.',
    },
    {
      id: 's3', corto: 'Riesgos y parada', minutos: 10,
      recuerda: { h: 'terminado',
        p: "Según 01.0, todo encargo lleva su «terminado cuando». ¿Qué es lo equivalente en un caso de negocio?",
        r: "El criterio de parada: cuándo se corta el proyecto si no funciona. Le dice a dirección cuánto arriesga como máximo." },
      titulo: 'Riesgos con su control, medición y cuándo se para',
      pregunta: '¿Qué convierte un buen cálculo en una propuesta aprobable?',
      problema: 'Las cifras salen bien. Pero el comité preguntará qué puede salir mal, cómo sabrá que sigue funcionando y qué pasa si no.',
      idea: [
        'Cada <strong>riesgo con su control</strong>: datos personales (lección 08.1), regulación (08.2), errores que llegan a dirección, dependencia de una persona. Un riesgo sin control es una objeción; con control, es una prueba de que lo has pensado.',
        'Y el <strong>plan de medición</strong>: qué indicadores, cada cuánto y quién los revisa, con un <strong>criterio de parada</strong> escrito («se para si dos meses seguidos llega un error a dirección o el ahorro baja de 5 h al mes»). Decir antes cuándo pararías da credibilidad: no pides un cheque en blanco. Todo, en una página que un directivo lee en dos minutos.',
      ],
      porDentro: [
        'No infles las cifras. Un caso de negocio exagerado que luego no se cumple te quita credibilidad para el siguiente. Mejor prometer menos y entregar más.',
        'Si algún día vendes un proyecto así a un cliente, el caso de negocio es tu propuesta comercial: la misma estructura, con el precio de tu trabajo.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El caso de negocio en una página',
        situacion: 'Con el piloto y el coste de la sesión 2, falta lo que el comité preguntará: riesgos, medición, parada y qué pides.',
        decisiones: [
          ['¿Qué riesgos?', 'Datos personales internos: mismos permisos que hoy, carpeta restringida. Error que llega a dirección: comprobación automática y revisión humana. Que solo yo sepa mantenerlo: procedimiento escrito.'],
          ['¿Cómo se mide?', 'Horas al mes y errores detectados, revisados cada mes por el responsable de People Analytics.'],
          ['¿Cuándo se para?', 'Si dos meses seguidos llega un error a dirección, o si el ahorro baja de 5 h al mes.'],
          ['¿Qué pido?', 'Aprobación para extenderlo a todas las áreas en enero y 16 h de mi tiempo en diciembre.'],
        ],
        resultado: { nombre: 'Caso de negocio en una página · organigrama mensual (cifras ficticias)',
          texto: 'Problema: el organigrama mensual de dirección cuesta hoy 12 h/mes (media de 3 meses medidos), con 3 errores en el último trimestre.\nPropuesta: Claude genera el borrador desde la exportación; una comprobación automática compara cada dependencia; Power Automate lo deja en SharePoint. Una persona revisa y publica.\nPiloto: octubre, Operaciones (180 personas) → de 12 h a 2,5 h y 0 errores en la comprobación.\nCoste: IA 0 € adicionales + desarrollo 16 h + mantenimiento 1 h/mes.\nValor: 8,5 h/mes netas (se recupera en ~2 meses) y dependencias comprobadas siempre.\nRiesgos y control: datos personales internos → mismos permisos que hoy · error a dirección → comprobación + revisión humana · dependencia de una persona → procedimiento escrito.\nMedición: horas/mes y errores, cada mes, por el responsable de People Analytics. Se para si 2 meses seguidos llega un error a dirección o el ahorro baja de 5 h/mes.\nPetición: extenderlo a todas las áreas en enero y 16 h de mi tiempo en diciembre.' },
        clave: 'el comité no tiene que creerte: cada cifra sale de algo medido y el criterio de parada le dice cuánto arriesga como máximo.' },
      dilo: {
        termino: 'Criterio de parada', en: 'kill criterion',
        define: 'Condición escrita de antemano que, si se cumple, detiene el proyecto, y que limita lo que se arriesga.',
        equipo: 'Si en dos meses no funciona como prometimos, lo paramos.',
        tecnico: 'Umbrales de calidad y ahorro con revisión mensual; parada automática del despliegue si se incumplen dos periodos seguidos.',
        direccion: 'Sabéis desde hoy cuánto arriesgáis como máximo y cuándo lo cortaríamos.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea debilita este caso de negocio?',
          lineas: [
            'Piloto: octubre, Operaciones, de 12 h a 2,5 h, 0 errores.',
            'Coste: IA 0 € adicionales, desarrollo 16 h, mantenimiento 1 h/mes.',
            'Riesgos: ninguno relevante.',
            'Se para si dos meses seguidos llega un error a dirección.',
          ],
          fallo: 2, porque: 'Siempre hay riesgos (datos personales, errores, dependencia de una persona). Decir que no hay ninguno suena a no haberlo pensado.', arreglo: 'Cada riesgo con su control: permisos, comprobación y revisión, procedimiento escrito.' },
      ],
      llevate: 'Riesgos con su control, medición con responsable, criterio de parada y una petición concreta. En una página.',
    },
  ],

  taller: {
    intro: 'Primero, convierte una promesa en un caso. Después, el de un proceso tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta propuesta para que el comité pueda aprobarla.',
        original: 'Con IA haremos el informe mensual de rotación mucho más rápido. Solo cuesta unos euros de API.',
        modelo: 'Problema: el informe mensual de rotación cuesta 16 h/mes (media de 3 meses medidos), con 2 cifras corregidas el último trimestre.\nPiloto: noviembre → 3 h/mes con cuadre automático; 0 cifras corregidas.\nCoste: API ~[€/mes] + desarrollo 20 h + mantenimiento 2 h/mes + revisión 1 h/mes.\nAhorro neto: 16 − 3 − 2 = 11 h/mes → se recupera en ~2 meses.\nRiesgos: datos personales → seudonimizados; cifra errónea → cuadre + revisión.\nSe para si el cuadre falla dos meses seguidos.\nPetición: extenderlo a absentismo en enero.',
        mira: [
          'Situación de hoy medida.',
          'Piloto con antes y después.',
          'Coste completo y ahorro neto.',
          'Riesgos, parada y petición.',
        ] },
    ],
  },

  practica: [
    ['Mide un proceso', 'Durante una semana, apunta el tiempo que dedicas a un proceso recurrente y cuántas correcciones genera.', 10],
    ['Suma el coste completo', 'Para automatizarlo, lista todos los costes y calcula el ahorro neto y en cuántos meses se recupera el desarrollo.', 10],
    ['Pon el criterio de parada', 'Escribe en una frase cuándo pararías el proyecto. Si no se te ocurre ninguno, aún no sabes qué estás midiendo.', 5],
  ],
  entregable: {
    titulo: 'Tu caso de negocio en una página',
    enunciado: 'Elige un proceso de tu trabajo que automatizarías con IA (puede ser la ficha de proceso de la lección 09.1) y escribe su caso de negocio en una página, listo para tu responsable. Usa cifras medidas por ti; si alguna es una previsión, márcala como tal. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El problema con cifras de hoy medidas (horas, errores, plazos) y de dónde salen.',
      'El coste completo, el valor neto y en cuánto tiempo se recupera la inversión.',
      'Los riesgos con su control, el plan de medición con su criterio de parada y la petición concreta.',
    ],
    rubrica: [
      ['Situación actual', 'Estimaciones sin medir («muchas horas»).', 'Cifras medidas, con su periodo y su fuente.', 'Y separa lo medido de lo previsto, marcando las previsiones.'],
      ['Coste', 'Solo el coste de la IA.', 'IA, desarrollo, mantenimiento y revisión humana.', 'Y calcula el ahorro neto y el plazo en que se recupera el desarrollo.'],
      ['Piloto', 'Sin piloto o sin cifras de antes y después.', 'Piloto pequeño con antes y después.', 'Y con una evaluación que comprueba la calidad, no solo el tiempo.'],
      ['Riesgos', 'Sin riesgos o sin control.', 'Cada riesgo con su control, incluidos los datos personales.', 'Y nombra a quién se consulta (DPD, TI, Legal) y en qué momento.'],
      ['Decisión', 'No pide nada concreto ni dice cuándo parar.', 'Petición concreta y criterio de parada.', 'Y cabe en una página que un directivo lee en dos minutos.'],
    ],
    revisar: 'Actúa como un director de RR. HH. que decide qué proyectos se aprueban este trimestre, con poco tiempo y poco presupuesto. Evalúa mi caso de negocio con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<caso>\n[pega aquí tu caso de negocio]\n</caso>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi caso que lo justifique y una mejora concreta.\nDespués, hazme las tres preguntas más difíciles que me haría el comité.\nNo reescribas el caso: señala.',
  },

  errores: [
    ['Solo el coste de la IA.', 'Coste completo con personas.'],
    ['Ahorros estimados sin medir.', 'Situación medida y piloto con antes y después.'],
    ['Sin riesgos.', 'Cada riesgo con su control.'],
    ['Sin plan de medición ni parada.', 'Indicadores, responsable y criterio de parada.'],
  ],
  esencial: {
    resumen: [
      'Valor medido + coste completo + riesgos controlados + plan de medición.',
      'Situación de hoy medida; lo previsto, marcado aparte.',
      'Piloto pequeño con evaluación antes de la inversión grande.',
      'El coste incluye desarrollo, mantenimiento y supervisión; criterio de parada escrito.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['No tienes datos de la situación actual', 'Mídela dos o tres semanas antes de proponer.'],
      ['La inversión es grande', 'Piloto pequeño primero.'],
      ['Hay datos personales', 'Riesgo y control en la propuesta, con el DPD.'],
      ['El valor no es tiempo (calidad, decisiones)', 'Defínelo con un indicador comprobable.'],
      ['No sabes cómo se medirá ni cuándo parar', 'No está listo para presentarse.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Caso de negocio en una página', uso: 'Para proponer un proyecto de IA a dirección.',
        texto: 'Problema: [proceso] cuesta hoy [horas/mes, medido en …], con [errores/retrasos].\nPropuesta: [qué hace la IA y qué sigue haciendo una persona].\nPiloto: [periodo, alcance] → resultado: [antes] → [después], con [comprobación de calidad].\nCoste: IA [€/mes] + desarrollo [h] + mantenimiento [h/mes] + supervisión [h/mes].\nValor: [ahorro neto/mes, errores evitados, otro indicador] · se recupera en [meses].\nRiesgos y control: [datos personales → …] [regulación → …] [errores → …].\nMedición: [indicadores], revisados [cada …] por [persona]. Se para si [criterio].\nPetición: [qué necesitas: aprobación, horas, acceso].' },
    ],
  },
  repaso: [
    ['¿Qué cuatro elementos tiene un caso de negocio sólido?', 'Valor medido, coste completo, riesgos con su control y plan de medición.'],
    ['¿Por qué un piloto antes?', 'Para presentar cifras comprobadas en lugar de promesas y reducir el riesgo de la inversión.'],
    ['¿Qué coste se olvida más a menudo?', 'Las horas de personas: desarrollo, mantenimiento y supervisión.'],
    ['¿Para qué sirve el criterio de parada?', 'Para que dirección sepa cuánto arriesga como máximo y cuándo se corta si no funciona.'],
  ],
  masAlla: [
    ['Valor que no es tiempo', 'A veces el valor es una decisión mejor (detectar antes un área con rotación creciente) o un riesgo menor (cifras que cuadran siempre). Defínelo con un indicador comprobable igualmente.'],
    ['Versión cliente', 'Si algún día vendes un proyecto así, el caso de negocio es tu propuesta comercial: la misma estructura, con el precio de tu trabajo.'],
  ],
  glosario: [
    ['Caso de negocio', 'Argumento de valor, coste y riesgo para aprobar un proyecto.'],
    ['Línea base', 'La situación de hoy, medida, para comparar.'],
    ['Piloto', 'Prueba pequeña y medida antes de la inversión completa.'],
    ['Criterio de parada', 'Condición que, si se cumple, detiene el proyecto.'],
  ],
  fuentes: [
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude Docs · Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'],
  ],
};
