// Lección 09.6 · Qué está permitido al automatizar en RR. HH. (formato v5: solo datos)
// Fuentes: Estatuto de los Trabajadores (arts. 20.3, 20 bis y 64.4.d), LOPDGDD (arts. 87-91), RGPD (art. 32) en el BOE/EUR-Lex (verificadas el 2026-11-25).
// No es asesoramiento jurídico.
window.LECCIONES_V5['09-06'] = {
  id: '09-06', modulo: '09', orden: 6,
  titulo: 'Qué está permitido al automatizar en RR. HH.',
  subtitulo: 'Algoritmos y comité de empresa, control de la actividad, derechos digitales y seguridad: las preguntas antes de activar',
  minutos: 25, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Conocer el deber de información sobre algoritmos', 'El comité de empresa tiene derecho a conocer cómo funcionan los que afectan al trabajo.'],
    ['Distinguir automatizar de vigilar', 'Control de la actividad con dignidad y derechos digitales de los trabajadores.'],
    ['Saber a quién preguntar', 'TI, DPD, asesoría jurídica y representación de los trabajadores.'],
  ],
  idea: {
    texto: [
      'En España, el <strong>artículo 64.4.d del Estatuto de los Trabajadores</strong> reconoce al comité de empresa el derecho a ser informado de los <strong>parámetros, reglas e instrucciones</strong> en que se basan los algoritmos o sistemas de IA que afectan a decisiones sobre condiciones de trabajo, acceso y mantenimiento del empleo, incluida la elaboración de perfiles. Si tu automatización influye en algo de eso (priorizar candidatos, asignar turnos, evaluar), no es solo un proyecto técnico.',
      'Además, el empresario puede controlar el cumplimiento laboral <strong>respetando la dignidad</strong> (art. 20.3), y los trabajadores tienen derechos digitales: <strong>intimidad</strong> en los dispositivos que les da la empresa, <strong>desconexión digital</strong>, y límites a la <strong>videovigilancia</strong> y la <strong>geolocalización</strong> (LOPDGDD, arts. 87 a 91, y art. 20 bis del Estatuto). Y el RGPD exige <strong>seguridad adecuada al riesgo</strong> (art. 32). La mayoría de automatizaciones administrativas (registrar, avisar, redactar borradores) no tocan nada de esto; las que <strong>observan o deciden sobre personas</strong>, sí.',
    ],
    visual: { tipo: 'tabla', titulo: 'Semáforo orientativo (no es asesoramiento jurídico)', ancho: 680, cab: ['Automatización', 'Color', 'Por qué'], filas: [
      ['Clasificar consultas del buzón y preparar borradores con aprobación', 'Verde', 'Administrativa; con datos mínimos y aprobación humana'],
      ['Informe mensual de indicadores agregados', 'Verde', 'Sin decisiones sobre personas concretas'],
      ['Priorizar candidatos o sugerir asignación de turnos', 'Ámbar', 'Afecta al acceso al empleo o a condiciones: comité (64.4.d), AI Act, DPD'],
      ['Medir la actividad de empleados con su ordenador o correo', 'Rojo', 'Control con límites de dignidad e intimidad; asesoría jurídica antes'],
      ['Inferir emociones de empleados', 'Prohibido', 'Práctica prohibida por el AI Act (lección 08.2)'],
    ] },
  },
  pasos: [
    ['Pregúntate qué decide o qué observa', 'Si solo tramita, verde; si influye en decisiones sobre personas u observa su actividad, más preguntas.'],
    ['Comprueba los datos', 'Mínimos, seudonimizados cuando se pueda y con seguridad adecuada.'],
    ['Implica a quien toca', 'TI (herramientas), DPD (datos), asesoría jurídica y, si afecta a condiciones de trabajo, la representación de los trabajadores.'],
    ['Documenta los parámetros', 'Qué reglas e instrucciones sigue el sistema: lo necesitarás para informar.'],
    ['Revisa la política interna', 'Uso de IA, dispositivos y desconexión digital de tu empresa.'],
  ],
  regla: 'automatizar trámites es fácil; automatizar <strong>lo que observa o decide sobre personas</strong> exige información, garantías y consulta previa.',
  antesDespues: [
    ['Un flujo que puntúa a los candidatos y descarta automáticamente los de menor nota.',
     'La puntuación es una sugerencia que revisa el reclutador; los parámetros están documentados; se informa al comité de empresa y se coordina con el DPD la evaluación de impacto.',
     'Decisiones sobre personas: información y persona que decide'],
    ['Un informe automático de «productividad» por empleado a partir de su actividad en el correo.',
     'Se descarta o se consulta antes con asesoría jurídica y DPD; si el objetivo es la carga de trabajo, se mide de forma agregada por equipo.',
     'Medir equipos, no vigilar personas'],
  ],
  decision: { cab: ['Si la automatización…', 'Antes de activarla'], filas: [
    ['Solo tramita (registrar, avisar, redactar)', 'Datos mínimos, aprobación y política interna.'],
    ['Influye en selección, turnos, evaluación o despidos', 'Comité (art. 64.4.d), DPD, AI Act y asesoría jurídica.'],
    ['Observa la actividad de empleados', 'Asesoría jurídica y DPD; información previa y límites.'],
    ['Usa datos de salud u otros especialmente protegidos', 'DPD antes de nada.'],
    ['Infiere emociones', 'No: práctica prohibida.'],
  ] },
  alarma: 'esta lección no es asesoramiento jurídico. Los convenios colectivos pueden añadir garantías (art. 91 de la LOPDGDD) y cada empresa tiene sus políticas. Tu papel como experto en automatización es detectar a tiempo cuándo hay que preguntar y a quién.',
  errores: [
    ['Tratar como técnica una automatización que decide sobre personas.', 'Información y consulta previas.'],
    ['Medir personas en lugar de procesos.', 'Indicadores agregados por equipo.'],
    ['No documentar los parámetros.', 'Ficha de parámetros del algoritmo.'],
    ['Ignorar la política interna.', 'Leerla antes de diseñar.'],
  ],
  practica: [
    ['Semáforo de tus ideas', 'Clasifica cinco automatizaciones que te gustaría hacer en verde, ámbar, rojo o prohibido.', 10],
    ['Ficha de parámetros', 'Para una automatización ámbar, rellena la ficha de parámetros con la plantilla.', 10],
  ],
  esencial: {
    resumen: [
      'Art. 64.4.d ET: el comité tiene derecho a conocer los parámetros de algoritmos que afectan al trabajo.',
      'Art. 20.3 ET: control con respeto a la dignidad; derechos digitales en la LOPDGDD (arts. 87-91) y art. 20 bis ET.',
      'Art. 32 RGPD: seguridad adecuada al riesgo.',
      'Tramitar: verde. Decidir u observar personas: consulta previa.',
    ],
    tabla: { titulo: 'A quién preguntar', cab: ['Tema', 'Quién'], filas: [
      ['Herramientas y conectores', 'TI / seguridad'], ['Datos personales', 'DPD'], ['Algoritmos que afectan al trabajo', 'Representación de los trabajadores'], ['Dudas legales', 'Asesoría jurídica'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de parámetros de un algoritmo', uso: 'Para automatizaciones que influyen en decisiones sobre personas.',
        texto: 'Sistema: [nombre] · Responsable: [persona]\nDecisión en la que influye: [selección / turnos / evaluación / otra]\nDatos de entrada: [campos]\nReglas e instrucciones: [qué criterios aplica y con qué peso]\nPapel de la IA: [sugiere / prioriza / redacta]\nPapel de la persona: [quién decide y cómo puede corregir]\nInformación a la representación de los trabajadores: [fecha y forma]\nDPD / evaluación de impacto: [estado]' },
    ],
  },
  repaso: [
    ['¿Qué reconoce el artículo 64.4.d del Estatuto de los Trabajadores?', 'El derecho del comité de empresa a ser informado de los parámetros, reglas e instrucciones de los algoritmos o IA que afectan a decisiones sobre condiciones de trabajo y empleo, incluida la elaboración de perfiles.'],
    ['¿Qué automatizaciones suelen ser «verdes»?', 'Las administrativas: registrar, avisar o redactar borradores con datos mínimos y aprobación humana.'],
    ['¿Qué exige el artículo 32 del RGPD?', 'Medidas técnicas y organizativas de seguridad adecuadas al riesgo.'],
  ],
  masAlla: [
    ['Videovigilancia y geolocalización', 'La LOPDGDD permite usarlas para el control laboral con información previa y expresa, y prohíbe grabar en zonas de descanso (vestuarios, aseos, comedores).'],
    ['Desconexión digital', 'La empresa debe tener una política interna de desconexión, previa audiencia de la representación de los trabajadores. Una automatización que envía avisos fuera de horario debe respetarla.'],
  ],
  glosario: [
    ['Comité de empresa', 'Órgano de representación de los trabajadores en la empresa.'],
    ['Elaboración de perfiles', 'Evaluar aspectos de una persona mediante tratamiento automatizado.'],
    ['Desconexión digital', 'Derecho a no atender comunicaciones de trabajo fuera de la jornada.'],
  ],
  fuentes: [
    ['Estatuto de los Trabajadores (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430'],
    ['LOPDGDD · Ley Orgánica 3/2018 (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673'],
    ['RGPD · Reglamento (UE) 2016/679', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'],
  ],
};
