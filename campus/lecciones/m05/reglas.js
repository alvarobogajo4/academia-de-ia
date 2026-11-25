// Lección 05.4 · Muchas reglas (formato v5: solo datos)
window.LECCIONES_V5['05-04'] = {
  id: '05-04', modulo: '05', orden: 4,
  titulo: 'Muchas reglas',
  subtitulo: 'Dónde vive cada regla, cuál manda cuando chocan y cuáles deben ser obligatorias de verdad',
  minutos: 20, minPractica: 25, dominios: ['D2', 'D5'],
  aprender: [
    ['Clasificar reglas por alcance', 'Siempre, en una parte, procedimiento, sin excepciones o solo hoy.'],
    ['Resolver contradicciones', 'Encontrar las reglas que chocan y dejar escrita la prioridad.'],
    ['Pedir o imponer', 'Distinguir lo que se le pide al modelo de lo que se impone con un candado.'],
  ],
  idea: {
    texto: [
      'Con muchas reglas aparecen tres problemas. <strong>No caben</strong>: la documentación de Claude Code indica que un CLAUDE.md de más de 200 líneas gasta más contexto y puede reducir el cumplimiento. <strong>Chocan</strong>: si dos instrucciones se contradicen, Claude puede seguir cualquiera de las dos. Y algunas <strong>no pueden fallar nunca</strong>.',
      'La clave está en una distinción de la guía de Claude Code: las peticiones, CLAUDE.md y las skills las lee el modelo y puede pasarlas por alto; los hooks y los permisos los aplica el sistema, sin interpretación. Por eso, ante cada regla, la pregunta es: <strong>¿qué pasa si se incumple?</strong> Si es inaceptable, no es una regla para el modelo: es un candado.',
    ],
    visual: { tipo: 'tabla', titulo: 'Cada regla en su sitio', ancho: 600, cab: ['Tipo de regla', 'Dónde', 'Ejemplo'], filas: [
      ['Siempre, en todo el proyecto', 'CLAUDE.md o instrucciones del proyecto (corta)', 'Responde en español de España'],
      ['Solo en una parte', 'Regla por carpeta (.claude/rules con rutas) o sección de la especificación', 'En /informes, cada cifra con su fuente'],
      ['Procedimiento de varios pasos', 'Skill', 'Cómo se hace el informe mensual'],
      ['Sin excepciones', 'Hook o permiso que bloquea', 'Nunca un DNI en /salidas → el hook bloquea el archivo'],
      ['Solo para esta tarea', 'El mensaje', 'Hoy, solo el apartado 3'],
    ] },
  },
  pasos: [
    ['Haz inventario', 'Escribe todas las reglas, una por línea, estén donde estén: mensajes, CLAUDE.md, documentos, tu cabeza.'],
    ['Clasifica por alcance', 'Para cada una: ¿vale siempre, en una parte, es un procedimiento, no admite excepciones o es de hoy?'],
    ['Pregunta qué pasa si se incumple', 'Si la respuesta es «nada grave», se pide. Si es «inaceptable» (datos personales, borrar originales, publicar), se impone con un hook o un permiso.'],
    ['Busca contradicciones y fija la prioridad', '«Si chocan brevedad y trazabilidad, gana la trazabilidad, porque…». Sin esa línea, Claude elegirá por su cuenta.'],
    ['Escribe cada regla bien', 'En positivo, con su porqué, agrupada bajo títulos. Una regla por línea.'],
    ['Revísalas de vez en cuando', 'Las reglas envejecen: quita las que ya no aplican y las que repiten lo que Claude ve en el proyecto.'],
  ],
  regla: 'si incumplir una regla es inaceptable, no la escribas más fuerte: conviértela en un <strong>candado</strong> (hook o permiso). El énfasis no la hace obligatoria.',
  antesDespues: [
    ['NUNCA JAMÁS escribas datos personales!!!',
     'En CLAUDE.md: «Usa el identificador de empleado, nunca nombres ni DNI, porque los informes se comparten con dirección».\nY un hook que revisa cada archivo de /salidas y lo bloquea si encuentra un DNI.',
     'Se pide para guiar y se impone lo inaceptable'],
    ['- Sé breve.\n- Explica cada cálculo en detalle.',
     '- Resumen ejecutivo de máximo 5 líneas.\n- El detalle de cada cálculo, en un anexo al final.\nSi chocan brevedad y trazabilidad, gana la trazabilidad: el comité pregunta de dónde sale cada cifra.',
     'Contradicción resuelta con prioridad explícita'],
  ],
  decision: { filas: [
    ['Tu CLAUDE.md pasa de 200 líneas', 'Mueve las reglas de una parte a reglas por carpeta y los procedimientos a skills.'],
    ['Claude incumple una regla a veces', 'Hazla más concreta, con su porqué, y revisa que no choque con otra.'],
    ['Incumplirla sería inaceptable', 'Hook o permiso: un candado que no depende de que el modelo se acuerde.'],
    ['Dos reglas chocan', 'Reescríbelas para que no choquen o escribe cuál gana y por qué.'],
    ['Una regla solo aplica a una carpeta', 'Regla por carpeta: solo se carga cuando se trabaja ahí.'],
    ['Tienes decenas de candados', 'Revisa: la mayoría serán preferencias que no necesitan bloqueo.'],
  ] },
  alarma: 'repetir en mayúsculas una regla que Claude ignora no funciona. Según la guía de Claude Code, o el archivo es demasiado largo, o la regla no admite excepciones y debe ser un candado.',
  errores: [
    ['Una lista plana de 60 reglas.', 'Agrúpalas por títulos y llévalas a su sitio según su alcance.'],
    ['Reglas contradictorias sin prioridad.', 'Escribe cuál gana y por qué.'],
    ['Confiar en el énfasis para lo crítico.', 'Lo inaceptable, con hook o permiso.'],
    ['Cargar siempre reglas de una sola parte.', 'Reglas por carpeta, que se cargan solo cuando hacen falta.'],
    ['Convertirlo todo en candado.', 'Candado solo para lo inaceptable; el resto, pedido.'],
  ],
  practica: [
    ['Haz el inventario', 'Lista todas las reglas de un proyecto o tarea que repites. Cuenta cuántas hay.', 10],
    ['¿Qué pasa si se incumple?', 'Marca cada regla como «se pide» o «se impone». Para las que se imponen, apunta qué candado haría falta.', 10],
    ['Resuelve una contradicción', 'Encuentra dos reglas que puedan chocar y escribe la prioridad con su porqué.', 5],
  ],
  esencial: {
    resumen: [
      'Cada regla en su sitio según su alcance: siempre, una parte, procedimiento, sin excepciones o solo hoy.',
      'Lo que lee el modelo se puede pasar por alto; los hooks y permisos los aplica el sistema.',
      'Lo inaceptable se impone con un candado, no con mayúsculas.',
      'Las contradicciones se resuelven por escrito: cuál gana y por qué.',
    ],
    tabla: { titulo: '¿Se pide o se impone?', cab: ['Si se incumple…', 'Entonces'], filas: [
      ['Molesta, pero se corrige', 'Se pide: CLAUDE.md, proyecto o mensaje'], ['Rompe una parte concreta', 'Regla por carpeta o sección de la especificación'],
      ['Es inaceptable (datos, originales, publicar)', 'Se impone: hook o permiso'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Inventario de reglas', uso: 'Para ordenar las reglas de un proyecto antes de repartirlas.',
        texto: 'Regla | Alcance (siempre / una parte / procedimiento / sin excepciones / hoy) | Si se incumple… | Dónde va\n[regla] | [alcance] | [consecuencia] | [CLAUDE.md / regla por carpeta / skill / hook / mensaje]\n[regla] | [alcance] | [consecuencia] | [destino]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Regla bien escrita', uso: 'Para cada línea de CLAUDE.md o de las instrucciones del proyecto.',
        texto: '- [Qué hacer, en positivo], porque [motivo].\n  Ejemplo: [caso concreto].\n  Si choca con [otra regla], gana [esta / la otra], porque [motivo].' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Auditar mis reglas', uso: 'Pídeselo a Claude sobre tu CLAUDE.md o las instrucciones del proyecto.',
        texto: 'Revisa estas reglas:\n<reglas>\n[pega tus reglas]\n</reglas>\nDime: 1) cuáles se contradicen entre sí, 2) cuáles son vagas o no se pueden comprobar, 3) cuáles repiten lo que se ve en el proyecto, y 4) cuáles serían inaceptables de incumplir y deberían ser un candado (hook o permiso). No reescribas nada todavía.' },
    ],
  },
  repaso: [
    ['¿Qué pregunta decide si una regla se pide o se impone?', '¿Qué pasa si se incumple? Si es inaceptable, se impone con un hook o un permiso.'],
    ['Claude ignora a veces una línea de CLAUDE.md. ¿Escribirla en mayúsculas lo arregla?', 'Rara vez. O el archivo es demasiado largo, o la regla debe ser un candado.'],
    ['¿Qué hace Claude si dos reglas se contradicen y no dices cuál gana?', 'Puede seguir cualquiera de las dos. Hay que escribir la prioridad o reescribirlas.'],
  ],
  masAlla: [
    ['Cómo se cargan los CLAUDE.md', 'Según la documentación, los archivos CLAUDE.md de la carpeta de trabajo y de las carpetas superiores se suman (no se sustituyen), del más general al más cercano. Los de subcarpetas se cargan cuando Claude trabaja en ellas. Por eso conviene que no se contradigan entre niveles.'],
    ['Reglas por ruta', 'En Claude Code, una regla en .claude/rules/ puede llevar un filtro de rutas: solo se carga cuando Claude trabaja con archivos que coinciden. Es la forma de tener muchas reglas sin cargarlas todas siempre.'],
    ['Los permisos comparan acciones, no intenciones', 'La guía de Claude Code avisa: un permiso que prohíbe leer .env bloquea «leer .env», pero no un programa que abra ese archivo por su cuenta. Para lo crítico, combina permisos con un entorno aislado (módulo 06).'],
  ],
  glosario: [
    ['Candado', 'Regla que aplica el sistema (hook o permiso) y que no depende de que el modelo la recuerde.'],
    ['Hook', 'Automatismo que se ejecuta antes o después de una acción de Claude y puede bloquearla.'],
    ['Regla por carpeta', 'Regla que solo se carga cuando se trabaja con archivos de una ruta concreta.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · How Claude remembers your project (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
  ],
};
