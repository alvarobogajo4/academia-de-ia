// Lección 08.5 · Tu carrera de arquitecto (formato v5: solo datos)
// Lección de método: portafolio, caso de estudio y plan. Sin cifras salariales ni datos de certificación no verificados.
window.LECCIONES_V5['08-05'] = {
  id: '08-05', modulo: '08', orden: 5,
  titulo: 'Tu carrera de arquitecto',
  subtitulo: 'Convertir lo que has construido en pruebas de tu criterio: portafolio, caso de estudio y siguiente paso',
  minutos: 20, minPractica: 40, dominios: ['D1', 'D2', 'D3', 'D4', 'D5'],
  aprender: [
    ['Demostrar criterio', 'Decisiones, alternativas descartadas y resultados medidos, no listas de herramientas.'],
    ['Escribir tu caso de estudio', 'Problema, decisiones, riesgos, resultados y lo aprendido.'],
    ['Planificar el siguiente año', 'Proyectos, certificación y visibilidad en tu empresa.'],
  ],
  idea: {
    texto: [
      'Un arquitecto de IA no se distingue por cuántas herramientas conoce, sino por su <strong>criterio</strong>: saber qué nivel de autonomía usar, dónde poner cada información, cómo medir y dónde están los riesgos. El criterio se demuestra con <strong>pruebas</strong>: casos con decisiones, alternativas descartadas y resultados medidos.',
      'Ya tienes material: la <strong>bitácora</strong> de esta academia (cada paso, su porqué y lo aprendido), los proyectos del máster y los casos semilla de tu equipo. Esta lección los convierte en un <strong>portafolio</strong> y en un <strong>caso de estudio</strong> que puedes contar en una entrevista, en una evaluación de desempeño o a un cliente.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué demuestra cada prueba', ancho: 640, cab: ['Prueba', 'Demuestra', 'Ejemplo tuyo'], filas: [
      ['Caso de estudio', 'Que sabes diseñar de principio a fin', 'Esta academia: fases, candados, seguridad y publicación'],
      ['Resultados medidos', 'Que generas valor', 'El informe mensual: de 16 a 3 horas'],
      ['Decisiones documentadas', 'Que razonas alternativas', 'Registro de decisiones y bitácora'],
      ['Adopción en el equipo', 'Que sabes liderar', 'Sesiones, guía de datos, skills compartidas'],
      ['Certificación', 'Que dominas el temario estándar', 'Prueba de arquitecto, contrastada con la guía oficial'],
    ] },
  },
  pasos: [
    ['Elige tu caso insignia', 'El proyecto más completo: esta academia o tu Copiloto de People Analytics.'],
    ['Escribe el caso de estudio', 'Con la plantilla: problema, decisiones, riesgos, resultados y aprendizajes.'],
    ['Reúne pruebas', 'Cifras, capturas sin datos personales, diagramas y extractos de la bitácora.'],
    ['Haz visible el trabajo', 'Presenta un caso en tu empresa; ofrece una sesión de formación.'],
    ['Planifica 12 meses', 'Proyectos, certificación y a quién quieres demostrar qué.'],
  ],
  regla: 'tu carrera avanza con <strong>pruebas de criterio</strong>: casos con decisiones, riesgos y resultados medidos.',
  antesDespues: [
    ['CV: «Conocimientos de ChatGPT, Claude, prompts, agentes».',
     'CV: «Diseñé y puse en marcha un sistema de informes de RR. HH. con IA: de 16 a 3 horas al mes, cuadre automático de cifras, datos seudonimizados y validado con el DPD. Formé a 8 personas».',
     'Resultados y criterio, no herramientas'],
    ['En la evaluación anual: «he aprendido mucho de IA».',
     'Un caso de estudio de dos páginas con cifras, decisiones y la adopción en el equipo.',
     'Pruebas, no impresiones'],
  ],
  decision: { cab: ['Si quieres…', 'Prepara'], filas: [
    ['Crecer en tu empresa actual', 'Caso de estudio interno con cifras y adopción del equipo.'],
    ['Cambiar de empresa', 'Portafolio público sin datos de tu empresa (proyectos propios como esta academia).'],
    ['Vender proyectos a clientes', 'Caso de negocio + caso de estudio como propuesta.'],
    ['Acreditar conocimientos', 'Certificación, contrastando el temario con la guía oficial.'],
  ] },
  alarma: 'nada de tu empresa sale en un portafolio público: ni datos, ni capturas, ni nombres de sistemas internos, ni marca. Para lo público, usa tus proyectos propios y datos ficticios; lo interno, solo dentro de la empresa.',
  errores: [
    ['Listar herramientas.', 'Contar decisiones y resultados.'],
    ['Datos de la empresa en el portafolio.', 'Proyectos propios y datos ficticios.'],
    ['Esperar a «saber suficiente».', 'Documentar desde ya con la bitácora.'],
    ['Trabajo invisible.', 'Presentarlo y formar a otros.'],
  ],
  practica: [
    ['Caso de estudio', 'Escribe el caso de estudio de esta academia con la plantilla (dos páginas).', 25],
    ['Tu frase de CV', 'Reescribe tu experiencia con IA en una frase con resultado y criterio.', 5],
    ['Plan de 12 meses', 'Tres proyectos, una certificación y una presentación interna, con fecha.', 10],
  ],
  esencial: {
    resumen: [
      'El criterio se demuestra con pruebas: decisiones, alternativas, riesgos y resultados.',
      'Caso de estudio: problema, decisiones, riesgos, resultados y aprendizajes.',
      'La bitácora y los proyectos del máster son tu material.',
      'Nada de la empresa en lo público.',
    ],
    tabla: { titulo: 'Tu portafolio mínimo', cab: ['Pieza', 'Estado'], filas: [
      ['Caso de estudio insignia', '[ ]'], ['Dos resultados medidos', '[ ]'], ['Registro de decisiones', '[ ]'], ['Evidencia de formación al equipo', '[ ]'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Caso de estudio de arquitecto', uso: 'Para entrevistas, evaluaciones o clientes.',
        texto: '# [Título: el resultado, no la herramienta]\n## Problema\n[Qué pasaba, cuánto costaba, a quién afectaba]\n## Decisiones de arquitectura\n- [Decisión] · alternativa descartada: [cuál] · porque [motivo]\n- [Decisión] · …\n## Riesgos y cómo se controlaron\n[Datos personales, seguridad, regulación, errores]\n## Resultados\n[Cifras antes/después, cómo se midieron]\n## Qué aprendí y qué haría distinto\n[2-3 puntos honestos]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Plan de 12 meses', uso: 'Revisar cada trimestre.',
        texto: 'Meta: [referente de IA en RR. HH. / otro]\nT1: [proyecto] · [presentación interna]\nT2: [proyecto] · [formación al equipo]\nT3: [certificación] · [caso de estudio publicado]\nT4: [proyecto grande] · [conversación de carrera con tu responsable, con pruebas]' },
    ],
  },
  repaso: [
    ['¿Qué distingue a un arquitecto de IA?', 'Su criterio: decisiones fundadas, medición y control de riesgos.'],
    ['¿Qué partes tiene un caso de estudio?', 'Problema, decisiones (con alternativas descartadas), riesgos, resultados y aprendizajes.'],
    ['¿Qué nunca va en un portafolio público?', 'Datos, capturas, sistemas o marca de tu empresa.'],
  ],
  masAlla: [
    ['La certificación', 'Este máster organiza el temario en cinco dominios de certificación (D1-D5) según guías de preparación. Antes de presentarte, contrasta temario, formato y requisitos con la guía oficial de Anthropic, porque pueden cambiar.'],
    ['Tu proyecto final', 'El proyecto final del máster es tu caso insignia: diseñar, construir, medir y documentar un sistema completo para un problema real de RR. HH., con datos ficticios.'],
  ],
  glosario: [
    ['Portafolio', 'Conjunto de pruebas de tu trabajo y tu criterio.'],
    ['Caso de estudio', 'Relato estructurado de un proyecto: problema, decisiones, riesgos y resultados.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
  ],
};
