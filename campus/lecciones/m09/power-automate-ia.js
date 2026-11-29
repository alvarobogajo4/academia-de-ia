// Lección 09.2 · Power Automate + IA: las formas de unirlos (formato v6: ejemplo resuelto + entregable con rúbrica)
// Fuentes: Microsoft Learn (prompts, prompt model settings, Copilot in Power Automate, Copilot Studio, conector Anthropic IP, AI subprocessor)
// y Claude Docs · Claude in Microsoft Foundry (verificadas el 2026-11-25).
window.LECCIONES_V5['09-02'] = {
  id: '09-02', modulo: '09', orden: 2,
  titulo: 'Power Automate + IA: cómo se unen',
  subtitulo: 'Cuatro formas de meter IA en tus flujos, y la quinta: que la IA te ayude a construirlos',
  minutos: 30, minPractica: 55, dominios: ['D1', 'D4'],
  aprender: [
    ['Conocer las vías', 'Prompts dentro del flujo, Copilot Studio, la API de Claude por conector y Claude para construir.'],
    ['Saber qué hay que activar', 'Licencias, créditos y permisos de administración, sobre todo con Claude en la UE.'],
    ['Elegir la vía', 'Según el proceso, los datos y lo que tu empresa tenga aprobado.'],
  ],
  idea: {
    texto: [
      'Power Automate mueve datos entre sistemas con reglas; la IA entiende y redacta texto. Unirlos es lo que convierte un proceso en <strong>automatizado de extremo a extremo</strong>. Hay cuatro vías. <strong>1) Prompts dentro del flujo</strong>: el generador de prompts de Microsoft crea un paso que recibe texto y devuelve un resultado; puedes elegir modelo, y la lista incluye modelos de OpenAI y de Anthropic (Claude Sonnet y Opus). <strong>2) Copilot Studio</strong>: para construir agentes y flujos de agente con poco código. <strong>3) La API de Claude</strong> desde un conector. <strong>4) Claude en Microsoft Foundry</strong>, para integraciones de Azure gestionadas por TI.',
      'Y hay una quinta vía, que es la que más vas a usar al principio: <strong>la IA como ayudante para construir</strong>. Copilot en Power Automate crea flujos describiéndolos en lenguaje natural, y Claude (chat o Claude Code) te ayuda a diseñar el flujo, escribir expresiones, revisar errores y documentarlo. Ojo con Claude dentro de Microsoft: en los tenants de la UE viene <strong>desactivado por defecto</strong>, lo activa un administrador y, según Microsoft, queda fuera del límite de datos de la UE.',
    ],
    visual: { tipo: 'tabla', titulo: 'Las vías para unir Power Automate e IA', ancho: 700, cab: ['Vía', 'Para qué', 'Qué hace falta'], filas: [
      ['Prompt en el flujo', 'Clasificar, extraer o redactar dentro de un flujo', 'Créditos del generador de prompts; para Claude, activación del administrador'],
      ['Copilot Studio', 'Agentes que conversan y ejecutan flujos', 'Licencia de Copilot Studio'],
      ['Conector de Anthropic', 'Llamar a la API de Claude con control total', 'Conector premium de un publicador independiente y clave de la API'],
      ['Claude en Microsoft Foundry', 'Integraciones de Azure gestionadas por TI', 'Suscripción de Azure y aprobación de TI'],
      ['IA para construir', 'Diseñar, escribir expresiones, depurar y documentar', 'Copilot en Power Automate o Claude'],
    ] },
  },
  pasos: [
    ['Pregunta qué está aprobado', 'A TI: generador de prompts, modelos disponibles, Copilot Studio y conectores permitidos.'],
    ['Empieza con la IA como ayudante', 'Diseña el flujo con Claude y constrúyelo con Copilot en Power Automate.'],
    ['Añade un prompt al flujo', 'Para el paso que necesita entender texto, con salida en JSON.'],
    ['Elige el modelo con una muestra', 'Prueba con 20 casos y compara aciertos (lección 01.4).'],
    ['Pasa a la API solo si lo necesitas', 'Más control, pero más mantenimiento y una clave que custodiar.'],
  ],
  regla: '<strong>el flujo mueve, la IA entiende y la persona aprueba</strong>; y usa la vía que tu empresa ya tenga aprobada.',
  resuelto: {
    titulo: 'Copilot Chat, Claude o un flujo: automatizar los certificados de empresa',
    situacion: 'En la lección 09.1, los certificados de empresa salieron como el primer proceso a automatizar: unas 60 solicitudes al mes por correo, cada una con su tipo (de empresa, de retenciones, de vida laboral interna), su idioma y su plantilla. Tu empresa tiene Copilot Chat y Power Automate; Claude lo usas aprobado para trabajo sin datos de personas. Tienes que decidir qué herramienta hace cada parte.',
    decisiones: [
      ['¿Qué herramienta para diseñar?', 'Claude, en el chat: diseñar el flujo, escribir las expresiones y documentarlo. No necesita datos de personas, solo la forma de las solicitudes (con ejemplos ficticios).'],
      ['¿Y Copilot Chat?', 'Para dudas y redacciones puntuales del día a día. Según Microsoft, trabaja con protección de datos de empresa y no entrena con tus datos, pero sin la licencia de Microsoft 365 Copilot no usa los datos de la organización salvo que se los subas o pegues. Sirve para ayudarte, no para procesar 60 solicitudes al mes.'],
      ['¿Qué hace el trabajo recurrente?', 'Un flujo de Power Automate. Llega el correo, la acción «Run a prompt» devuelve en JSON el tipo de certificado, el idioma y el código de empleado, se rellena la plantilla y una persona aprueba antes de enviarlo, porque es un documento oficial. El prompt, la salida JSON y la aprobación se diseñan como en el resto del módulo.'],
      ['¿Qué cuesta?', 'Según Microsoft, un flujo que usa una acción de AI Builder es premium y necesita licencia premium de Power Automate. AI Builder se paga por capacidad (créditos), y desde el 1 de noviembre de 2026 las licencias nuevas o renovadas ya no traen créditos incluidos. Va en el coste del caso de negocio (lección 08.3), no se descubre después.'],
      ['¿Y si quisiera Claude dentro del flujo?', 'Es posible como modelo del generador de prompts o por conector, pero en los tenants de la UE viene desactivado por defecto y lo decide el administrador con el DPD. Para este proceso, el modelo que ya está aprobado basta: lo comprueba la evaluación con 40 solicitudes (lección 07.1).'],
    ],
    resultado: { nombre: 'Diseño · certificados de empresa (qué herramienta hace qué)',
      texto: 'DISEÑAR Y DOCUMENTAR → Claude (chat), con solicitudes ficticias\nDUDAS Y REDACCIONES PUNTUALES → Copilot Chat (protección de datos de empresa; sin datos de la organización salvo los que subas)\nPROCESO RECURRENTE → flujo de Power Automate:\n  1. Disparador: llega un correo al buzón de certificados\n  2. «Run a prompt» → JSON: {"tipo": "empresa|retenciones|vida_laboral|otro", "idioma": "es|en", "codigo_empleado": "…", "falta": [ ]}\n  3. Condición: si «otro» o falta algún dato → a una persona con la solicitud\n  4. Rellenar la plantilla del tipo e idioma con los datos del sistema de RR. HH.\n  5. Aprobación de una persona de Administración de personal (documento oficial)\n  6. Envío y registro en la lista de SharePoint\nLICENCIAS: Power Automate premium (acción de AI Builder) + créditos de AI Builder presupuestados\nEVALUACIÓN antes de activarlo: 40 solicitudes ficticias, tipo e idioma ≥ 95 %, 0 códigos inventados\nMEDICIÓN: horas al mes, solicitudes que van a persona, errores detectados en la aprobación' },
    clave: 'no hay una herramienta ganadora: cada una hace la parte que hace mejor. Claude diseña, Copilot Chat ayuda en el día a día y el flujo hace el trabajo repetido, con una persona donde el documento es oficial y las licencias en el presupuesto desde el principio.',
  },
  antesDespues: [
    ['Un flujo que reenvía todos los correos del buzón a una persona para que los lea y clasifique.',
     'Flujo: llega el correo → prompt que devuelve {"categoria", "urgencia", "resumen"} → condición por categoría → registro en lista de SharePoint → aviso al especialista.',
     'La IA hace el paso de entender'],
    ['Pasar dos tardes peleando con expresiones de Power Automate.',
     '«Claude: en Power Automate, ¿qué expresión extrae el dominio de un correo y pasa la fecha a dd/mm/aaaa?», y probarla en un flujo de prueba.',
     'La IA como ayudante para construir'],
  ],
  decision: { cab: ['Si…', 'Elige'], filas: [
    ['Un paso del flujo necesita entender o redactar texto', 'Prompt en el flujo.'],
    ['Los empleados deben conversar con un asistente', 'Copilot Studio.'],
    ['Necesitas un modelo o una función que el prompt no ofrece', 'Conector de la API (si TI lo permite).'],
    ['Es una integración corporativa de Azure', 'Claude en Microsoft Foundry, con TI.'],
    ['Estás construyendo o depurando el flujo', 'Copilot en Power Automate o Claude.'],
  ] },
  alarma: 'activar un modelo externo dentro de Microsoft 365 es una decisión del administrador: implica otro subencargado del tratamiento, condiciones de Anthropic y, en la UE, salir del límite de datos de la UE. No intentes rodearlo con conectores o cuentas personales.',
  errores: [
    ['Usar una vía no aprobada por TI.', 'Preguntar primero qué está permitido.'],
    ['Conectores no certificados con datos sensibles.', 'Solo si TI lo aprueba.'],
    ['Respuesta de la IA en texto libre.', 'Salida en JSON para que el flujo la use.'],
    ['Elegir modelo por la marca.', 'Elegir con una muestra.'],
  ],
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
  esencial: {
    resumen: [
      'Vías: prompt en el flujo, Copilot Studio, conector de la API, Claude en Foundry y la IA para construir.',
      'El generador de prompts permite elegir modelo, incluidos Claude Sonnet y Opus.',
      'Claude en Microsoft 365: lo activa un administrador; en la UE, desactivado por defecto.',
      'El conector de Anthropic es premium y de un publicador independiente.',
    ],
    tabla: { titulo: 'Vía según la necesidad', cab: ['Necesidad', 'Vía'], filas: [
      ['Entender texto en un paso', 'Prompt'], ['Asistente conversacional', 'Copilot Studio'], ['Control total', 'API (conector)'], ['Construir más rápido', 'Copilot / Claude'],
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
  ],
  masAlla: [
    ['Datos y Claude en Microsoft', 'Según Microsoft, los modelos de Anthropic se alojan fuera de Microsoft, Anthropic actúa como subencargado y están excluidos del límite de datos de la UE. Las variantes «con retención de datos» son una activación aparte en la que Anthropic conserva datos hasta 30 días. Por eso es una decisión de TI y del DPD.'],
    ['Claude en Microsoft Foundry', 'Según la documentación de Anthropic, Claude está en Microsoft Foundry alojado en Azure (algunos modelos) o en Anthropic (todos), con facturación por Azure Marketplace; algunas funciones no están disponibles alojadas en Azure.'],
    ['Copilot en Power Automate', 'Construye flujos a partir de una descripción en lenguaje natural, solo en el diseñador nuevo; el administrador puede desactivarlo.'],
  ],
  glosario: [
    ['Flujo de nube', 'Automatización de Power Automate que conecta aplicaciones y servicios.'],
    ['Generador de prompts', 'Herramienta de Microsoft para crear pasos de IA dentro de flujos y agentes.'],
    ['Copilot Studio', 'Herramienta de poco código para construir agentes y flujos con IA.'],
    ['Conector premium', 'Conector que requiere licencia de pago en Power Automate.'],
  ],
  fuentes: [
    ['Microsoft Learn · Prompts overview', 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompts-overview'],
    ['Microsoft Learn · Prompt model settings', 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompt-model-settings'],
    ['Microsoft Learn · Copilot in Power Automate', 'https://learn.microsoft.com/en-us/power-automate/copilot-overview'],
    ['Microsoft Learn · What is Copilot Studio', 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio'],
    ['Microsoft Learn · Anthropic (Independent Publisher) connector', 'https://learn.microsoft.com/en-us/connectors/anthropicip/'],
    ['Microsoft Learn · Connect to AI subprocessors', 'https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor'],
    ['Claude Docs · Claude in Microsoft Foundry', 'https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry'],
    ['Microsoft Learn · Use your prompt in Power Automate', 'https://learn.microsoft.com/en-us/ai-builder/use-a-custom-prompt-in-flow'],
    ['Microsoft Learn · AI Builder licensing overview', 'https://learn.microsoft.com/en-us/ai-builder/administer-licensing'],
    ['Microsoft Learn · Copilot Chat privacy and protections', 'https://learn.microsoft.com/en-us/copilot/plan/privacy-and-protections'],
  ],
};
