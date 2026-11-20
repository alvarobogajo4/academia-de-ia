// Pilar 05, lección "Equipar a tus agentes con skills" (Decisión de arquitecto, formato v4)
// Precargar (campo skills:) lo que el agente usa siempre; bajo demanda lo ocasional; quitar la herramienta Skill si no debe usarlas.
// Fuente: code.claude.com/docs/en/sub-agents (campo skills, herramienta Skill) y /skills (context: fork). Ver docs/fuentes.md

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'ska-clima',
    titulo: 'El clasificador que no conocía los temas',
    situacion: 'Creaste el subagente clasificador-clima y, en la primera prueba, inventó sus propios temas aunque la skill “temas-clima” existe en el proyecto. Lo usaste tú en la conversación ayer, pero el agente no lo sabe.',
    turnos: [
      { de: 'tu', t: 'El subagente clasificador-clima ha usado temas distintos de los de la skill temas-clima. ¿Por qué no la ha usado, si está en el proyecto?' },
      { de: 'claude', t: '<p>Un subagente no hereda las skills que se usaron en tu conversación. Sin el campo <span class="font-mono text-[13px]">skills:</span>, puede descubrirlas y cargarlas cuando cree que encajan, pero su encargo decía “clasifica estos comentarios” y no ha relacionado la tarea con la skill.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Aquí está el error de diseño: el clasificador usa temas-clima en todas sus tareas, sin excepción. Lo que un agente usa siempre no se deja a que lo descubra: se precarga.' },
      { de: 'tu', t: 'Precarga temas-clima en el clasificador. La skill redactar-informe déjala bajo demanda para el redactor. Y enviar-resultados que no la pueda usar ningún agente.' },
      { de: 'claude', t: '<p>Cambios:</p><p>· clasificador-clima: <span class="font-mono text-[13px]">skills: [temas-clima]</span>. Se le inyecta completa al arrancar.</p><p>· redactor-informe: sin <span class="font-mono text-[13px]">skills:</span>; cargará redactar-informe cuando toque.</p><p>· enviar-resultados ya tiene <span class="font-mono text-[13px]">disable-model-invocation: true</span>: ningún agente puede lanzarla ni precargarla. Solo tú, con /enviar-resultados.</p>' },
      { de: 'tu', t: 'Vuelve a medir el clasificador con datos/referencia/clima_50.csv.' },
      { de: 'claude', t: '<p>Acierto: <b>47 de 50</b>, todos con los 8 temas de la skill. Antes: 31 de 50, con 13 temas inventados.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Precargar tiene un coste (la skill entera en cada uso), pero aquí es justo lo que necesita en cada tarea. Y la medición lo confirma con una cifra, no con una impresión.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para equipar a un agente',
    intro: 'Cada agente lleva su propio equipaje: no hereda el tuyo.',
    frases: [
      { idea: 'Precargar lo de siempre', frase: 'Precarga la skill {nombre} en el agente {agente}: la usa en todas sus tareas.', nota: 'Campo skills: en su archivo. Entra completa al arrancar.' },
      { idea: 'Dejar bajo demanda', frase: 'No le precargues {skill}: solo la necesita a veces. Que la cargue cuando toque.', nota: 'Así no paga su coste en cada uso.' },
      { idea: 'Prohibir skills a un agente', frase: 'El agente {agente} no debe usar skills: quítale la herramienta Skill.', nota: 'Con disallowedTools: Skill. Útil para un revisor que debe ceñirse a sus criterios.' },
      { idea: 'Lo que solo lanzas tú', frase: 'La skill {enviar} no la puede usar ningún agente: márcala con disable-model-invocation: true.', nota: 'Ningún agente puede lanzarla ni precargarla.' },
      { idea: 'Una skill pesada, aislada', frase: 'Haz que la skill {investigar} se ejecute en un subagente (context: fork) y me devuelva solo el resultado.', nota: 'El camino inverso: la skill crea su propio agente.' },
      { idea: 'Revisar el equipaje', frase: 'Para cada agente de .claude/agents/, dime qué skills precarga, cuáles usa de verdad y cuánto ocupan.', nota: 'Una skill precargada que no se usa es coste fijo sin retorno.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const SALIDAS = {
    soloTu: { t: 'Ni precargada ni bajo demanda: solo la lanzas tú', porque: 'Tiene consecuencias (enviar, publicar, borrar): disable-model-invocation: true. Ningún agente puede lanzarla ni precargarla.', ojo: 'Si un agente la “necesita”, el diseño está mal: ese paso es de una persona.' },
    precargar: { t: 'Precárgala (skills:)', porque: 'El agente la usa en todas sus tareas: es su formación de base. Así no depende de que la descubra.', ojo: 'Entra completa en cada uso: coste fijo. Máximo 32 por agente, y con 2 o 3 suele bastar.' },
    demanda: { t: 'Bajo demanda', porque: 'La usa solo en algunas tareas: que la cargue cuando encaje. No paga su coste el resto de las veces.', ojo: 'Su descripción tiene que decir cuándo usarla, o no la encontrará.' },
    quitar: { t: 'Quítale la herramienta Skill', porque: 'Este agente debe ceñirse a sus instrucciones: sin la herramienta Skill no puede cargar ninguna.', ojo: 'disallowedTools: Skill. Si aun así necesita una concreta, precárgala.' },
    fork: { t: 'Skill con context: fork', porque: 'Es una skill pesada que quieres ejecutar aislada: se ejecuta en un subagente y te devuelve el resultado.', ojo: 'Es el camino inverso: no equipas un agente, la skill crea el suyo.' },
  };
  const REGLAS = [
    ['soloTu', /(enviar|envia|publicar|borrar|mandar|correo a|pagar)/],
    ['fork', /(pesad|aislad|sin llenar|en su propio contexto|investigar (el )?sector)/],
    ['quitar', /(no debe usar|ninguna skill|solo sus criterios|cenirse|sin skills|revisor independiente)/],
    ['precargar', /(siempre|todas (sus|las) tareas|en cada|cada vez|todos los (comentarios|cv|archivos))/],
    ['demanda', /(a veces|solo (si|cuando)|de vez en cuando|algunas|ocasional|depende)/],
  ];
  const RESPONDEDOR = {
    id: 'ska-equipar',
    titulo: '¿Cómo le doy esta skill al agente?',
    etiqueta: 'Cómo equiparlo',
    intro: 'Describe la skill y cómo la usa el agente, y te digo si precargarla, dejarla bajo demanda, quitarle las skills o que solo la lances tú. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: el clasificador usa temas-clima en todos los comentarios',
    ejemplos: ['El clasificador usa temas-clima en todos los comentarios', 'El redactor usa la guía de gráficos solo si el informe lleva gráficos', 'Una skill que envía el informe a dirección', 'El revisor debe ceñirse solo a sus criterios', 'Una skill pesada de investigar el sector, sin llenar mi conversación'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? SALIDAS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Tengo esta situación: "${texto}". ¿Precargo la skill en el agente (skills:), la dejo bajo demanda, le quito la herramienta Skill o la marco para que solo la lance yo? Ten en cuenta cuántas tareas del agente la necesitan y cuánto ocupa.`,
  };

  const EQUIPO_MALO = {
    id: 'ska-equipo',
    titulo: 'El equipaje de los agentes de la encuesta',
    intro: 'Así estaban configurados los agentes del análisis de clima. Pulsa lo que esté mal.',
    lineas: [
      { t: 'clasificador-clima' },
      { t: '  skills: [temas-clima, redactar-informe, graficos, politicas-rrhh,', fallo: 'Precarga cuatro skills y solo usa una en cada tarea: las otras tres son coste fijo en cada uno de los 12 agentes, sin retorno.' },
      { t: '           enviar-resultados]', fallo: 'enviar-resultados tiene disable-model-invocation: true: no se puede precargar. Y un clasificador no envía nada.' },
      { t: 'redactor-informe' },
      { t: '  skills: (ninguna)  ·  encargo: "usa la misma guía que yo"', fallo: '“La misma guía que yo”: no hereda tus skills ni tu conversación. O se precarga redactar-informe (la usa siempre), o se nombra en el encargo.' },
      { t: 'revisor-cifras' },
      { t: '  tools: Read, Grep, Glob, Skill', fallo: 'Un revisor que debe ceñirse a sus criterios no necesita cargar skills: sin la herramienta Skill no se “inspira” en otras guías.' },
      { t: 'skill temas-clima' },
      { t: '  description: "Temas."', fallo: 'Si algún agente la usa bajo demanda, la descripción tiene que decir qué es y cuándo usarla; con una palabra, no la encontrará.' },
      { t: 'skill enviar-resultados: disable-model-invocation: true' },
    ],
  };

  const A_FONDO = [
    { t: 'Cada agente lleva su propio equipaje', d: 'Un subagente no hereda las skills que usaste en tu conversación. Las suyas llegan por dos caminos: precargadas con el campo <span class="font-mono text-[13px]">skills:</span>, o bajo demanda con la herramienta Skill, cuando cree que encajan.' },
    { t: 'Precargar: entera, desde el principio', d: 'Con <span class="font-mono text-[13px]">skills:</span>, el contenido completo de cada skill se inyecta al arrancar el agente. Hasta 32 por agente. Es lo más fiable para lo que usa siempre, y lo más caro si no lo usa.' },
    { t: 'Bajo demanda: por capas', d: 'Sin <span class="font-mono text-[13px]">skills:</span>, el agente ve los nombres y descripciones de las skills del proyecto, del usuario y de los plugins, y carga una cuando encaja. Depende de que la descripción diga cuándo usarla.' },
    { t: 'Lo que ningún agente puede usar', d: 'Una skill con <span class="font-mono text-[13px]">disable-model-invocation: true</span> no se puede precargar ni lanzar por el modelo: solo tú, con su comando. Es el sitio para enviar, publicar o borrar.' },
    { t: 'Quitar skills a un agente', d: 'Con <span class="font-mono text-[13px]">disallowedTools: Skill</span> el agente no puede cargar ninguna. Útil para revisores que deben aplicar solo sus criterios.' },
    { t: 'El camino inverso: context: fork', d: 'Una skill puede ejecutarse dentro de su propio subagente con <span class="font-mono text-[13px]">context: fork</span>: no equipas un agente con la skill, la skill crea el agente. Para skills pesadas que no quieres en tu conversación.' },
  ];
  const COMPARATIVA = {
    titulo: 'Cuatro formas de dar (o no) una skill a un agente',
    cols: ['Cómo', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Precargar', celdas: ['skills: [nombre] en el archivo del agente.', 'La usa en todas sus tareas.', 'La usa a veces: pagas su coste en cada uso.'] },
      { nombre: 'Bajo demanda', celdas: ['Sin skills:, con la herramienta Skill disponible.', 'La usa solo en algunas tareas.', 'La necesita siempre: puede no descubrirla.'] },
      { nombre: 'Quitar la herramienta Skill', celdas: ['disallowedTools: Skill.', 'Debe ceñirse a sus instrucciones (un revisor).', 'Necesita alguna: precárgala y quita el resto.'] },
      { nombre: 'Solo la lanzas tú', celdas: ['disable-model-invocation: true en la skill.', 'Tiene consecuencias: enviar, publicar, borrar.', 'Es conocimiento sin consecuencias: los agentes la necesitan.'] },
    ],
    nota: 'Y al revés: una skill pesada con context: fork se ejecuta en su propio subagente.',
  };
  const ARBOL = {
    id: 'ska-arbol',
    titulo: '¿Cómo equipo a este agente con esta skill?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿La skill tiene consecuencias (enviar, publicar, borrar)?', si: 'soloTu', no: 'q2' },
      q2: { p: '¿El agente debe ceñirse solo a sus instrucciones, sin otras guías?', si: 'quitar', no: 'q3' },
      q3: { p: '¿La usa en todas sus tareas?', si: 'precargar', no: 'q4' },
      q4: { p: '¿La usa en algunas tareas?', si: 'demanda', no: 'nada' },
    },
    resultados: {
      soloTu: { t: 'Solo la lanzas tú', porque: 'disable-model-invocation: true: ningún agente puede precargarla ni lanzarla.', ojo: 'Si el diseño necesita que un agente la use, revisa el diseño: ese paso es de una persona.' },
      quitar: { t: 'Sin skills: quítale la herramienta Skill', porque: 'Garantiza que aplica solo sus criterios.', ojo: 'Si necesita una concreta, precárgala.' },
      precargar: { t: 'Precárgala', porque: 'Formación de base: no depende de que la descubra.', ojo: 'Coste fijo en cada uso: solo lo imprescindible.' },
      demanda: { t: 'Bajo demanda', porque: 'Solo paga su coste cuando la usa.', ojo: 'Descripción con qué hace y cuándo usarla.' },
      nada: { t: 'No le hace falta', porque: 'Si no la usa nunca, no la lleva.', ojo: 'Menos equipaje, menos coste y menos distracción.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'El agente ignora el método de la casa.', causa: 'Esperabas que heredara la skill de tu conversación.', arreglo: 'Precárgala si la usa siempre; si no, nómbrala en el encargo.' },
    { sintoma: 'Los agentes en paralelo cuestan mucho más de lo previsto.', causa: 'Skills precargadas que no usan, multiplicadas por cada agente.', arreglo: 'Precarga solo lo que usan en todas las tareas.' },
    { sintoma: 'El revisor aplica criterios que no le di.', causa: 'Carga otras skills bajo demanda.', arreglo: 'disallowedTools: Skill y sus criterios en el cuerpo.' },
    { sintoma: 'Error al precargar una skill.', causa: 'Tiene disable-model-invocation: true.', arreglo: 'Es una skill que solo lanzas tú: quítala del agente.' },
  ];
  const AMBITOS = {
    intro: 'El criterio es el mismo: siempre → precargar; a veces → bajo demanda; con consecuencias → solo tú.',
    casos: [
      { ambito: 'Selección', caso: 'Agente que ordena candidaturas para 6 puestos.', cambia: 'Precarga criterios-seleccion (lo usa en cada CV); redactar-informe bajo demanda; ninguna skill para descartar candidatos.', riesgo: 'Alto riesgo según el Reglamento europeo de IA: la skill ordena y justifica, decide una persona.' },
      { ambito: 'Finanzas y mercados', caso: 'Analista de cartera con 100 empresas.', cambia: 'Precarga valorando-empresas; usando-api-datos bajo demanda solo en el agente que consulta el MCP.', riesgo: 'Una skill de valoración desactualizada se aplica a las 100 a la vez: versiónala.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Revisar el equipaje de un equipo de agentes',
    encargo: 'El análisis de clima con 12 agentes cuesta el doble de lo previsto.',
    planteamiento: [
      '¿Qué decido? Qué skills lleva cada agente y cómo.',
      '¿Qué no sabe Claude? Qué tareas hace cada agente de verdad.',
      '¿Cómo se verifica? Acierto con la referencia igual o mejor, y coste menor.',
      '¿Riesgos? Quitar una skill que sí se necesita.',
    ],
    partes: [
      { etiqueta: 'Inventario', texto: 'Para cada agente de .claude/agents/, dime qué skills precarga, cuáles carga bajo demanda en una ejecución normal y cuántos tokens ocupa cada una.', por: 'Decides con datos de uso real, no con la configuración.' },
      { etiqueta: 'Criterio', texto: 'Criterio: precargar solo lo que el agente usa en todas sus tareas; bajo demanda lo ocasional; nada que tenga consecuencias. Si un agente debe ceñirse a sus criterios, sin herramienta Skill.', por: 'Le das la regla, no la respuesta: la aplica a cada agente.' },
      { etiqueta: 'Verificación', texto: 'Propón los cambios en una tabla con el ahorro estimado. Después de aplicarlos, mide el clasificador con datos/referencia/clima_50.csv: el acierto no puede bajar.', por: 'Ahorrar sin medir puede romper la calidad.' },
    ],
    descartado: 'Quitar todas las skills precargadas para ahorrar: el clasificador volvería a inventar temas. El ahorro se busca en lo que no se usa, no en lo que sostiene la calidad.',
    cierre: 'Inventario de uso, criterio y medición: sirve para revisar cualquier equipo de agentes.',
  };
  const AGENTE = `---
name: clasificador-clima
description: Clasifica comentarios de la encuesta de clima en los
  temas cerrados del proyecto. Úsalo para cada bloque de
  comentarios ya anonimizados.
tools: Read, Write
model: haiku
skills:
  - temas-clima
---

Clasificas comentarios anonimizados de la encuesta de clima.
Usa solo los temas de la skill temas-clima.

Para cada comentario: tema, tono (positivo / neutro / negativo)
y una cita de 15 palabras como máximo.
Escribe solo el JSON en la ruta que te indiquen.
Si un comentario no encaja en ningún tema: "otros".
Nunca reproduzcas nombres aunque aparezcan.`;

  const RECAMARA = [
    {
      id: 'skills-equipar',
      titulo: 'Equipar a un agente con sus skills',
      cuando: 'Al crear un subagente que aplica un método de la casa.',
      texto: `Configura las skills del agente {{AGENTE}}:

- [[Precarga|precargar]] solo las que usa en todas sus tareas: {{SKILLS}}. Recuerda que es [[coste fijo de contexto|coste-fijo]] en cada uso.
- Las que usa a veces, bajo demanda, con una descripción que diga cuándo usarlas.
- Nada que tenga consecuencias: esas solo las lanzo yo.

[[Criterio de aceptación|aceptacion]]: mide el agente con el [[conjunto de referencia|referencia]] antes y después del cambio.`,
    },
    {
      id: 'skills-revisar',
      titulo: 'Revisar el equipaje de todos los agentes',
      cuando: 'Un equipo de agentes cuesta más de lo previsto o “ignora” el método.',
      texto: `Para cada agente de .claude/agents/: skills que [[precarga|precargar]], skills que carga bajo demanda en una ejecución normal y tokens de cada una.

Propón cambios con este criterio: precargar solo lo que usa siempre; bajo demanda lo ocasional; sin herramienta Skill si debe ceñirse a sus criterios ([[mínimo privilegio|minimo-privilegio]]).

Tabla con el ahorro estimado. No cambies nada hasta que lo apruebe.`,
    },
  ];

  window.LECCIONES['orquestacion/skills-agentes'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "skills-agentes" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'El agente clasificador se inventó sus propios temas. La skill con los temas estaba ahí mismo, en el proyecto.',
        quien: 'Lo que pasa la primera vez que equipas a un agente.',
        texto: 'Un subagente no hereda tus skills. Decidir qué lleva cada agente, y cómo, es una decisión de arquitecto con consecuencias directas: en la calidad (si no la lleva, improvisa) y en el coste (si lleva de más, paga en cada uso, multiplicado por cada agente).',
      })}

      ${enUnMinuto([
        { t: 'Siempre → precargada', d: 'skills: en su archivo. Entra entera al arrancar: es su formación de base.' },
        { t: 'A veces → bajo demanda', d: 'La carga cuando encaja, si su descripción dice cuándo.' },
        { t: 'Con consecuencias → solo tú', d: 'disable-model-invocation: true. Y a un revisor, sin herramienta Skill.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'orquestacion/skills-agentes',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'El clasificador sin temas', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">No hereda nada</span>: ni tu conversación ni tus skills.</p>
              <p><span class="text-white">Lo que usa siempre, precargado</span>; lo ocasional, bajo demanda.</p>
              <p><span class="text-white">Medir después del cambio</span>: 31 → 47 de 50.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para equipar', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Cómo le doy esta skill?', html: respondedor(RESPONDEDOR) },
          { id: 'arregla', t: 'Arréglalo', sub: 'Equipaje de más y de menos', html: encuentraFallos(EQUIPO_MALO) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Precargar o bajo demanda (consulta)', html: `
            ${esquema({
              titulo: 'el equipaje del equipo de clima',
              nodos: [
                { quien: 'Claude', t: 'Clasificador ×12', d: 'Precarga temas-clima.' },
                { quien: 'Código', t: 'Recuento', d: 'Sin skills: es código.' },
                { quien: 'Claude', t: 'Redactor', d: 'redactar-informe precargada.' },
                { quien: 'Claude', t: 'Revisor', d: 'Sin herramienta Skill.' },
                { quien: 'Tú', t: '/enviar-resultados', d: 'Solo tú la lanzas.' },
              ],
              nota: 'Una skill precargada que no se usa se paga 12 veces en el clasificador.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de un agente mal equipado', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Equipa al clasificador', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: revisar el equipaje de un equipo')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Equipamos al clasificador de clima',
              tiempo: '20 min',
              donde: 'En people-analytics, con la skill temas-clima del pilar 04 (o créala con 8 temas ficticios).',
              pasos: [
                { t: 'Crea el agente sin skills', copiar: 'Crea .claude/agents/clasificador-clima.md con la plantilla que te pego, pero sin el campo skills.', espera: 'El agente existe sin equipaje.' },
                { t: 'Mide sin precargar', copiar: 'Usa el clasificador-clima con datos/referencia/clima_50.csv y dame el acierto y los temas que ha usado.', espera: 'Probablemente temas que no están en la skill.' },
                { t: 'Precarga y vuelve a medir', copiar: 'Añade skills: [temas-clima] al clasificador y repite la medición.', espera: 'Más acierto y solo los 8 temas.' },
                { t: 'Anótalo', copiar: 'Añade a docs/arquitectura-agentes.md el acierto antes y después y por qué se precarga. Haz commit.', espera: 'La decisión documentada con su cifra.' },
              ],
            })}
            ${plantilla('Plantilla: .claude/agents/clasificador-clima.md', AGENTE, 'skills: precarga temas-clima entera al arrancar: la usa en cada comentario.')}
            ${hazloAhora({
              minutos: 10,
              texto: 'Para cada agente o skill que tengas, escribe en una línea: ¿qué agente la usa?, ¿siempre o a veces?, ¿tiene consecuencias?',
              entregable: 'la tabla de equipaje de tus agentes.',
            })}
            ${retoConSolucion({
              titulo: 'Equipa al equipo de onboarding',
              nivel: 'sin ayuda',
              enunciado: 'Tres agentes: preparador (hace el plan de acogida de cada persona), revisor (comprueba que el plan cumple la guía) y avisador (prepara el correo al responsable). Skills disponibles: guia-acogida, formato-plan, politicas-rrhh y enviar-correo. Decide qué lleva cada uno y cómo.',
              pistas: ['¿Qué skill usa el preparador en cada plan?', '¿Debe el revisor cargar otras guías?', '¿Quién envía el correo?'],
              solucion: `preparador   skills: [guia-acogida, formato-plan]  (siempre)
             politicas-rrhh bajo demanda (solo si hay dudas)
revisor      sin herramienta Skill; los criterios de la guía
             copiados en su cuerpo, para aplicarlos tal cual
avisador     prepara el borrador del correo; sin enviar-correo
enviar-correo  disable-model-invocation: true → solo RR. HH.`,
              comentarios: ['El preparador usa la guía y el formato en cada plan: se precargan.', 'El revisor aplica sus criterios y nada más.', 'Enviar es irreversible: lo lanza una persona.'],
            })}
            ${fichaEnlace('skills-agentes', 'Equipar agentes con skills', 'Precargar, bajo demanda, sin skills o solo tú: cuándo usar cada uno y los síntomas de un agente mal equipado.')}
            ${versionCliente('En un sistema para un cliente, el equipaje de cada agente se documenta y se mide: qué skills lleva, por qué y qué acierto da. Si mañana cambia su método, sabe qué skill actualizar y qué agentes se ven afectados.')}
            ${piezaInsignia('Los agentes del Copiloto llevan el equipaje justo: el clasificador precarga los temas, el revisor solo sus criterios y el envío sigue siendo tuyo.')}
            ${repaso([
              { p: '¿Hereda un subagente las skills que usaste en tu conversación?', r: 'No. Las suyas llegan precargadas (skills:) o las carga bajo demanda.' },
              { p: '¿Cuándo precargas una skill?', r: 'Cuando el agente la usa en todas sus tareas. Entra completa en cada uso: coste fijo.' },
              { p: '¿Se puede precargar una skill con disable-model-invocation: true?', r: 'No: esas solo las lanzas tú.' },
              { p: '¿Cómo impides que un revisor cargue skills?', r: 'Quitándole la herramienta Skill (disallowedTools: Skill).' },
            ])}
          ` },
        ],
      })}

      ${fuente('documentación oficial de Claude Code (code.claude.com/docs/en/sub-agents: campo skills, herramienta Skill, disallowedTools; /skills: context: fork y disable-model-invocation), consultada en noviembre de 2026. Las cifras de la sesión son ilustrativas.')}
    `,
  };
})();
