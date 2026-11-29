// Lección 08.6 · Transparencia retributiva con IA (formato v6: ejemplo resuelto + entregable con rúbrica)
// Fuente: BOE · Real Decreto-ley 39/2026, de 17 de noviembre (BOE-A-2026-24121), articulado leído el 2026-11-26. Cifras del ejemplo: ficticias.
// No es asesoramiento jurídico: cada empresa lo aplica con su asesoría laboral.
window.LECCIONES_V5['08-06'] = {
  id: '08-06', modulo: '08', orden: 6,
  titulo: 'Transparencia retributiva con IA',
  subtitulo: 'Qué exige el Real Decreto-ley 39/2026 y cómo preparar con IA las cifras, las respuestas y las ofertas sin equivocarte',
  minutos: 30, minPractica: 55, dominios: ['D5'],
  aprender: [
    ['Saber qué exige la norma', 'Ofertas de empleo, derecho a la información, registro retributivo e información sobre la brecha, con sus fechas.'],
    ['Preparar las cifras con IA', 'Con datos seudonimizados, grupos mínimos y cada cifra trazable.'],
    ['Saber dónde no decide la IA', 'Las justificaciones, las respuestas individuales y lo que se envía: personas, Legal y la representación legal.'],
  ],
  idea: {
    texto: [
      'El <strong>Real Decreto-ley 39/2026</strong> (BOE de 18 de noviembre de 2026, en vigor desde el día siguiente) traslada a España la directiva europea de transparencia retributiva. Para RR. HH. cambia cuatro cosas: las <strong>ofertas de empleo</strong> deben incluir la retribución inicial del puesto y el convenio aplicable, y no se puede preguntar a quien se presenta por su historial retributivo; cada persona puede <strong>pedir por escrito</strong> su retribución y las medias desglosadas por sexo, con respuesta en dos meses; el <strong>registro retributivo</strong> exige justificar las diferencias a partir de ciertos umbrales; y las empresas de 50 o más personas deben <strong>informar sobre la brecha</strong> a la nueva Comisión para el seguimiento de la transparencia retributiva.',
      'Todo esto es, sobre todo, un trabajo de datos: cifras por sexo, por grupo y por banda, que tienen que cuadrar y poder defenderse. La IA ayuda mucho a prepararlas, revisarlas y explicarlas. Pero <strong>no interpreta la norma por tu empresa ni decide qué se envía</strong>: eso lo hacen Legal y las personas responsables, después de consultar a la representación legal.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué exige y a quién (según el articulado)', ancho: 700, cab: ['Obligación', 'Quién', 'Dónde lo dice'], filas: [
      ['Ofertas con retribución inicial y convenio; sin preguntar el historial retributivo', 'Empresas e intermediarios de empleo', 'Ley 3/2023 de Empleo, art. 5 g)'],
      ['Responder por escrito a quien pide su retribución y las medias por sexo, en dos meses', 'Todas las empresas', 'RD 902/2020, art. 10'],
      ['Justificar en el registro la diferencia entre promedios por sexo', '50 o más personas: si es del 25 % o más · 100 o más: si es de al menos el 5 %', 'Estatuto de los Trabajadores, art. 28.3'],
      ['Información sobre la brecha a la Comisión, tras consultar a la representación legal', '250 o más: cada año · de 50 a 249: cada tres años', 'RD 902/2020, art. 11'],
      ['Primera información sobre la brecha', '150 o más: antes del 8/6/2027 · de 50 a 149: antes del 8/6/2031', 'RD 902/2020, disposición transitoria segunda'],
    ] },
  },
  pasos: [
    ['Sitúa a tu empresa', 'Plantilla, qué obligaciones le tocan y cuándo, confirmado con Legal.'],
    ['Prepara los datos', 'Exportación de retribución del sistema de RR. HH. seudonimizada, con solo las columnas necesarias.'],
    ['Calcula con definiciones escritas', 'Qué conceptos entran y cómo se agrupa, según la norma y lo que diga Legal; con código y cuadre (lección 04.A1).'],
    ['Señala, no justifiques', 'La IA marca las diferencias que superan el umbral; la justificación la escriben las personas que conocen las causas.'],
    ['Revisa lo que sale', 'Grupos mínimos, cifras cuadradas y aprobación antes de enviar o publicar.'],
  ],
  regla: 'la IA <strong>prepara y comprueba las cifras</strong>; las justificaciones, las respuestas a cada persona y lo que se envía <strong>los deciden personas</strong>, con Legal y la representación legal.',
  resuelto: {
    titulo: 'Preparar la primera información sobre la brecha de una empresa de 600 personas',
    situacion: 'Tu empresa (ficticia) tiene 600 personas en España. Dirección pregunta qué hay que hacer y cuándo, y te encarga preparar las cifras con IA. Tienes la exportación de retribución del sistema de RR. HH. del año anterior (para practicar, una ficticia con la misma forma) y Claude Code aprobado para trabajar con datos seudonimizados.',
    decisiones: [
      ['¿Qué nos toca y cuándo?', 'Con 600 personas: la primera información sobre la brecha, antes del 8 de junio de 2027 (empresas de 150 o más); después, cada año, sobre el año natural anterior (250 o más). Se facilita a la Comisión para el seguimiento de la transparencia retributiva, previa consulta a la representación legal. Lo confirmo con Legal antes de planificar: la norma es nueva.'],
      ['¿Qué datos le doy a la IA?', 'Código seudonimizado, sexo, grupo profesional, jornada y conceptos retributivos. Ni nombres ni DNI. Y el hook de grupos mínimos (lección 06.7): ninguna tabla con menos de 5 personas, porque con 3 se puede deducir el salario de alguien.'],
      ['¿Cómo calculo?', 'Con el método de cifras defendibles (lección 04.A1): perfil, definición escrita de qué conceptos entran (validada con Legal), cálculo con código y cuadre con la nómina total. Ejemplo ilustrativo: en el grupo 3, el promedio de los hombres es de 40.600 € y el de las mujeres, de 38.200 €; la diferencia es del 5,9 % sobre el promedio de los hombres y del 6,3 % sobre el de las mujeres: supera el 5 % se mida como se mida (cómo se mide en tu empresa lo fija Legal). Con 100 o más personas y una diferencia de al menos el 5 %, el registro tiene que incluir una justificación.'],
      ['¿Quién escribe la justificación?', 'No la IA. Claude marca los grupos que superan el umbral y prepara el detalle (antigüedad, complementos, jornada) para que las personas responsables expliquen las causas. Una justificación inventada con buena redacción es peor que ninguna.'],
      ['¿Y las solicitudes individuales?', 'Cada persona puede pedir su retribución y las medias por sexo de su categoría; hay que responder por escrito en un máximo de dos meses. Un flujo registra la fecha de cada solicitud y avisa antes del plazo (lección 09.2); la respuesta la revisa y la firma una persona.'],
    ],
    resultado: { nombre: 'Plan de trabajo · transparencia retributiva (empresa ficticia de 600 personas)',
      texto: 'OBLIGACIONES (confirmar con Legal)\n- Primera información sobre la brecha: antes del 8/6/2027 (150 o más); después, anual, sobre el año natural anterior (250 o más)\n- Destino: Comisión para el seguimiento de la transparencia retributiva, previa consulta a la representación legal\n- Registro: justificar las diferencias entre promedios por sexo de al menos el 5 % (100 o más)\n- Solicitudes individuales: respuesta por escrito en un máximo de 2 meses\n- Ofertas: retribución inicial del puesto y convenio aplicable; ninguna pregunta sobre el historial retributivo\n\nDATOS Y CÁLCULO (Claude Code)\n- Entrada: exportación seudonimizada (código, sexo, grupo, jornada, conceptos); sin nombres ni DNI\n- Definición de los conceptos que entran: escrita y validada con Legal\n- Cálculo con código, cuadre con la nómina total y ficha de cada cifra (04.A1)\n- Hook: ninguna tabla con grupos de menos de 5 personas (06.7)\n\nQUIÉN DECIDE\n- Grupos por encima del umbral: los marca Claude, los justifican las personas responsables\n- Revisión de Legal y consulta a la representación legal antes de enviar\n- Respuestas individuales: flujo con aviso de plazo (09.2) + revisión y firma de una persona\n\nOFERTAS: puerta en el flujo de revisión (06.2): retribución inicial = la de la ficha · convenio presente · ninguna pregunta de historial retributivo en el formulario de candidatura' },
    clave: 'el valor de un analista con IA aquí no es «hacer el informe», sino tener las cifras cuadradas, trazables y sin exponer a nadie, a tiempo para que Legal, dirección y la representación legal decidan sobre datos sólidos.',
  },
  antesDespues: [
    ['«Claude, calcula la brecha salarial de la empresa y redacta la justificación».',
     'Claude calcula, con datos seudonimizados y la definición validada por Legal, y marca los grupos que superan el umbral; las justificaciones las escriben las personas que conocen las causas.',
     'La IA señala, las personas justifican'],
    ['Formulario de candidatura con la casilla «salario actual».',
     'Casilla eliminada; la oferta muestra la retribución inicial del puesto y el convenio aplicable.',
     'Ofertas conforme a la Ley de Empleo'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['No sabes qué obligaciones tiene tu empresa', 'Plantilla + tabla de la lección, confirmado con Legal.'],
    ['Vas a calcular la brecha', 'Datos seudonimizados, definición validada y cuadre.'],
    ['Una diferencia supera el umbral', 'Marcarla y pasar el detalle a las personas responsables.'],
    ['Llega una solicitud individual', 'Registrar la fecha y responder por escrito antes de dos meses.'],
    ['Revisas ofertas de empleo', 'Retribución inicial, convenio y nada sobre el historial retributivo.'],
  ] },
  alarma: 'esta lección explica la norma para que sepas preparar los datos; no es asesoramiento jurídico. Cómo se agrupan los puestos, qué conceptos entran y qué se considera justificado lo decide tu empresa con su asesoría laboral, y la norma es reciente: revisa siempre el texto vigente en el BOE.',
  errores: [
    ['Pedir a la IA que justifique las diferencias.', 'La IA las señala; las personas las explican.'],
    ['Calcular con nombres y DNI.', 'Datos seudonimizados y solo las columnas necesarias.'],
    ['Publicar grupos de 2 o 3 personas.', 'Grupo mínimo de 5, con un hook.'],
    ['Fiarse de un resumen de la norma.', 'El articulado en el BOE y Legal.'],
    ['Olvidar el plazo de las solicitudes.', 'Registro de fechas y aviso automático.'],
  ],
  practica: [
    ['Sitúa a tu empresa', 'Con la tabla de la lección, escribe qué obligaciones le tocarían a tu empresa según su plantilla y en qué fechas. Anota las dudas para Legal.', 10],
    ['Calcula con datos ficticios', 'Con una exportación ficticia de retribución, calcula con el método 04.A1 la diferencia entre promedios por sexo en tres grupos y marca cuáles superan el 5 %.', 25],
    ['Revisa una oferta', 'Toma una oferta de empleo antigua y anota qué le falta o le sobra según la Ley de Empleo reformada.', 10],
  ],
  entregable: {
    titulo: 'El plan de transparencia retributiva de tu empresa',
    enunciado: 'Prepara, para tu empresa o para una ficticia de tamaño parecido, el plan de trabajo como en el ejemplo: qué obligaciones tiene y cuándo, cómo se prepararán los datos con IA, quién decide cada cosa y cómo se revisarán las ofertas. Sin datos reales: cifras ficticias o seudonimizadas. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Las obligaciones según la plantilla, con fechas y el artículo de donde salen.',
      'El tratamiento de los datos: qué columnas, seudonimización, grupo mínimo y cuadre.',
      'Quién decide qué: justificaciones, respuestas individuales, envío; y la revisión de ofertas.',
    ],
    rubrica: [
      ['Obligaciones', 'Genéricas o sacadas de un resumen.', 'Según la plantilla, con fechas y artículo.', 'Y una lista de dudas concretas para Legal.'],
      ['Datos', 'Datos identificables o todas las columnas.', 'Seudonimizados, solo lo necesario, con grupo mínimo.', 'Y un hook o comprobación automática que lo garantiza.'],
      ['Cálculo', 'Cifras sin definición ni cuadre.', 'Definición validada, código y cuadre con la nómina.', 'Y una ficha por cifra (definición, perímetro, fuente).'],
      ['Decisiones humanas', 'La IA justifica o responde sola.', 'La IA señala; personas justifican, revisan y firman.', 'Y la consulta a la representación legal está en el calendario.'],
      ['Ofertas y solicitudes', 'No se tratan.', 'Ofertas con retribución inicial y convenio; plazo de dos meses controlado.', 'Y sin preguntas de historial retributivo en ningún formulario.'],
    ],
    revisar: 'Actúa como responsable de compensación y beneficios de una multinacional, con buen conocimiento de la transparencia retributiva en España. Evalúa mi plan con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<plan>\n[pega aquí tu plan de transparencia retributiva]\n</plan>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi plan que lo justifique y una mejora concreta.\nDime también qué pregunta le harías a Legal que yo no he anotado.\nNo reescribas el plan y no des asesoramiento jurídico: señala.',
  },
  esencial: {
    resumen: [
      'RDL 39/2026: ofertas con retribución inicial y convenio; sin preguntar el historial retributivo.',
      'Derecho a pedir por escrito la retribución y las medias por sexo: respuesta en dos meses.',
      'Registro: justificar diferencias del 25 % (50 o más) o del 5 % (100 o más).',
      'Brecha a la Comisión: primera vez antes del 8/6/2027 (150 o más) o del 8/6/2031 (50 a 149).',
      'La IA prepara y comprueba; personas, Legal y la representación legal deciden.',
    ],
    tabla: { titulo: 'Umbrales y plazos', cab: ['Plantilla', 'Qué aplica'], filas: [
      ['50 o más', 'Justificar diferencias del 25 % o más; información sobre la brecha cada 3 años (hasta 249)'],
      ['100 o más', 'Justificar diferencias de al menos el 5 %'],
      ['150 o más', 'Primera información sobre la brecha antes del 8/6/2027'],
      ['250 o más', 'Información sobre la brecha cada año'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Cálculo de diferencias por sexo con datos seudonimizados', uso: 'En Claude Code, sobre una exportación seudonimizada.',
        texto: 'Te adjunto [exportación seudonimizada de retribución]: código, sexo, grupo profesional, jornada y conceptos.\n1. PERFIL sin calcular: filas, códigos repetidos, vacíos y jornadas distintas de la completa.\n2. Usa esta definición validada por Legal: conceptos que entran = [ ]; agrupación = [ ]; [cómo se trata la jornada parcial].\n3. Calcula con código, por grupo, el promedio por sexo y la diferencia en % sobre [referencia].\n4. CUADRA: la suma de lo usado frente a la nómina total, con lo excluido y su motivo.\n5. Marca los grupos con diferencia ≥ [5 % / 25 %]. NO escribas justificaciones: prepara solo el detalle (antigüedad, complementos, jornada) para quien las redacte.\nNunca muestres un grupo con menos de 5 personas; agrúpalo o indícalo como «no publicable».' },
    ],
  },
  repaso: [
    ['¿Qué deben incluir las ofertas de empleo según la Ley de Empleo reformada?', 'La retribución inicial del puesto y el convenio colectivo aplicable; y no se puede preguntar por el historial retributivo.'],
    ['¿En cuánto tiempo hay que responder a una solicitud de información retributiva?', 'Por escrito y en un máximo de dos meses desde la recepción.'],
    ['¿Cuándo debe una empresa de 600 personas dar por primera vez la información sobre la brecha?', 'Antes del 8 de junio de 2027 (empresas de 150 o más) y después cada año (250 o más).'],
    ['¿Quién escribe las justificaciones de las diferencias?', 'Las personas responsables, con Legal; la IA solo señala y prepara el detalle.'],
  ],
  masAlla: [
    ['Una fecha, dos versiones', 'El preámbulo del real decreto-ley habla del 7 de junio de 2027 (el calendario de la directiva), mientras que el articulado de la disposición transitoria fija «antes del 8 de junio de 2027». Para planificar, manda el articulado, y Legal lo confirma.'],
    ['Lo que también cambia', 'Las cláusulas que impidan a una persona revelar su propia retribución son nulas, y las acciones por discriminación retributiva prescriben a los tres años desde que cesa la situación discriminatoria (Estatuto de los Trabajadores, arts. 28.4 y 59.3).'],
    ['Encaje con el AI Act', 'Si algún día se usa IA para decidir salarios o promociones de personas concretas, eso entra en los usos de alto riesgo del ámbito del empleo (lección 08.2). Preparar cifras agregadas para que decidan personas es otra cosa.'],
  ],
  glosario: [
    ['Registro retributivo', 'Registro con los valores medios de la retribución desagregados por sexo que la empresa debe llevar.'],
    ['Brecha retributiva', 'Diferencia entre la retribución media de mujeres y hombres.'],
    ['Retribución inicial', 'Lo que se pagará al empezar en el puesto, que ahora debe figurar en la oferta.'],
    ['Comisión para el seguimiento de la transparencia retributiva', 'Órgano nuevo al que las empresas de 50 o más facilitan la información sobre la brecha.'],
  ],
  fuentes: [
    ['BOE · Real Decreto-ley 39/2026, de 17 de noviembre (BOE-A-2026-24121)', 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24121'],
    ['EUR-Lex · Directiva (UE) 2023/970 de transparencia retributiva', 'https://eur-lex.europa.eu/eli/dir/2023/970/oj'],
  ],
};
