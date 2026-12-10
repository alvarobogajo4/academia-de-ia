// Guía del módulo 12 (formato v7, 2026-12-03): apertura y cierre del proyecto final. La pinta campus/js/modulo-v7.js.
window.GUIAS_MODULO['12'] = {
  porque: [
    'Has aprendido a pedir, a organizar, a conectar, a delegar en agentes, a automatizar, a llevar a producción y a gobernar. Por separado, cada lección demuestra una habilidad; junto, en un caso de principio a fin, demuestran criterio de arquitecto.',
    'El proyecto final es esa prueba: un caso real, medido antes y después, diseñado con un control para cada riesgo, construido por fases, evaluado, gobernado y contado. Es la pieza principal de tu portafolio y lo que contarás en una evaluación, en una entrevista o a un cliente.',
  ],
  caso: 'Tu caso insignia en cinco fases. El caso por defecto es el asistente de RR. HH. (datos ficticios): un informe mensual de rotación que hoy lleva 16 horas y un buzón de unas 60 consultas a la semana. Cada lección es una fase: elegir y especificar, diseñar con seguridad, construir con agentes, medir y evaluar, y gobernar y presentar. Si tu puesto es otro o prefieres un proyecto personal, vale cualquier caso que cumpla los mismos criterios.',
  requisitos: [
    'Haber hecho el resto de módulos, sobre todo el 05 (proyectos grandes), el 10 (dirigir agentes) y el 07 (producción).',
    'Tener a mano tus entregables del máster: la especificación (05.7), el modelo de amenazas (07.3), la evaluación (07.1) y el caso de estudio (08.5).',
    'Reservar de 6 a 8 semanas, con una o dos sesiones de trabajo por semana.',
  ],
  diagnostico: [
    { l: '12-01', p: '¿Qué entregas en la fase 1 del proyecto final?',
      o: ['El sistema construido', 'La situación de partida medida y SPEC.md con criterios comprobables', 'La publicación de LinkedIn', 'Una demo'], c: 1 },
    { l: '12-02', p: 'Ninguna respuesta del buzón puede salir sin aprobación. ¿Cómo se garantiza?',
      o: ['Con una instrucción clara en el prompt', 'Con un flujo que no tiene paso de envío sin aprobación', 'Confiando en el modelo', 'Revisando una vez al mes'], c: 1 },
    { l: '12-03', p: 'Dos correcciones fallidas sobre la misma cifra. ¿Qué haces?',
      o: ['Una tercera más clara', '/clear y una petición nueva con el diagnóstico', 'Dar la fase por buena', 'Cambiar de herramienta'], c: 1 },
    { l: '12-04', p: 'Un requisito pedía ≥ 90 % y obtienes 88 %. ¿Qué pones en el acta?',
      o: ['Que pasa, porque está cerca', 'Pendiente con el patrón de fallos y un plan', 'Bajas el requisito', 'Nada'], c: 1 },
    { l: '12-05', p: '¿Cuándo está terminado el proyecto?',
      o: ['Cuando funciona en tu ordenador', 'Cuando otra persona puede mantenerlo y tú lo cuentas en cinco minutos con cifras', 'Cuando lo publicas', 'Cuando lo aprueba la IA'], c: 1 },
  ],
  sintesis: {
    ideas: [
      'Un caso insignia es frecuente, medible, con la IA donde aporta, de riesgo controlable y demostrable sin datos reales.',
      'Se mide antes de construir y se especifica con criterios comprobables.',
      'Se diseña antes de construir: la IA solo donde una regla no basta y cada riesgo con un control impuesto por el sistema.',
      'Se construye por fases cortas con evidencia, commit y bitácora; y se mide igual que al principio, con la IA evaluada en casos de respuesta conocida.',
      'Termina cuando funciona sin ti y lo cuentas en cinco minutos: decisiones, controles y cifras, sin nada de la empresa.',
    ],
    decision: { titulo: 'Qué lección aplicar según el momento', cab: ['Si estás…', 'Vuelve a'], filas: [
      ['Eligiendo el caso o sin cifras de partida', '12.1 · Elegir el caso y especificarlo'],
      ['Con la especificación y sin diseño', '12.2 · Diseñar la arquitectura y la seguridad'],
      ['Construyendo, o el agente se atasca', '12.3 · Construir por fases con agentes'],
      ['Con algo que funciona, pero sin cifras', '12.4 · Evaluar y medir'],
      ['Con resultados, pero depende de ti o no sabes contarlo', '12.5 · Gobierno, caso de estudio y presentación'],
    ] },
  },
  proyecto: {
    titulo: 'Tu caso insignia, de principio a fin',
    enunciado: 'Reúne los entregables de las cinco fases en un único expediente del proyecto: el que enseñarías a un tribunal, a un comité o en una entrevista. Con datos ficticios, de tu área o de un proyecto personal. Es la prueba de que sabes llevar un sistema con IA del problema al resultado, y la pieza principal de tu portafolio.',
    entrega: [
      'SPEC.md con la situación de partida (12.1) y el diseño con su modelo de amenazas (12.2).',
      'El repositorio con un commit por fase y la bitácora (12.3).',
      'Los resultados, la evaluación de la IA, el coste y el acta de aceptación (12.4).',
      'Las fichas de gobierno, el caso de estudio, el guion de la demo y la publicación (12.5).',
    ],
    rubrica: [
      ['Caso y partida', 'Idea vaga sin cifras.', 'Caso que cumple los cinco criterios, con partida medida.', 'Y especificación que se pudo aceptar requisito a requisito.'],
      ['Diseño y seguridad', 'Seguridad al final.', 'Cada riesgo con su control y plan B.', 'Y los controles decisivos impuestos por el sistema.'],
      ['Construcción', 'Todo de golpe, sin rastro.', 'Fases con evidencia, commit y bitácora.', 'Y lo corregido dos veces convertido en regla o candado.'],
      ['Resultados', 'Impresiones.', 'Antes y después con método, evaluación de la IA y coste.', 'Y pendientes con plan, revisados por quien lo usa.'],
      ['Gobierno y relato', 'Depende de ti; entusiasmo.', 'Funciona sin ti y se cuenta en cinco minutos con cifras.', 'Y sin nada de la empresa en lo público.'],
    ],
    revisar: 'Actúa como tribunal de un máster profesional de arquitectura de IA. Evalúa este proyecto final con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<proyecto>\n[pega aquí SPEC.md, el diseño, la bitácora, los resultados y el acta, las fichas y el caso de estudio]\n</proyecto>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, di si el proyecto demuestra criterio de arquitecto y qué tres preguntas harías en la defensa.',
  },
};
