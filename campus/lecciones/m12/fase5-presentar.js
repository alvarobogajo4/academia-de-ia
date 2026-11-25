// Proyecto final · Fase 5 · Gobierno, caso de estudio y presentación (formato v5: solo datos)
// Integra 08.3, 08.5, 09.7 y el modo entrevista.
window.LECCIONES_V5['12-05'] = {
  id: '12-05', modulo: '12', orden: 5,
  titulo: 'Fase 5 · Gobierno, caso de estudio y presentación',
  subtitulo: 'Dejarlo listo para que otro lo mantenga y contarlo en 5 minutos, en LinkedIn y en una entrevista',
  minutos: 15, minPractica: 120, dominios: ['D1', 'D5'],
  aprender: [
    ['Dejarlo gobernado', 'Fichas, responsable, suplente y revisión.'],
    ['Escribir el caso de estudio', 'Problema, decisiones, riesgos, resultados y aprendizajes.'],
    ['Presentarlo', 'Demo de 5 minutos, publicación en LinkedIn y respuestas de entrevista.'],
  ],
  idea: {
    texto: [
      'Un proyecto terminado <strong>funciona sin ti</strong>: cada parte tiene su ficha de una página, un responsable y un suplente, avisos de error a un buzón del equipo y una revisión mensual (lección 09.7). Esa documentación también es una prueba de tu profesionalidad.',
      'Después lo <strong>cuentas</strong>. Un caso de estudio de dos páginas, una demo de cinco minutos y una publicación en LinkedIn, siempre sin datos de la empresa. Y ensayas las preguntas difíciles en el modo entrevista: «¿por qué no entrenaste un modelo?», «¿cómo mediste?», «¿qué harías distinto?».',
    ],
    visual: { tipo: 'tabla', titulo: 'Demo de 5 minutos', ancho: 620, cab: ['Minuto', 'Qué cuentas'], filas: [
      ['0-1', 'Problema y cifra de partida'],
      ['1-2', 'Arquitectura en una imagen: qué hace la IA y qué no'],
      ['2-3', 'Demo: un informe y una consulta con su aprobación'],
      ['3-4', 'Seguridad, legal y gobierno: los controles clave'],
      ['4-5', 'Resultados medidos, pendientes y qué harías distinto'],
    ] },
  },
  pasos: [
    ['Escribe las fichas de gobierno', 'Una por parte, con la plantilla de la lección 09.7.'],
    ['Escribe el caso de estudio', 'Plantilla de la lección 08.5, con las cifras de la fase 4.'],
    ['Prepara la demo de 5 minutos', 'Con la tabla; ensáyala dos veces.'],
    ['Publica en LinkedIn', 'Con la plantilla de esta lección.'],
    ['Ensaya la entrevista', 'Modo entrevista y la plantilla «Entrevistador técnico».'],
  ],
  regla: 'termina cuando <strong>otro puede mantenerlo</strong> y tú puedes <strong>contarlo en 5 minutos con cifras</strong>.',
  antesDespues: [
    ['Publicación: «¡He creado un asistente con IA increíble!».',
     'Publicación: problema, decisión clave («no entrené un modelo: 120 páginas caben en contexto»), control clave (aprobación humana), resultado medido y una lección aprendida.',
     'Criterio, no entusiasmo'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Hay algo de la empresa en el material', 'Quítalo: solo datos ficticios y resultados.'],
    ['La demo pasa de 5 minutos', 'Recorta detalles técnicos; quédate con decisiones y cifras.'],
    ['Te preguntan algo que no sabes', '«Eso no lo medí, pero lo haría así…».'],
  ] },
  alarma: 'antes de publicar, repasa el material con la lista de la lección 09.5: ni datos, ni capturas de sistemas internos, ni nombres de la empresa. Lo que aplicaste en tu trabajo se cuenta como resultado, sin detalles.',
  errores: [
    ['Sin fichas de gobierno.', 'Una por parte.'],
    ['Demo larga y técnica.', '5 minutos: decisiones y cifras.'],
    ['Publicación sin cifras.', 'Resultado medido y aprendizaje.'],
  ],
  practica: [
    ['Fichas y caso de estudio', 'Escribe las fichas y el caso de dos páginas.', 60],
    ['Demo', 'Prepara y ensaya la demo de 5 minutos.', 30],
    ['LinkedIn y entrevista', 'Publica y haz 20 preguntas en el modo entrevista.', 30],
  ],
  esencial: {
    resumen: [
      'Gobernado: fichas, responsable, suplente, avisos y revisión.',
      'Caso de estudio de dos páginas con cifras y decisiones.',
      'Demo de 5 minutos: problema, arquitectura, demo, controles, resultados.',
      'LinkedIn y entrevista: criterio y cifras, nada de la empresa.',
    ],
    tabla: { titulo: 'Entregables finales', cab: ['Entregable', 'Listo si…'], filas: [
      ['Fichas de gobierno', 'Otro podría mantenerlo'], ['Caso de estudio', 'Dos páginas con cifras'], ['Demo', '5 minutos ensayados'], ['Publicación', 'Sin datos de la empresa'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Publicación de LinkedIn del proyecto', uso: 'Para contar tu caso insignia.',
        texto: 'He terminado mi proyecto final de [máster/formación]: [nombre en una frase].\n\nEl problema: [proceso] costaba [cifra] cada [periodo].\nLa decisión clave: [decisión] en lugar de [alternativa], porque [motivo].\nEl control que más importa: [aprobación humana / datos ficticios / permisos mínimos].\nEl resultado (datos ficticios, medido con [método]): [antes] → [después].\nLo que aprendí: [una lección honesta].\n\n#IA #Automatización #PeopleAnalytics' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Ensayo de preguntas difíciles', uso: 'Para preparar la entrevista sobre tu proyecto.',
        texto: 'Te paso el caso de estudio de mi proyecto. Hazme, de una en una, las 8 preguntas más difíciles que haría un entrevistador técnico y uno de negocio (por qué no X, cómo mediste, qué riesgos, qué harías distinto, cuánto cuesta mantenerlo).\nTras cada respuesta mía: puntúa de 1 a 5 y dime qué faltó.' },
    ],
  },
  repaso: [
    ['¿Cuándo está terminado el proyecto?', 'Cuando otro puede mantenerlo con su documentación y tú puedes contarlo en 5 minutos con cifras.'],
    ['¿Qué estructura tiene la demo de 5 minutos?', 'Problema, arquitectura, demo, controles y resultados con pendientes.'],
  ],
  masAlla: [
    ['Tu siguiente proyecto', 'Con este caso terminado, el siguiente puede ser el mismo método aplicado a otro proceso de tu área: cada uno suma una línea con resultado a tu CV.'],
  ],
  glosario: [
    ['Caso de estudio', 'Relato estructurado de un proyecto: problema, decisiones, riesgos, resultados y aprendizajes.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
