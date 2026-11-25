// Lección 08.2 · AI Act (formato v5: solo datos)
// Fuentes: Comisión Europea · AI Act (actualizada el 19-10-2026) y Reglamento (UE) 2024/1689 en el BOE (verificadas el 2026-11-25).
// No es asesoramiento jurídico.
window.LECCIONES_V5['08-02'] = {
  id: '08-02', modulo: '08', orden: 2,
  titulo: 'AI Act',
  subtitulo: 'El reglamento europeo de IA aplicado a RR. HH.: qué está prohibido, qué es alto riesgo y desde cuándo',
  minutos: 25, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Conocer los niveles de riesgo', 'Inaceptable (prohibido), alto, transparencia y mínimo.'],
    ['Saber qué toca a RR. HH.', 'El empleo es un ámbito de alto riesgo y el reconocimiento de emociones en el trabajo está prohibido.'],
    ['Tener claras las fechas', 'Incluido el aplazamiento del alto riesgo por el «AI Omnibus».'],
  ],
  idea: {
    texto: [
      'El Reglamento europeo de IA (AI Act) clasifica los sistemas por <strong>riesgo</strong>: inaceptable (prohibidos), alto, de transparencia y mínimo. RR. HH. aparece en dos sitios. Entre las prácticas <strong>prohibidas</strong> está el <strong>reconocimiento de emociones en el lugar de trabajo</strong> (salvo por motivos médicos o de seguridad). Y las herramientas de IA para <strong>empleo y gestión de trabajadores</strong>, como las que criban currículums, son de <strong>alto riesgo</strong>.',
      'Para quien usa un sistema de alto riesgo (el «responsable del despliegue»), el reglamento pide, entre otras cosas, <strong>supervisión humana</strong> por personas con competencia y autoridad, y que el empleador <strong>informe a los representantes de los trabajadores y a los trabajadores afectados</strong> antes de usarlo. Además, desde febrero de 2025 rige la obligación de <strong>alfabetización en IA</strong>: las organizaciones deben procurar que su personal tenga conocimientos suficientes de IA.',
    ],
    visual: { tipo: 'tabla', titulo: 'Fechas clave (según la Comisión Europea, octubre de 2026)', ancho: 640, cab: ['Fecha', 'Qué se aplica'], filas: [
      ['1 de agosto de 2024', 'Entrada en vigor'],
      ['2 de febrero de 2025', 'Prácticas prohibidas y alfabetización en IA'],
      ['2 de agosto de 2025', 'Gobernanza y modelos de uso general'],
      ['2 de agosto de 2026', 'Aplicación general (con excepciones) y obligaciones de transparencia'],
      ['2 de diciembre de 2027', 'Alto riesgo del anexo III, incluido el empleo (aplazado por el AI Omnibus)'],
      ['2 de agosto de 2028', 'Alto riesgo en productos (anexo I)'],
    ] },
  },
  pasos: [
    ['Clasifica el caso de uso', '¿Toca decisiones de empleo (selección, evaluación, gestión de personas)? Probablemente alto riesgo.'],
    ['Descarta lo prohibido', 'Nada de inferir emociones de empleados (cámaras, voz, textos) salvo motivos médicos o de seguridad.'],
    ['Diseña la supervisión humana', 'Quién revisa, con qué formación y con qué autoridad para corregir.'],
    ['Prevé la información', 'Representación de los trabajadores y personas afectadas, antes de usarlo.'],
    ['Forma al equipo', 'La alfabetización en IA ya es obligatoria: este máster es parte de ello.'],
  ],
  regla: 'en RR. HH., la IA que <strong>decide o influye sobre personas</strong> es alto riesgo: supervisión humana real, información previa y, nunca, emociones de empleados.',
  antesDespues: [
    ['Propuesta: analizar con IA el tono de voz en las videollamadas para medir el compromiso del equipo.',
     'Descartada: inferir emociones en el trabajo es una práctica prohibida. Alternativa: encuesta de clima voluntaria y análisis agregado de respuestas.',
     'Lo prohibido no se diseña'],
    ['Comprar una herramienta de cribado de currículums y activarla el lunes.',
     'Clasificarla como alto riesgo, definir la supervisión humana, informar a la representación de los trabajadores, coordinar con el DPD la evaluación de impacto y prepararse para las obligaciones de diciembre de 2027.',
     'Alto riesgo, con método'],
  ],
  decision: { cab: ['Si el sistema…', 'Probablemente…'], filas: [
    ['Infiere emociones de empleados', 'Está prohibido (salvo motivos médicos o de seguridad).'],
    ['Criba o puntúa candidatos', 'Es alto riesgo.'],
    ['Influye en decisiones sobre trabajadores', 'Es alto riesgo: consulta el anexo III con tu asesoría jurídica.'],
    ['Es un chatbot para empleados', 'Obligaciones de transparencia: que sepan que hablan con una IA.'],
    ['Resume documentos o ayuda a redactar', 'Riesgo mínimo, con las buenas prácticas del máster.'],
  ] },
  alarma: 'las fechas del AI Act ya cambiaron una vez (AI Omnibus) y pueden volver a cambiar. Antes de planificar un proyecto, consulta la página oficial de la Comisión y a tu asesoría jurídica; esta lección no es asesoramiento jurídico.',
  errores: [
    ['Pensar que el AI Act no afecta a RR. HH.', 'El empleo es un ámbito de alto riesgo.'],
    ['Medir emociones de empleados.', 'Práctica prohibida.'],
    ['Supervisión humana sin autoridad.', 'Personas con competencia, formación y autoridad.'],
    ['Usar fechas antiguas.', 'Consultar la página oficial.'],
  ],
  practica: [
    ['Clasifica cinco casos', 'Cribado de CV, chatbot de políticas, resumen de encuestas, predicción de bajas, análisis de emociones en reuniones: ¿qué nivel de riesgo tiene cada uno?', 10],
    ['Plan de supervisión', 'Para el cribado de CV, escribe quién supervisa, qué revisa y cómo puede corregir.', 10],
  ],
  esencial: {
    resumen: [
      'Niveles: inaceptable, alto, transparencia y mínimo.',
      'Prohibido: reconocimiento de emociones en el trabajo (salvo médicos o seguridad).',
      'Alto riesgo: IA en empleo y gestión de trabajadores; aplicable desde el 2 de diciembre de 2027.',
      'Ya obligatorio: alfabetización en IA (desde febrero de 2025).',
    ],
    tabla: { titulo: 'Usos en RR. HH.', cab: ['Uso', 'Nivel orientativo'], filas: [
      ['Emociones de empleados', 'Prohibido'], ['Cribado de candidatos', 'Alto riesgo'], ['Chatbot para empleados', 'Transparencia'], ['Resumir documentos', 'Mínimo'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Clasificación de un caso de uso (AI Act)', uso: 'Antes de proponer un proyecto de IA en RR. HH.',
        texto: 'Caso de uso: [descripción]\n¿Infiere emociones de personas en el trabajo?: [sí → prohibido salvo médico/seguridad]\n¿Influye en selección, evaluación, promoción, despido o asignación de tareas?: [sí → probable alto riesgo]\n¿Interactúa con personas?: [sí → informar de que es IA]\nSupervisión humana: [quién, formación, autoridad]\nInformación a representantes y afectados: [cómo y cuándo]\nConsulta jurídica / DPD: [fecha]' },
    ],
  },
  repaso: [
    ['¿Qué práctica relacionada con RR. HH. está prohibida?', 'El reconocimiento de emociones en el lugar de trabajo, salvo por motivos médicos o de seguridad.'],
    ['¿Desde cuándo se aplican las reglas de alto riesgo en empleo?', 'Desde el 2 de diciembre de 2027, tras el aplazamiento del AI Omnibus (según la Comisión, octubre de 2026).'],
    ['¿Qué obligación rige ya para todas las organizaciones que usan IA?', 'La alfabetización en IA de su personal.'],
  ],
  masAlla: [
    ['El AI Omnibus', 'Según la página de la Comisión, el paquete AI Omnibus entró en vigor el 27 de julio de 2026, aplazó el alto riesgo y añadió una novena práctica prohibida (contenidos sexuales no consentidos, como las aplicaciones de «desnudar»), aplicable desde diciembre de 2026.'],
    ['RGPD y AI Act a la vez', 'Un mismo proyecto puede necesitar evaluación de impacto del RGPD y cumplir el AI Act. Se trabajan juntos, con el DPD y la asesoría jurídica.'],
  ],
  glosario: [
    ['Alto riesgo', 'Categoría del AI Act con obligaciones reforzadas, que incluye la IA en el empleo.'],
    ['Responsable del despliegue', 'Organización que usa un sistema de IA bajo su autoridad.'],
    ['Alfabetización en IA', 'Conocimientos suficientes de IA del personal, exigidos por el AI Act.'],
  ],
  fuentes: [
    ['Comisión Europea · AI Act', 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai'],
    ['Reglamento (UE) 2024/1689 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-81079'],
  ],
};
