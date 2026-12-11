// Guía del módulo 10 (formato v7, 2026-11-29): apertura y cierre del módulo. La pinta campus/js/modulo-v7.js.
window.GUIAS_MODULO['10'] = {
  porque: [
    'En el módulo 06 aprendiste qué es un agente y cómo se monta. Este módulo trata del otro lado: cómo se le encarga trabajo, cómo se revisa lo que entrega y cómo se acepta, sin saber programar. Es el papel de un jefe de proyecto exigente, y es el que vas a tener en tu empresa cuando los agentes hagan parte del trabajo técnico.',
    'Es también lo que separa a quien «usa IA» de quien puede responsabilizarse de lo que produce. Saber trabajar en ciclos, pedir mejoras sin romper nada, exigir evidencia, gestionar las conversaciones, especificar un proyecto y diagnosticar un atasco es lo que te permitirá llevar proyectos de IA con datos de personas y dar la cara por el resultado.',
  ],
  caso: 'Un mismo proyecto de RR. HH. a lo largo del módulo: el panel interno de seguimiento del onboarding (datos ficticios). Tres cambios en una tarde, mejoras que pide el equipo, un «hecho, todo funciona» que hay que revisar y una semana de trabajo repartida en varias conversaciones. Después, una herramienta nueva para las solicitudes de formación, encargada desde cero y llevada hasta la aceptación, con los atascos que surgen al construirla.',
  requisitos: [
    'Haber hecho los módulos 05 (proyectos grandes) y 06 (agentes y Claude Code).',
    'Tener Claude Code instalado y un proyecto de prueba con git y al menos un commit.',
    'Datos ficticios con la forma de las exportaciones del sistema de RR. HH. para practicar.',
  ],
  diagnostico: [
    { l: '10-01', p: 'Tienes tres cambios que hacer en una herramienta que ya funciona. ¿Cómo los pides?',
      o: ['Los tres en un mensaje', 'Un cambio por ciclo: pedir, plan, actuar, comprobar y guardar', 'Los tres saltando permisos', 'Uno al día'], c: 1 },
    { l: '10-01', p: 'El equipo dice que el panel «no se entiende». ¿Qué le pides al agente?',
      o: ['«Hazlo más profesional»', 'Una parte concreta, con captura, el resultado que quieres y lo que no se toca', '«Rediséñalo entero»', 'Que pregunte al equipo'], c: 1 },
    { l: '10-03', p: 'El agente dice «hecho, todo funciona». ¿Qué haces?',
      o: ['Aceptarlo', 'Pedir evidencia, hacer cuatro preguntas y una segunda mirada', 'Leer el código', 'Pedir que lo repita'], c: 1 },
    { l: '10-04', p: 'Llevas dos correcciones fallidas sobre lo mismo. ¿Qué haces?',
      o: ['Una tercera, más clara', '/clear y una petición nueva con lo aprendido', '/compact y seguir', 'Cambiar de modelo'], c: 1 },
    { l: '10-01', p: 'Te encargan una herramienta nueva para el equipo. ¿Qué haces primero?',
      o: ['Pedir que la construya', 'Que Claude te entreviste hasta escribir SPEC.md con criterios de aceptación', 'Buscar una parecida', 'Diseñar las pantallas'], c: 1 },
    { l: '10-04', p: 'El agente vuelve a tocar un archivo que le dijiste que no tocara. ¿Qué haces?',
      o: ['Decírselo en mayúsculas', 'Un candado: permiso deny o hook', 'Cambiar de sesión', 'Nada'], c: 1 },
  ],
  sintesis: {
    ideas: [
      'Cada encargo es un ciclo: pedir, plan, actuar, comprobar y guardar. Esc para frenar, /rewind para la sesión y git para todo.',
      'Mejorar es acotar: una parte, lo que ves, lo que quieres, lo que no se toca y una comparación de antes y después.',
      'Se revisan resultados y riesgos, no código: evidencia, cuatro preguntas, segunda mirada y cinco minutos de uso.',
      'Una conversación por tarea; a la segunda corrección fallida, empezar limpio; el estado vive en archivos.',
      'Los proyectos se encargan con especificación y criterios comprobables, y se aceptan criterio a criterio. Los atascos se diagnostican y lo recurrente se hace permanente.',
    ],
    decision: { titulo: 'Qué lección aplicar según el problema', cab: ['Si te pasa…', 'Vuelve a'], filas: [
      ['Pides varios cambios y no sabes cuál rompió algo', '10.1 · El ciclo de trabajo'],
      ['El agente cambia de más al mejorar algo', '10.2 · Mejorar algo que ya existe'],
      ['Te dice «hecho» y no sabes si fiarte', '10.3 · Revisar sin saber programar'],
      ['La conversación se ha torcido o no sabes cómo retomar', '10.4 · Seguir, retomar o empezar de cero'],
      ['Te piden algo nuevo y solo hay una idea', '10.5 · Encargar un proyecto completo'],
      ['El agente da vueltas, rompe reglas o se encarece', '10.6 · Cuando el agente se atasca'],
    ] },
  },
  proyecto: {
    titulo: 'Dirigir un proyecto de principio a fin con un agente',
    enunciado: 'Elige una herramienta pequeña que sería útil para tu equipo o para ti (un panel, un informe automatizado, un formulario con su registro) y llévala con un agente desde la idea hasta la aceptación, con datos ficticios. Es la suma de los entregables del módulo, aplicada a un solo proyecto.',
    entrega: [
      'La entrevista, SPEC.md con criterios comprobables y el plan por fases (10.5).',
      'Dos fases construidas con el ciclo completo, con evidencia y commits (10.1).',
      'Una mejora pedida tras la primera prueba, con su antes y después (10.2).',
      'El acta de revisión de una fase y el acta de aceptación final (10.3, 10.5).',
      'Tu progreso.md, un atasco diagnosticado y lo que hiciste permanente (10.4, 10.6).',
    ],
    rubrica: [
      ['Encargo', 'Se construye desde la idea.', 'Especificación con criterios comprobables.', 'E incluye seguridad y datos de personas desde el principio.'],
      ['Ciclos', 'Cambios grandes y mezclados.', 'Un cambio por ciclo, con evidencia y commit.', 'Y frenos usados a tiempo cuando hizo falta.'],
      ['Revisión', 'Acepta «funciona».', 'Evidencia, cuatro preguntas y segunda mirada.', 'Y prueba de usuario con casos raros.'],
      ['Continuidad', 'Todo depende de una conversación.', 'progreso.md y commits al día.', 'Y lo corregido dos veces pasa a CLAUDE.md o a un candado.'],
      ['Cierre', 'Sin acta.', 'Acta de aceptación criterio a criterio.', 'Y los pendientes, con responsable y fecha.'],
    ],
    revisar: 'Actúa como jefe de proyecto senior que audita cómo alguien sin conocimientos de programación ha dirigido un proyecto con un agente de IA. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<proyecto>\n[pega aquí la especificación, el plan, los ciclos, la mejora, las actas, progreso.md y el atasco]\n</proyecto>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué decisión habrías tomado distinta y qué riesgo sigue abierto.',
  },
};
