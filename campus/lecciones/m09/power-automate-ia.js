// Lección 09.2 · Power Automate + IA: cómo se unen — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: decidir qué herramienta hace cada parte de los certificados de empresa (cifras ficticias).
// Fuentes verificadas el 2026-11-29 (Microsoft Learn): Prompt model settings (2026-11-23: modelos de OpenAI y de Anthropic,
// Claude Sonnet 4.6 y Opus 4.6, estos en fase experimental), Connect to AI subprocessors (2026-11-20: en la UE y Reino Unido,
// Claude desactivado por defecto; lo activa un administrador de IA o global; Anthropic como subencargado; fuera del límite de
// datos de la UE; variantes con retención de hasta 30 días, desactivadas por defecto; cambios en el ajuste desde el
// 9-12-2026), AI Builder licensing (flujo con acción de AI Builder = premium; capacidad por créditos; desde el 1-11-2026 las
// licencias nuevas o renovadas no traen créditos incluidos), Copilot Chat privacy (protección de datos de empresa; no entrena;
// el acceso completo a los datos de trabajo requiere la licencia de Microsoft 365 Copilot), Copilot in Power Automate, Copilot
// Studio y el conector Anthropic (Independent Publisher), premium. Claude Docs · Claude in Microsoft Foundry.
window.LECCIONES_V5['09-02'] = {
  id: '09-02', modulo: '09', orden: 2, formato: 7,
  titulo: 'Power Automate + IA: cómo se unen',
  subtitulo: 'Cuatro formas de meter IA en tus flujos, y la quinta: que la IA te ayude a construirlos',
  minutos: 28, minPractica: 55, dominios: ['D1', 'D4'],
  aprender: [
    ['Conocer las vías', 'Prompts dentro del flujo, Copilot Studio, la API de Claude por conector, Claude en Foundry y Claude para construir.'],
    ['Saber qué hay que activar', 'Licencias, créditos y permisos de administración, sobre todo con Claude en la UE.'],
    ['Elegir la vía', 'Según el proceso, los datos y lo que tu empresa tenga aprobado.'],
  ],

  apertura: {
    encargo: [
      'Los <strong>certificados de empresa</strong> salieron primeros en la lección 09.1: unas 60 solicitudes al mes por correo, cada una con su tipo, su idioma y su plantilla. Tu empresa tiene Copilot Chat y Power Automate; Claude lo usas aprobado para trabajo sin datos de personas.',
      'Un compañero propone: «Pásale cada correo a Claude en el chat y que te diga qué certificado es». Otro: «Mejor que Copilot lo haga todo».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué hace el trabajo de las 60 solicitudes al mes?',
        o: [
          ['Pegar cada correo en el chat de Claude', false, 'Claude lo usas sin datos de personas; y pegar 60 correos al mes a mano no es automatizar.'],
          ['Un flujo de Power Automate con un paso de IA que lee la solicitud y una persona que aprueba', true, 'El trabajo repetido lo hace un flujo; la IA entiende y la persona aprueba. Sesión 2.'],
          ['Copilot Chat, conversando con cada solicitud', false, 'Copilot Chat te ayuda en el día a día; no procesa un buzón por sí solo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Las vías', minutos: 9,
      recuerda: { h: 'donde',
        p: "La IA tiene que leer cada solicitud aunque no estés delante. Según 01.0, ¿qué tipo de trabajo es?",
        r: "Algo que se repite solo: un sistema. El prompt va dentro del flujo, no en el chat." },
      titulo: 'Cinco formas de unir flujo e IA',
      pregunta: '¿Cómo se mete la IA en un flujo de Power Automate?',
      problema: 'Para leer el tipo de certificado de cada correo hace falta IA dentro del flujo. Hay varias formas de ponerla, y no todas estarán aprobadas en tu empresa.',
      idea: [
        'Power Automate mueve datos con reglas; la IA entiende y redacta texto. Hay cuatro vías para unirlos. <strong>1) Un prompt dentro del flujo</strong>: el generador de prompts de Microsoft crea un paso que recibe texto y devuelve un resultado; puedes elegir modelo, entre ellos Claude Sonnet y Opus (que Microsoft marca como experimentales). <strong>2) Copilot Studio</strong>, para agentes que conversan y ejecutan flujos. <strong>3) La API de Claude</strong> por un conector. <strong>4) Claude en Microsoft Foundry</strong>, para integraciones de Azure que gestiona TI.',
        'Y la quinta, la que más usarás al principio: <strong>la IA para construir</strong>. Copilot en Power Automate sugiere flujos a partir de lo que describes, y Claude te ayuda a diseñarlos, escribir expresiones, revisar errores y documentarlos, sin tocar datos reales.',
      ],
      visual: { tipo: 'tabla', titulo: 'Las vías para unir Power Automate e IA', ancho: 680, cab: ['Vía', 'Para qué', 'Qué hace falta'], filas: [
        ['Prompt en el flujo', 'Clasificar, extraer o redactar dentro de un flujo', 'Créditos de AI Builder; para Claude, activación del administrador'],
        ['Copilot Studio', 'Agentes que conversan y ejecutan flujos', 'Licencia de Copilot Studio'],
        ['Conector o Foundry', 'Llamar a Claude con control total o desde Azure', 'Conector premium o suscripción de Azure, y aprobación de TI'],
        ['IA para construir', 'Diseñar, escribir expresiones, depurar y documentar', 'Copilot en Power Automate o Claude'],
      ] },
      porDentro: [
        'El conector de Anthropic en Power Automate es <strong>premium</strong> y de un <strong>publicador independiente</strong>, no de Anthropic: por eso con datos sensibles solo se usa si TI lo aprueba.',
        'Claude en Microsoft Foundry puede estar alojado en Azure (algunos modelos) o en Anthropic, con facturación por Azure. Es la vía de los proyectos que gestiona TI, no la de un piloto de tu equipo.',
      ],
      dilo: {
        termino: 'Orquestación de flujos con IA', en: 'AI-augmented workflow orchestration',
        define: 'Diseño en el que un flujo automatizado coordina sistemas con reglas y llama a un modelo de IA solo en los pasos que requieren entender o generar lenguaje.',
        equipo: 'El flujo mueve los datos; la IA solo lee la solicitud.',
        tecnico: 'Cloud flow con acción «Run a prompt» (AI Builder) y salida JSON; el resto, conectores estándar.',
        direccion: 'Usamos la IA en un paso concreto, dentro de una plataforma que TI ya gobierna.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué vía usarías en cada caso?',
          cajas: ['Prompt en el flujo', 'Copilot Studio', 'IA para construir'],
          items: [
            ['Leer en cada correo qué certificado piden', 0, 'Un paso de entender texto dentro del flujo.'],
            ['Que los empleados pregunten dudas de nómina conversando', 1, 'Un asistente conversacional.'],
            ['Escribir la expresión que formatea la fecha del certificado', 2, 'Ayuda para construir.'],
            ['Documentar el flujo para tu suplente', 2, 'Claude o Copilot como ayudante.'],
          ] },
      ],
      llevate: 'Prompt en el flujo para entender texto; Copilot Studio para conversar; conector o Foundry con TI; y la IA para construir desde el primer día.',
    },
    {
      id: 's2', corto: 'Reparto', minutos: 9,
      recuerda: { h: 'formato',
        p: "El flujo usará lo que devuelve la IA en los pasos siguientes. Según 02.5, ¿qué forma debe tener?",
        r: "Si lo lee una máquina, siempre la misma forma, con una regla para lo que falta: un JSON con campos fijos." },
      titulo: 'Qué herramienta hace cada parte',
      pregunta: '¿Cómo reparto el trabajo entre Claude, Copilot y un flujo?',
      problema: 'Tienes tres herramientas y un proceso. No hay una que lo haga todo bien.',
      idea: [
        'Cada herramienta hace la parte que mejor hace. <strong>Claude</strong>, en el chat, para diseñar el flujo y documentarlo con solicitudes ficticias. <strong>Copilot Chat</strong>, para dudas y redacciones del día a día: según Microsoft, tiene protección de datos de empresa y no entrena con tus datos; el acceso completo a los datos de trabajo requiere la licencia de Microsoft 365 Copilot. Y el <strong>flujo</strong>, para el trabajo repetido.',
        'El flujo de los certificados: llega el correo; un <strong>prompt</strong> devuelve en <strong>JSON</strong> el tipo, el idioma y el código de empleado; si es «otro» o falta un dato, va a una persona; se rellena la plantilla con los datos del sistema de RR. HH.; una persona de Administración de personal <strong>aprueba</strong> (es un documento oficial); se envía y se registra.',
      ],
      porDentro: [
        'La salida en JSON es lo que permite que el flujo use cada campo: una condición sobre «tipo», una búsqueda con «codigo_empleado». Un texto libre obligaría a una persona a leerlo, que es justo lo que querías evitar.',
        'Elegir modelo se hace con una muestra, no por la marca: 20 o 40 solicitudes ficticias y comparar aciertos (lección 07.1). Si el modelo ya aprobado acierta, no hace falta activar otro.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Copilot Chat, Claude o un flujo: los certificados de empresa',
        situacion: 'Tienes Copilot Chat y Power Automate; Claude, aprobado para trabajo sin datos de personas. Decides qué hace cada uno.',
        decisiones: [
          ['¿Qué herramienta para diseñar?', 'Claude, en el chat: diseñar el flujo, escribir las expresiones y documentarlo, con ejemplos ficticios.'],
          ['¿Y Copilot Chat?', 'Para dudas y redacciones puntuales. No procesa 60 solicitudes al mes por sí solo.'],
          ['¿Qué hace el trabajo recurrente?', 'Un flujo de Power Automate con «Run a prompt» que devuelve JSON, condiciones, la plantilla y la aprobación de una persona.'],
          ['¿Y si quisiera Claude dentro del flujo?', 'Es posible, pero en la UE viene desactivado por defecto y lo decide el administrador con el DPD. Si el modelo ya aprobado acierta en la evaluación, basta.'],
        ],
        resultado: { nombre: 'Diseño · certificados de empresa (qué herramienta hace qué)',
          texto: 'DISEÑAR Y DOCUMENTAR → Claude (chat), con solicitudes ficticias\nDUDAS Y REDACCIONES PUNTUALES → Copilot Chat\nPROCESO RECURRENTE → flujo de Power Automate:\n  1. Disparador: llega un correo al buzón de certificados\n  2. «Run a prompt» → JSON: {"tipo": "empresa|retenciones|vida_laboral|otro", "idioma": "es|en", "codigo_empleado": "…", "falta": [ ]}\n  3. Condición: si «otro» o falta algún dato → a una persona con la solicitud\n  4. Rellenar la plantilla del tipo e idioma con los datos del sistema de RR. HH.\n  5. Aprobación de una persona de Administración de personal (documento oficial)\n  6. Envío y registro en la lista de SharePoint\nLICENCIAS: Power Automate premium (acción de AI Builder) + créditos de AI Builder presupuestados\nEVALUACIÓN antes de activarlo: 40 solicitudes ficticias, tipo e idioma ≥ 95 %, 0 códigos inventados' },
        clave: 'no hay una herramienta ganadora: cada una hace la parte que hace mejor, con una persona donde el documento es oficial y las licencias en el presupuesto desde el principio.' },
      dilo: {
        termino: 'Salida estructurada', en: 'structured output',
        define: 'Respuesta de un modelo en un formato fijo y legible por máquina (por ejemplo, JSON con campos definidos), para que otros sistemas la usen sin interpretación humana.',
        equipo: 'La IA no responde con un párrafo: devuelve el tipo, el idioma y el código en campos.',
        tecnico: 'Prompt con esquema JSON y valores permitidos; validación del esquema en el flujo antes de usarlo.',
        direccion: 'La IA alimenta el proceso automáticamente, sin que nadie tenga que leer y copiar su respuesta.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué paso de este flujo es un riesgo?',
          lineas: [
            '1. Llega un correo al buzón de certificados.',
            '2. «Run a prompt» devuelve el tipo, el idioma y el código en JSON.',
            '3. Se rellena la plantilla con los datos del sistema de RR. HH.',
            '4. Se envía el certificado al empleado.',
            '5. Se registra en la lista de SharePoint.',
          ],
          fallo: 3, porque: 'Un certificado es un documento oficial: se envía sin que nadie lo apruebe, y falta la rama para «otro» o datos que faltan.',
          arreglo: 'Aprobación de una persona de Administración de personal antes de enviar; y si «otro» o falta un dato, a una persona.' },
      ],
      llevate: 'Claude diseña, Copilot ayuda en el día a día y el flujo hace lo repetido, con salida JSON y una persona que aprueba lo oficial.',
    },
    {
      id: 's3', corto: 'Activar', minutos: 8,
      titulo: 'Licencias, créditos y permisos: antes, no después',
      pregunta: '¿Qué tiene que estar aprobado para que funcione?',
      problema: 'El flujo funciona en tu entorno de prueba. Al pedir que lo pasen a producción, TI pregunta por las licencias y por el modelo.',
      idea: [
        'Según Microsoft, un flujo que usa una acción de <strong>AI Builder</strong> es <strong>premium</strong> y necesita licencia premium de Power Automate. AI Builder se paga por <strong>capacidad</strong> (créditos), y desde el 1 de noviembre de 2026 las licencias nuevas o renovadas ya no traen créditos incluidos. Va al coste del caso de negocio (lección 08.3), no se descubre después.',
        'Y si quieres <strong>Claude dentro de Microsoft</strong>: en los tenants de la UE y del Reino Unido viene <strong>desactivado por defecto</strong>, lo activa un administrador de IA o global, Anthropic actúa como subencargado y queda <strong>fuera del límite de datos de la UE</strong>. Las variantes con retención de datos son una activación aparte. Es una decisión de TI y del DPD, no tuya.',
      ],
      porDentro: [
        'Microsoft anuncia cambios en el ajuste que activa a Anthropic a partir del 9 de diciembre de 2026. Antes de proponerlo, mira la página vigente: estas condiciones cambian a menudo.',
        'Pedir las licencias al principio no es burocracia: un flujo premium sin licencia no se ejecuta, y unos créditos sin presupuestar paran el proyecto el primer mes.',
      ],
      dilo: {
        termino: 'Subencargado del tratamiento', en: 'subprocessor',
        define: 'Empresa a la que un proveedor de servicios encarga parte del tratamiento de los datos de su cliente, con sus propias condiciones y ubicación de los datos.',
        equipo: 'Activar Claude dentro de Microsoft añade a Anthropic como subencargado: lo decide TI con el DPD.',
        tecnico: 'Anthropic como subprocessor de Microsoft, fuera de la EU Data Boundary; habilitación por AI Administrator y revisión del DPA.',
        direccion: 'Usar otro modelo dentro de Microsoft cambia dónde y quién trata los datos: es una decisión de cumplimiento.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Quieres usar Claude como modelo del prompt en un tenant de la UE. ¿Qué haces?',
          o: [
            ['Lo activas en el generador de prompts y listo', false, 'En la UE viene desactivado y no lo puedes activar tú.'],
            ['Lo pides al administrador, que lo decide con el DPD; mientras, usas el modelo aprobado', true, 'Subencargado, fuera del límite de datos de la UE: decisión de TI y DPD.'],
            ['Usas una cuenta personal de Claude con un conector', false, 'Sería rodear un control de la empresa (lección 09.4).'],
          ] },
      ],
      llevate: 'Flujo con AI Builder = premium y créditos presupuestados. Claude dentro de Microsoft en la UE: lo activa TI con el DPD; mira siempre la página vigente.',
    },
  ],

  taller: {
    intro: 'Primero, un diseño que no reparte bien las herramientas. Después, el reparto de tu proceso.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta propuesta.',
        original: 'Usaremos Claude para todo el proceso de certificados: le pasamos cada correo y nos dice qué hacer.',
        modelo: 'Diseño y documentación: Claude, con solicitudes ficticias.\nProceso recurrente: flujo de Power Automate con «Run a prompt» (modelo ya aprobado) que devuelve en JSON tipo, idioma y código; si «otro» o falta un dato, a una persona.\nAprobación de Administración de personal antes de enviar (documento oficial) y registro en SharePoint.\nLicencias: Power Automate premium y créditos de AI Builder en el presupuesto.\nAntes de activarlo: evaluación con 40 solicitudes ficticias.',
        mira: [
          'Claude solo para diseñar, sin datos reales.',
          'El trabajo repetido en un flujo con salida JSON.',
          'Aprobación humana del documento oficial.',
          'Licencias y evaluación antes de activar.',
        ] },
    ],
  },

  practica: [
    ['Inventario de vías', 'Averigua qué vías tiene tu empresa activas (prompts, modelos, Copilot Studio, conectores) y anótalo.', 10],
    ['Diseña con Claude', 'Pide a Claude el diseño de un flujo para tu proceso del 09.1: disparador, pasos, dónde va la IA y dónde aprueba una persona.', 10],
    ['Tu primer prompt en un flujo', 'Si tienes el generador de prompts, crea uno que clasifique consultas ficticias y devuelva JSON.', 10],
    ['Pregunta por las licencias', 'Averigua si en tu empresa los flujos premium y los créditos de AI Builder están disponibles y quién los aprueba.', 5],
  ],
  entregable: {
    titulo: 'Qué herramienta hace cada parte de tu proceso',
    enunciado: 'Toma el proceso que elegiste en la lección 09.1 (o otro recurrente de tu trabajo) y decide, como en el ejemplo, qué parte hace Claude, cuál Copilot Chat y cuál un flujo de Power Automate, con el flujo paso a paso, las licencias y la evaluación previa. Usa solicitudes ficticias. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El reparto: qué hace cada herramienta y por qué.',
      'El flujo: disparador, prompt con su salida JSON, condiciones, aprobación humana y registro.',
      'Licencias necesarias, evaluación antes de activarlo y cómo se medirá.',
    ],
    rubrica: [
      ['Reparto de herramientas', 'Una sola herramienta para todo.', 'Cada parte con la herramienta que mejor la hace, con su motivo.', 'Y respeta lo aprobado por la empresa: no propone vías que TI no permite.'],
      ['Flujo', 'Pasos vagos o la IA decide sola.', 'Disparador, prompt con JSON, condiciones y aprobación humana.', 'Y define qué pasa cuando falta un dato o la IA duda.'],
      ['Licencias y coste', 'No se mencionan.', 'Licencias y créditos identificados.', 'Y van al coste del caso de negocio (lección 08.3).'],
      ['Evaluación', 'Se activa sin probar.', 'Conjunto de casos y criterios antes de activarlo.', 'Con un criterio de tolerancia cero (lección 07.1).'],
      ['Datos', 'Datos reales en herramientas no aprobadas.', 'Datos ficticios para diseñar; reales solo en lo aprobado.', 'Y la IA recibe solo los campos que necesita.'],
    ],
    revisar: 'Actúa como un arquitecto de automatización de Microsoft 365 en una empresa grande, exigente con licencias, seguridad y mantenimiento. Evalúa mi diseño con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<diseno>\n[pega aquí el reparto de herramientas, el flujo, las licencias y la evaluación]\n</diseno>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi diseño que lo justifique y una mejora concreta.\nDime también qué preguntaría TI antes de aprobarlo.\nNo rediseñes el flujo: señala.',
  },

  errores: [
    ['Usar una vía no aprobada por TI.', 'Preguntar primero qué está permitido.'],
    ['Respuesta de la IA en texto libre.', 'Salida en JSON para que el flujo la use.'],
    ['Elegir modelo por la marca.', 'Elegir con una muestra evaluada.'],
    ['Descubrir las licencias al final.', 'Premium y créditos en el presupuesto desde el principio.'],
  ],
  esencial: {
    resumen: [
      'Vías: prompt en el flujo, Copilot Studio, conector de la API, Claude en Foundry y la IA para construir.',
      'El flujo mueve, la IA entiende (con salida JSON) y la persona aprueba lo que sale.',
      'Flujo con AI Builder = premium; créditos presupuestados (desde el 1-11-2026, no vienen incluidos en licencias nuevas).',
      'Claude dentro de Microsoft en la UE: desactivado por defecto, lo activa TI con el DPD.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Elige'], filas: [
      ['Un paso del flujo necesita entender o redactar texto', 'Prompt en el flujo.'],
      ['Los empleados deben conversar con un asistente', 'Copilot Studio.'],
      ['Necesitas un modelo o una función que el prompt no ofrece', 'Conector de la API (si TI lo permite).'],
      ['Es una integración corporativa de Azure', 'Claude en Microsoft Foundry, con TI.'],
      ['Estás construyendo o depurando el flujo', 'Copilot en Power Automate o Claude.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'sistema', nombre: 'Prompt para un paso de flujo', uso: 'Dentro del generador de prompts o por API.',
        texto: 'Clasifica la consulta de un empleado al buzón de RR. HH.\nDevuelve solo JSON: {"categoria": "nomina|vacaciones|formacion|datos_personales|otra", "urgencia": "alta|media|baja", "resumen": "máximo 20 palabras", "contiene_datos_sensibles": true|false}\nSi dudas entre dos categorías, usa "otra".\nNo incluyas nombres ni datos del empleado en el resumen.\nConsulta: [texto del correo]' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Pedir a Claude el diseño de un flujo', uso: 'Antes de abrir Power Automate.',
        texto: 'Diseña un flujo de Power Automate para [proceso].\nDisparador: [qué lo inicia].\nPara cada paso: conector y acción, entradas, salidas y qué pasa si falla.\nIndica dónde va un prompt de IA (con su salida JSON) y dónde una aprobación humana.\nSolo conectores estándar de Microsoft 365 salvo que te diga otra cosa.' },
    ],
  },
  repaso: [
    ['¿Qué hace cada pieza en un proceso automatizado con IA?', 'El flujo mueve datos con reglas, la IA entiende o redacta texto y la persona aprueba.'],
    ['¿Puedes usar Claude dentro de Power Automate?', 'Sí, como modelo del generador de prompts o por conector, si el administrador lo activa; en la UE viene desactivado por defecto.'],
    ['¿Por qué pedir la salida en JSON?', 'Para que los pasos siguientes del flujo puedan usar cada campo.'],
    ['¿Qué licencia necesita un flujo con una acción de AI Builder?', 'Premium de Power Automate, y créditos de AI Builder.'],
  ],
  masAlla: [
    ['Datos y Claude en Microsoft', 'Según Microsoft, los modelos de Anthropic están fuera del límite de datos de la UE y Anthropic actúa como subencargado. Las variantes «con retención de datos» se activan aparte y Anthropic conserva la mayoría de entradas y salidas hasta 30 días. Por eso es una decisión de TI y del DPD.'],
    ['Copilot en Power Automate', 'Sugiere flujos a partir de instrucciones en lenguaje natural. El administrador puede desactivarlo para todo el tenant.'],
    ['Modelos disponibles', 'La lista de modelos del generador de prompts cambia a menudo (hoy incluye Claude Sonnet 4.6 y Opus 4.6, marcados como experimentales). Consulta la página vigente antes de decidir.'],
  ],
  glosario: [
    ['Flujo de nube', 'Automatización de Power Automate que conecta aplicaciones y servicios.'],
    ['Generador de prompts', 'Herramienta de Microsoft para crear pasos de IA dentro de flujos y agentes.'],
    ['Copilot Studio', 'Herramienta de poco código para construir agentes y flujos con IA.'],
    ['Conector premium', 'Conector que requiere licencia de pago en Power Automate.'],
    ['Subencargado', 'Empresa a la que un proveedor encarga parte del tratamiento de los datos.'],
  ],
  fuentes: [
    ['Microsoft Learn · Prompt model settings', 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompt-model-settings'],
    ['Microsoft Learn · Connect to AI subprocessors', 'https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor'],
    ['Microsoft Learn · AI Builder licensing overview', 'https://learn.microsoft.com/en-us/ai-builder/administer-licensing'],
    ['Microsoft Learn · Copilot Chat privacy and protections', 'https://learn.microsoft.com/en-us/copilot/plan/privacy-and-protections'],
    ['Microsoft Learn · Copilot in Power Automate', 'https://learn.microsoft.com/en-us/power-automate/copilot-overview'],
    ['Microsoft Learn · What is Copilot Studio', 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio'],
    ['Microsoft Learn · Anthropic (Independent Publisher) connector', 'https://learn.microsoft.com/en-us/connectors/anthropicip/'],
    ['Claude Docs · Claude in Microsoft Foundry', 'https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry'],
  ],
};
