// Lección 06.5 · Skills para agentes (formato v5: solo datos)
// Fuentes: Claude Code · Skills y Subagents (verificadas el 2026-11-25).
window.LECCIONES_V5['06-05'] = {
  id: '06-05', modulo: '06', orden: 5,
  titulo: 'Skills para agentes',
  subtitulo: 'Procedimientos empaquetados que el agente carga solo cuando los necesita',
  minutos: 20, minPractica: 30, dominios: ['D2'],
  aprender: [
    ['Entender cómo se cargan', 'Siempre está la descripción; el contenido entra solo cuando se usa.'],
    ['Escribir una skill', 'Carpeta con SKILL.md, descripción que diga cuándo usarla y archivos de apoyo.'],
    ['Controlar quién la lanza', 'Automática, solo manual con /nombre, o precargada en un subagente.'],
  ],
  idea: {
    texto: [
      'Una <strong>skill</strong> es una carpeta con un archivo <strong>SKILL.md</strong>: unas instrucciones (un procedimiento) con una descripción al principio. Claude tiene siempre a la vista las descripciones, pero el contenido completo solo se carga cuando la skill se usa. Así puedes tener muchas sin llenar el contexto: es la <strong>carga progresiva</strong>.',
      'La diferencia con CLAUDE.md es el momento: CLAUDE.md se lee siempre; una skill, solo cuando toca. La diferencia con un subagente es el lugar: la skill trabaja en la conversación actual; el subagente, en su propio contexto. Y se combinan: un subagente puede llevar skills precargadas.',
    ],
    visual: { tipo: 'tabla', titulo: 'Dónde va cada cosa', ancho: 620, cab: ['Pieza', 'Cuándo entra en el contexto', 'Para qué'], filas: [
      ['CLAUDE.md', 'Siempre', 'Reglas y datos que aplican a todo'],
      ['Skill', 'Solo cuando se usa (la descripción, siempre)', 'Procedimientos para tareas concretas'],
      ['Subagente', 'En su propio contexto', 'Trabajo aparte que devuelve un resumen'],
      ['Hook', 'No es contexto: se ejecuta', 'Lo que debe pasar siempre, sin depender del modelo'],
    ] },
  },
  pasos: [
    ['Busca un procedimiento que repites', 'El informe mensual de rotación, la limpieza de una exportación, la revisión de una oferta.'],
    ['Crea la carpeta', '.claude/skills/informe-rotacion/SKILL.md (proyecto) o ~/.claude/skills/… (para ti en todos los proyectos).'],
    ['Escribe la descripción pensando en cuándo', 'Qué hace y cuándo usarla: es lo único que Claude ve hasta que la carga.'],
    ['Saca lo largo a archivos de apoyo', 'Definiciones, ejemplos o scripts en la misma carpeta, citados desde SKILL.md; se leen solo si hacen falta.'],
    ['Decide quién la lanza', 'Automática por defecto; disable-model-invocation: true si solo quieres lanzarla tú con /nombre.'],
  ],
  regla: 'lo que aplica siempre, en CLAUDE.md; <strong>lo que aplica a una tarea, en una skill</strong>.',
  antesDespues: [
    ['Un CLAUDE.md de 400 líneas con el procedimiento de cada informe.',
     'CLAUDE.md corto con las reglas generales y una skill por informe: informe-rotacion, informe-absentismo, limpieza-exportacion.',
     'El contexto solo carga lo que la tarea necesita'],
    ['Pegar el mismo prompt largo cada mes para el informe.',
     '/informe-rotacion 2026-10: la skill tiene los pasos, las definiciones y las comprobaciones; el mes llega como argumento.',
     'Un procedimiento escrito una vez'],
  ],
  decision: { cab: ['Si…', 'Elige'], filas: [
    ['Es una regla que vale siempre', 'CLAUDE.md.'],
    ['Es un procedimiento para una tarea concreta', 'Skill.'],
    ['Solo quieres lanzarlo tú, cuando decidas', 'Skill con disable-model-invocation: true.'],
    ['Un subagente necesita ese procedimiento desde el principio', 'Precarga la skill en su campo skills.'],
    ['Necesita trabajar aparte y devolver un resumen', 'Subagente (o skill con context: fork).'],
    ['Debe cumplirse siempre, sin excepción', 'Hook, no skill.'],
  ] },
  alarma: 'una skill de terceros son instrucciones (y a veces scripts) que tu agente va a seguir. Antes de instalar una, léela entera como leerías un programa: qué ejecuta, qué lee y a dónde envía datos.',
  errores: [
    ['Descripción que no dice cuándo usarla.', '«Úsala cuando pidan…» en la descripción.'],
    ['Meterlo todo en SKILL.md.', 'Lo largo en archivos de apoyo; la documentación aconseja menos de 500 líneas.'],
    ['Skills para reglas generales.', 'Las reglas generales van en CLAUDE.md.'],
    ['Instalar skills sin leerlas.', 'Auditar instrucciones y scripts antes.'],
    ['Usar una skill para algo obligatorio.', 'Lo obligatorio se impone con un hook o un permiso.'],
  ],
  practica: [
    ['Convierte un prompt en skill', 'Toma el prompt que más repites y conviértelo en .claude/skills/[nombre]/SKILL.md con la plantilla.', 15],
    ['Prueba los dos modos', 'Lánzala con /nombre y después pide la tarea sin nombrarla: ¿la elige Claude sola? Ajusta la descripción si no.', 10],
    ['Separa archivos de apoyo', 'Mueve las definiciones de indicadores a definiciones.md dentro de la carpeta y cítalo desde SKILL.md.', 5],
  ],
  esencial: {
    resumen: [
      'Skill = carpeta con SKILL.md (descripción + procedimiento) y archivos de apoyo.',
      'Carga progresiva: la descripción siempre, el contenido al usarla.',
      'Se lanza sola o con /nombre; disable-model-invocation la hace solo manual.',
      'Un subagente puede llevarla precargada (campo skills).',
    ],
    tabla: { titulo: 'Dónde viven', cab: ['Ubicación', 'Alcance'], filas: [
      ['.claude/skills/', 'Proyecto (equipo)'], ['~/.claude/skills/', 'Tú, en todos los proyectos'], ['Plugin', '/plugin:skill'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'SKILL.md de un informe recurrente', uso: '.claude/skills/informe-rotacion/SKILL.md',
        texto: '---\nname: informe-rotacion\ndescription: Genera el informe mensual de rotación a partir de la exportación de People Connect. Úsala cuando pidan el informe de rotación de un mes.\n---\n# Informe de rotación\nMes: $ARGUMENTS (formato AAAA-MM).\n\n1. Copia la exportación del mes de datos/originales/ a datos/trabajo/.\n2. Calcula la rotación con las definiciones de definiciones.md.\n3. Ejecuta python pruebas/cuadrar.py y enseña la salida.\n4. Redacta el resumen con la plantilla de plantilla-informe.md.\nNunca incluyas nombres ni IDs de empleados.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Pedir a Claude que cree una skill', uso: 'Para empaquetar un procedimiento que ya has hecho con él.',
        texto: 'Convierte lo que acabamos de hacer en una skill en .claude/skills/[nombre]/.\nSKILL.md con: descripción (qué hace y cuándo usarla), pasos numerados y comprobaciones.\nLo largo (definiciones, ejemplos) en archivos aparte citados desde SKILL.md.\nNo incluyas datos reales en los ejemplos.' },
    ],
  },
  repaso: [
    ['¿Qué es la carga progresiva de una skill?', 'Claude ve siempre la descripción, pero el contenido solo entra en el contexto cuando la skill se usa.'],
    ['¿Qué diferencia hay entre una skill y CLAUDE.md?', 'CLAUDE.md se lee siempre; la skill solo cuando la tarea la necesita.'],
    ['¿Cómo haces que una skill solo se lance a mano?', 'Con disable-model-invocation: true en su cabecera.'],
  ],
  masAlla: [
    ['Opciones de la cabecera', 'Además de name y description, la documentación recoge opciones como allowed-tools (herramientas aprobadas mientras se usa), user-invocable: false (la oculta del menú /), context: fork (la ejecuta en un subagente) o paths (la limita a ciertos archivos).'],
    ['Estándar abierto', 'Las skills siguen el estándar abierto Agent Skills, con extensiones propias de Claude Code. Las antiguas órdenes en .claude/commands/ siguen funcionando.'],
    ['Skills en subagentes', 'El campo skills de un subagente inyecta el contenido completo de esas skills al arrancar. Es la forma de «equipar» a un especialista con sus procedimientos.'],
  ],
  glosario: [
    ['Skill', 'Carpeta con SKILL.md: procedimiento que Claude carga cuando la tarea lo necesita.'],
    ['Carga progresiva', 'Cargar solo la descripción siempre y el contenido completo al usarlo.'],
    ['$ARGUMENTS', 'Lo que escribes después de /nombre-skill, que la skill recibe como entrada.'],
  ],
  fuentes: [
    ['Claude Code · Skills', 'https://code.claude.com/docs/en/skills'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
  ],
};
