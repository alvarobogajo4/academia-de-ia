// Lección 09.3 · Un proceso automatizado de extremo a extremo (formato v5: solo datos)
// Fuentes: Microsoft Learn · Approvals connector, cloud flows y prompts (verificadas el 2026-11-25).
window.LECCIONES_V5['09-03'] = {
  id: '09-03', modulo: '09', orden: 3,
  titulo: 'Un proceso de extremo a extremo',
  subtitulo: 'Del correo que llega a la respuesta enviada: flujo, IA, comprobaciones, aprobación humana y registro',
  minutos: 25, minPractica: 45, dominios: ['D1', 'D5'],
  aprender: [
    ['Diseñar la cadena completa', 'Disparador, IA, comprobación, aprobación, acción y registro.'],
    ['Poner la aprobación humana', 'Con el conector de aprobaciones: el flujo espera a que una persona decida.'],
    ['Hacerlo robusto', 'Comprobar la salida de la IA, gestionar errores y registrar cada caso.'],
  ],
  idea: {
    texto: [
      'Un proceso «totalmente automatizado» en RR. HH. no significa sin personas: significa que <strong>nadie hace a mano lo repetitivo</strong> y que la persona solo interviene donde aporta criterio. La cadena tiene seis eslabones: <strong>disparador</strong> (llega un correo, un formulario, una fecha), <strong>IA</strong> (entiende y prepara), <strong>comprobación</strong> (el flujo valida lo que devolvió la IA), <strong>aprobación</strong> (una persona revisa), <strong>acción</strong> (responder, registrar, avisar) y <strong>registro</strong> (qué pasó en cada caso).',
      'Power Automate tiene un conector de <strong>aprobaciones</strong> con la acción «Iniciar y esperar una aprobación»: el flujo se detiene hasta que la persona aprueba o rechaza. Es el patrón de la lección 06.1 llevado a la empresa: la IA trabaja, pero lo que sale hacia un empleado pasa por una persona.',
    ],
    visual: { tipo: 'flujo', titulo: 'Buzón de RR. HH. automatizado', items: [
      ['Disparador', 'Llega un correo al buzón compartido de RR. HH.'],
      ['IA', 'Prompt: categoría, urgencia, resumen y borrador de respuesta según la política'],
      ['Comprobación', 'El flujo valida el JSON; si hay datos sensibles o categoría «otra», va a una persona'],
      ['Aprobación', 'El técnico revisa el borrador en Teams u Outlook: aprueba, corrige o rechaza'],
      ['Acción y registro', 'Se envía la respuesta y se registra el caso en una lista de SharePoint'],
    ] },
  },
  pasos: [
    ['Define el disparador', 'Qué inicia el flujo: correo a un buzón, formulario o programación.'],
    ['Añade el paso de IA', 'Prompt con salida JSON: categoría, urgencia, resumen, borrador y si hay datos sensibles.'],
    ['Valida la salida', 'Condiciones: si el JSON no es válido, la categoría es «otra» o hay datos sensibles → bandeja de revisión manual.'],
    ['Pon la aprobación', '«Iniciar y esperar una aprobación» con el borrador; según la respuesta, enviar o devolver.'],
    ['Registra y mide', 'Cada caso en una lista: fecha, categoría, tiempo, aprobado o corregido. Con eso medirás el ahorro.'],
  ],
  regla: 'disparador → IA → <strong>comprobación</strong> → <strong>aprobación humana</strong> → acción → <strong>registro</strong>: si falta un eslabón en negrita, no está listo.',
  antesDespues: [
    ['La IA redacta y el flujo envía la respuesta directamente al empleado.',
     'La IA redacta, el flujo valida y el técnico aprueba en Teams antes de enviar. En la lista queda si se aprobó sin cambios o corregido.',
     'Lo que sale hacia personas, aprobado'],
    ['Si la IA devuelve algo raro, el flujo falla y nadie se entera.',
     'Rama de error: el caso va a la bandeja manual y se avisa al responsable del flujo.',
     'Fallar con elegancia'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['La salida va hacia un empleado o candidato', 'Aprobación humana antes de enviar.'],
    ['La IA detecta datos sensibles', 'Revisión manual, sin borrador automático.'],
    ['La categoría es dudosa', 'Bandeja manual.'],
    ['El flujo falla', 'Rama de error + aviso al responsable.'],
    ['Quieres medir el ahorro', 'Registro de cada caso con tiempos.'],
  ] },
  alarma: 'cada flujo con IA debe tener un responsable con nombre y un registro de qué hizo en cada caso. Si un empleado pregunta «¿por qué me respondisteis esto?», tiene que haber respuesta.',
  errores: [
    ['Enviar sin aprobación.', 'Aprobación humana en todo lo que sale.'],
    ['Usar la salida de la IA sin validar.', 'Condiciones sobre el JSON.'],
    ['Sin rama de error.', 'Bandeja manual y aviso.'],
    ['Sin registro.', 'Lista con cada caso y su resultado.'],
  ],
  practica: [
    ['Diseña tu cadena', 'Para tu proceso del 09.1, escribe los seis eslabones con la plantilla.', 15],
    ['Constrúyelo en prueba', 'En un entorno de prueba y con datos ficticios, monta disparador, prompt, condición y aprobación.', 25],
    ['Prueba los fallos', 'Envía tres casos raros (vacío, con datos sensibles, ambiguo) y comprueba que van a revisión manual.', 5],
  ],
  esencial: {
    resumen: [
      'Seis eslabones: disparador, IA, comprobación, aprobación, acción y registro.',
      '«Iniciar y esperar una aprobación» detiene el flujo hasta que una persona decide.',
      'Lo dudoso o sensible va a revisión manual.',
      'El registro de cada caso es tu prueba de resultados.',
    ],
    tabla: { titulo: 'Lista antes de activar', cab: ['Eslabón', '¿Listo?'], filas: [
      ['Salida de IA en JSON', '[ ]'], ['Validación y rama manual', '[ ]'], ['Aprobación humana', '[ ]'], ['Rama de error con aviso', '[ ]'], ['Registro por caso', '[ ]'], ['Responsable con nombre', '[ ]'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Diseño de un flujo con IA', uso: 'Documento de diseño antes de construir.',
        texto: 'Proceso: [nombre] · Responsable: [persona]\n1. Disparador: [conector y evento]\n2. IA: [vía y modelo] · Entrada: [...] · Salida JSON: {...}\n3. Comprobación: si [condición] → revisión manual\n4. Aprobación: [quién] mediante [Teams/Outlook] · Tiempo máximo: [h]\n5. Acción: [qué se hace al aprobar / rechazar]\n6. Registro: [lista/tabla] con fecha, categoría, tiempo, resultado\nRama de error: [aviso a … y bandeja manual]\nDatos personales: [qué se envía a la IA y qué no]' },
    ],
  },
  repaso: [
    ['¿Cuáles son los seis eslabones?', 'Disparador, IA, comprobación, aprobación humana, acción y registro.'],
    ['¿Qué acción de Power Automate detiene el flujo hasta que una persona decide?', '«Iniciar y esperar una aprobación», del conector de aprobaciones.'],
    ['¿Qué haces si la IA detecta datos sensibles?', 'Enviar el caso a revisión manual, sin borrador automático.'],
  ],
  masAlla: [
    ['Variantes de aprobación', 'El conector de aprobaciones tiene varias acciones: crear una aprobación, iniciar y esperar, iniciar y esperar una aprobación de texto (la persona puede responder con texto) y esperar una aprobación.'],
    ['Agentes en lugar de flujos', 'Si el proceso necesita conversar (por ejemplo, pedir datos que faltan), Copilot Studio permite agentes que usan flujos como herramientas. Empieza con un flujo: es más predecible (lección 06.1).'],
  ],
  glosario: [
    ['Disparador', 'Evento que inicia un flujo.'],
    ['Aprobación', 'Paso en el que una persona aprueba o rechaza antes de continuar.'],
    ['Rama de error', 'Camino que sigue el flujo cuando algo falla.'],
  ],
  fuentes: [
    ['Microsoft Learn · Approvals connector', 'https://learn.microsoft.com/en-us/connectors/approvals/'],
    ['Microsoft Learn · Overview of cloud flows', 'https://learn.microsoft.com/en-us/power-automate/overview-cloud'],
    ['Microsoft Learn · Prompts overview', 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompts-overview'],
  ],
};
