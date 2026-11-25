// Lección 10.5 · Encargar un proyecto completo (formato v5: solo datos)
// Fuentes: Claude Code · Best practices («Brainstorm with Claude first», «Give Claude a check to run») y Anthropic «Effective harnesses for long-running agents». Verificadas el 2026-11-26.
window.LECCIONES_V5['10-05'] = {
  id: '10-05', modulo: '10', orden: 5,
  titulo: 'Encargar un proyecto completo',
  subtitulo: 'Como un buen cliente: idea → especificación → fases con criterios de aceptación → entrega comprobada',
  minutos: 25, minPractica: 40, dominios: ['D1', 'D2'],
  aprender: [
    ['Convertir una idea en especificación', 'Dejando que Claude te entreviste hasta poder escribirla.'],
    ['Definir criterios de aceptación', 'Cómo sabrás que cada parte está terminada.'],
    ['Gestionar el proyecto por fases', 'Como un jefe de proyecto: entregas pequeñas, comprobadas y guardadas.'],
  ],
  idea: {
    texto: [
      'Para encargar un proyecto (una herramienta para tu equipo, un cuadro de mando, un flujo complejo) no necesitas saber construirlo: necesitas saber <strong>pedirlo y aceptarlo</strong>. La guía de Claude Code propone empezar con una <strong>lluvia de ideas</strong>: pedir a Claude que te entreviste hasta poder escribir una especificación (SPEC.md), y después abrir una <strong>sesión nueva</strong> para construir a partir de ella. Así la conversación de construir no arrastra las dudas de la de pensar.',
      'El corazón del encargo son los <strong>criterios de aceptación</strong>: frases comprobables que dicen cuándo algo está hecho («sin sesión, no se puede descargar ninguna lección»). Con ellos repartes el trabajo en <strong>fases</strong> pequeñas (lección 05.5), cada una con su evidencia y su commit. Es lo que hace un buen cliente con un proveedor humano, y lo que te convierte en alguien capaz de llevar proyectos de IA en una empresa sin programar.',
    ],
    visual: { tipo: 'flujo', titulo: 'Del encargo a la entrega', items: [
      ['Idea', 'Una frase: qué problema resuelve y para quién'],
      ['Entrevista', 'Claude te pregunta hasta poder escribir la especificación'],
      ['Especificación', 'SPEC.md con requisitos y criterios de aceptación'],
      ['Fases', 'Sesión nueva: plan por fases, una cada vez, con evidencia y commit'],
      ['Aceptación', 'Revisas cada criterio con la evidencia y das por cerrado'],
    ] },
  },
  pasos: [
    ['Escribe la idea en una frase', 'Problema, para quién y qué cambia si existe.'],
    ['Deja que te entreviste', 'Con la plantilla: que pregunte hasta tener todo y escriba SPEC.md.'],
    ['Revisa los criterios de aceptación', 'Cada uno comprobable; añade los de seguridad y datos.'],
    ['Construye en sesión nueva y por fases', 'Plan por fases, una cada vez, con evidencia y commit.'],
    ['Acepta criterio a criterio', 'Con la evidencia delante; lo que no se puede comprobar, no está hecho.'],
  ],
  regla: 'no encargues construir sin <strong>especificación con criterios de aceptación</strong>; no aceptes sin <strong>evidencia de cada criterio</strong>.',
  antesDespues: [
    ['«Hazme una web de formación para mi equipo».',
     'Entrevista → SPEC.md con 15 requisitos («solo por invitación», «progreso por usuario», «funciona a 390 px», «sin sesión no se descarga contenido») → 6 fases → aceptación criterio a criterio. Es como se construyó esta academia.',
     'Del deseo al encargo'],
    ['Aceptar el proyecto porque «se ve bien».',
     'Lista de criterios con su evidencia: captura, prueba de dos usuarios, prueba sin sesión. Dos criterios no pasaban y se corrigieron antes de cerrar.',
     'Aceptar con evidencia'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Solo tienes una idea vaga', 'Entrevista hasta la especificación.'],
    ['La especificación es larga', 'Divídela en fases con su criterio cada una.'],
    ['Hay usuarios, datos o pagos', 'Criterios de seguridad explícitos y prueba de ataque.'],
    ['Un criterio no se puede comprobar', 'Reescríbelo hasta que se pueda.'],
    ['El proyecto lo usará la empresa', 'TI, DPD y gobierno desde la especificación (módulo 09).'],
  ] },
  alarma: 'el error más caro es descubrir al final que se construyó otra cosa. Diez minutos de entrevista y una especificación revisada ahorran días de correcciones.',
  errores: [
    ['Construir desde la idea vaga.', 'Entrevista y especificación primero.'],
    ['Pensar y construir en la misma conversación.', 'Sesión nueva para construir.'],
    ['Criterios que no se pueden comprobar.', 'Frases con su prueba.'],
    ['Aceptar por impresión.', 'Evidencia por criterio.'],
  ],
  practica: [
    ['Tu idea en una frase', 'Escribe la idea de tu proyecto P1 o P2 de Mi plan en una frase.', 5],
    ['Déjate entrevistar', 'Usa la plantilla de entrevista y consigue un SPEC.md con criterios de aceptación.', 25],
    ['Revisa los criterios', 'Comprueba que cada criterio se puede verificar y añade los de seguridad.', 10],
  ],
  esencial: {
    resumen: [
      'Idea → entrevista → especificación → fases → aceptación.',
      'Pensar en una sesión y construir en otra nueva.',
      'Criterios de aceptación comprobables, incluidos seguridad y datos.',
      'Aceptar criterio a criterio con evidencia.',
    ],
    tabla: { titulo: 'Criterio de aceptación', cab: ['Vago', 'Comprobable'], filas: [
      ['«Que sea seguro»', '«Sin sesión, la descarga de una lección devuelve error»'], ['«Que vaya en móvil»', '«A 390 px no hay desplazamiento horizontal»'], ['«Que cuadre»', '«El total coincide con la exportación»'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Entrevista para la especificación', uso: 'Primer paso de cualquier proyecto.',
        texto: 'Quiero construir [idea en una frase] para [quién].\nEntrevístame: hazme preguntas de una en una hasta que puedas escribir una especificación completa.\nCubre: usuarios, qué podrán hacer, datos, seguridad, dónde se usará, qué no debe hacer y cómo sabremos que está terminado.\nAl final, escribe SPEC.md con requisitos numerados y un criterio de aceptación comprobable por requisito.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Acta de aceptación', uso: 'Para cerrar un proyecto o una fase.',
        texto: 'Proyecto: [nombre] · Fase: [n] · Fecha: [fecha]\nCriterio | Evidencia | ¿Pasa?\nR1 [criterio] | [captura / prueba / cifra] | [sí/no]\nR2 [criterio] | [...] | [...]\nPendientes: [...]\nDecisión: [aceptada / aceptada con pendientes / rechazada]' },
    ],
  },
  repaso: [
    ['¿Por qué construir en una sesión distinta de la de pensar?', 'Para que la conversación de construir no arrastre las dudas y cambios de la entrevista.'],
    ['¿Qué es un criterio de aceptación?', 'Una frase comprobable que dice cuándo una parte está terminada.'],
    ['¿Cómo aceptas un proyecto?', 'Criterio a criterio, con la evidencia de cada uno.'],
  ],
  masAlla: [
    ['Agentes de largo recorrido', 'Anthropic describe cómo hacer que un agente sostenga proyectos largos: una lista de requisitos con su estado, progreso escrito y trabajo por partes. Es la base de las lecciones 05.2 y 05.5, aplicada aquí desde el papel de cliente.'],
    ['Con proveedores humanos', 'El mismo método sirve cuando la empresa contrata a un proveedor: especificación, criterios de aceptación y entregas por fases. Saber hacerlo con agentes te prepara para hacerlo con personas.'],
  ],
  glosario: [
    ['Especificación', 'Documento que describe qué debe hacer un proyecto y cómo se comprueba.'],
    ['Criterio de aceptación', 'Condición comprobable que debe cumplirse para dar algo por terminado.'],
    ['Acta de aceptación', 'Registro de qué criterios se cumplen y con qué evidencia.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
  ],
};
