// Lección 11.4 · Apps para toda la empresa (formato v5: solo datos)
// Fuentes: Claude Help Center (Share artifacts; What are artifacts) y Microsoft Learn (Power Apps overview). Verificadas el 2026-11-26.
window.LECCIONES_V5['11-04'] = {
  id: '11-04', modulo: '11', orden: 4,
  titulo: 'Apps para toda la empresa',
  subtitulo: 'Artefacto de Claude, Power Apps o una web propia: cuál elegir para una herramienta interna',
  minutos: 20, minPractica: 20, dominios: ['D1', 'D4'],
  aprender: [
    ['Conocer las tres opciones', 'Artefacto de Claude, Power Apps con SharePoint y una web propia.'],
    ['Saber cómo se comparte un artefacto', 'Privado por defecto; en la organización, con permisos de ver, comentar o editar.'],
    ['Elegir por criterios', 'Usuarios, datos, mantenimiento, coste y aprobación de TI.'],
  ],
  idea: {
    texto: [
      'Para una herramienta interna casi nunca hace falta una web propia. Los <strong>artefactos de Claude</strong> son páginas que creas con Claude y puedes compartir: según el centro de ayuda, empiezan privados y, en planes de equipo y empresa, se comparten dentro de la organización (personas invitadas, toda la organización o enlace, si el propietario lo permite), con permisos de ver, comentar o editar. Pueden usar IA sin claves (el uso cuenta en el plan de cada persona) y guardar datos.',
      '<strong>Power Apps</strong> crea apps de empresa con poco o ningún código, conectadas a SharePoint, Microsoft 365 u otras fuentes, con el inicio de sesión de la empresa. Y una <strong>web propia</strong> (como esta academia) da control total, pero exige mantenerla, protegerla y pagarla. Lo habitual: artefacto para prototipar, Power Apps para lo que se queda en la empresa, web propia solo si hay una razón.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué opción elegir', ancho: 700, cab: ['Criterio', 'Artefacto de Claude', 'Power Apps', 'Web propia'], filas: [
      ['Quién lo usa', 'Personas de tu organización con Claude', 'Empleados con Microsoft 365', 'Cualquiera, incluidos clientes'],
      ['Datos', 'Almacenamiento del artefacto o conexiones', 'SharePoint, Dataverse y otros', 'Su propia base de datos'],
      ['IA', 'Integrada, sin claves', 'Prompts y Copilot (lección 09.2)', 'API, con clave en el servidor'],
      ['Mantenimiento', 'Bajo', 'Medio, con TI', 'Alto: tuyo'],
      ['Mejor para', 'Prototipos y herramientas de equipo', 'Procesos internos duraderos', 'Productos para vender'],
    ] },
  },
  pasos: [
    ['Define usuarios y datos', '¿Quién la usará y qué datos toca?'],
    ['Empieza con un prototipo', 'Un artefacto para validar la idea con dos o tres compañeros.'],
    ['Decide dónde vivirá', 'Con la tabla: artefacto, Power Apps o web propia.'],
    ['Pasa por TI', 'Datos, permisos de compartición y conectores aprobados.'],
    ['Nombra un responsable', 'Gobierno como en la lección 09.7.'],
  ],
  regla: 'para la empresa, <strong>empieza por lo que ya está aprobado</strong> (artefactos, Power Apps) y deja la web propia para cuando haya una razón.',
  antesDespues: [
    ['Encargar una web propia con inicio de sesión para que el equipo registre ausencias.',
     'Prototipo en un artefacto compartido con el equipo; validado, se pasa a Power Apps con una lista de SharePoint y el inicio de sesión de la empresa.',
     'Del prototipo a lo aprobado'],
  ],
  decision: { cab: ['Si…', 'Elige'], filas: [
    ['Quieres probar una idea esta semana', 'Artefacto de Claude.'],
    ['La usará todo el departamento años', 'Power Apps (con TI).'],
    ['La usarán clientes o la vas a vender', 'Web propia.'],
    ['Toca datos personales', 'La opción que TI apruebe, con el DPD.'],
  ] },
  alarma: 'un artefacto compartido «con cualquiera con el enlace» puede salir de la organización. Con datos de la empresa, comparte solo con personas o con la organización, y nunca metas datos personales dentro de la página (lección 09.5).',
  errores: [
    ['Web propia para todo.', 'Primero lo aprobado.'],
    ['Compartir por enlace abierto.', 'Personas u organización.'],
    ['Prototipo convertido en definitivo sin TI.', 'Paso por TI antes de extenderlo.'],
  ],
  practica: [
    ['Elige para tres ideas', 'Tres herramientas que necesita tu equipo: decide artefacto, Power Apps o web propia con la tabla.', 10],
    ['Tu primer artefacto', 'Con datos ficticios, pide un artefacto sencillo (por ejemplo, calculadora de vacaciones) y compártelo solo contigo.', 10],
  ],
  esencial: {
    resumen: [
      'Artefacto: prototipos y herramientas de equipo; privado por defecto; IA integrada.',
      'Power Apps: apps internas duraderas con datos de Microsoft 365.',
      'Web propia: productos para clientes o para vender.',
      'Con datos de la empresa: compartir solo dentro y pasar por TI.',
    ],
    tabla: { titulo: 'Permisos de un artefacto', cab: ['Nivel', 'Puede'], filas: [
      ['Ver', 'Usarlo'], ['Comentar', 'Usarlo y comentar'], ['Editar', 'Cambiarlo'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Prototipo de herramienta interna', uso: 'Para validar una idea con un artefacto.',
        texto: 'Crea un artefacto para [qué hará] que usará [mi equipo de N personas].\nDatos: [qué guarda] (usa datos ficticios de ejemplo; nada personal).\nPantallas: 1) [...] 2) [...]\nNo incluyas datos dentro del código de la página.\nAl final, dime qué haría falta para convertirlo en una app de Power Apps aprobada por TI.' },
    ],
  },
  repaso: [
    ['¿Cómo empieza un artefacto al crearlo?', 'Privado; solo se comparte si tú lo decides.'],
    ['¿Quién paga el uso de IA de un artefacto compartido?', 'Cada persona, con su propio plan.'],
    ['¿Cuándo tiene sentido una web propia?', 'Cuando la usarán clientes o la vas a vender, o hay una razón que las herramientas internas no cubren.'],
  ],
  masAlla: [
    ['Almacenamiento de artefactos', 'Según el centro de ayuda, en planes de pago un artefacto puede guardar datos personales de cada usuario o compartidos entre todos, con límites de tamaño por artefacto.'],
    ['Fuera de la organización', 'Quien abre un artefacto desde fuera o sin sesión ve menos: las partes que usan IA o conexiones no funcionan para él.'],
  ],
  glosario: [
    ['Artefacto', 'Página creada con Claude que se puede compartir y usar.'],
    ['Power Apps', 'Herramienta de Microsoft para crear apps de empresa con poco código.'],
  ],
  fuentes: [
    ['Claude Help Center · Share artifacts', 'https://support.claude.com/en/articles/9547008-share-artifacts'],
    ['Claude Help Center · What are artifacts and how do I use them?', 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them'],
    ['Microsoft Learn · Power Apps overview', 'https://learn.microsoft.com/en-us/power-apps/powerapps-overview'],
  ],
};
