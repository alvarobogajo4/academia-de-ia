// Lección 10.6 · Cuando el agente se atasca (formato v5: solo datos)
// Fuente: Claude Code · Best practices (situaciones en que una sesión no va como esperabas). Verificada el 2026-11-26.
window.LECCIONES_V5['10-06'] = {
  id: '10-06', modulo: '10', orden: 6,
  titulo: 'Cuando el agente se atasca',
  subtitulo: 'Los fallos típicos, su causa y qué hacer: un manual de diagnóstico para quien dirige',
  minutos: 20, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Reconocer el síntoma', 'Da vueltas, dice «hecho» sin estarlo, toca de más, olvida reglas, se encarece.'],
    ['Ir a la causa', 'Casi siempre: falta información, falta una comprobación o falta un candado.'],
    ['Aplicar el arreglo', 'Información, evidencia, límites, sesión nueva o candado.'],
  ],
  idea: {
    texto: [
      'La guía de buenas prácticas de Claude Code abre con las situaciones en que una sesión no va como esperabas, y casi todas caen en tres causas. <strong>Le falta información</strong> que no puede ver (tu definición, el síntoma exacto, lo que ya se probó). <strong>Dijo que había terminado sin comprobarlo</strong>, porque no tenía una comprobación que ejecutar. Y <strong>hay reglas que deben cumplirse siempre</strong> y estaban solo escritas, sin un candado (hook o permiso).',
      'Diagnosticar antes de corregir ahorra horas. «Hazlo bien» no arregla nada; «te faltaba este dato», «esta es la prueba que debe pasar» o «este archivo no se toca nunca (permiso)» sí. Y si nada funciona, la regla de la lección 10.4: sesión nueva con lo aprendido.',
    ],
    visual: { tipo: 'tabla', titulo: 'Síntoma → causa → arreglo', ancho: 700, cab: ['Síntoma', 'Causa probable', 'Arreglo'], filas: [
      ['Da vueltas sin acertar', 'Le falta información o el objetivo es vago', 'Dile lo que no ve: síntoma, ejemplo, resultado esperado'],
      ['Dice «terminado» y no lo está', 'No tenía comprobación', 'Dale una prueba o captura y pide la evidencia'],
      ['Toca archivos que no debía', 'Petición sin límites', '«No toques…» y, si es grave, un permiso deny'],
      ['Olvida una regla', 'Estaba solo en el chat o CLAUDE.md es largo', 'Regla en CLAUDE.md corto o, si es inaceptable, un hook'],
      ['Empeora tras varias correcciones', 'Conversación contaminada', '/clear y petición nueva con lo aprendido'],
      ['Gasta mucho o tarda', 'Contexto lleno o esfuerzo alto para la tarea', '/clear, /compact o menos esfuerzo'],
    ] },
  },
  pasos: [
    ['Para y describe el síntoma', 'Qué esperabas y qué ha pasado, en una frase.'],
    ['Busca la causa en la tabla', 'Información, comprobación, candado, conversación o coste.'],
    ['Aplica el arreglo de esa causa', 'No repitas la misma petición con más énfasis.'],
    ['Si es recurrente, hazlo permanente', 'CLAUDE.md, skill, hook o permiso.'],
    ['Anótalo', 'En la bitácora: síntoma, causa y arreglo. Es experiencia que podrás contar.'],
  ],
  regla: '<strong>diagnostica antes de corregir</strong>: información, comprobación o candado; el énfasis no arregla nada.',
  antesDespues: [
    ['«¡Que no! Hazlo bien de una vez, ES IMPORTANTE».',
     '«Te faltaba un dato: la rotación se calcula sobre plantilla media, no final. Aquí está la definición. La prueba que debe pasar: el total de marzo da 4,2 %».',
     'Información y comprobación, no énfasis'],
    ['El agente vuelve a modificar los datos originales pese a decírselo.',
     'Permiso deny sobre datos/originales y un hook que lo bloquea (lecciones 06.7 y 06.8).',
     'Lo que no puede pasar, con candado'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['No sabes por qué falla', 'Pregúntale: «¿qué información te falta para hacerlo bien?».'],
    ['Repite el mismo error', 'Regla escrita o candado.'],
    ['Cada intento empeora', 'Sesión nueva.'],
    ['El fallo es de seguridad o datos', 'Para, deshaz con git y revisa los permisos.'],
    ['Lo has resuelto', 'Anota síntoma, causa y arreglo.'],
  ] },
  alarma: 'si un agente ha tocado datos reales o accesos de forma inesperada, no sigas corrigiendo en la misma sesión: para, vuelve al último commit, revisa qué ha pasado y, en la empresa, avisa a quien corresponda.',
  errores: [
    ['Repetir con más énfasis.', 'Diagnosticar la causa.'],
    ['Seguir en una conversación contaminada.', 'Sesión nueva.'],
    ['Arreglar el síntoma cada vez.', 'Hacer permanente el arreglo.'],
    ['No anotar lo aprendido.', 'Bitácora.'],
  ],
  practica: [
    ['Diagnostica un atasco pasado', 'Recuerda una vez que Claude no hizo lo que querías y clasifícala con la tabla.', 10],
    ['Pregunta qué le falta', 'En tu próximo atasco, pregunta «¿qué información te falta?» antes de corregir.', 5],
    ['Hazlo permanente', 'Convierte un error recurrente en una regla de CLAUDE.md o un permiso.', 5],
  ],
  esencial: {
    resumen: [
      'Tres causas principales: falta información, falta comprobación, falta candado.',
      'Además: conversación contaminada y coste.',
      'Arreglo según la causa; el énfasis no funciona.',
      'Lo recurrente se hace permanente y se anota.',
    ],
    tabla: { titulo: 'Diagnóstico rápido', cab: ['Pregunta', 'Si la respuesta es no…'], filas: [
      ['¿Tenía toda la información?', 'Dásela'], ['¿Tenía una comprobación?', 'Dásela'], ['¿La regla tiene candado?', 'Pónselo'], ['¿La conversación está limpia?', '/clear'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Diagnóstico de un atasco', uso: 'Cuando el agente no consigue lo que pides.',
        texto: 'Paremos un momento. Esperaba [resultado] y ha pasado [lo que ha pasado].\n1. ¿Qué información te falta para hacerlo bien?\n2. ¿Cómo comprobarías tú que está bien?\n3. ¿Qué has intentado y por qué crees que no ha funcionado?\nNo cambies nada hasta que lo hablemos.' },
    ],
  },
  repaso: [
    ['¿Cuáles son las tres causas principales de que un agente falle?', 'Le falta información, le falta una comprobación o falta un candado para una regla que debe cumplirse siempre.'],
    ['¿Por qué no funciona repetir la petición con más énfasis?', 'Porque no cambia la causa: no añade información, comprobación ni límites.'],
    ['¿Qué haces si cada intento empeora?', 'Empezar una sesión nueva con lo aprendido.'],
  ],
  masAlla: [
    ['Instrucciones frente a candados', 'La guía distingue lo que es orientación (prompts y CLAUDE.md, que el modelo puede no seguir) de lo que impone el sistema (hooks, permisos, ajustes gestionados). Lo que no puede fallar va siempre en la segunda categoría.'],
    ['Tu bitácora de atascos', 'Cada atasco resuelto y anotado es un ejemplo para tus entrevistas: «el agente fallaba por esto; lo diagnostiqué así y lo hice permanente con esto».'],
  ],
  glosario: [
    ['Diagnóstico', 'Identificar la causa de un fallo antes de corregirlo.'],
    ['Candado', 'Control que impone el sistema (hook o permiso), no el modelo.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
