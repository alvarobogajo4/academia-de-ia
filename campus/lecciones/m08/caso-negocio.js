// Lección 08.3 · Caso de negocio (formato v6: ejemplo resuelto + entregable con rúbrica)
// Lección de método: combina el cálculo de coste (lecciones 01.2 y 07.A2) con la evaluación (07.1). Precios: Claude Docs · Pricing (2026-11-25).
window.LECCIONES_V5['08-03'] = {
  id: '08-03', modulo: '08', orden: 3,
  titulo: 'Caso de negocio',
  subtitulo: 'Convertir una idea de IA en una propuesta que dirección pueda aprobar: valor, coste, riesgo y cómo se medirá',
  minutos: 30, minPractica: 50, dominios: ['D1'],
  aprender: [
    ['Calcular el valor', 'Horas ahorradas, errores evitados o decisiones mejores, con cifras defendibles.'],
    ['Calcular el coste real', 'Uso de IA, desarrollo, mantenimiento y supervisión humana.'],
    ['Presentar riesgo y medición', 'Qué puede salir mal y cómo se sabrá si funciona.'],
  ],
  idea: {
    texto: [
      'Una buena idea de IA no se aprueba por ser buena: se aprueba cuando alguien con presupuesto ve <strong>valor medible</strong>, <strong>coste completo</strong> y <strong>riesgo controlado</strong>. El error típico es presentar solo el coste de la IA (tokens) y olvidar lo que más pesa: el tiempo de desarrollo, el mantenimiento y las horas de supervisión humana.',
      'El caso de negocio de un arquitecto tiene además dos piezas que lo distinguen: un <strong>piloto pequeño con evaluación</strong> antes de la inversión grande (lección 07.1) y un <strong>análisis de riesgos</strong> que incluye datos personales y regulación (lecciones 08.1 y 08.2). Así dirección no tiene que creer: puede comprobar.',
    ],
    visual: { tipo: 'tabla', titulo: 'Ejemplo: documentación de las altas (onboarding, cifras ficticias)', ancho: 640, cab: ['Concepto', 'Hoy', 'Con IA'], filas: [
      ['Horas al mes preparando la documentación', '14 h', '4 h (revisión incluida)'],
      ['Altas con un documento olvidado al trimestre', '5', '0 en el piloto (checklist comprobado contra la exportación)'],
      ['Coste de uso de IA al mes', '—', 'El de las licencias que ya tenéis, o calculado con tokens si es la API'],
      ['Desarrollo inicial', '—', '24 h'],
      ['Mantenimiento', '—', '2 h al mes'],
    ] },
  },
  pasos: [
    ['Mide la situación actual', 'Horas, errores, plazos: con datos de las últimas semanas, no estimaciones al aire.'],
    ['Haz un piloto pequeño', 'Un mes, un informe, con evaluación y cifras antes/después.'],
    ['Suma todos los costes', 'Uso de IA, desarrollo, mantenimiento, supervisión y formación.'],
    ['Lista los riesgos', 'Datos personales, regulación, dependencia de un proveedor, errores; y cómo se controlan.'],
    ['Propón cómo se medirá', 'Indicadores, frecuencia y quién los revisa; y cuándo se para si no funciona.'],
  ],
  regla: 'un caso de negocio se aprueba con <strong>un piloto medido, el coste completo y los riesgos con su control</strong>, no con entusiasmo.',
  resuelto: {
    titulo: 'El caso de negocio del organigrama mensual para dirección',
    situacion: 'Cada mes preparas a mano el organigrama de dirección en PowerPoint a partir de la exportación del sistema de RR. HH. Quieres proponer que Claude genere el borrador desde la exportación y que Power Automate lo deje en la carpeta de SharePoint de dirección. Tu responsable te dice: «tráeme algo que pueda llevar al comité». Todas las cifras son ficticias.',
    decisiones: [
      ['¿Con qué cifras de hoy?', 'Con las medidas, no con «unas quince horas»: apunté tres meses seguidos (12, 11 y 13 h, media 12 h al mes) y saqué del registro de correcciones los errores del trimestre: 3 (un responsable equivocado y dos vacantes sin marcar).'],
      ['¿Qué piloto?', 'Un mes y una sola área (Operaciones, 180 personas), con evaluación: cada línea de dependencia del borrador se compara por código con la exportación (lección 07.1). Resultado: de 12 h a 2,5 h, revisión incluida, y 0 errores en la comprobación.'],
      ['¿Qué costes cuento?', 'Todos. IA: Copilot Chat y Power Automate ya están licenciados, así que 0 € adicionales (si fuera la API, lo calcularía con tokens). Desarrollo: 16 h. Mantenimiento: 1 h al mes. La revisión humana ya va dentro de las 2,5 h. Ahorro neto: 12 − 2,5 − 1 = 8,5 h al mes, así que las 16 h de desarrollo se recuperan en unos dos meses.'],
      ['¿Qué riesgos y qué control?', 'Nombres y puestos son datos personales internos: mismos permisos que el organigrama de hoy, en una carpeta restringida. Una dependencia equivocada llega a dirección: comprobación automática y revisión humana antes de publicar. Que solo yo sepa mantenerlo: procedimiento escrito en una SPEC (lección 05.2).'],
      ['¿Cuándo se para?', 'Si en dos meses seguidos un error llega a dirección, o si el ahorro baja de 5 h al mes. Decirlo antes da credibilidad: dirección sabe que no le pides un cheque en blanco.'],
    ],
    resultado: { nombre: 'Caso de negocio en una página · organigrama mensual (cifras ficticias)',
      texto: 'Problema: el organigrama mensual de dirección cuesta hoy 12 h/mes (media de 3 meses medidos), con 3 errores en el último trimestre (1 responsable equivocado, 2 vacantes sin marcar).\nPropuesta: Claude genera el borrador desde la exportación del sistema de RR. HH.; una comprobación automática compara cada dependencia con la exportación; Power Automate lo deja en SharePoint. Una persona revisa y publica.\nPiloto: octubre, área de Operaciones (180 personas) → de 12 h a 2,5 h (revisión incluida) y 0 errores en la comprobación.\nCoste: IA 0 € adicionales (Copilot Chat y Power Automate ya licenciados) + desarrollo 16 h + mantenimiento 1 h/mes + revisión incluida en las 2,5 h.\nValor: 8,5 h/mes netas (el desarrollo se recupera en unos 2 meses) y dependencias comprobadas siempre contra el sistema.\nRiesgos y control: datos personales internos → mismos permisos que hoy, carpeta restringida · error que llega a dirección → comprobación automática + revisión humana · dependencia de una persona → procedimiento escrito.\nMedición: horas/mes y errores detectados, revisados cada mes por el responsable de People Analytics. Se para si 2 meses seguidos llega un error a dirección o el ahorro baja de 5 h/mes.\nPetición: aprobación para extenderlo a todas las áreas en enero y 16 h de mi tiempo en diciembre.' },
    clave: 'el comité no tiene que creerte: cada cifra sale de algo medido (tres meses de horas, el registro de correcciones, el piloto) y el criterio de parada le dice cuánto arriesga como máximo.',
  },
  antesDespues: [
    ['«Con IA ahorraremos muchísimo tiempo en RR. HH.».',
     '«En el piloto de octubre, el informe de rotación pasó de 16 a 3 horas y el cuadre automático detectó 2 errores. Proponemos extenderlo a absentismo y clima: 30 h de desarrollo y unos 40 h/mes ahorradas».',
     'Cifras del piloto, no promesas'],
    ['Presupuesto: «solo cuesta unos euros de API».',
     'Coste completo: API, 20 h de desarrollo, 2 h/mes de mantenimiento y 1 h/mes de revisión humana.',
     'El coste real incluye personas'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['No tienes datos de la situación actual', 'Mídela dos semanas antes de proponer.'],
    ['La inversión es grande', 'Piloto pequeño primero.'],
    ['Hay datos personales', 'Riesgo y control en la propuesta, con el DPD.'],
    ['El valor no es tiempo (calidad, decisiones)', 'Defínelo con un indicador comprobable.'],
    ['No sabes cómo se medirá', 'No está listo para presentarse.'],
  ] },
  alarma: 'no infles las cifras. Un caso de negocio exagerado que luego no se cumple te quita credibilidad para el siguiente. Mejor prometer menos y entregar más.',
  errores: [
    ['Solo el coste de la IA.', 'Coste completo con personas.'],
    ['Ahorros estimados sin medir.', 'Piloto con antes/después.'],
    ['Sin riesgos.', 'Riesgos con su control.'],
    ['Sin plan de medición.', 'Indicadores y criterio de parada.'],
  ],
  practica: [
    ['Mide un proceso', 'Durante una semana, apunta el tiempo que dedicas a un proceso recurrente (altas, certificados, cambios del dato maestro, un informe) y cuántas correcciones genera.', 10],
    ['Suma el coste completo', 'Para automatizarlo, lista todos los costes: IA, desarrollo, mantenimiento, revisión humana y formación. Calcula el ahorro neto y en cuántos meses se recupera el desarrollo.', 10],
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
      ['Riesgos', 'Sin riesgos o sin control.', 'Cada riesgo con su control, incluidos los datos personales.', 'Y nombra a quién se consulta (DPD, IT, Legal) y en qué momento.'],
      ['Decisión', 'No pide nada concreto ni dice cuándo parar.', 'Petición concreta y criterio de parada.', 'Y cabe en una página que un directivo lee en dos minutos.'],
    ],
    revisar: 'Actúa como un director de RR. HH. que decide qué proyectos se aprueban este trimestre, con poco tiempo y poco presupuesto. Evalúa mi caso de negocio con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<caso>\n[pega aquí tu caso de negocio]\n</caso>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi caso que lo justifique y una mejora concreta.\nDespués, hazme las tres preguntas más difíciles que me haría el comité.\nNo reescribas el caso: señala.',
  },
  esencial: {
    resumen: [
      'Valor medido + coste completo + riesgos controlados + plan de medición.',
      'Piloto pequeño con evaluación antes de la inversión grande.',
      'El coste incluye desarrollo, mantenimiento y supervisión humana.',
      'Prometer menos y entregar más.',
    ],
    tabla: { titulo: 'Partes del caso', cab: ['Parte', 'Pregunta'], filas: [
      ['Problema', '¿Qué cuesta hoy?'], ['Piloto', '¿Qué se midió?'], ['Coste', '¿Cuánto cuesta todo?'], ['Riesgo', '¿Qué puede salir mal?'], ['Medición', '¿Cómo sabremos que funciona?'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Caso de negocio en una página', uso: 'Para proponer un proyecto de IA a dirección.',
        texto: 'Problema: [proceso] cuesta hoy [horas/mes], con [errores/retrasos].\nPropuesta: [qué hace la IA y qué sigue haciendo una persona].\nPiloto: [periodo, alcance] → resultado: [antes] → [después].\nCoste: IA [€/mes] + desarrollo [h] + mantenimiento [h/mes] + supervisión [h/mes].\nValor: [horas ahorradas/mes, errores evitados, otro indicador].\nRiesgos y control: [datos personales → …] [regulación → …] [errores → cuadre automático].\nMedición: [indicadores], revisados [cada …] por [persona]. Se para si [criterio].\nPetición: [qué necesitas: aprobación, horas, acceso].' },
    ],
  },
  repaso: [
    ['¿Qué cuatro elementos tiene un caso de negocio sólido?', 'Valor medido, coste completo, riesgos con su control y plan de medición.'],
    ['¿Por qué un piloto antes?', 'Para presentar cifras comprobadas en lugar de promesas y reducir el riesgo de la inversión.'],
    ['¿Qué coste se olvida más a menudo?', 'Las horas de personas: desarrollo, mantenimiento y supervisión.'],
  ],
  masAlla: [
    ['Valor que no es tiempo', 'A veces el valor es una decisión mejor (detectar antes un área con rotación creciente) o un riesgo menor (cifras que cuadran siempre). Defínelo con un indicador comprobable igualmente.'],
    ['Versión cliente', 'Si algún día vendes un proyecto así, el caso de negocio es tu propuesta comercial: la misma estructura, con el precio de tu trabajo.'],
  ],
  glosario: [
    ['Caso de negocio', 'Argumento de valor, coste y riesgo para aprobar un proyecto.'],
    ['Piloto', 'Prueba pequeña y medida antes de la inversión completa.'],
    ['Criterio de parada', 'Condición que, si se cumple, detiene el proyecto.'],
  ],
  fuentes: [
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude Docs · Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'],
  ],
};
