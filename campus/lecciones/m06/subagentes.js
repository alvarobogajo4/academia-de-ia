// Lección 06.4 · Subagentes (formato v5: solo datos)
// Fuente: Claude Code · Subagents (verificada el 2026-11-25).
window.LECCIONES_V5['06-04'] = {
  id: '06-04', modulo: '06', orden: 4,
  titulo: 'Subagentes',
  subtitulo: 'Especialistas con su propio contexto, sus herramientas y sus permisos, que devuelven solo un resumen',
  minutos: 25, minPractica: 30, dominios: ['D1', 'D2'],
  aprender: [
    ['Entender para qué sirven', 'Sacar del contexto principal el trabajo ruidoso, limitar herramientas y especializar.'],
    ['Escribir uno', 'Un archivo Markdown con nombre, descripción, herramientas y modelo, y sus instrucciones.'],
    ['Decidir cuándo compensa', 'Frente a hacerlo en la conversación principal o con una skill.'],
  ],
  idea: {
    texto: [
      'Un <strong>subagente</strong> es un asistente especializado con <strong>su propia ventana de contexto</strong>, sus instrucciones, sus herramientas y sus permisos. Claude le delega una tarea, el subagente trabaja aparte y a la conversación principal solo vuelve <strong>un resumen</strong>. Todo lo que leyó por el camino no ocupa tu contexto.',
      'Claude Code trae algunos de serie: <strong>Explore</strong> (solo lectura, para buscar en el proyecto), <strong>Plan</strong> (investigación de solo lectura en modo plan) y uno de propósito general. Y puedes escribir los tuyos: un revisor de cifras que solo puede leer, un redactor que usa un modelo más barato… Claude elige a cuál delegar leyendo su <strong>descripción</strong>.',
    ],
    visual: { tipo: 'flujo', titulo: 'Cómo trabaja un subagente', items: [
      ['Tú', 'Pides revisar que las cifras del informe cuadran'],
      ['Claude', 'Lee las descripciones y delega en «revisor-cifras»'],
      ['Subagente', 'En su propio contexto lee la exportación y el informe (solo lectura)'],
      ['Claude', 'Recibe solo el resumen: 2 cifras no cuadran, con la causa'],
    ] },
  },
  pasos: [
    ['Detecta el trabajo ruidoso o especial', 'Mucha lectura que no necesitas ver, una revisión que debe ser independiente o una tarea que solo requiere leer.'],
    ['Crea el archivo', 'En .claude/agents/ (proyecto) o ~/.claude/agents/ (todos tus proyectos). También puedes pedírselo a Claude.'],
    ['Escribe una descripción que diga cuándo usarlo', 'Es lo que lee Claude para decidir. «Úsalo después de generar un informe para comprobar cifras».'],
    ['Limita herramientas y elige modelo', 'tools: solo las necesarias; model: uno más barato si la tarea es sencilla.'],
    ['Pruébalo por su nombre', '«Usa el subagente revisor-cifras con este informe». Luego comprueba si Claude lo elige solo.'],
  ],
  regla: 'un subagente es para <strong>trabajo que no necesitas ver entero</strong>: lo hace aparte y te devuelve la conclusión.',
  antesDespues: [
    ['Pedir en la conversación principal que lea 30 archivos de exportaciones para encontrar dónde cambia el código de área.',
     'Delegarlo en Explore: busca en los 30 archivos y devuelve «el código cambia en las exportaciones desde junio, columna AREA_ID». Tu contexto queda limpio.',
     'Lo ruidoso, fuera del contexto principal'],
    ['El mismo Claude que escribió el informe lo revisa.',
     'Un subagente revisor con solo lectura y sus propios criterios: revisa sin el sesgo de haberlo escrito.',
     'Revisión independiente'],
  ],
  decision: { cab: ['Si…', 'Elige'], filas: [
    ['Necesitas buscar o leer mucho y solo quieres la conclusión', 'Subagente (Explore o uno tuyo).'],
    ['Quieres una revisión independiente', 'Subagente revisor de solo lectura.'],
    ['Una tarea sencilla y repetida puede ir con un modelo más barato', 'Subagente con model: haiku.'],
    ['Quieres reutilizar un procedimiento en la conversación', 'Skill (lección 06.5), no subagente.'],
    ['La tarea necesita tu conversación y su contexto', 'Hazla en la conversación principal.'],
    ['Necesitas un conector externo', 'MCP (módulo 04), que el subagente puede usar si se lo das.'],
  ] },
  alarma: 'el subagente no ve tu conversación: solo sabe lo que le dicen sus instrucciones y la tarea que le delegan. Si necesita un dato (qué es «rotación» para tu comité), tiene que estar en su archivo o en el encargo.',
  errores: [
    ['Descripción vaga («ayuda con informes»).', 'Decir qué hace y cuándo usarlo.'],
    ['Darle todas las herramientas.', 'Solo las necesarias: un revisor no necesita escribir.'],
    ['Suponer que sabe lo que hablasteis.', 'Todo el contexto necesario en sus instrucciones o en el encargo.'],
    ['Subagente para algo de dos líneas.', 'Hacerlo directamente; delegar también cuesta.'],
    ['No probarlo.', 'Invocarlo por su nombre y revisar el resumen que devuelve.'],
  ],
  practica: [
    ['Usa Explore', 'En un proyecto, pide «usa el subagente Explore para averiguar dónde se calcula la rotación». Mira cuánto ocupa la respuesta frente a leerlo tú.', 5],
    ['Escribe tu revisor', 'Crea .claude/agents/revisor-cifras.md con la plantilla, solo con herramientas de lectura.', 15],
    ['Pruébalo con un fallo', 'Mete a propósito una cifra mal en un informe de prueba y comprueba si el revisor la encuentra.', 10],
  ],
  esencial: {
    resumen: [
      'Subagente = contexto propio + instrucciones + herramientas + permisos; devuelve un resumen.',
      'De serie: Explore y Plan (solo lectura) y uno de propósito general.',
      'Se definen en .claude/agents/ o ~/.claude/agents/ con nombre y descripción.',
      'Claude delega según la descripción; no ve tu conversación.',
    ],
    tabla: { titulo: 'Campos principales', cab: ['Campo', 'Para qué'], filas: [
      ['name', 'Identificador'], ['description', 'Cuándo usarlo (Claude lo lee)'], ['tools', 'Herramientas permitidas'], ['model', 'Modelo (p. ej. haiku, sonnet o inherit)'], ['skills', 'Skills precargadas'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Subagente revisor de cifras (.claude/agents/revisor-cifras.md)', uso: 'Revisión independiente de informes de RR. HH.',
        texto: '---\nname: revisor-cifras\ndescription: Revisa que las cifras de un informe de RR. HH. cuadren con la exportación de People Connect. Úsalo después de generar o cambiar un informe.\ntools: Read, Grep, Glob\nmodel: sonnet\n---\nEres un revisor de cifras de People Analytics. No escribes ni cambias archivos.\nPara cada cifra del informe:\n1. Localiza su origen en datos/trabajo/.\n2. Recalcula con la definición de CLAUDE.md (p. ej. rotación = bajas voluntarias / plantilla media).\n3. Marca CUADRA o NO CUADRA, con el cálculo.\nDevuelve solo una tabla: cifra, valor del informe, valor recalculado, estado, causa probable.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Delegar en un subagente', uso: 'Cuando quieres elegir tú el especialista.',
        texto: 'Usa el subagente [nombre] para [tarea].\nDale este contexto: [archivos, definiciones, periodo].\nQuiero de vuelta solo: [formato del resumen].' },
    ],
  },
  repaso: [
    ['¿Qué ventaja principal da un subagente?', 'Trabaja en su propio contexto y solo devuelve un resumen, así el contexto principal no se llena.'],
    ['¿Cómo decide Claude a qué subagente delegar?', 'Comparando la tarea con la descripción de cada subagente.'],
    ['¿Por qué un revisor debería tener solo herramientas de lectura?', 'Para que no pueda cambiar lo que revisa: menos riesgo y revisión más limpia.'],
  ],
  masAlla: [
    ['Otros campos útiles', 'La documentación recoge más opciones: permissionMode, maxTurns (límite de turnos), disallowedTools, hooks propios, mcpServers, memory e isolation: worktree para que trabaje en una copia aislada del repositorio.'],
    ['Explore y Plan empiezan ligeros', 'Los subagentes Explore y Plan arrancan sin CLAUDE.md ni el estado de git: van rápido y no gastan contexto en reglas que no necesitan para buscar.'],
    ['Dónde vive cada uno', 'Hay subagentes gestionados por la organización, de sesión (opción --agents), de proyecto (.claude/agents/), personales (~/.claude/agents/) y de plugins; si dos tienen el mismo nombre, gana el de mayor prioridad.'],
  ],
  glosario: [
    ['Subagente', 'Asistente especializado con su propio contexto, herramientas y permisos, que devuelve un resumen.'],
    ['Explore', 'Subagente de serie de solo lectura para buscar en el proyecto.'],
    ['Delegar', 'Pasar una tarea a otro agente para que la resuelva aparte.'],
  ],
  fuentes: [
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
  ],
};
