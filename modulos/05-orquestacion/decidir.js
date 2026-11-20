// Pilar 05, lección "Subagente, skill o MCP: cómo decidir" (Decisión de arquitecto, formato v4)
// Síntesis de los pilares 01, 04 y 05: cada necesidad, a la pieza que mejor la resuelve.
// Fuente principal: code.claude.com/docs/en/features-overview, /sub-agents, /skills, /mcp y /hooks (ver docs/fuentes.md).

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, selectorProyecto, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'dec-encuesta',
    titulo: 'Del “monta un sistema para la encuesta” a un plano con piezas',
    situacion: 'Tu jefa quiere que el análisis de la encuesta de clima “funcione solo” para los próximos años. Antes de construir, descompones la petición en necesidades y asignas cada una a su pieza.',
    turnos: [
      { de: 'tu', t: 'Quiero que el análisis de la encuesta de clima sea reutilizable cada año. Antes de construir, descompón el trabajo en necesidades y asigna cada una a la pieza que mejor la resuelve: CLAUDE.md, skill, comando, subagente, servidor MCP, hook o nada (pedirlo en la conversación). Para cada una, una línea de por qué. Tabla, sin crear nada.' },
      { de: 'claude', t: '<p>Propuesta:</p><p>· <b>Temas cerrados y cómo clasificar</b> → skill “temas-clima” (conocimiento que se aplica cuando toca).</p><p>· <b>Lanzar el análisis cada año, cuando tú decidas</b> → comando /analisis-clima.</p><p>· <b>Clasificar 3.000 comentarios sin llenar la conversación</b> → subagentes por departamento.</p><p>· <b>Regla de 5 y ningún nombre en las salidas</b> → CLAUDE.md… y un hook que bloquee escribir salidas con nombres.</p><p>· <b>Leer la exportación de la encuesta</b> → nada: es un archivo del proyecto, no un sistema externo.</p><p>· <b>Consultar la plantilla por departamento</b> → servidor MCP que solo devuelve agregados.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Fíjate en dos aciertos que no son obvios. “Leer la exportación” no necesita MCP: es un archivo y Claude lo lee. Y la regla de anonimato va en dos sitios: CLAUDE.md la explica y el hook la garantiza.' },
      { de: 'tu', t: 'La regla de 5 también tiene que aplicarse en el informe que redacta la IA, no solo en los archivos. ¿Dónde va eso?' },
      { de: 'claude', t: '<p>En el informe, la regla de 5 se aplica al contar: si el recuento (código) agrupa en “otros” los temas con menos de 5 comentarios, el redactor nunca ve un grupo pequeño. Es más fiable que pedírselo al redactor.</p><p>Propongo añadirlo como función en src/clima.py y una comprobación del revisor. Lo de CLAUDE.md queda como explicación.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'La pregunta de arquitecto no es solo “qué pieza”, sino “dónde se garantiza”. Lo que no puede fallar se resuelve antes de que la IA lo vea: en el código o en una barrera, no en una instrucción.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para decidir la pieza',
    intro: 'La decisión se pide antes de construir, necesidad por necesidad.',
    frases: [
      { idea: 'Descomponer y asignar', frase: 'Antes de construir, descompón el trabajo en necesidades y asigna cada una a su pieza (CLAUDE.md, skill, comando, subagente, MCP, hook o nada), con una línea de por qué.', nota: 'Incluir “nada” es clave: no todo merece una pieza.' },
      { idea: 'Preguntar dónde se garantiza', frase: '¿Esto puede fallar alguna vez si lo dejamos como instrucción? Si no puede fallar, ¿qué barrera lo garantiza?', nota: 'Instrucción = casi siempre. Hook o permiso = siempre.' },
      { idea: 'Evitar un MCP innecesario', frase: '¿Hace falta un servidor MCP para esto, o es un archivo que puedes leer directamente?', nota: 'MCP es para sistemas que Claude no ve, no para archivos del proyecto.' },
      { idea: 'Skill o CLAUDE.md', frase: '¿Esto lo necesitas en todas las sesiones o solo cuando hacemos {tarea}? Si es lo segundo, pásalo a una skill.', nota: 'CLAUDE.md es coste fijo en cada sesión.' },
      { idea: 'Comando o skill automática', frase: 'Esto tiene consecuencias: que solo empiece cuando yo lo lance.', nota: 'Una skill con disable-model-invocation: true se convierte en un comando que solo lanzas tú.' },
      { idea: 'Revisar un diseño existente', frase: 'Revisa qué piezas tiene este proyecto (CLAUDE.md, .claude/, .mcp.json) y dime cuáles están en el sitio equivocado.', nota: 'Útil al heredar un proyecto.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const PIEZAS = {
    hook: { t: 'Hook (y permisos)', porque: 'Tiene que cumplirse siempre, sin depender de que Claude lo recuerde: un hook se ejecuta en cada evento y puede bloquear.', ojo: 'Explícalo también en CLAUDE.md para que Claude entienda por qué; la garantía es el hook (pilar 06).' },
    mcp: { t: 'Servidor MCP', porque: 'Necesita datos o acciones de un sistema que Claude no ve: MCP le da las herramientas para conectarse.', ojo: 'Si es un archivo del proyecto, no hace falta MCP. Y con datos de personas, que devuelva solo agregados.' },
    claude: { t: 'CLAUDE.md', porque: 'Es una norma corta que vale para todo el proyecto, en todas las sesiones.', ojo: 'Coste fijo en cada sesión: si es largo u ocasional, a una skill.' },
    subagente: { t: 'Subagente', porque: 'Trabajo pesado o aislado del que solo quieres la conclusión, o que necesita herramientas restringidas.', ojo: 'Encargo autosuficiente: no ve tu conversación.' },
    comando: { t: 'Comando (skill que solo lanzas tú)', porque: 'Un flujo repetido con consecuencias que debe empezar solo cuando tú lo decidas.', ojo: 'disable-model-invocation: true, para que Claude no lo lance por su cuenta.' },
    skill: { t: 'Skill', porque: 'Conocimiento o procedimiento que se reutiliza y se carga solo cuando hace falta.', ojo: 'La descripción decide cuándo se activa: qué hace y cuándo usarla.' },
    nada: { t: 'Nada: pídelo en la conversación', porque: 'Es puntual: construir una pieza cuesta más que pedirlo hoy.', ojo: 'Si lo pides por segunda vez, piensa en una skill o en CLAUDE.md.' },
  };
  const REGLAS = [
    ['hook', /(siempre|nunca|impedir|bloquear|que no (pueda|se pueda)|automaticamente despues|cada vez que (edite|guarde|escriba)|obligatorio)/],
    ['mcp', /(people connect|sap|base de datos|slack|teams|correo|outlook|api|sistema|bolsa|cotizacion|sharepoint en vivo|consultar (el|la) (sistema|plataforma))/],
    ['comando', /(cuando yo (lo )?(lance|diga|decida)|lanzar|cada (lunes|mes|ano) (lanzo|ejecuto)|enviar|publicar)/],
    ['subagente', /(\d{2,} (archivos|documentos|comentarios|empresas|cv)|en paralelo|sin llenar|solo (el|la) (resumen|conclusion)|sin (tocar|poder) (nada|editar))/],
    ['claude', /(todas las sesiones|en todo el proyecto|norma|convencion|definicion de|siempre en euros|formato de fechas)/],
    ['skill', /(metodo|procedimiento|como (calculamos|redactamos|clasificamos|valoramos)|guia|manual|plantilla de informe|criterios)/],
    ['nada', /(hoy|una vez|puntual|solo esta vez|rapido)/],
  ];
  const RESPONDEDOR = {
    id: 'dec-pieza',
    titulo: '¿Qué pieza necesito?',
    etiqueta: 'La pieza',
    intro: 'Describe una necesidad de tu proyecto y te digo qué pieza la resuelve: CLAUDE.md, skill, comando, subagente, MCP, hook o nada. Funciona por reglas, sin IA; el orden es el de un arquitecto: primero lo que no puede fallar.',
    placeholder: 'Por ejemplo: que nunca se escriba un nombre en las salidas',
    ejemplos: ['Que nunca se escriba un nombre en las salidas', 'Consultar la plantilla en People Connect', 'Cómo clasificamos los comentarios de la encuesta', 'Clasificar 3.000 comentarios sin llenar la conversación', 'Lanzar el cierre cuando yo lo decida', 'Las definiciones de KPI en todo el proyecto', 'Renombrar columnas hoy'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? PIEZAS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Tengo esta necesidad en el proyecto: "${texto}". ¿Qué pieza la resuelve mejor: CLAUDE.md, skill, comando, subagente, servidor MCP, hook o nada? Si no puede fallar nunca, dime también qué barrera la garantiza.`,
  };

  const PROYECTOS = {
    id: 'dec-proyectos',
    titulo: 'El plano de piezas de cada proyecto',
    intro: 'Las mismas siete piezas, combinadas de forma distinta según lo que necesita cada proyecto.',
    opciones: [
      { id: 'cierre', t: 'Cierre mensual', arbol: `CLAUDE.md   definiciones de KPI, regla de 5
skill       redactar-informe-mensual
comando     /cierre-mensual (lo lanzas tú)
subagente   revisor-ausencias, revisor-cifras
MCP         plantilla agregada (sin personas)
hook        bloquear escritura en datos/crudos/
nada        cargar y calcular: es código (src/)`, cambia: 'Casi todo el trabajo es código; las piezas de IA rodean al código: lo lanzan, lo revisan y lo redactan.', prompt: 'Revisa las piezas del proyecto del cierre: ¿cada necesidad está en la pieza correcta? Tabla: necesidad | pieza actual | pieza recomendada | por qué. No cambies nada.' },
      { id: 'cartera', t: 'Cartera de 100 empresas', arbol: `MCP         datos de bolsa (cotizaciones, balances)
skill       usando-api-datos (cómo pedir bien)
skill       valorando-empresas (método de la casa)
subagente   analista ×100, en paralelo
CLAUDE.md   importes en euros y con fuente
hook        bloquear datos/crudos/
comando     /analisis-semanal
MCP         Slack (avisar al terminar)`, cambia: 'Aparece el patrón “MCP + skill”: el MCP da acceso a los datos y la skill enseña a usarlo bien.', prompt: 'Diseña las piezas para analizar cada lunes 100 empresas con datos de bolsa y nuestro método de valoración, y avisar al equipo al terminar. Tabla de necesidad → pieza → por qué. Sin construir nada.' },
      { id: 'consultas', t: 'Consultas de empleados', arbol: `skill       politicas-rrhh (vacaciones, permisos)
subagente   clasificador (solo lectura)
MCP         calendario de vacaciones (agregado)
CLAUDE.md   nunca responder sobre salud ni despidos
hook        bloquear envíos de correo
nada        el envío: lo hace una persona`, cambia: 'Lo sensible (salud, despidos) va en CLAUDE.md como norma, pero lo que garantiza que nada sale es el hook que bloquea el envío.', prompt: 'Diseña las piezas de un asistente de consultas de empleados: conocimiento de políticas, clasificación, consulta de calendario y la garantía de que nada se envía sin una persona. Tabla, sin construir.' },
    ],
  };

  const DISENO = {
    id: 'dec-diseno',
    titulo: 'Un proyecto con las piezas cambiadas de sitio',
    intro: 'Te pasan este proyecto de análisis de formación. Pulsa cada pieza que esté en el sitio equivocado.',
    lineas: [
      { t: 'CLAUDE.md (640 líneas): reglas, método completo de cálculo de horas,', fallo: 'Coste fijo enorme en cada sesión. El método completo va en una skill que se carga cuando toca.' },
      { t: '           plantilla del informe trimestral y "NUNCA edites datos/crudos/"', fallo: 'Una norma que no puede fallar escrita como instrucción: necesita además un permiso o un hook.' },
      { t: '.mcp.json: servidor "lector-excel" para leer formacion.xlsx', fallo: 'Es un archivo del proyecto: Claude lo lee directamente. Un MCP aquí solo añade una pieza que mantener.' },
      { t: 'skill "enviar-informe" (Claude puede lanzarla cuando quiera)', fallo: 'Tiene consecuencias: debe empezar solo cuando tú lo decidas (disable-model-invocation: true).' },
      { t: 'subagente "corrector": cambia una coma en el título del informe', fallo: 'Un subagente arranca de cero y tarda: para un cambio de diez segundos, en tu conversación.' },
      { t: 'skill "definiciones-kpi" con las fórmulas de horas por empleado' },
      { t: 'hook: formatea el código Python al guardar' },
      { t: 'conversación: "lee los 120 PDF de evaluaciones y resume"', fallo: 'Lectura pesada en tu conversación: la llena. Subagentes que devuelvan el resumen.' },
      { t: 'comando /formacion-trimestral (lo lanzas tú)' },
    ],
  };

  const A_FONDO = [
    { t: 'Cada pieza resuelve un problema distinto', d: 'Según la documentación oficial: CLAUDE.md da el contexto permanente, las skills el conocimiento bajo demanda, MCP las conexiones externas, los subagentes el aislamiento y los hooks la automatización. Un comando es una skill que solo lanzas tú.' },
    { t: 'No compiten: se combinan', d: 'MCP + skill: el MCP da las manos y la skill, el oficio para usarlas. Subagente + skill: el agente precarga el método que usa siempre. Hook + MCP: algo que ocurre siempre en un sistema externo.' },
    { t: 'El orden de las preguntas importa', d: 'Primero lo que no puede fallar (hook o permiso), después lo que Claude no ve (MCP), después lo que vale siempre (CLAUDE.md), lo pesado o aislado (subagente) y lo que se reutiliza (skill). Al final, “nada” es una respuesta válida.' },
    { t: 'Dónde se garantiza', d: 'Una instrucción (CLAUDE.md, skill) se sigue casi siempre. Una barrera (hook, permiso) se cumple siempre. Y lo que se resuelve en el código antes de que la IA lo vea (anonimizar, agrupar en “otros”) ni siquiera depende de ella.' },
    { t: 'Cada pieza tiene coste', d: 'CLAUDE.md, en cada sesión. Las descripciones de skills y subagentes, también. Un MCP, sus herramientas. Un subagente, arrancar de cero. Montar una pieza que no hace falta es deuda.' },
  ];
  const COMPARATIVA = {
    titulo: 'Siete piezas, frente a frente',
    cols: ['Resuelve', 'Ejemplo en RR. HH.', 'No lo uses cuando'],
    filas: [
      { nombre: 'CLAUDE.md', celdas: ['Lo que vale siempre en el proyecto.', 'Definiciones de KPI, regla de 5.', 'Es largo u ocasional: va a una skill.'] },
      { nombre: 'Skill', celdas: ['Conocimiento o método que se aplica cuando toca.', 'Cómo clasificar los comentarios de clima.', 'Es una norma de dos líneas que vale siempre.'] },
      { nombre: 'Comando', celdas: ['Un flujo que solo empieza cuando lo lanzas tú.', '/cierre-mensual.', 'Quieres que Claude lo use solo cuando encaje: skill normal.'] },
      { nombre: 'Subagente', celdas: ['Trabajo aislado que devuelve la conclusión.', 'Revisar 38 Excel de centros.', 'Es rápido o necesita tu conversación.'] },
      { nombre: 'Servidor MCP', celdas: ['Datos o acciones de un sistema que Claude no ve.', 'Plantilla agregada desde una base de datos.', 'Es un archivo del proyecto: Claude ya lo lee.'] },
      { nombre: 'Hook', celdas: ['Algo que ocurre siempre, sin que Claude decida.', 'Bloquear escrituras en datos/crudos/.', 'Necesita criterio: un hook no razona.'] },
      { nombre: 'Nada', celdas: ['Pedirlo en la conversación.', 'Renombrar columnas hoy.', 'Es la segunda vez que lo pides.'] },
    ],
    nota: 'Un plugin no es una pieza más: es la caja que empaqueta varias para compartirlas (pilar 04).',
  };
  const ARBOL = {
    id: 'dec-arbol',
    titulo: '¿Qué pieza necesito?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Tiene que ocurrir siempre, sin que Claude decida (bloquear, registrar, formatear)?', si: 'hook', no: 'q2' },
      q2: { p: '¿Necesita datos o acciones de un sistema que Claude no ve?', ayuda: 'Una base de datos, Slack, el correo. Un archivo del proyecto no cuenta.', si: 'mcp', no: 'q3' },
      q3: { p: '¿Es una norma corta que vale en todas las sesiones?', si: 'claude', no: 'q4' },
      q4: { p: '¿Es trabajo pesado, en paralelo o con herramientas restringidas, del que solo quieres la conclusión?', si: 'subagente', no: 'q5' },
      q5: { p: '¿Es conocimiento o un procedimiento que se reutiliza?', si: 'q6', no: 'nada' },
      q6: { p: '¿Tiene consecuencias y solo debe empezar cuando tú lo lances?', si: 'comando', no: 'skill' },
    },
    resultados: {
      hook: { t: 'Hook (y permisos)', porque: 'Lo que debe cumplirse siempre no se pide: se garantiza.', ojo: 'Explícalo también en CLAUDE.md para que Claude entienda el porqué.' },
      mcp: { t: 'Servidor MCP', porque: 'Claude no puede usar lo que no tiene conectado.', ojo: 'Añade una skill que enseñe a usarlo bien; con datos de personas, solo agregados.' },
      claude: { t: 'CLAUDE.md', porque: 'Lo que vale siempre, en el único sitio que se carga siempre.', ojo: 'Corto y comprobable: es coste fijo.' },
      subagente: { t: 'Subagente', porque: 'Aislamiento: su contexto, sus herramientas, su conclusión.', ojo: 'Encargo autosuficiente y formato de salida.' },
      comando: { t: 'Comando (skill que solo lanzas tú)', porque: 'Flujo reutilizable con consecuencias: lo empiezas tú.', ojo: 'disable-model-invocation: true.' },
      skill: { t: 'Skill', porque: 'Conocimiento que se carga solo cuando hace falta.', ojo: 'La descripción decide cuándo se activa.' },
      nada: { t: 'Nada: pídelo en la conversación', porque: 'Puntual: no merece construir una pieza.', ojo: 'Si se repite, vuelve a este árbol.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Claude a veces se salta una regla crítica.', causa: 'Está como instrucción y debería ser una barrera.', arreglo: 'Hook o permiso; la instrucción se queda como explicación.' },
    { sintoma: 'Cada sesión empieza con el contexto medio lleno.', causa: 'CLAUDE.md con métodos y plantillas que solo se usan a veces.', arreglo: 'Pásalos a skills (pilar 04).' },
    { sintoma: 'Mantengo un servidor MCP que solo lee un Excel.', causa: 'MCP para algo que Claude ya puede leer.', arreglo: 'Quítalo: lee el archivo directamente.' },
    { sintoma: 'Claude lanzó un envío que yo no pedí.', causa: 'Una skill con consecuencias que Claude puede lanzar sola.', arreglo: 'disable-model-invocation: true y un hook que bloquee envíos.' },
  ];
  const AMBITOS = {
    intro: 'Las preguntas son las mismas; cambian los sistemas y lo que no puede fallar.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Análisis semanal de una cartera.', cambia: 'MCP de datos de bolsa + skill de cómo usarlo + skill del método de valoración + subagentes por empresa.', riesgo: 'Datos con retraso: la skill exige fecha y hora de cada cotización.' },
      { ambito: 'Brecha salarial', caso: 'Registro retributivo anual.', cambia: 'Casi todo es código; CLAUDE.md con las categorías y la regla de 5, hook que bloquea salidas con identificadores.', riesgo: 'Que la regla de anonimato dependa de una instrucción: va en el código y en un hook.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Pedir el plano de piezas de un proyecto',
    encargo: 'Quieren que el análisis de formación “funcione solo” el próximo trimestre.',
    planteamiento: [
      '¿Qué decido? Qué piezas construir y cuáles no.',
      '¿Qué no sabe Claude? Qué no puede fallar nunca y qué sistemas existen.',
      '¿Cómo se verifica? Cada necesidad tiene una pieza y un porqué; lo crítico, una garantía.',
      '¿Riesgos? Construir piezas de más, o dejar lo crítico como instrucción.',
    ],
    partes: [
      { etiqueta: 'Objetivo', texto: 'Quiero que el análisis trimestral de formación sea reutilizable. Antes de construir nada, vamos a decidir las piezas.', por: 'Separas decidir de construir.' },
      { etiqueta: 'Lo que no puede fallar', texto: 'No puede fallar nunca: que ninguna salida tenga nombres de empleados y que nadie modifique datos/crudos/.', por: 'Lo dices primero porque condiciona todo lo demás.' },
      { etiqueta: 'Descomponer y asignar', texto: 'Descompón el trabajo en necesidades y asigna cada una a CLAUDE.md, skill, comando, subagente, servidor MCP, hook o nada. Una línea de por qué en cada una. Para lo que no puede fallar, dime qué lo garantiza, no solo dónde se explica.', por: '“Nada” como opción evita piezas de más; “qué lo garantiza” separa instrucción de barrera.' },
      { etiqueta: 'Entrega', texto: 'Devuélvelo como tabla: necesidad | pieza | por qué | coste de mantenerla. Sin crear nada.', por: 'El coste de mantener cada pieza es lo que se olvida al diseñar.' },
    ],
    descartado: '“Hazme una skill para la formación”: decides la pieza antes de entender la necesidad, y todo acaba metido en una skill, también lo que debería ser un hook.',
    cierre: 'Este prompt es la reunión de diseño de cualquier proyecto: sirve igual para un cliente.',
  };
  const PLANO = `# Plano de piezas: [proyecto]

| Necesidad | Pieza | Por qué | Lo garantiza | Coste de mantenerla |
|-----------|-------|---------|--------------|---------------------|
| [qué hace falta] | [CLAUDE.md / skill / comando / subagente / MCP / hook / nada] | [una línea] | [instrucción / código / hook / permiso] | [bajo / medio / alto] |

## No puede fallar nunca
- [norma] → garantizada por [hook / permiso / código]

## Descartado
- [pieza que parecía necesaria] → por qué no`;

  const RECAMARA = [
    {
      id: 'decidir-plano',
      titulo: 'El plano de piezas de un proyecto',
      cuando: 'Antes de construir cualquier sistema reutilizable con Claude Code.',
      texto: `Antes de construir nada para {{PROYECTO}}, descompón el trabajo en necesidades y asigna cada una a su pieza: CLAUDE.md, skill, comando, subagente, servidor MCP, hook o nada.

[[Restricciones no negociables|restriccion]]: {{LO QUE NO PUEDE FALLAR}}. Para cada una, dime qué la garantiza: una [[barrera técnica|barrera]] o el código, no solo una instrucción.

Recuerda que CLAUDE.md es [[coste fijo de contexto|coste-fijo]]. Tabla: necesidad | pieza | por qué | lo garantiza | coste de mantenerla. Sin crear nada.`,
    },
    {
      id: 'decidir-auditar',
      titulo: 'Revisar las piezas de un proyecto heredado',
      cuando: 'Heredas un proyecto con CLAUDE.md, .claude/ y .mcp.json, o algo “a veces” falla.',
      texto: `Revisa las piezas de este proyecto: CLAUDE.md, .claude/skills, .claude/agents, .claude/settings.json (hooks y permisos) y .mcp.json.

Para cada una: qué necesidad resuelve, si está en la pieza correcta y su [[alcance|alcance]]. Señala lo crítico que solo está como instrucción y necesita una [[barrera técnica|barrera]], y las piezas que sobran.

Tabla con la propuesta. No cambies nada.`,
    },
  ];

  window.LECCIONES['orquestacion/decidir'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "que-pieza" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'Quiero que el análisis de la encuesta funcione solo cada año. ¿Qué hay que montar?',
        quien: 'La pregunta que te harán en cuanto el primer proyecto funcione.',
        texto: 'Un principiante escribe un prompt gigante o mete todo en una skill. Un arquitecto descompone la petición en necesidades y asigna cada una a la pieza que mejor la resuelve, empezando por lo que no puede fallar. Es la decisión que tomarás en cada proyecto que diseñes.',
      })}

      ${enUnMinuto([
        { t: 'Una pieza por problema', d: 'CLAUDE.md lo permanente, skill el método, comando lo que lanzas tú, subagente lo aislado, MCP lo externo, hook lo que no puede fallar.' },
        { t: 'Primero lo que no puede fallar', d: 'Se garantiza con un hook, un permiso o el código, no con una instrucción.' },
        { t: '“Nada” es una respuesta', d: 'Cada pieza cuesta mantenerla. Lo puntual se pide en la conversación.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'orquestacion/decidir',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'La encuesta, pieza a pieza', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">Descomponer antes de construir</span>, con “nada” como opción.</p>
              <p><span class="text-white">Leer un archivo no necesita MCP.</span></p>
              <p><span class="text-white">Lo crítico se garantiza</span> en el código o con una barrera; CLAUDE.md solo lo explica.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para decidir', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Qué pieza necesito?', html: `
            ${respondedor(RESPONDEDOR)}
            ${selectorProyecto(PROYECTOS)}
          ` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Piezas cambiadas de sitio', html: encuentraFallos(DISENO) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Las siete piezas (consulta)', html: `
            ${esquema({
              titulo: 'el orden de las preguntas',
              nodos: [
                { quien: 'Tú', t: '¿No puede fallar?', d: 'Hook o permiso.' },
                { quien: 'Datos', t: '¿Sistema externo?', d: 'Servidor MCP.' },
                { quien: 'Claude', t: '¿Vale siempre?', d: 'CLAUDE.md.' },
                { quien: 'Claude', t: '¿Pesado o aislado?', d: 'Subagente.' },
                { quien: 'Claude', t: '¿Se reutiliza?', d: 'Skill o comando.' },
                { quien: 'Tú', t: 'Si no', d: 'Nada: pídelo.' },
              ],
              nota: 'Las piezas se combinan: una necesidad puede llevar CLAUDE.md para explicarla y un hook para garantizarla.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de una pieza en el sitio equivocado', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'El plano del Copiloto', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: el plano de piezas')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Auditamos las piezas del Copiloto',
              tiempo: '20 min',
              donde: 'En people-analytics, con Claude Code.',
              pasos: [
                { t: 'Inventario', copiar: 'Haz un inventario de las piezas de este proyecto: CLAUDE.md (líneas), skills, comandos, subagentes, servidores MCP, hooks y permisos. Una tabla.', espera: 'Todas las piezas que has montado en los pilares 01 a 05.' },
                { t: 'Auditoría', copiar: 'Para cada pieza: ¿resuelve una necesidad real?, ¿está en la pieza correcta?, ¿lo crítico tiene garantía o solo instrucción? Tabla con propuesta. No cambies nada.', espera: 'Al menos una mejora: algo largo en CLAUDE.md o algo crítico sin barrera.' },
                { t: 'Aplica lo de menos coste', copiar: 'Aplica los cambios de riesgo alto y coste bajo. Lo que necesite hooks o permisos, déjalo anotado para el pilar 06.', espera: 'Cambios hechos y una lista para el pilar 06.' },
                { t: 'Documenta', copiar: 'Guarda el plano en docs/plano-piezas.md con la plantilla que te pego y haz commit.', espera: 'El plano en el repositorio.' },
              ],
            })}
            ${plantilla('Plantilla: docs/plano-piezas.md', PLANO, 'La columna “Lo garantiza” es la que distingue un diseño de arquitecto.')}
            ${hazloAhora({
              minutos: 15,
              texto: 'Toma un proceso de tu equipo y pásalo por el árbol, necesidad a necesidad. ¿Cuántas piezas salen? ¿Cuántas son “nada”?',
              entregable: 'el primer plano de piezas de un proyecto de tu trabajo.',
            })}
            ${retoConSolucion({
              titulo: 'El plano del asistente de onboarding',
              nivel: 'sin ayuda',
              enunciado: 'RR. HH. quiere un asistente que prepare el plan de acogida de cada persona nueva: consulta su puesto y su responsable en People Connect, aplica la guía de acogida de la empresa, genera el plan y avisa al responsable por correo. Haz el plano de piezas.',
              pistas: ['¿Qué parte toca sistemas externos?', '¿Qué tiene consecuencias y quién debe lanzarlo?', '¿Qué no puede fallar nunca?'],
              solucion: `MCP         People Connect: puesto y responsable (solo esos campos)
skill       guia-acogida (el método de la empresa)
comando     /plan-acogida <id> (lo lanza RR. HH.)
CLAUDE.md   tono, plazos y qué no incluir (salud, salario)
hook        bloquear el envío de correos
nada        el envío: RR. HH. revisa y envía
subagente   no hace falta: un plan por persona, rápido`,
              comentarios: ['El MCP pide solo los campos necesarios: minimización.', 'El aviso por correo es irreversible: lo hace una persona y un hook lo garantiza.', 'Saber decir “no hace falta subagente” también es arquitectura.'],
            })}
            ${fichaEnlace('que-pieza', '¿Qué pieza necesito?', 'Las siete piezas frente a frente, el orden de las preguntas y los síntomas de una pieza en el sitio equivocado.')}
            ${versionCliente('El plano de piezas, con su columna “lo garantiza”, es el documento con el que un cliente entiende qué va a recibir y qué es seguro por diseño. Y auditar el plano de un proyecto heredado es un servicio corto y muy valorado.')}
            ${piezaInsignia('El Copiloto tiene su plano: cada necesidad en su pieza, lo crítico con su garantía y una lista de barreras para el pilar 06.')}
            ${repaso([
              { p: '¿En qué orden te haces las preguntas para elegir pieza?', r: 'No puede fallar (hook) → sistema externo (MCP) → vale siempre (CLAUDE.md) → pesado o aislado (subagente) → se reutiliza (skill o comando) → nada.' },
              { p: '¿Necesita un MCP leer un Excel del proyecto?', r: 'No: Claude lee los archivos del proyecto directamente. MCP es para sistemas que no ve.' },
              { p: '¿Qué diferencia un comando de una skill?', r: 'Un comando es una skill que solo lanzas tú (disable-model-invocation: true): para flujos con consecuencias.' },
              { p: '¿Dónde se garantiza la regla de 5 en un informe redactado por IA?', r: 'En el código que cuenta (agrupa en “otros”) y con un revisor; CLAUDE.md solo la explica.' },
            ])}
          ` },
        ],
      })}

      ${fuente('piezas de Claude Code: documentación oficial (code.claude.com/docs/en/features-overview, /skills, /sub-agents, /mcp y /hooks), consultada en noviembre de 2026.')}
    `,
  };
})();
