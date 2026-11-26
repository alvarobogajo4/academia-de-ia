// Lección 09.7 · Gobierno de las automatizaciones y caso completo (formato v5: solo datos)
// Lección de método: integra 09.1-09.6 con el caso de negocio (08.3) y el mantenimiento (07.4).
window.LECCIONES_V5['09-07'] = {
  id: '09-07', modulo: '09', orden: 7,
  titulo: 'Gobierno y caso completo',
  subtitulo: 'Que tus automatizaciones sobrevivan a tu ausencia, y cómo contar el caso para tu currículum',
  minutos: 25, minPractica: 45, dominios: ['D1', 'D5'],
  aprender: [
    ['Gobernar lo automatizado', 'Inventario, responsable, conexiones, registros y documentación.'],
    ['Evitar la dependencia de una persona', 'Copropietarios y cuentas de servicio en lugar de tu cuenta personal.'],
    ['Convertirlo en un caso', 'Proceso, decisiones, controles y resultados medidos.'],
  ],
  idea: {
    texto: [
      'Una automatización que solo entiende quien la hizo es un riesgo para la empresa. Si el flujo y sus conexiones dependen de <strong>tu cuenta</strong>, el día que cambies de puesto o de empresa dejará de funcionar o quedará sin dueño. Gobernar es lo contrario: un <strong>inventario</strong> de automatizaciones, un <strong>responsable</strong> y un suplente por cada una, conexiones con <strong>cuentas de servicio</strong> o copropietarios según la política de TI, <strong>registros</strong> de ejecución que alguien revisa y <strong>documentación</strong> que permita mantenerla.',
      'Y aquí está tu diferencial profesional. Alguien que sabe usar Power Automate hay mucha gente; alguien que <strong>mapea el proceso, une flujo e IA con aprobación humana, respeta seguridad y legalidad, mide el resultado y deja el sistema gobernado</strong>, mucha menos. Ese recorrido completo, contado como caso, es lo que te permite presentarte como especialista en automatización de procesos con IA.',
    ],
    visual: { tipo: 'tabla', titulo: 'Caso completo: buzón de RR. HH. (cifras ficticias de ejemplo)', ancho: 680, cab: ['Pieza', 'Qué se hizo', 'Lección'], filas: [
      ['Mapa y medición', '120 consultas/semana, 14 min de media', '09.1'],
      ['Diseño', 'Flujo + prompt con JSON + aprobación en Teams + registro', '09.2 y 09.3'],
      ['Seguridad', 'Conectores aprobados, datos mínimos, mínimo privilegio', '09.4'],
      ['Legalidad', 'Automatización administrativa (verde); política interna revisada; DPD informado', '09.6'],
      ['Resultado', '14 → 5 min por consulta; 86 % de borradores aprobados sin cambios', '08.3'],
      ['Gobierno', 'Inventario, responsable y suplente, documentación, revisión mensual', '09.7'],
    ] },
  },
  pasos: [
    ['Apunta cada automatización en el inventario', 'Nombre, proceso, responsable, suplente, conectores, datos y fecha de revisión.'],
    ['Quita la dependencia de tu cuenta', 'Copropietario o cuenta de servicio, según la política de TI.'],
    ['Documenta para otro', 'Qué hace, cómo se prueba, qué hacer si falla y a quién avisar.'],
    ['Revisa cada mes', 'Ejecuciones fallidas, tiempos, porcentaje de borradores corregidos y coste.'],
    ['Escribe el caso', 'Con la plantilla del 08.5: problema, decisiones, controles y resultados.'],
  ],
  regla: 'una automatización está terminada cuando <strong>funciona sin ti, está documentada y tiene cifras</strong>.',
  antesDespues: [
    ['Diez flujos creados con tu cuenta, sin documentación; te vas de vacaciones y uno falla: nadie sabe qué hace.',
     'Inventario con responsable y suplente, documentación de una página por flujo y avisos de error a un buzón del equipo.',
     'Que sobreviva a tu ausencia'],
    ['CV: «Manejo de Power Automate».',
     'CV: «Automaticé el buzón de consultas de RR. HH. con Power Automate e IA: de 14 a 5 min por consulta, aprobación humana, conectores aprobados y gobierno documentado».',
     'De herramienta a resultado'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['El flujo usa conexiones de tu cuenta', 'Copropietario o cuenta de servicio (según TI).'],
    ['Nadie más sabe qué hace', 'Documentación de una página y suplente.'],
    ['Falla y nadie se entera', 'Avisos de error a un buzón del equipo.'],
    ['No sabes si sigue aportando', 'Revisión mensual de cifras.'],
    ['Quieres contarlo en una entrevista', 'Caso con cifras, sin datos de la empresa.'],
  ] },
  alarma: 'al contar tus automatizaciones fuera de la empresa (LinkedIn, entrevistas), cuenta el proceso, las decisiones y las cifras, nunca datos, capturas, nombres de sistemas internos ni detalles de seguridad de la empresa.',
  errores: [
    ['Flujos ligados a tu cuenta personal.', 'Copropietario o cuenta de servicio.'],
    ['Sin documentación.', 'Una página por flujo.'],
    ['Sin revisión periódica.', 'Revisión mensual.'],
    ['Contar herramientas en el CV.', 'Contar resultados y decisiones.'],
  ],
  practica: [
    ['Inventario', 'Crea el inventario de tus flujos actuales con la plantilla.', 15],
    ['Documenta uno', 'Escribe la ficha de una página de tu flujo principal.', 15],
    ['Escribe el caso', 'Redacta el caso de tu automatización con IA (P2 de tu plan) en media página, con cifras.', 15],
  ],
  esencial: {
    resumen: [
      'Gobierno: inventario, responsable y suplente, conexiones sin depender de ti, registros y documentación.',
      'Revisión mensual: fallos, tiempos, correcciones y coste.',
      'Diferencial: mapa → diseño con IA y aprobación → seguridad y legalidad → cifras → gobierno.',
      'En el CV: resultados y decisiones, nunca datos de la empresa.',
    ],
    tabla: { titulo: 'Inventario mínimo', cab: ['Campo', 'Ejemplo'], filas: [
      ['Automatización', 'Buzón RR. HH.'], ['Responsable / suplente', 'Tú / compañero'], ['Conectores y datos', 'Outlook, SharePoint; sin categorías especiales'], ['Revisión', 'Mensual'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de una automatización', uso: 'Documentación de una página por flujo.',
        texto: 'Nombre: [flujo] · Proceso: [proceso] · Responsable: [persona] · Suplente: [persona]\nQué hace: [en tres líneas]\nDisparador: [...] · Conectores: [...] · IA: [vía y modelo]\nDatos que trata: [...] · Aprobación humana: [dónde]\nCómo se prueba: [casos de prueba]\nSi falla: [qué hacer, a quién avisar]\nMétricas: [tiempo por caso, % aprobados sin cambios, fallos/mes]\nÚltima revisión: [fecha]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Línea de CV de automatización', uso: 'Para LinkedIn y CV.',
        texto: 'Automaticé [proceso] con [Power Automate + IA]: [cifra antes] → [cifra después], con [aprobación humana / controles de seguridad] y [gobierno: documentación, responsable].' },
    ],
  },
  repaso: [
    ['¿Qué pasa con un flujo que depende de tu cuenta cuando te vas?', 'Puede dejar de funcionar o quedarse sin dueño; por eso se usan copropietarios o cuentas de servicio.'],
    ['¿Qué incluye el gobierno de una automatización?', 'Inventario, responsable y suplente, conexiones sin dependencia personal, registros revisados y documentación.'],
    ['¿Cómo se cuenta una automatización en el CV?', 'Con el resultado medido, los controles y las decisiones, sin datos de la empresa.'],
  ],
  masAlla: [
    ['Un marco reconocido: NIST AI RMF', 'Si tu empresa quiere un marco de referencia para gobernar la IA, el AI Risk Management Framework del NIST (Estados Unidos) es de uso voluntario y organiza el trabajo en cuatro funciones: Govern (gobernar), Map (situar el contexto y los riesgos), Measure (medir) y Manage (gestionar). Tu ficha de gobierno encaja en él. Está en revisión, así que consulta siempre la versión vigente.'],
    ['Entornos', 'En organizaciones con Power Platform gestionado, los flujos se construyen en un entorno de desarrollo y se pasan a producción. Pregunta a TI cómo trabajan; es parte del gobierno.'],
    ['Tu proyecto P2', 'El hito P2 de Mi plan es exactamente esta lección hecha realidad: un proceso automatizado con IA, gobernado y medido. Será la pieza central de tu perfil.'],
  ],
  glosario: [
    ['Cuenta de servicio', 'Cuenta técnica (no de una persona) para ejecutar automatizaciones.'],
    ['Inventario de automatizaciones', 'Lista de flujos con su responsable, datos y revisión.'],
  ],
  fuentes: [
    ['Microsoft Learn · Overview of cloud flows', 'https://learn.microsoft.com/en-us/power-automate/overview-cloud'],
    ['NIST · AI Risk Management Framework', 'https://www.nist.gov/itl/ai-risk-management-framework'],
  ],
};
