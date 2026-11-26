// Lección 05.2 · Especificar antes de construir (formato v5: solo datos)
window.LECCIONES_V5['05-02'] = {
  id: '05-02', modulo: '05', orden: 2,
  titulo: 'Especificar antes de construir',
  subtitulo: 'Escribir qué significa «terminado» antes de pedir la primera línea',
  minutos: 20, minPractica: 30, dominios: ['D1', 'D5'],
  aprender: [
    ['Escribir una especificación', 'Una o dos páginas: objetivo, alcance, requisitos, restricciones y decisiones abiertas.'],
    ['Hacer requisitos comprobables', 'Cada requisito con la forma de comprobarlo, para que «terminado» no sea una opinión.'],
    ['Dejar que Claude te entreviste', 'Que te haga las preguntas que tú no habías pensado antes de escribir nada.'],
  ],
  idea: {
    texto: [
      'Anthropic observó, en sus experimentos con agentes de larga duración, que pedir algo grande en una frase falla incluso con los mejores modelos. Los dos fallos típicos: intentar hacerlo todo de golpe y <strong>declarar terminado antes de tiempo</strong>.',
      'Su solución fue convertir la petición inicial en una lista completa de requisitos, cada uno con cómo se comprueba y marcado como pendiente. Eso es una especificación: el criterio de terminado de todo el proyecto, escrito en un archivo que sobrevive a cualquier conversación.',
    ],
    visual: { tipo: 'tabla', titulo: 'Las partes de una especificación', ancho: 600, cab: ['Parte', 'Qué responde', 'Ejemplo: esta academia'], filas: [
      ['Objetivo y público', 'Para qué y para quién', 'Que un equipo de RR. HH. estudie IA y vea su progreso'],
      ['Alcance', 'Qué entra y qué no', 'Entra: lecciones y progreso. No entra: pagos'],
      ['Requisitos comprobables', 'Qué debe hacer y cómo se comprueba', 'Sin sesión no se descarga ninguna lección → probarlo sin sesión'],
      ['Restricciones', 'Tecnología, datos, legal', 'Sin datos reales de empleados; datos en la UE'],
      ['Decisiones abiertas', 'Lo que falta decidir', '¿Registro libre o por invitación?'],
    ] },
  },
  pasos: [
    ['Escribe objetivo, público y alcance', 'Tres párrafos cortos. El alcance incluye lo que <strong>no</strong> entra: es lo que más discusiones ahorra después.'],
    ['Deja que Claude te entreviste', 'La guía de Claude Code propone que Claude te haga preguntas de opción múltiple hasta poder escribir la especificación, y que la guarde en un archivo (por ejemplo, SPEC.md).'],
    ['Convierte cada requisito en una comprobación', 'Un test, un comando, una consulta, una captura o unos pasos de usuario con el resultado esperado.'],
    ['En proyectos largos, lista de requisitos con estado', 'Anthropic usa una lista en JSON con un campo de «pasa: sí/no». El agente solo puede cambiar ese campo; no borra ni reescribe requisitos.'],
    ['Construye en una sesión nueva', 'Con la especificación escrita, empieza otra conversación que la lea. La guía de Claude Code lo recomienda: contexto limpio y una definición de terminado por escrito.'],
  ],
  regla: 'si no puedes decir cómo se comprueba un requisito, todavía no es un requisito: es un deseo.',
  antesDespues: [
    ['Hazme una web para que mi equipo aprenda IA.',
     'Antes de construir nada, entrevístame con preguntas de opción múltiple, de una en una, sobre objetivo, público, alcance, datos y restricciones, hasta que puedas escribir una especificación. Después escríbela en SPEC.md con: objetivo, alcance (entra / no entra), requisitos con su comprobación, restricciones y decisiones abiertas.',
     'Claude te entrevista y la especificación queda en un archivo'],
    ['Que sea segura.',
     'R7. Sin sesión iniciada no se puede descargar ninguna lección.\nComprobación: pedir una lección al almacén sin sesión → error.',
     'Un deseo convertido en requisito con su comprobación'],
  ],
  decision: { filas: [
    ['La tarea cabe en una sesión', 'No hace falta especificación: basta una petición con criterio de terminado (02.3).'],
    ['Durará varias sesiones o participan varias personas', 'SPEC.md en el proyecto.'],
    ['Un agente trabajará sin ti', 'Lista de requisitos con estado «pasa: sí/no» que solo puede marcar, no editar.'],
    ['No sabes todo lo que quieres', 'Que Claude te entreviste antes de escribir nada.'],
    ['Un requisito no tiene comprobación', 'Reescríbelo o pásalo a «decisiones abiertas».'],
    ['Cambia el alcance a mitad', 'Actualiza primero la especificación y después el trabajo.'],
  ] },
  alarma: 'si un agente dice «terminado» y no puedes comprobarlo contra la especificación, no está terminado. Declarar la victoria antes de tiempo es uno de los dos fallos típicos que Anthropic describe en proyectos largos.',
  errores: [
    ['Una especificación de 20 páginas que nadie relee.', 'Una o dos páginas, con requisitos comprobables.'],
    ['Requisitos vagos: «rápida», «bonita», «segura».', 'Criterios medibles y su comprobación.'],
    ['Olvidar lo que no entra.', 'Sección de alcance con «no entra».'],
    ['Dejar que el agente edite o borre requisitos.', 'Solo puede cambiar su estado (pasa / no pasa).'],
    ['Construir en la misma conversación de la entrevista.', 'Sesión nueva que lea la especificación.'],
  ],
  practica: [
    ['Especifica un proyecto tuyo', 'Por ejemplo, automatizar el informe mensual de rotación. Escribe objetivo, alcance y cinco requisitos con su comprobación.', 15],
    ['Que Claude te entreviste', 'Usa la plantilla de entrevista sobre ese mismo proyecto. Anota qué preguntas no te habías hecho.', 10],
    ['De deseo a requisito', 'Toma cinco frases tipo «que sea fácil de usar» y conviértelas en requisitos comprobables.', 5],
  ],
  esencial: {
    resumen: [
      'Proyecto grande sin especificación: o lo intenta todo a la vez o se da por terminado antes de tiempo.',
      'Especificación de una o dos páginas: objetivo, alcance, requisitos comprobables, restricciones y decisiones abiertas.',
      'Que Claude te entreviste para escribirla; guárdala en SPEC.md.',
      'Para agentes: lista de requisitos con estado; el agente solo marca, no edita. Construye en una sesión nueva.',
    ],
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Especificación de una página (SPEC.md)', uso: 'Para cualquier proyecto de varias sesiones.',
        texto: '# [Nombre del proyecto]\n\n## Objetivo\n[para qué es y qué problema resuelve]\n\n## Público\n[quién lo usará y en qué situación]\n\n## Alcance\n- Entra: [...]\n- No entra: [...]\n\n## Requisitos\n- R1. [qué debe ocurrir]\n  Comprobación: [cómo se verifica y qué resultado se espera]\n- R2. [...]\n  Comprobación: [...]\n\n## Restricciones\n- [tecnología, datos, legal, plazos]\n\n## Decisiones abiertas\n- [lo que falta decidir y quién lo decide]' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Que Claude te entreviste', uso: 'Antes de escribir la especificación.',
        texto: 'Quiero construir [proyecto] para [público].\nAntes de construir nada, entrevístame con preguntas de opción múltiple, de una en una, sobre: objetivo, público, alcance (qué entra y qué no), datos, restricciones y cómo sabremos que está terminado.\nCuando tengas suficiente, escribe la especificación en SPEC.md con requisitos comprobables. No empieces a construir.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de requisitos para agentes (JSON)', uso: 'Proyectos largos con agentes: el estado de cada requisito, en un archivo.',
        texto: '[\n  {\n    "id": "R1",\n    "categoria": "[acceso / datos / interfaz…]",\n    "descripcion": "[qué debe ocurrir, visto por el usuario]",\n    "comprobacion": ["[paso 1]", "[paso 2]", "[resultado esperado]"],\n    "pasa": false\n  }\n]\n\nRegla para el agente: solo puedes cambiar "pasa", y solo después de comprobarlo. No borres ni edites requisitos.' },
    ],
  },
  repaso: [
    ['¿Cuáles son los dos fallos típicos de un agente en un proyecto grande sin especificación?', 'Intentar hacerlo todo a la vez y declarar terminado antes de tiempo.'],
    ['¿Qué convierte un deseo en requisito?', 'Una comprobación concreta: cómo se verifica y qué resultado se espera.'],
    ['¿Por qué empezar a construir en una sesión nueva tras escribir la especificación?', 'Para trabajar con contexto limpio y con la definición de terminado por escrito, no dispersa en la conversación de la entrevista.'],
  ],
  masAlla: [
    ['Por qué JSON y no un documento de texto', 'En el artículo de Anthropic, la lista de requisitos va en JSON porque observaron que el modelo la reescribe de forma indebida con menos frecuencia que un archivo Markdown. Cada requisito empieza como «no pasa», así el objetivo completo está siempre a la vista.'],
    ['Revisar contra la especificación', 'La guía de Claude Code propone una revisión que compruebe cada requisito y sus casos límite contra la especificación, pidiendo expresamente que ignore el estilo: si le pides «buscar problemas», siempre encontrará alguno.'],
    ['La especificación también es para personas', 'Es el documento que enseñas a tu responsable o a un cliente para acordar qué se entrega. En el módulo 08 la usarás como base del caso de negocio.'],
  ],
  glosario: [
    ['Especificación (spec)', 'Documento corto que fija objetivo, alcance, requisitos comprobables, restricciones y decisiones abiertas.'],
    ['Requisito comprobable', 'Algo que el sistema debe hacer, junto con la forma de verificarlo y el resultado esperado.'],
    ['Alcance', 'Qué entra y qué no entra en el proyecto.'],
  ],
  fuentes: [
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
