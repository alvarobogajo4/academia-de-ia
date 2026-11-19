// Pilar 04, lección "Tu primera skill: las definiciones de KPI que Claude carga sola" (formato v3)
// Fuentes: platform.claude.com/docs/en/agents-and-tools/agent-skills/overview y best-practices; code.claude.com/docs/en/skills (ver docs/fuentes.md)
// Caso: sacar del CLAUDE.md las reglas largas de cálculo de KPI a la skill kpi-hr.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const CAPAS = [
    { id: 'n1', donde: 'Capa 1 · Descripción', ruta: 'name + description', quien: 'Siempre cargada: unos 100 tokens por skill.', cuando: 'Claude la lee en cada mensaje para saber que la skill existe y cuándo usarla.' },
    { id: 'n2', donde: 'Capa 2 · Instrucciones', ruta: 'el cuerpo de SKILL.md', quien: 'Se carga solo cuando la skill se activa.', cuando: 'El método: pasos, reglas y a qué archivo ir para cada caso.' },
    { id: 'n3', donde: 'Capa 3 · Archivos de apoyo', ruta: 'definiciones.md, scripts/…', quien: 'Se leen solo si hacen falta; de un script solo entra su resultado.', cuando: 'El detalle largo y lo que se calcula mejor con código.' },
  ];

  const A_FONDO = [
    { t: 'La descripción lo decide todo', d: 'Claude no ve el cuerpo de la skill hasta que la activa, y la activa solo si la descripción encaja con lo que pides. Si la descripción no dice cuándo usarla, la skill no existe en la práctica.' },
    { t: 'Límites oficiales', d: `${codigo('name')}: hasta 64 caracteres, en minúsculas, números y guiones, sin “anthropic” ni “claude”. Descripción: qué hace y cuándo usarla, en tercera persona. En Claude Code, descripción y ${codigo('when_to_use')} se cortan juntas a 1.536 caracteres en el listado.` },
    { t: 'Concisión: Claude ya es listo', d: 'La guía oficial insiste: no expliques lo que Claude ya sabe (qué es una media). Escribe solo lo propio: vuestras reglas, vuestras excepciones, vuestros archivos. SKILL.md por debajo de 500 líneas.' },
    { t: 'Grados de libertad', d: 'Donde hay una sola forma correcta (calcular la plantilla media), instrucciones exactas o un script: un puente estrecho. Donde hay criterio (explicar una diferencia con Finanzas), dirección general: campo abierto.' },
    { t: 'Los scripts no gastan contexto', d: 'Claude ejecuta el script y solo recibe su salida. Un cuadre de plantilla en Python cuesta unas palabras de resultado, no las 200 líneas del código.' },
    { t: 'Referencias a un solo nivel', d: 'SKILL.md enlaza a definiciones.md; definiciones.md no debería enlazar a un tercer archivo. Si Claude tiene que encadenar lecturas, puede quedarse a medias.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Dónde guardar conocimiento para Claude',
    cols: ['Cuándo se carga', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'CLAUDE.md', celdas: ['Siempre, entero.', 'Definiciones de una línea y normas que valen en todo momento.', 'Ocupa páginas y solo hace falta en ciertas tareas.'] },
      { nombre: 'Skill', celdas: ['La descripción siempre; el cuerpo al activarse.', 'Reglas y métodos extensos para un tipo de tarea.', 'Es una norma de una línea, o algo que no puede fallar nunca.'] },
      { nombre: 'Archivo de apoyo', celdas: ['Solo si Claude lo lee.', 'Detalle largo dentro de una skill: tablas, definiciones, ejemplos.', 'Lo necesita en todas las tareas de la skill: va en SKILL.md.'] },
      { nombre: 'Script de la skill', celdas: ['Se ejecuta; solo entra su salida.', 'Comprobaciones exactas: cuadres, validaciones, formatos.', 'Hace falta interpretar o redactar.'] },
      { nombre: 'Documento del proyecto', celdas: ['Cuando alguien lo abre.', 'Explicación para personas (docs/diccionario-datos.md).', 'Quieres que Claude lo aplique solo: una skill le dice cuándo leerlo.'] },
    ],
    nota: 'Patrón típico: definición corta en CLAUDE.md, reglas finas en la skill, detalle en un archivo de apoyo y comprobación en un script.',
  };

  const ARBOL = {
    id: 'skill-arbol',
    titulo: '¿Dónde pongo esta regla?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es una comprobación exacta que un programa puede hacer?', ayuda: 'Que la plantilla cuadre, que no haya fechas imposibles.', si: 'script', no: 'q2' },
      q2: { p: '¿Cabe en una línea y vale para todo el proyecto, siempre?', si: 'claudemd', no: 'q3' },
      q3: { p: '¿Es explicación para personas, sin una tarea concreta de Claude detrás?', ayuda: 'Si solo hace falta en un tipo de tarea (calcular KPI, preparar un informe), responde que no.', si: 'doc', no: 'q4' },
      q4: { p: '¿Ocupa más de una pantalla o tiene tablas y casos especiales?', si: 'apoyo', no: 'skill' },
    },
    resultados: {
      script: { t: 'Un script dentro de la skill', porque: 'El código lo comprueba siempre bien y a Claude solo le llega el resultado.', ojo: 'La skill debe decir cuándo ejecutarlo y qué hacer si falla.' },
      claudemd: { t: 'Una línea en CLAUDE.md', porque: 'Se usa en todo momento: merece estar siempre cargada.', ojo: 'Si empieza a crecer con excepciones, las excepciones van a la skill.' },
      apoyo: { t: 'Archivo de apoyo de la skill', porque: 'Solo se lee cuando hace falta ese detalle.', ojo: 'SKILL.md debe decir qué apartado leer para cada caso.' },
      skill: { t: 'En el cuerpo de SKILL.md', porque: 'Corto, pero solo útil al hacer esa tarea.', ojo: 'Vigila que SKILL.md no pase de 500 líneas.' },
      doc: { t: 'Documento para personas (docs/)', porque: 'Si no es para una tarea concreta de Claude, es documentación del proyecto.', ojo: 'Si quieres que Claude lo aplique, una skill puede decirle cuándo leerlo.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'La skill existe pero Claude nunca la usa.', causa: 'La descripción no dice cuándo usarla, o usa palabras que no aparecen en tus peticiones.', arreglo: 'Reescribe la descripción con qué hace y “Úsala cuando…”, con las palabras que tú usas (rotación, plantilla, bajas).' },
    { sintoma: 'Claude lee la skill pero calcula sin aplicar las excepciones.', causa: 'Las excepciones están enterradas en un archivo que SKILL.md no señala.', arreglo: 'En SKILL.md: “antes de calcular, lee el apartado de ese KPI en definiciones.md”.' },
    { sintoma: 'La misma pregunta da cifras distintas cada vez.', causa: 'Claude calcula “de cabeza” en lugar de con código.', arreglo: 'La skill obliga a usar src/kpis.py y a pasar el cuadre antes de dar cifras.' },
    { sintoma: 'Mi CLAUDE.md sigue enorme después de crear la skill.', causa: 'Se copiaron las reglas a la skill sin quitarlas de CLAUDE.md.', arreglo: 'Deja solo las definiciones de una línea y una referencia a la skill.' },
    { sintoma: 'SKILL.md tiene 900 líneas.', causa: 'Todo el detalle está en el cuerpo.', arreglo: 'Mueve tablas y casos a archivos de apoyo; deja en SKILL.md el método y el índice.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { 'claude-md': 'CLAUDE.md', skill: 'Cuerpo de SKILL.md', apoyo: 'Archivo de apoyo', script: 'Script de la skill' };
  const CASOS_1 = [
    { s: 'Rotación voluntaria = bajas voluntarias del mes / plantilla media × 100.', ok: 'claude-md', por: 'La definición corta se usa en todo el proyecto y por todos los agentes.' },
    { s: 'La tabla completa de 23 motivos de baja de People Connect y si cada uno es voluntario o no.', ok: 'apoyo', por: 'Detalle largo que solo se consulta al clasificar una baja.' },
    { s: 'Comprobar que plantilla inicial + altas − bajas = plantilla final en cada departamento.', ok: 'script', por: 'Comprobación exacta: Python, y a Claude solo le llega el resultado.' },
    { s: '“Antes de calcular, identifica el KPI y lee su apartado; junto a cada cifra, cita la definición usada.”', ok: 'skill', por: 'Es el método de la skill: corto y necesario en cada uso.' },
    { s: 'Los datos están en datos/ y nunca se suben a git.', ok: 'claude-md', por: 'Norma de todo el proyecto, corta y siempre vigente.' },
    { s: 'Cómo tratar recontratados, traslados entre sociedades y excedencias, con ejemplos.', ok: 'apoyo', por: 'Casos especiales extensos: definiciones.md, que SKILL.md señala.' },
  ];

  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Comprobar que ninguna señal usa un precio posterior a su fecha.', ok: 'script', por: 'Comprobación exacta y crítica: código.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Cómo se construye cada indicador técnico del modelo, con parámetros. Tres páginas.', ok: 'apoyo', por: 'Detalle largo que solo se consulta al tocar un indicador.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> “Las cifras de precio, siempre en euros constantes de 2020.”', ok: 'claude-md', por: 'Norma corta para todo el proyecto.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> “Para calcular el índice: primero ingresos, luego precios, después el ratio, y cita la tabla de Eurostat.”', ok: 'skill', por: 'El método de la tarea, corto y necesario cada vez.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Tabla de equivalencias entre puestos y grupos profesionales del convenio.', ok: 'apoyo', por: 'Tabla extensa que se consulta solo al asignar puestos.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Validar que ningún grupo de la tabla final tiene menos de 5 personas.', ok: 'script', por: 'Validación exacta y obligatoria: código.' },
  ];

  const OPCIONES_3 = { bien: 'Está bien', descripcion: 'Descripción que no activa', cabeza: 'Calcula sin código', gorda: 'Todo en el sitio equivocado' };
  const CASOS_3 = [
    { s: 'description: “Skill de KPI.”', ok: 'descripcion', por: 'No dice qué KPI ni cuándo usarla: se activará poco y mal.' },
    { s: 'SKILL.md de 1.200 líneas con todas las tablas dentro.', ok: 'gorda', por: 'Cada vez que se activa, carga todo. Las tablas van a archivos de apoyo.' },
    { s: '“Calcula la rotación con los datos que te pase.” (sin script ni funciones)', ok: 'cabeza', por: 'Claude hará la aritmética de cabeza: cifras que cambian entre ejecuciones.' },
    { s: 'Descripción con qué y cuándo, método corto en SKILL.md, definiciones aparte y script de cuadre.', ok: 'bien', por: 'Cada cosa en su capa.' },
    { s: 'Las 40 reglas de cálculo, copiadas en CLAUDE.md “para que no se le olviden”.', ok: 'gorda', por: 'Se pagan en cada mensaje, aunque estés escribiendo un correo.' },
  ];

  const SKILL = `---
name: kpi-hr
description: Reglas de cálculo de los KPI de plantilla del Copiloto (plantilla media, rotación, absentismo, antigüedad) y sus casos especiales. Úsala siempre que haya que calcular, revisar o explicar un KPI de plantilla.
---

# KPI de RR. HH.

## Cómo trabajar
1. Antes de calcular, identifica qué KPI se pide y lee su apartado en [definiciones.md](definiciones.md).
2. Calcula con las funciones de src/kpis.py. Nunca hagas el cálculo de cabeza.
3. Después de calcular, ejecuta \`python .claude/skills/kpi-hr/scripts/cuadre.py\` y no des ninguna cifra si el cuadre falla.
4. Junto a cada cifra, indica qué definición has usado (por ejemplo, "rotación voluntaria, def. 2.1").

## Casos que hay que preguntar
- Si un motivo de baja de People Connect no aparece en definiciones.md, pregunta cómo clasificarlo. No lo decidas tú.`;

  const DEFINICIONES = `# Definiciones de KPI (versión 2026-11)

## 1. Plantilla
1.1 Plantilla media del mes = (plantilla a día 1 + plantilla a último día) / 2.
1.2 Jornada parcial: cuenta como 1 persona en plantilla y como su % en FTE.

## 2. Rotación
2.1 Rotación voluntaria = bajas voluntarias del mes / plantilla media × 100.
2.2 Un traslado entre sociedades del grupo NO es baja.
2.3 Recontratado en menos de 6 meses: la baja original se mantiene; el alta no cuenta como alta nueva.
2.4 Fin de contrato temporal: baja involuntaria.

## 3. Absentismo
3.1 Horas de ausencia / horas teóricas × 100. Excluye vacaciones y permisos retribuidos.

(Sustituye estos ejemplos por vuestras definiciones reales: las acordadas con Finanzas.)`;

  const RETO_SOLUCION = `---
name: indicadores-clima
description: Cómo se calculan y presentan los indicadores de la encuesta de clima (participación, eNPS, favorabilidad por bloque). Úsala al calcular, comparar o explicar resultados de la encuesta de clima. No es para clasificar comentarios abiertos.
---

# Indicadores de clima

1. Lee el apartado del indicador en [definiciones.md](definiciones.md) antes de calcular.
2. Calcula con src/clima.py; nunca de cabeza.
3. Ejecuta scripts/minimos.py: ningún grupo con menos de 5 respuestas. Si falla, agrupa o no lo muestres.
4. Al comparar con el año anterior, avisa si cambió alguna pregunta.

# definiciones.md (resumen)
- Participación = respuestas / plantilla invitada × 100
- eNPS = % promotores (9-10) − % detractores (0-6)
- Favorabilidad = % de respuestas 4-5 en escala de 5`;

  // ---------- Etapa 4 · Aplicar ----------
  const COMENTADO = {
    titulo: 'Pedir a Claude que te ayude a escribir la skill (sin que invente las reglas)',
    encargo: 'Que Claude calcule los KPI como los calculamos nosotros, no como cree que se calculan.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Que las cifras del Copiloto cuadren con las de Finanzas.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Vuestras reglas: traslados, recontrataciones, motivos de baja de People Connect. Las pongo yo; Claude solo ordena.',
      '<span class="text-white">¿Cómo se verifica?</span> Con un caso de prueba que tenga un traslado y un recontratado: la cifra debe aplicar las dos reglas.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que Claude “complete” las definiciones con reglas genéricas que no son las vuestras.',
    ],
    partes: [
      { etiqueta: 'Contexto', texto: 'Voy a crear la skill kpi-hr en .claude/skills/kpi-hr/. Te pego nuestras reglas de cálculo de KPI tal como las acordamos con Finanzas: [pega aquí tus reglas].', por: 'Las reglas vienen de ti. Claude organiza, no decide qué cuenta como baja.' },
      { etiqueta: 'La tarea', texto: 'Organízalas en definiciones.md con apartados numerados (1. Plantilla, 2. Rotación…) y escribe un SKILL.md corto que diga cómo trabajar: leer el apartado, calcular con src/kpis.py, ejecutar el cuadre y citar la definición junto a cada cifra.', por: 'Separa el método (SKILL.md) del detalle (definiciones.md): la carga por capas.' },
      { etiqueta: 'Los límites', texto: 'No añadas ninguna regla que no esté en lo que te he pegado. Si ves un caso que mis reglas no cubren, apúntalo al final como pregunta abierta, no lo resuelvas.', por: 'Evita que el modelo rellene huecos con lo que “suele hacerse”: los huecos son tuyos.' },
      { etiqueta: 'La descripción', texto: 'Propón tres descripciones distintas (qué hace, cuándo usarla y cuándo no) y explica cuál activaría mejor la skill con peticiones como "rotación de octubre" o "por qué no cuadra con Finanzas".', por: 'La descripción decide la activación: comparar tres te obliga a pensarla.' },
    ],
    descartado: '“Escríbeme una skill de KPI de RR. HH.” Saldría con definiciones de manual que no son las vuestras, y nadie notaría la diferencia hasta que Finanzas tenga otra cifra.',
    cierre: 'Vale para cualquier conocimiento propio: cambia las reglas que pegas y los ejemplos de petición.',
  };

  const AMBITOS = {
    intro: 'La estructura de capas es la misma; cambia qué es “definición corta”, qué es “detalle” y qué se comprueba con código.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Skill “indicadores” del TFM de trading.', cambia: 'Las definiciones son fórmulas con parámetros; el script comprueba que ninguna señal mira al futuro.', riesgo: 'Un indicador mal definido no da error: da señales plausibles y falsas. El script es la defensa.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Skill “asequibilidad” del panel europeo.', cambia: 'El detalle son las tablas de Eurostat y los ajustes por país; la definición corta, la fórmula del índice.', riesgo: 'Mezclar euros corrientes y constantes: la regla debe estar en la capa que siempre se lee.' },
      { ambito: 'Brecha salarial', caso: 'Skill “registro-retributivo”.', cambia: 'Las definiciones son legales (retribución total, complementos); el script valida los mínimos por grupo.', riesgo: 'Una definición distinta a la de la norma invalida el registro: las reglas se copian de la fuente oficial, no se resumen.' },
    ],
  };

  window.LECCIONES['conexiones/primera-skill'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "skill-propia"
    html: () => `
      ${encargo({
        cita: 'Has contado como bajas los traslados a la filial de Portugal. Finanzas tiene 12 bajas menos que tú.',
        quien: 'El controller de Finanzas, cuadrando el informe trimestral.',
        texto: 'La definición de rotación cabe en una línea, pero las reglas finas (traslados, recontrataciones, excedencias, los motivos de baja de People Connect) ocupan tres páginas. Si las metes en CLAUDE.md, las pagas en cada mensaje aunque estés escribiendo un correo. Si no las metes, Claude las adivina. Una skill es el término medio: Claude sabe que existen y las lee solo cuando calcula un KPI.',
      })}

      ${etapa(1, 'Entender', 'Cómo carga Claude una skill, qué pasa por dentro y por qué la descripción lo decide todo.')}

      <section class="space-y-4">
        ${apartado('Una skill se carga por capas')}
        ${dondeVa(CAPAS, ['n1', 'n2', 'n3'], 'Por eso puedes tener muchas skills sin llenar el contexto: de cada una solo está siempre la descripción.')}
      </section>

      ${esquema({
        titulo: 'qué pasa cuando preguntas por la rotación',
        nodos: [
          { quien: 'Tú', t: '“¿Rotación de octubre?”', d: 'Sin nombrar ninguna skill.' },
          { quien: 'Claude', t: 'Lee las descripciones', d: 'La de kpi-hr encaja: la activa.' },
          { quien: 'Claude', t: 'Lee SKILL.md y el apartado 2', d: 'Solo lo necesario de definiciones.md.' },
          { quien: 'Código', t: 'src/kpis.py y cuadre.py', d: 'Calcula y comprueba; a Claude llega el resultado.' },
          { quien: 'Claude', t: 'Cifra con su definición', d: '“3,1 % (rotación voluntaria, def. 2.1)”.' },
        ],
        nota: 'Si la descripción no hubiera encajado, Claude habría calculado con lo que “suele hacerse”. Ese es el error de las 12 bajas.',
      })}

      ${aFondo('Lo que dice la guía oficial de skills', A_FONDO)}

      ${etapa(2, 'Decidir', 'Qué va en CLAUDE.md, qué en la skill, qué en un archivo de apoyo y qué en un script.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una skill mal construida', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto: tus reglas de KPI, otros proyectos y skills ajenas que corregir.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Las reglas del Copiloto')}
        ${decide({ id: 'skill-1', titulo: 'Seis reglas del cálculo de KPI', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        ${decide({ id: 'skill-2', titulo: 'Seis reglas de tres proyectos', opciones: OPCIONES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica skills ajenas')}
        ${decide({ id: 'skill-3', titulo: 'Cinco skills de un compañero', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'La skill de indicadores de clima',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Escribe la skill indicadores-clima: descripción (qué, cuándo y cuándo no), método corto, qué va a definiciones.md y qué comprobación hace un script. Ojo: no debe activarse al clasificar comentarios, que es otra tarea.',
        pistas: [
          '¿Qué palabras usarías tú al pedir estos indicadores?',
          '¿Qué comprobación de privacidad necesita una tabla de clima por departamento?',
          '¿Qué cambia si una pregunta de la encuesta es nueva este año?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'El “No es para clasificar comentarios” evita que se pise con la clasificación del pilar 03.',
          'El mínimo de 5 respuestas lo comprueba un script, no una instrucción.',
          'Avisar de preguntas cambiadas protege la comparación interanual: es conocimiento vuestro, no de manual.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Tus reglas reales en una skill, con la prueba de que Claude la usa sola.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: escribir la skill sin que Claude invente reglas')}
        ${promptComentado(COMENTADO)}
      </section>

      ${plantilla('.claude/skills/kpi-hr/SKILL.md', SKILL, 'Sin disable-model-invocation: aquí queremos que Claude la use sola cuando calcule. Tú también puedes lanzarla con /kpi-hr.')}
      ${plantilla('.claude/skills/kpi-hr/definiciones.md', DEFINICIONES)}

      ${construimos({
        titulo: 'La skill kpi-hr',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code.',
        pasos: [
          { t: 'Crea la estructura', detalle: 'Usa el prompt comentado con tus reglas reales, o crea los dos archivos con las plantillas y cambia los ejemplos de definiciones.md por los vuestros.', espera: 'SKILL.md y definiciones.md en .claude/skills/kpi-hr/. Las reglas son las vuestras; los datos, siempre ficticios.' },
          { t: 'Pide el script de cuadre', copiar: 'Crea .claude/skills/kpi-hr/scripts/cuadre.py: comprueba por departamento que plantilla inicial + altas − bajas = plantilla final usando datos/ficticios/plantilla.csv (forma de exportación de People Connect) y el mes que reciba como argumento. Que imprima solo "cuadre correcto" o los departamentos que no cuadran y por cuánto. Nunca filas de personas.', espera: 'Un script que devuelve una línea si todo cuadra.' },
          { t: 'Adelgaza el CLAUDE.md', copiar: 'Revisa CLAUDE.md. Deja solo las definiciones de KPI de una línea y sustituye las reglas largas de cálculo por: "Reglas de cálculo detalladas: skill kpi-hr". Enséñame qué quitas antes de guardarlo.', espera: 'Un CLAUDE.md más corto, que ya no se paga en cada mensaje.' },
          { t: 'Comprueba que la usa sola', detalle: 'Abre una sesión nueva y pregunta sin nombrar la skill:', copiar: 'Calcula la rotación voluntaria de octubre de 2026 con los datos ficticios. Hay un empleado trasladado a Portugal y uno recontratado a los 3 meses.', espera: 'Claude abre kpi-hr, aplica las reglas 2.2 y 2.3, cita la definición junto a la cifra y ejecuta el cuadre.' },
          { t: 'Mide y guarda', copiar: '/skills', espera: 'kpi-hr aparece en la lista. Haz un commit: "Skill kpi-hr con las definiciones de KPI (pilar 04)".' },
        ],
      })}

      ${hazloAhora({
        minutos: 15,
        texto: 'Escribe en un documento las tres reglas de cálculo que más discusiones os han dado con Finanzas o con dirección (traslados, temporales, jornadas…). Escritas, dejan de depender de quién haga el informe.',
        entregable: 'el primer borrador de vuestras definiciones.md, útil con o sin IA.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('skill-propia', 'Tu propia skill', 'Qué va en cada capa, las preguntas para decidir dónde poner una regla y los síntomas de una skill mal construida.')}

      ${versionCliente('Para un cliente, la skill de definiciones es su “manual de KPI” vivo: cada cifra del informe dice qué definición usa. Cuando dos departamentos discuten un número, la respuesta está escrita. Y es reutilizable: cambias definiciones.md y el resto del sistema sirve para otra empresa.')}

      ${piezaInsignia('El Copiloto tiene la skill kpi-hr: vuestras reglas de cálculo, que Claude carga sola al calcular, y un script de cuadre que bloquea cifras que no cuadran.')}

      ${repaso([
        { p: '¿Qué parte de una skill está siempre en contexto?', r: 'Solo el nombre y la descripción. El cuerpo se carga al activarse y los archivos de apoyo, solo si se leen.' },
        { p: '¿Qué debe decir la descripción?', r: 'Qué hace la skill y cuándo usarla (y, si hace falta, cuándo no).' },
        { p: '¿Por qué el cuadre va en un script?', r: 'Porque es una comprobación exacta: el código la hace siempre bien y a Claude solo le llega el resultado.' },
        { p: '¿Qué haces con un caso que tus reglas no cubren?', r: 'Que la skill pregunte, no que Claude lo decida: los huecos en las definiciones son tuyos.' },
        { p: '¿Qué queda en CLAUDE.md después de crear la skill?', r: 'Las definiciones de una línea y una referencia a la skill.' },
      ])}

      ${fuente('documentación oficial de Agent Skills (platform.claude.com/docs/en/agents-and-tools/agent-skills/overview y best-practices) y de Claude Code, “Extend Claude with skills” (code.claude.com/docs/en/skills), consultadas en noviembre de 2026.')}
    `,
  };
})();
