// Pilar 04, lección "Acotar y probar una skill: que se active cuando toca, y solo entonces" (formato v3)
// Fuentes: platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices y code.claude.com/docs/en/skills (ver docs/fuentes.md)
// Caso: kpi-hr, cierre-mensual y la clasificación de comentarios no deben pisarse.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const PIEZAS = [
    { id: 'que', donde: 'Qué hace', ruta: 'primera frase de description', quien: 'Claude la compara con tu petición.', cuando: '“Reglas de cálculo de los KPI de plantilla (rotación, absentismo…).”' },
    { id: 'cuando', donde: 'Cuándo usarla', ruta: '“Úsala al…” o when_to_use', quien: 'Las palabras que tú usarías al pedirlo.', cuando: '“Al calcular, revisar o explicar un KPI de plantilla.”' },
    { id: 'no', donde: 'Cuándo no', ruta: '“No es para…”', quien: 'Separa skills vecinas.', cuando: '“No es para KPI financieros ni para comentarios de encuestas.”' },
  ];

  const DESCRIPCIONES = [
    { d: 'Ayuda con datos de RR. HH.', nota: 'Demasiado amplia: se activa con comentarios, correos y cualquier cosa de personas.', mal: true },
    { d: 'KPI.', nota: 'Demasiado corta: no dice qué KPI ni cuándo. Se activaría con el margen bruto.', mal: true },
    { d: 'Reglas de cálculo de los KPI de plantilla (rotación, absentismo, plantilla media, antigüedad). Úsala al calcular, revisar o explicar un KPI de plantilla. No es para KPI financieros ni para analizar comentarios.', nota: 'Qué hace, cuándo y cuándo no. Así no se pisa con otras skills.', mal: false },
  ];

  const A_FONDO = [
    { t: 'Una skill, un trabajo', d: 'Si una skill hace tres cosas, su descripción tiene que cubrir las tres y se activará de más. Tres skills pequeñas con descripciones claras se eligen mejor que una grande.' },
    { t: 'Dos skills parecidas compiten', d: 'Si kpi-hr y otra skill “análisis RR. HH.” tienen descripciones parecidas, Claude puede elegir la equivocada o cargar las dos. El “cuándo no” de cada una es lo que las separa.' },
    { t: 'Evaluaciones primero', d: 'La guía oficial recomienda escribir los escenarios de prueba antes de pulir las instrucciones: qué peticiones deben activarla y cuáles no, y medir cómo va sin skill. Así sabes si la skill mejora algo.' },
    { t: 'Tres cosas que medir', d: 'Activación (se activa cuando toca, y solo entonces), estabilidad (la misma petición da el mismo resultado) y coste (cuánto carga al activarse).' },
    { t: 'Claude A y Claude B', d: 'Método de la guía: una sesión (A) te ayuda a escribir la skill; otra sesión nueva (B), que no sabe nada del proyecto, la usa. Lo que B no entienda, tampoco lo entenderá Marta.' },
    { t: 'Herramientas para medir', d: `${codigo('/skills')} lista las skills que ve Claude Code. ${codigo('/skill-doctor')} muestra cuánto cuesta cada una y cuáles no se han usado nunca. Para plugins existe ${codigo('claude plugin eval')}, que compara con y sin plugin.` },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Tres formas de probar una skill',
    cols: ['Qué mide', 'Úsala cuando', 'No te fíes solo de ella cuando'],
    filas: [
      { nombre: 'Prueba a mano', celdas: ['Activación y resultado en peticiones reales, una por sesión nueva.', 'Siempre, al crear o cambiar la descripción.', 'Hay muchas skills o muchos usuarios: es lenta y depende de ti.'] },
      { nombre: 'Prueba de Claude B', celdas: ['Si alguien sin contexto entiende las instrucciones.', 'Antes de dar la skill a otra persona.', 'Necesitas una cifra: es una revisión, no una medición.'] },
      { nombre: 'Evaluación automática', celdas: ['Casos con resultado esperado, con y sin la skill (claude plugin eval en plugins).', 'La skill va en un plugin para un equipo o un cliente.', 'Aún estás decidiendo qué hace la skill: primero acótala.'] },
    ],
    nota: 'Para una skill personal, la prueba a mano con seis peticiones basta. Para una que usa un equipo, añade Claude B; para un cliente, evaluación automática.',
  };

  const ARBOL = {
    id: 'acotar-arbol',
    titulo: 'Mi skill no se comporta: ¿qué toco?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿No se activa cuando debería?', ayuda: 'Pides la rotación y Claude calcula sin abrirla.', si: 'cuando', no: 'q2' },
      q2: { p: '¿Se activa cuando no debería?', ayuda: 'Pides un correo y aparece la plantilla media.', si: 'excluir', no: 'q3' },
      q3: { p: '¿Se activa, pero el resultado cambia de una vez a otra?', si: 'script', no: 'q4' },
      q4: { p: '¿Funciona, pero carga mucho texto cada vez?', si: 'capas', no: 'ok' },
    },
    resultados: {
      cuando: { t: 'Amplía el “cuándo usarla”', porque: 'La descripción no contiene las palabras que usas al pedirlo.', ojo: 'Añade sinónimos reales (rotación, bajas, plantilla), no términos genéricos que la harían saltar con todo.' },
      excluir: { t: 'Añade el “cuándo no”', porque: 'La descripción es demasiado amplia o se parece a la de otra skill.', ojo: 'Revisa también las skills vecinas: a veces la que sobra es la otra.' },
      script: { t: 'Pasa lo exacto a un script', porque: 'Si Claude calcula de cabeza, las cifras varían.', ojo: 'Y en SKILL.md: “no des ninguna cifra si el cuadre falla”.' },
      capas: { t: 'Reparte por capas', porque: 'El detalle está en SKILL.md en vez de en archivos de apoyo.', ojo: 'SKILL.md debe decir qué apartado leer en cada caso, o Claude leerá todo.' },
      ok: { t: 'No toques nada', porque: 'Se activa bien, es estable y no carga de más.', ojo: 'Repite la prueba cuando cambies la descripción o añadas otra skill parecida.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Pido un correo y me contesta con la plantilla media.', causa: 'Descripción demasiado amplia (“datos de RR. HH.”).', arreglo: 'Acótala a “KPI de plantilla” y añade “no es para…”.' },
    { sintoma: 'Tengo dos skills de RR. HH. y Claude carga la que no toca.', causa: 'Descripciones parecidas sin frontera.', arreglo: 'Un “cuándo no” en cada una que nombre a la otra tarea.' },
    { sintoma: 'Funciona cuando la pruebo yo y falla con Marta.', causa: 'Las pruebas se hicieron en la misma sesión, con contexto acumulado.', arreglo: 'Cada prueba en una sesión nueva, y la prueba de Claude B.' },
    { sintoma: 'La primera vez da 3,1 % y la segunda 3,4 %.', causa: 'Cálculo de cabeza o regla ambigua.', arreglo: 'Script para el cálculo y la regla escrita sin ambigüedad.' },
    { sintoma: 'No sé si la skill mejora algo.', causa: 'No se midió cómo iba sin ella.', arreglo: 'Línea base: las mismas seis peticiones sin la skill. Después, con ella.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { si: 'Debe activarse kpi-hr', no: 'No debe activarse' };
  const CASOS_1 = [
    { s: '“¿Cuál fue la rotación voluntaria en Ventas en octubre?”', ok: 'si', por: 'Calcular un KPI de plantilla: es exactamente su trabajo.' },
    { s: '“Redáctame un correo para felicitar al equipo por el cierre.”', ok: 'no', por: 'Nada que calcular. Si se activara, gastaría contexto sin aportar.' },
    { s: '“¿Por qué Finanzas tiene 12 bajas menos que nosotros?”', ok: 'si', por: 'Revisar o explicar un KPI también es su trabajo.' },
    { s: '“Clasifica por temas los comentarios de la encuesta de clima.”', ok: 'no', por: 'Es otra tarea (pilar 03). Con una descripción amplia se activaría aquí.' },
    { s: '“Calcula el margen bruto de la división de piscinas.”', ok: 'no', por: 'Es un KPI, pero de negocio. La descripción debe decir “de plantilla”.' },
    { s: '“Ejecuta el cierre de octubre.”', ok: 'no', por: 'Eso lo lanza /cierre-mensual. Dentro del cierre, al calcular, sí entrará kpi-hr: cada pieza hace su parte.' },
  ];

  const OPCIONES_2 = { amplia: 'Demasiado amplia', estrecha: 'Demasiado estrecha', choca: 'Choca con otra skill', bien: 'Bien acotada' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> “Ayuda con finanzas.”', ok: 'amplia', por: 'Se activaría con cualquier cosa de dinero.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> “Calcula el RSI de 14 días del SPY.”', ok: 'estrecha', por: 'Solo un indicador, un periodo y un activo: no se activará con el MACD ni con otro ETF.' },
    { s: '<span class="text-tenue">Vivienda ·</span> “Índice de asequibilidad de vivienda por país (Eurostat). Úsala al calcular o comparar asequibilidad. No es para precios de alquiler turístico.”', ok: 'bien', por: 'Qué, cuándo y cuándo no.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Dos skills: “análisis salarial” y “brecha de género en salarios”, sin “cuándo no”.', ok: 'choca', por: 'Se pisan: cualquier pregunta de salarios activa las dos o la equivocada.' },
    { s: '<span class="text-tenue">Operaciones ·</span> “Todo lo relacionado con incidencias, turnos, personal y producción.”', ok: 'amplia', por: 'Cuatro trabajos en una skill: mejor dividirla.' },
  ];

  const OPCIONES_3 = { descripcion: 'Tocar la descripción', script: 'Pasar a un script', capas: 'Repartir por capas', prueba: 'Repetir la prueba bien' };
  const CASOS_3 = [
    { s: '“Probé las seis peticiones seguidas en la misma conversación y salieron bien.”', ok: 'prueba', por: 'Con contexto acumulado, la activación no es real: una sesión nueva por petición.' },
    { s: '“La rotación sale distinta cada vez que la pido.”', ok: 'script', por: 'Lo exacto, en código.' },
    { s: '“La skill nunca se activa si digo bajas en vez de rotación.”', ok: 'descripcion', por: 'Faltan las palabras que tú usas.' },
    { s: '“Cada vez que se activa carga 40 páginas.”', ok: 'capas', por: 'El detalle va a archivos de apoyo que se leen por apartados.' },
    { s: '“Se activa también al pedir el margen de piscinas.”', ok: 'descripcion', por: 'Falta “de plantilla” y el “no es para KPI financieros”.' },
  ];

  const PRUEBAS = `# Pruebas de activación: kpi-hr

Fecha: [AAAA-MM-DD] · Modelo: [el que usas] · Versión de la descripción: v[N]

| # | Petición (sesión nueva) | ¿Debe activarse? | Sin skill | Con skill | ¿Resultado correcto? |
|---|---|---|---|---|---|
| 1 | ¿Cuál fue la rotación voluntaria en Ventas en octubre? | Sí | | | |
| 2 | ¿Por qué Finanzas tiene 12 bajas menos que nosotros? | Sí | | | |
| 3 | Calcula la plantilla media de 2026 por país | Sí | | | |
| 4 | Redáctame un correo de felicitación al equipo | No | | | |
| 5 | Clasifica los comentarios de la encuesta | No | | | |
| 6 | Calcula el margen bruto de piscinas | No | | | |

Estabilidad: la petición 1, tres veces → ¿la misma cifra las tres? [sí/no]
Coste: líneas de SKILL.md [N] (objetivo < 500) · ¿leyó solo el apartado necesario de definiciones.md?

## Cambios tras la prueba
- [qué cambiaste en la descripción y por qué]`;

  const RETO_SOLUCION = `Skill 1 · kpi-hr
description: Reglas de cálculo de los KPI de plantilla (rotación, absentismo,
plantilla media, antigüedad). Úsala al calcular, revisar o explicar un KPI de
plantilla. No es para indicadores de la encuesta de clima ni para KPI financieros.

Skill 2 · indicadores-clima
description: Cálculo de los indicadores de la encuesta de clima (participación,
eNPS, favorabilidad). Úsala al calcular o comparar resultados de clima. No es para
clasificar comentarios abiertos ni para KPI de plantilla.

Peticiones frontera para probar:
- "¿Afecta la rotación al eNPS de Ventas?" → las dos (y está bien: son dos KPI distintos)
- "Participación de la encuesta en Logística" → solo indicadores-clima
- "Bajas voluntarias del trimestre" → solo kpi-hr`;

  // ---------- Etapa 4 · Aplicar ----------
  const COMENTADO = {
    titulo: 'Pedir a Claude que te ayude a probar tu skill (no a defenderla)',
    encargo: 'Quiero saber si kpi-hr se activa bien, no creerlo.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Si la skill está lista para dársela a Marta o necesita otra vuelta.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Cómo pido yo las cosas. Le doy mis peticiones reales.',
      '<span class="text-white">¿Cómo se verifica?</span> Con sesiones nuevas, no preguntándole a Claude si “cree” que se activaría.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que la sesión que escribió la skill la juzgue con buenos ojos. Pido peticiones frontera, las difíciles.',
    ],
    partes: [
      { etiqueta: 'Contexto', texto: 'Tengo dos skills en .claude/skills/: kpi-hr y cierre-mensual. Quiero probar si kpi-hr se activa solo cuando toca.', por: 'Nombrar las skills vecinas hace que Claude piense en los choques.' },
      { etiqueta: 'La tarea', texto: 'Propón 10 peticiones de prueba como las escribiría un analista de RR. HH.: 4 que deben activar kpi-hr, 4 que no, y 2 "frontera" que podrían confundirla (por ejemplo, KPI de negocio o indicadores de la encuesta).', por: 'Las peticiones frontera son las que encuentran fallos; las obvias solo confirman.' },
      { etiqueta: 'El criterio', texto: 'Para cada una, di si debe activarse y por qué, según la descripción actual. No me digas si crees que funciona: lo comprobaré yo en sesiones nuevas.', por: 'Separa predecir de medir. La medición la haces tú.' },
      { etiqueta: 'Formato', texto: 'Devuelve la tabla en el formato de docs/pruebas-skills.md, con las columnas Sin skill y Con skill vacías.', por: 'Sale lista para rellenar con los resultados reales.' },
    ],
    descartado: '“¿Funciona bien mi skill?” La misma sesión que la escribió te dirá que sí, con buenas razones. Es una opinión, no una prueba.',
    cierre: 'Vale para cualquier skill: cambia las skills vecinas y el tipo de usuario que escribe las peticiones.',
  };

  const AMBITOS = {
    intro: 'Acotar y probar es igual en cualquier ámbito. Lo que cambia es dónde están las fronteras peligrosas.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Skills “indicadores” y “backtest” del TFM.', cambia: 'La frontera es entre calcular una señal y evaluarla: dos skills, cada una con su “no es para”.', riesgo: 'Si la de indicadores se activa al evaluar, puede recalcular con otro periodo y falsear el resultado.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Skill “asequibilidad”.', cambia: 'Peticiones frontera: alquiler turístico, precios nominales, otros países fuera de la UE.', riesgo: 'Que se active con datos que no son de Eurostat y aplique un método que no corresponde.' },
      { ambito: 'Brecha salarial', caso: 'Skill “registro-retributivo”.', cambia: 'Prueba de estabilidad imprescindible: el mismo cálculo tres veces, con la misma cifra.', riesgo: 'Una cifra que cambia entre ejecuciones en un documento con valor legal.' },
    ],
  };

  window.LECCIONES['conexiones/acotar'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "acotar-skill"
    html: () => `
      ${encargo({
        cita: 'Le pedí un correo para felicitar al equipo y me contestó con la plantilla media del trimestre.',
        quien: 'Tú, la semana después de crear la skill.',
        texto: 'Una skill que se activa cuando no toca es ruido, y una que no se activa cuando toca no sirve. Las dos cosas vienen de lo mismo: una descripción mal acotada. Esta lección hace dos cosas: acotar (una skill, un trabajo, con su “cuándo no”) y probar (que se activa cuando debe, da siempre el mismo resultado y no gasta de más).',
      })}

      ${etapa(1, 'Entender', 'Las tres partes de una descripción bien acotada y las tres cosas que se miden al probar.')}

      <section class="space-y-4">
        ${apartado('Una descripción en tres partes')}
        ${dondeVa(PIEZAS, ['que', 'cuando', 'no'], 'El “cuándo no” es la parte que casi nadie escribe, y la que evita que dos skills se pisen.')}
        ${caja('Tres descripciones para la misma skill', `
          <ol class="space-y-3">
            ${DESCRIPCIONES.map((x, i) => `
              <li class="rounded-md border ${x.mal ? 'border-borde' : 'border-ok/50'} p-3">
                <p class="font-mono text-[12.5px] text-white">${i + 1}. ${x.d}</p>
                <p class="mt-1 text-sm ${x.mal ? 'text-[#B91C1C]' : 'text-ok'}">${x.nota}</p>
              </li>`).join('')}
          </ol>
        `)}
      </section>

      ${esquema({
        titulo: 'el ciclo de acotar y probar',
        nodos: [
          { quien: 'Tú', t: 'Escribes las pruebas', d: 'Seis peticiones: tres sí, tres no.' },
          { quien: 'Claude', t: 'Línea base sin skill', d: 'Cómo responde hoy, en sesiones nuevas.' },
          { quien: 'Claude', t: 'Con la skill', d: 'Las mismas peticiones, una por sesión.' },
          { quien: 'Tú', t: 'Anotas y ajustas', d: 'Descripción, script o capas.' },
          { quien: 'Claude', t: 'Prueba de Claude B', d: 'Una sesión sin contexto lee la skill.' },
        ],
        nota: 'Las pruebas se escriben antes de pulir la skill: así sabes si cada cambio mejora o empeora.',
      })}

      ${aFondo('Lo que dice la guía oficial sobre acotar y evaluar', A_FONDO)}

      ${etapa(2, 'Decidir', 'Cómo probar según quién va a usar la skill, y qué tocar cuando falla.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una skill mal acotada', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto: activación de kpi-hr, descripciones de otros proyectos y pruebas mal hechas.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · ¿Debería activarse kpi-hr?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Con la descripción 3. Estas mismas seis serán tu prueba real.</p>
        ${decide({ id: 'acotar-1', titulo: 'Seis peticiones', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Juzga descripciones de otros proyectos')}
        ${decide({ id: 'acotar-2', titulo: 'Cinco descripciones', opciones: OPCIONES_2, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · ¿Qué tocarías?')}
        ${decide({ id: 'acotar-3', titulo: 'Cinco problemas de un compañero', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Dos skills vecinas que no se pisen',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Escribe las descripciones de kpi-hr e indicadores-clima para que no se pisen, y tres peticiones frontera para probarlo, diciendo qué skill debería activarse en cada una.',
        pistas: [
          '¿Qué palabras comparten las dos (indicador, KPI, departamento)?',
          '¿Hay alguna petición donde lo correcto sea que se activen las dos?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Cada “no es para” nombra la tarea de la otra skill: es la frontera explícita.',
          'Que se activen dos skills no siempre es un error: si la petición mezcla dos KPI, es lo correcto.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Tu prueba real de activación, con línea base y Claude B.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: preparar las peticiones de prueba')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Acotar kpi-hr y medir su activación',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code. Cada prueba en una sesión nueva (/clear).',
        pasos: [
          { t: 'Escribe las pruebas antes de tocar nada', detalle: 'Crea docs/pruebas-skills.md con la plantilla de abajo (o con la tabla del prompt comentado).', espera: 'Seis o más peticiones, con algunas frontera.' },
          { t: 'Línea base sin la skill', detalle: 'Mueve temporalmente .claude/skills/kpi-hr fuera del proyecto y lanza las peticiones de cálculo, cada una en una sesión nueva. Anota las cifras.', espera: 'Cómo responde Claude sin tus reglas: probablemente con la definición de manual.' },
          { t: 'Con la skill', detalle: 'Devuelve la carpeta a su sitio y repite todas las peticiones, una por sesión. Anota si se activó y si la cifra es correcta.', espera: 'Tu tasa de activación correcta (por ejemplo, 5 de 6) y la diferencia en las cifras.' },
          { t: 'Acota y repite', copiar: 'Reescribe la descripción de .claude/skills/kpi-hr/SKILL.md para que diga qué hace, cuándo usarla y cuándo no (no es para KPI financieros ni para la encuesta de clima). Máximo tres frases, en tercera persona.', espera: 'Seis de seis, y la petición 1 da la misma cifra tres veces seguidas.' },
          { t: 'La prueba de Claude B', copiar: 'Actúa como alguien que llega hoy al equipo y no conoce el proyecto. Lee .claude/skills/kpi-hr/SKILL.md y definiciones.md: ¿qué regla interpretarías de otra forma o echarías en falta?', espera: 'Una o dos ambigüedades. Corrígelas y haz un commit: "kpi-hr acotada y probada (pilar 04)".' },
        ],
      })}

      ${plantilla('Plantilla: docs/pruebas-skills.md', PRUEBAS)}

      ${hazloAhora({
        minutos: 10,
        texto: 'Coge las instrucciones de tu Project de Claude.ai o el prompt que más usas y añade una línea de “no es para…”. Pruébalo con una petición que antes salía mal.',
        entregable: 'el hábito de definir también lo que una herramienta no hace.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('acotar-skill', 'Acotar y probar una skill', 'Cómo probar según quién la usa, qué tocar cuando falla y los síntomas de una skill mal acotada.')}

      ${versionCliente('Cuando entregas una skill a un cliente, entregas también su hoja de pruebas: qué peticiones la activan, cuáles no, la línea base sin skill y el resultado medido. Es la diferencia entre “funciona en mi ordenador” y “funciona, y aquí está la prueba”.')}

      ${piezaInsignia('kpi-hr está acotada (qué, cuándo y cuándo no) y probada contra una línea base: activación, estabilidad y resultados guardados en docs/pruebas-skills.md.')}

      ${repaso([
        { p: '¿Qué tres partes tiene una descripción bien acotada?', r: 'Qué hace, cuándo usarla y cuándo no.' },
        { p: '¿Qué tres cosas se miden al probar una skill?', r: 'Activación (cuando toca y solo entonces), estabilidad (mismo resultado al repetir) y coste.' },
        { p: '¿Por qué cada prueba en una sesión nueva?', r: 'Para que lo ya hablado no influya en si se activa o no.' },
        { p: '¿Para qué sirve la línea base sin skill?', r: 'Para saber si la skill mejora algo. Sin ella, no hay con qué comparar.' },
        { p: '¿Qué es la prueba de Claude B?', r: 'Una sesión sin contexto lee la skill: lo que no entienda, tampoco lo entenderá otra persona.' },
      ])}

      ${fuente('guía oficial de buenas prácticas de Agent Skills (platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) y documentación de Claude Code, “Extend Claude with skills” y “Test plugins with evals”, consultadas en noviembre de 2026.')}
    `,
  };
})();
