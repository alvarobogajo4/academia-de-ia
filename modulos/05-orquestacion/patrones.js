// Pilar 05, lección "Patrones: en cadena, en paralelo y con revisor" (formato v4: la lección como academia)
// Cómo se diseña un sistema de varios pasos o agentes: el patrón más simple que funcione, medido antes de multiplicarlo.
// Fuentes: Anthropic, "Building effective agents" y "How we built our multi-agent research system"; code.claude.com/docs/en/sub-agents (ver docs/fuentes.md).

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, selectorProyecto, respondedor, recamara } = window.Piezas;

  // ---------- Míralo: de "analízalo con agentes" a un diseño medido ----------
  const SESION = {
    id: 'pat-clima',
    titulo: '3.000 comentarios de la encuesta de clima, sin lanzar agentes a ciegas',
    situacion: 'Dirección quiere los temas de la encuesta de clima por departamento antes del comité. Tienes la exportación con datos ficticios en datos/ficticios/clima_2026.csv y la tentación de escribir “analízalo con agentes”.',
    turnos: [
      { de: 'tu', t: 'Quiero analizar los 3.000 comentarios de la encuesta de clima (datos/ficticios/clima_2026.csv) para el comité. Antes de hacer nada, propón la arquitectura: qué parte es código y qué parte es IA, si hace falta más de un agente y qué patrón usarías, y por qué descartas los demás. Los comentarios son de personas: ningún nombre en la salida y ningún grupo de menos de 5.' },
      { de: 'claude', t: '<p>Propuesta, de lo más simple a lo necesario:</p><p>1. <b>Código</b>: limpiar, quitar vacíos, sustituir nombres por [PERSONA] y partir por departamento (12 bloques).</p><p>2. <b>IA en paralelo</b>: un subagente por departamento con la misma skill de clasificación. Devuelve JSON (tema, tono, cita corta), no texto libre.</p><p>3. <b>Código</b>: juntar y contar. Contar no necesita IA.</p><p>4. <b>Redactor</b>: el informe a partir del recuento.</p><p>5. <b>Revisor</b> sin permiso de escritura: cada cifra sale del recuento y ningún grupo baja de 5.</p><p>Descarto un único agente que lo lea todo (3.000 comentarios saturan una conversación) y un orquestador que decida los pasos (aquí los pasos se conocen). Duda: ¿los temas son cerrados o los descubrimos?</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Pediste el patrón antes que los agentes y ha separado código de IA: lo que se puede contar se cuenta, no se pregunta. Además te devuelve una duda que cambia el diseño. Unos temas cerrados hacen la tarea comprobable.' },
      { de: 'tu', t: 'Temas cerrados: los 8 de docs/temas_clima.md. Antes de lanzar 12 agentes, prueba el clasificador con 50 comentarios aquí mismo y compáralo con mi clasificación manual en datos/referencia/clima_50.csv. Dime el acierto y en qué falla.' },
      { de: 'claude', t: '<p>Acierto: <b>44 de 50</b> (88 %).</p><p>4 fallos confunden “carga de trabajo” con “organización”: cuando el comentario habla de turnos, ambos encajan. 2 comentarios irónicos clasificados con tono positivo.</p><p>Propongo añadir a la skill la regla “turnos y horarios → organización; volumen de tareas → carga” y dos ejemplos de ironía.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Medir antes de multiplicar: si el clasificador falla en un bloque, fallará igual en los doce a la vez. 50 casos con tu respuesta te dan una cifra para decidir, no una impresión.' },
      { de: 'tu', t: 'Añade la regla y los ejemplos a la skill y vuelve a medir. Si pasas de 45 de 50, lanza un subagente por departamento en paralelo; cada uno escribe solo su JSON en salidas/clima/<departamento>.json. Después, el redactor. Y al final un revisor que no pueda editar archivos compruebe cada cifra del borrador contra salidas/clima/recuento.csv.' },
      { de: 'claude', t: '<p>Nueva medición: <b>47 de 50</b>. Lanzados 12 subagentes en segundo plano; recuento hecho con código.</p><p>Revisor: 2 incidencias. Logística tiene 4 comentarios de “liderazgo”: se agrupan en “otros” por la regla de 5. El borrador dice “62 % negativo” en Producción y el recuento da 59 %: corregido en el borrador.</p><p>El borrador está en salidas/clima/informe.md. No lo envío: queda para tu revisión.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'El revisor encontró justo lo que tú no habrías visto con prisa: un grupo identificable y una cifra copiada mal. Y el envío queda en tus manos. Doce agentes cuestan más que uno: aquí compensa porque los bloques son grandes e independientes.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases que convierten “usa agentes” en un diseño',
    intro: 'Cada una pide una decisión concreta. Cópialas y cambia lo que está entre llaves.',
    frases: [
      { idea: 'Pedir el patrón antes de construir', frase: 'Antes de construir nada, propón el patrón más simple que funcione: qué parte es código, qué parte es IA, cuántos agentes y por qué. Si basta con un paso fijo, dímelo.', nota: 'La pregunta “si basta con un paso fijo, dímelo” le da permiso para no complicarlo.' },
      { idea: 'En cadena, con puertas', frase: 'Hazlo en cadena: {paso 1} → {paso 2} → {paso 3}. Entre cada paso comprueba {condición}; si no se cumple, para y avísame.', nota: 'La puerta es lo que convierte una cadena en algo fiable: un fallo se detiene donde ocurre.' },
      { idea: 'En paralelo, con salida cerrada', frase: 'Lanza un subagente por {departamento} en paralelo. Cada uno devuelve solo {JSON con estos campos} en {salidas/…}; nada de texto libre.', nota: 'Si cada agente devuelve un resumen a su manera, juntarlos es otro trabajo de IA. Con un formato cerrado, lo junta el código.' },
      { idea: 'Un revisor que no es el autor', frase: 'Cuando acabe, que un revisor independiente, sin permiso para editar, compruebe {cada cifra} contra {salidas/recuento.csv} y me devuelva la lista de discrepancias.', nota: 'Sin permiso de escritura no puede “arreglar” y esconder el fallo: te lo enseña.' },
      { idea: 'Enrutar por tipo', frase: 'Clasifica primero cada {consulta} en {tipos}. Aplica a cada tipo su plantilla; las que no encajen o sean sensibles, déjalas para mí.', nota: 'Las dudosas a una persona: el enrutador también se equivoca.' },
      { idea: 'Medir antes de multiplicar', frase: 'Prueba con {50} casos y compáralo con mi referencia en {datos/referencia/…}. Dime el acierto y los fallos antes de lanzarlo a todo.', nota: 'Una cifra (“47 de 50”) para decidir si sigues, en lugar de “parece que va bien”.' },
      { idea: 'Poner techo al coste', frase: 'Antes de lanzar, estima cuántos agentes, tokens aproximados y coste. Si pasa de {X €}, propón algo más barato.', nota: 'Varios agentes gastan bastante más que una conversación: que el valor de la tarea lo pague.' },
      { idea: 'Lo irreversible, a una persona', frase: 'Deja el resultado en {salidas/…}. No envíes, publiques ni borres nada: eso lo hago yo después de revisarlo.', nota: 'El patrón puede ser automático hasta el último paso; el último paso, no.' },
    ],
  };

  // ---------- Pruébalo: respondedor de patrones (reglas, sin IA) ----------
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const PATRONES = {
    revisor: { t: 'Generar y revisar (con revisor)', porque: 'Lo que más importa es que el resultado sea correcto y hay criterios claros para comprobarlo: una pieza produce y otra, independiente, verifica y devuelve lo que falla.', ojo: 'El revisor no puede ser quien lo hizo ni tener permiso para editar. Y necesita criterios escritos: “que esté bien” no sirve.' },
    enrutar: { t: 'Enrutar por tipo', porque: 'Llegan cosas de tipos distintos que se tratan mejor por separado: primero se clasifica y después cada tipo va a su plantilla o a su modelo.', ojo: 'Prevé una salida “no lo sé” que vaya a una persona. Si decide sobre personas (selección, evaluación), la decisión final es humana.' },
    paralelo: { t: 'En paralelo (un agente por parte)', porque: 'El trabajo se parte en bloques independientes y grandes: cada agente trabaja con su contexto limpio y devuelve un resultado cerrado que junta el código.', ojo: 'Mide primero con una muestra: un fallo se multiplica por el número de agentes. Y paga varias veces el coste de una conversación.' },
    orquestador: { t: 'Orquestador y trabajadores', porque: 'No sabes de antemano qué subtareas habrá: dependen de lo que se encuentre. Un agente coordinador decide qué encargar y junta los resultados.', ojo: 'Es el patrón más caro y el más difícil de comprobar. Dale un objetivo, un formato de entrega y un límite de agentes por escrito.' },
    cadena: { t: 'En cadena (pasos fijos)', porque: 'Los pasos se conocen y siempre son los mismos: los fijas tú, en orden, con una comprobación entre cada uno. Es un flujo, no un agente.', ojo: 'Pon una puerta entre pasos: si algo no cuadra, se para ahí. Muchos pasos “de IA” en realidad son código.' },
    simple: { t: 'Una sola petición bien hecha', porque: 'Es una tarea de un paso: un buen prompt con contexto y formato basta. Montar agentes aquí solo añade coste y espera.', ojo: 'Si la repites cada mes, guárdala como comando o skill; sigue sin necesitar agentes.' },
  };
  const REGLAS = [
    ['revisor', /(revis|comprob|verific|que no se equivoque|calidad|sin errores|errores|cifras mal|mal las cifras|auditar|cuadr|para direccion)/],
    ['enrutar', /(segun (el )?tipo|tipos de|cada tipo|consultas|correos|tickets|solicitudes|preguntas de (los )?emplead|clasificar (las|los) (entrad|consult|correo))/],
    ['orquestador', /(no se (que|cuant)|depende de lo que|investig|explorar|buscar en (internet|la web)|averigua|no se de antemano)/],
    ['paralelo', /(cada (departamento|pais|empresa|documento|archivo|sede|uno)|por (departamento|pais|sede)|cientos|miles|\d{3,} (comentarios|documentos|cv|curriculum|empresas|archivos)|en paralelo|a la vez)/],
    ['cadena', /(cada (mes|semana|trimestre|lunes)|primero.*(luego|despues)|pasos|proceso|cierre|siempre igual|limpi.*(calcul|inform))/],
    ['simple', /(un (correo|resumen|texto|mensaje|parrafo)|traduc|resume|redacta|una pregunta|solo hoy|una vez)/],
  ];
  const RESPONDEDOR = {
    id: 'pat-patron',
    titulo: '¿Qué patrón necesita este trabajo?',
    etiqueta: 'Patrón',
    intro: 'Describe el trabajo con tus palabras y te digo el patrón más simple que encaja. Funciona por reglas, sin IA; si duda, te da la frase para que Claude Code lo decida contigo mirando tu proyecto.',
    placeholder: 'Por ejemplo: clasificar 3.000 comentarios de la encuesta por departamento',
    ejemplos: ['Clasificar 3.000 comentarios de la encuesta por departamento', 'Cada mes limpiar la exportación, calcular KPI y redactar el informe', 'Responder las consultas de empleados según el tipo', 'Que el informe para dirección no tenga cifras mal', 'Investigar qué hacen otras empresas con la IA en RR. HH.', 'Redacta un correo al comité'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? PATRONES[r[0]] : null;
    },
    preguntaClaude: (texto) => `Quiero hacer esto: "${texto}". Antes de construir nada, propón el patrón más simple que funcione (una petición, en cadena, enrutar, en paralelo, orquestador o con revisor), qué parte es código y qué parte es IA, y por qué descartas los demás. Si hacen falta varios agentes, estima el coste.`,
  };

  const PROYECTOS = {
    id: 'pat-proyectos',
    titulo: 'El mismo criterio, patrones distintos',
    intro: 'La pregunta siempre es la misma: ¿se conocen los pasos?, ¿las partes son independientes?, ¿cómo se comprueba? La respuesta cambia con el proyecto.',
    opciones: [
      { id: 'cierre', t: 'Cierre mensual', arbol: `CADENA con puertas + REVISOR

cargar ─▶ limpiar ─▶ kpis ─▶ redactor ─▶ revisor ─▶ tú
 (código)  (código)   (código)   (IA)       (IA)
          puerta:     puerta:              sin permiso
          = nómina    fórmulas             de escritura
                      de CLAUDE.md`, cambia: 'Los pasos se conocen y se repiten cada mes: es un flujo, no un agente. La IA solo redacta; el revisor comprueba que cada cifra del texto sale de kpis.', prompt: 'Diseña el cierre mensual como una cadena fija: cargar, limpiar y kpis con código; el redactor con IA y un revisor sin permiso de escritura que compruebe cada cifra del informe contra salidas/kpis.csv. Entre cada paso, la comprobación que corresponde. Enséñame el diseño antes de crear nada.' },
      { id: 'clima', t: 'Encuesta de clima', arbol: `EN PARALELO + REVISOR

código: limpiar, anonimizar, partir en 12
   ├─▶ agente depto 1 ─┐
   ├─▶ agente depto 2 ─┤  misma skill,
   ├─▶ …               ├─ JSON cerrado
   └─▶ agente depto 12 ┘
código: juntar y contar (regla de 5)
redactor ─▶ revisor ─▶ tú`, cambia: 'Bloques grandes e independientes: el paralelo compensa. La clave es la salida cerrada (JSON) y medir el clasificador con 50 casos antes de lanzarlo.', prompt: 'Diseña el análisis de la encuesta de clima: anonimizar y partir por departamento con código; un subagente por departamento con la skill de clasificación y salida JSON cerrada; recuento con código aplicando la regla de 5; redactor y revisor. Antes, mide el clasificador con datos/referencia/clima_50.csv.' },
      { id: 'consultas', t: 'Consultas de empleados', arbol: `ENRUTAR + PERSONA

consulta ─▶ clasificador
   ├─ vacaciones   ─▶ plantilla A
   ├─ nómina       ─▶ plantilla B
   ├─ certificado  ─▶ plantilla C
   └─ dudosa o sensible ─▶ persona de RR. HH.
borrador ─▶ persona revisa y envía`, cambia: 'Entradas de tipos distintos: primero se clasifica. Las sensibles (salud, conflicto, despido) nunca van a una plantilla: van a una persona, y nada se envía sin revisión.', prompt: 'Diseña un asistente de consultas de empleados con enrutado: clasifica en vacaciones, nómina, certificado u otra; cada tipo con su plantilla de borrador; lo dudoso o sensible (salud, conflictos, bajas, despidos) va a una persona. Nada se envía sin revisión humana. Propón el diseño y las categorías antes de construir.' },
      { id: 'empresas', t: 'Análisis de 100 empresas', arbol: `ORQUESTADOR Y TRABAJADORES

orquestador: objetivo + formato + máx. 5 agentes
   ├─▶ trabajador: sector A ─┐
   ├─▶ trabajador: sector B ─┤ ficha por empresa
   └─▶ trabajador: …        ─┘ (mismo formato)
código: tabla comparativa
revisor: cada dato con su fuente`, cambia: 'No sabes de antemano qué hay que buscar en cada empresa: el orquestador decide. Es el patrón más caro; ponle límite de agentes y exige una fuente por cada dato.', prompt: 'Quiero comparar 100 empresas del sector. Propón un orquestador con trabajadores: objetivo, ficha común por empresa (campos y fuente de cada dato), máximo 5 agentes y un revisor que rechace datos sin fuente. Estima el coste antes de lanzar.' },
      { id: 'vivienda', t: 'Panel de vivienda', arbol: `SIN AGENTES: cadena de código

descargar ─▶ armonizar ─▶ calcular ─▶ exportar
  (código)     (código)     (código)    (código)
                                  │
                   IA opcional: 1 petición para
                   redactar el comentario del trimestre`, cambia: 'Todo es determinista: descargar tablas y calcular ratios es código. La IA, como mucho, una petición para el comentario. Saber decir “aquí no hacen falta agentes” también es arquitectura.', prompt: 'Revisa el diseño del panel trimestral de vivienda y dime qué partes necesitan IA de verdad. Mi hipótesis: todo es código salvo el comentario del trimestre, que sería una sola petición con las cifras ya calculadas. Confírmalo o corrígeme.' },
    ],
  };

  // ---------- Arréglalo: un diseño heredado con todos los vicios ----------
  const DISENO = {
    id: 'pat-diseno',
    titulo: 'El equipo de agentes que te pasan para la encuesta',
    intro: 'Un compañero montó este diseño y “a veces da cifras raras”. Pulsa cada línea que te parezca un fallo.',
    lineas: [
      { t: 'equipo-clima/' },
      { t: '  orquestador: "analiza la encuesta y haz el informe"', fallo: 'Encargo vago: sin objetivo concreto, formato de entrega ni criterio de terminado. Cada ejecución hará algo distinto.' },
      { t: '  datos de entrada: comentarios con nombre y apellidos', fallo: 'Minimización: los nombres no aportan nada a la clasificación. Se anonimiza con código antes de que lo vea ninguna IA.' },
      { t: '  lectores: 30 agentes, uno por cada 100 comentarios', fallo: 'Partir por número de filas mezcla departamentos y multiplica el coste. Se parte por la unidad de análisis (departamento): menos agentes y bloques con sentido.' },
      { t: '  temas: los decide cada lector', fallo: '30 lectores, 30 listas de temas distintas: imposible juntarlas. Los temas cerrados van en una skill compartida.' },
      { t: '  herramientas de los lectores: todas', fallo: 'Un clasificador solo necesita leer. Con todas las herramientas puede escribir, borrar o ejecutar sin necesidad.' },
      { t: '  salida de cada lector: "un resumen de lo que veas"', fallo: 'Texto libre: no se puede juntar ni comprobar con código. Salida cerrada: JSON con tema, tono y cita corta.' },
      { t: '  recuento: lo hace el orquestador leyendo los resúmenes', fallo: 'Contar es código, no IA. Un modelo que suma de memoria 30 resúmenes se equivoca, y no hay forma de verificarlo.' },
      { t: '  regla de anonimato: ninguna', fallo: 'Sin regla de 5, un tema con 2 comentarios en un equipo pequeño identifica a las personas.' },
      { t: '  modelo: el más potente para todos' , fallo: 'Clasificar con temas cerrados es una tarea sencilla: un modelo más rápido y barato suele bastar (se mide con la referencia). El potente, donde hay criterio: la redacción.' },
      { t: '  redactor: escribe el informe y lo revisa él mismo', fallo: 'Autorrevisión: quien escribió el error tiende a no verlo. Revisor independiente, con criterios y sin permiso de escritura.' },
      { t: '  envío: el redactor manda el informe a dirección', fallo: 'Lo irreversible sin una persona. El sistema deja el borrador; lo envías tú después de revisarlo.' },
      { t: '  pruebas: se lanzó directamente con los 3.000', fallo: 'Sin medir antes: nadie sabe cuánto acierta el clasificador. 50 casos con respuesta conocida antes de multiplicarlo por 12.' },
    ],
  };
  const SESION_ARREGLO = {
    id: 'pat-arreglo',
    titulo: 'Auditar el diseño antes de tocar nada',
    situacion: 'El diseño anterior está en docs/equipo-clima.md. No lo reescribes a mano: le pides a Claude que lo audite contra criterios, y decides tú.',
    turnos: [
      { de: 'tu', t: 'Audita el diseño de docs/equipo-clima.md con estos criterios: patrón más simple que funcione, qué es código y qué IA, encargos autosuficientes, salidas que se puedan comprobar, permisos mínimos, revisor independiente, datos personales y una persona en lo irreversible. Devuélveme una tabla: problema | riesgo | cambio propuesto | coste del cambio. No cambies nada todavía.' },
      { de: 'claude', t: '<p>He encontrado 11 problemas. Los tres de más riesgo:</p><p>1. <b>Nombres en la entrada y ninguna regla de 5</b>: riesgo de identificar personas. Cambio: anonimizar y agregar con código. Coste: bajo.</p><p>2. <b>Recuento hecho por IA</b>: cifras no verificables, probable origen de las “cifras raras”. Cambio: recuento con pandas. Coste: bajo.</p><p>3. <b>Envío automático</b>: un error llega a dirección. Cambio: dejar el borrador. Coste: ninguno.</p><p>Propuesta global: 12 agentes por departamento en lugar de 30, con salida JSON y la skill de temas, y revisor de solo lectura. Coste estimado: menos de la mitad que el diseño actual.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Criterios explícitos, tabla y “no cambies nada todavía”: decides tú con la lista delante. Y la tabla ya explica las cifras raras: las contaba un modelo. Empieza por lo de más riesgo y menos coste.' },
      { de: 'tu', t: 'Aplica los cambios 1, 2 y 3. Después, antes de rehacer los agentes, mide la skill de clasificación con datos/referencia/clima_50.csv y enséñame el acierto.' },
    ],
  };

  // ---------- Entiéndelo (datos v3: la ficha "patrones-agentes" los lee de aquí) ----------
  const A_FONDO = [
    { t: 'Flujo o agente: quién decide los pasos', d: 'En un <span class="text-white">flujo</span> los pasos los fijas tú en el código o en el prompt; en un <span class="text-white">agente</span> los decide el modelo sobre la marcha, mirando lo que encuentra. El flujo es más barato, predecible y fácil de comprobar. El agente solo compensa cuando de verdad no puedes prever los pasos.' },
    { t: 'Cada agente nuevo empieza de cero', d: 'Un subagente no ve tu conversación: recibe su papel, el encargo que le escriben y las reglas del proyecto. Todo lo que necesita (objetivo, dónde trabajar, qué devolver, qué no tocar) tiene que ir por escrito en el encargo.' },
    { t: 'El paralelo cuesta: los tokens se multiplican', d: 'Según Anthropic, un agente usa unas 4 veces más tokens que un chat y un sistema de varios agentes, unas 15 veces más. Compensa en trabajos valiosos, grandes y que se pueden partir; no cuando todos los agentes necesitarían el mismo contexto.' },
    { t: 'Los errores se encadenan', d: 'En un sistema de varios pasos, un pequeño error al principio llega multiplicado al final. Por eso las puertas entre pasos, las salidas cerradas que comprueba el código y medir con una muestra antes de lanzarlo todo.' },
    { t: 'El revisor necesita criterios, no buena voluntad', d: 'Un revisor que “mira si está bien” aprueba casi todo. Uno con criterios escritos (cada cifra contra el recuento, ningún grupo de menos de 5, cada afirmación con su dato) encuentra fallos. Y sin permiso de escritura, te los enseña en lugar de taparlos.' },
    { t: 'Claude Code ya trae las piezas', d: 'Subagentes en <span class="font-mono text-[13px]">.claude/agents/</span> con sus herramientas, modelo y skills; en segundo plano por defecto; hasta tres niveles de anidamiento. Los equipos de agentes (que se hablan entre sí) existen como función experimental y gastan bastante más.' },
  ];
  const COMPARATIVA = {
    titulo: 'Seis patrones, de más simple a más complejo',
    cols: ['Úsalo cuando', 'Ejemplo en RR. HH.', 'No lo uses cuando'],
    filas: [
      { nombre: 'Una petición', celdas: ['La tarea es de un paso y cabe en una conversación.', 'Redactar el correo al comité con las cifras ya calculadas.', 'Hay que procesar miles de elementos o varios pasos que se comprueban.'] },
      { nombre: 'En cadena', celdas: ['Los pasos se conocen y se repiten siempre igual.', 'Cierre mensual: cargar, limpiar, calcular, redactar.', 'No sabes qué pasos hará falta dar hasta ver los datos.'] },
      { nombre: 'Enrutar', celdas: ['Llegan entradas de tipos distintos que se tratan mejor por separado.', 'Consultas de empleados: vacaciones, nómina, certificados.', 'Todas las entradas se tratan igual, o el tipo decide sobre una persona sin revisión.'] },
      { nombre: 'En paralelo', celdas: ['El trabajo se parte en bloques grandes e independientes.', '3.000 comentarios, un agente por departamento.', 'Los bloques dependen unos de otros o son pequeños: el coste no compensa.'] },
      { nombre: 'Orquestador y trabajadores', celdas: ['No puedes prever las subtareas: dependen de lo que se encuentre.', 'Investigar qué hacen 100 empresas con la IA en RR. HH.', 'Los pasos se conocen: un flujo fijo es más barato y fácil de comprobar.'] },
      { nombre: 'Con revisor', celdas: ['Equivocarse cuesta caro y hay criterios claros para comprobar.', 'Revisor de cifras del informe para dirección.', 'No sabes escribir los criterios: primero defínelos, o el revisor lo aprobará todo.'] },
    ],
    nota: 'Se combinan: el cierre es una cadena con revisor; la encuesta, paralelo con revisor. Empieza siempre por la fila de arriba y baja solo si no basta.',
  };
  const ARBOL = {
    id: 'pat-arbol',
    titulo: '¿Qué patrón necesita este trabajo?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es un paso que cabe en una conversación?', ayuda: 'Un correo, un resumen, una tabla con cifras ya calculadas.', si: 'una', no: 'q2' },
      q2: { p: '¿Equivocarse sería caro y puedes escribir cómo se comprueba?', ayuda: 'Cifras para dirección, datos de personas, algo que se publica.', si: 'q2b', no: 'q3' },
      q2b: { p: '¿Los pasos para producirlo se conocen de antemano?', si: 'cadena-revisor', no: 'orquestador-revisor' },
      q3: { p: '¿Llegan entradas de tipos distintos que se tratan de forma distinta?', si: 'enrutar', no: 'q4' },
      q4: { p: '¿Se parte en bloques grandes e independientes?', ayuda: 'Un bloque por departamento, país o documento, sin que uno necesite a otro.', si: 'paralelo', no: 'q5' },
      q5: { p: '¿Las subtareas dependen de lo que se vaya encontrando?', si: 'orquestador', no: 'cadena' },
    },
    resultados: {
      una: { t: 'Una sola petición bien hecha', porque: 'Un paso no necesita arquitectura: contexto, tarea y formato en un buen prompt.', ojo: 'Si se repite cada mes, guárdala como comando o skill.' },
      'cadena-revisor': { t: 'En cadena con revisor', porque: 'Pasos conocidos con puertas entre ellos y, al final, una comprobación independiente de lo que importa.', ojo: 'El revisor, sin permiso de escritura y con criterios escritos.' },
      'orquestador-revisor': { t: 'Orquestador con revisor', porque: 'Necesitas que el modelo decida los pasos y, como equivocarse es caro, que alguien compruebe el resultado con criterios.', ojo: 'El más caro y el más difícil de depurar: límite de agentes, formato de entrega y una fuente para cada dato.' },
      enrutar: { t: 'Enrutar por tipo', porque: 'Clasificar primero permite tratar cada tipo con su plantilla, su modelo o su persona.', ojo: 'Siempre una salida “dudoso” que vaya a una persona.' },
      paralelo: { t: 'En paralelo', porque: 'Bloques independientes: cada agente con su contexto limpio y una salida cerrada que junta el código.', ojo: 'Mide con una muestra antes de lanzarlo: el coste y los errores se multiplican por el número de agentes.' },
      orquestador: { t: 'Orquestador y trabajadores', porque: 'No puedes prever las subtareas: un coordinador decide qué encargar a la vista de lo que aparece.', ojo: 'Por escrito: objetivo, formato de entrega, límite de agentes y criterio de terminado.' },
      cadena: { t: 'En cadena', porque: 'Pasos conocidos que no se reparten: un flujo fijo, con una comprobación entre cada paso.', ojo: 'Antes de poner IA en un paso, pregúntate si es código.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Cada vez que lo ejecuto, el informe dice cifras distintas.', causa: 'Una IA está contando o sumando, o cada agente usa sus propios criterios.', arreglo: 'Contar con código y temas o criterios cerrados en una skill compartida.' },
    { sintoma: 'La factura se ha disparado y el resultado es parecido al de un solo chat.', causa: 'Paralelo u orquestador en una tarea que no se podía partir, o demasiados agentes.', arreglo: 'Vuelve a la tabla: ¿bloques grandes e independientes? Si no, cadena o una petición.' },
    { sintoma: 'Dos agentes hicieron el mismo trabajo y nadie hizo otro.', causa: 'Encargos vagos sin límites claros entre ellos.', arreglo: 'Cada encargo con objetivo, alcance (“solo el departamento X”), formato de salida y qué no hacer.' },
    { sintoma: 'El revisor lo aprueba todo.', causa: 'No tiene criterios escritos, o es el mismo agente que lo hizo.', arreglo: 'Revisor independiente, sin permiso de escritura, con una lista de comprobaciones concretas.' },
    { sintoma: 'Un fallo al principio aparece en el informe final y no sé dónde nació.', causa: 'No hay puertas entre pasos ni salidas intermedias guardadas.', arreglo: 'Cada paso escribe su salida en un archivo y se comprueba antes del siguiente.' },
  ];
  const AMBITOS = {
    intro: 'El criterio se traslada tal cual; cambian qué se comprueba y el riesgo propio de cada ámbito.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Comparar las cuentas anuales de 40 empresas cotizadas.', cambia: 'Paralelo por empresa con ficha común; el revisor exige que cada ratio salga de un dato con su fuente y fecha.', riesgo: 'Mezclar periodos o monedas: la puerta comprueba ejercicio y divisa antes de comparar.' },
      { ambito: 'Brecha salarial', caso: 'Registro retributivo por categoría y sexo.', cambia: 'Cadena de código (agrupar, calcular medias y medianas) y una sola petición para redactar; revisor de cifras y de anonimato.', riesgo: 'Grupos pequeños que identifican a personas y conclusiones causales que los datos no sostienen.' },
      { ambito: 'Operaciones', caso: 'Clasificar 5.000 incidencias de mantenimiento por causa.', cambia: 'Enrutar por tipo de máquina y paralelo por planta, con la taxonomía de causas cerrada.', riesgo: 'Categorías “otros” enormes: mide qué porcentaje cae ahí y revisa la taxonomía.' },
    ],
  };

  // ---------- Aplícalo ----------
  const COMENTADO = {
    titulo: 'Diseñar el equipo de agentes del cierre mensual',
    encargo: 'Tu jefa quiere que el cierre “lo haga la IA” y que tú solo revises.',
    planteamiento: [
      '¿Qué decisión apoya? El informe mensual para dirección: las cifras tienen que ser exactas.',
      '¿Qué no sabe Claude? Que limpiar y calcular ya son código en el proyecto (pilar 01) y que dirección no acepta una cifra sin origen.',
      '¿Cómo se verifica? Cada cifra del informe contra salidas/kpis.csv, y la plantilla contra nómina.',
      '¿Riesgos? Datos personales en el texto, una cifra inventada y un envío sin revisar.',
    ],
    partes: [
      { etiqueta: 'Contexto y objetivo', texto: 'Quiero que el cierre mensual de RR. HH. (proyecto people-analytics) funcione como un pequeño equipo de agentes: yo solo reviso el resultado final. El cálculo ya existe en src/ (cargar, limpiar, kpis).', por: 'Le dices qué existe: así no reinventa con IA lo que ya hace el código.' },
      { etiqueta: 'El patrón, justificado', texto: 'Propón el patrón más simple que funcione. Mi hipótesis: una cadena fija (el código actual) + un redactor + un revisor independiente. Si crees que hace falta un orquestador o agentes en paralelo, justifícalo con el coste.', por: 'Das tu hipótesis y le pides que la discuta. Si no, tiende a proponer más agentes de los necesarios.' },
      { etiqueta: 'Contratos entre piezas', texto: 'Para cada agente: papel, herramientas mínimas, modelo, qué recibe, qué devuelve (formato) y dónde lo escribe. El redactor solo puede usar cifras de salidas/kpis.csv; el revisor no puede editar archivos.', por: 'Lo que entra y sale de cada pieza se puede comprobar. Las herramientas mínimas son una garantía, no un detalle.' },
      { etiqueta: 'Criterios del revisor', texto: 'El revisor comprueba: cada cifra del informe existe en salidas/kpis.csv con el mismo valor y periodo; ningún grupo de menos de 5 personas; ningún nombre ni identificador. Devuelve una lista de incidencias o "sin incidencias".', por: 'Sin criterios escritos, el revisor lo aprueba todo.' },
      { etiqueta: 'Límites y entrega', texto: 'Nada se envía ni se publica: el informe queda en salidas/informe.md para mi revisión. Entrégame el diseño como una tabla y los archivos .claude/agents/*.md propuestos, sin crearlos todavía.', por: 'Lo irreversible queda en tus manos, y apruebas el diseño antes de que exista.' },
    ],
    descartado: 'Pedir “hazme agentes para el cierre” sin más: suele salir un orquestador que recalcula con IA lo que el código ya hace, sin revisor ni límites. También descarté poner un agente por KPI: los KPI se calculan en segundos con pandas y no necesitan criterio.',
    cierre: 'Fíjate en el orden: patrón → contratos → criterios de revisión → límites. Es el mismo orden para cualquier equipo de agentes.',
  };
  const AGENTE_REVISOR = `---
name: revisor-cifras
description: Revisa un informe de RR. HH. antes de que lo lea una
  persona. Úsalo siempre después de redactar un informe con cifras.
tools: Read, Grep, Glob
model: sonnet
---

Eres el revisor de cifras del equipo de People Analytics.
No puedes modificar archivos: tu trabajo es encontrar fallos.

Recibes la ruta de un informe y la de su tabla de origen.
Comprueba, una por una:
1. Cada cifra del informe existe en la tabla de origen,
   con el mismo valor, periodo y perímetro.
2. Ningún dato se refiere a un grupo de menos de 5 personas.
3. No aparece ningún nombre, DNI ni identificador de empleado.
4. Ninguna afirmación causal ("porque", "debido a") sin un dato
   que la sostenga.

Devuelve una tabla: línea | problema | cifra en el informe |
cifra en el origen. Si no hay nada: "Sin incidencias".`;
  const FICHA_DISENO = `# Diseño del equipo de agentes: [proyecto]

Fecha: [AAAA-MM-DD] · Responsable: [nombre]

## Patrón
- Elegido: [una petición / cadena / enrutar / paralelo / orquestador / con revisor]
- Por qué: [una frase]
- Descartados y por qué: [una línea por cada uno]

## Qué es código y qué es IA
| Paso | Código o IA | Entrada | Salida (archivo y formato) | Comprobación (puerta) |
|------|-------------|---------|----------------------------|-----------------------|

## Agentes
| Agente | Papel | Herramientas | Modelo | Skills | Qué NO puede hacer |
|--------|-------|--------------|--------|--------|--------------------|

## Revisor
- Criterios: [lista comprobable]
- Permisos: solo lectura

## Medición antes de lanzar
- Conjunto de referencia: [ruta] · Casos: [n] · Umbral para lanzar: [x de n]

## Coste y límites
- Agentes máximos: [n] · Coste estimado por ejecución: [€]
- Lo irreversible (enviar, publicar, borrar) lo hace: [persona]`;
  const RETO_SOLUCION = `Patrón: ENRUTAR + EN PARALELO + REVISOR, con una persona al final.

1. Código: anonimizar los CV (quitar nombre, foto, edad, sexo,
   dirección) y partir por puesto.
2. Enrutar: ¿cumple los requisitos mínimos (titulación, idioma)?
   Es una regla: código, no IA. Los dudosos → persona.
3. En paralelo, un agente por puesto con la skill
   "criterios-seleccion": ficha por candidato con cada criterio,
   la evidencia del CV y "no consta" si no aparece.
4. Revisor (solo lectura): cada valoración cita su evidencia;
   ningún criterio fuera de la skill; ningún dato protegido usado.
5. Persona de RR. HH.: decide a quién se entrevista.
   La IA ordena y justifica; no descarta a nadie.`;

  // ---------- Recámara de prompts ([[frase|id]] = vocabulario de js/datos/glosario.js) ----------
  const RECAMARA = [
    {
      id: 'patron-proponer',
      titulo: 'Proponer la arquitectura de un trabajo con IA',
      cuando: 'Antes de montar cualquier sistema de más de un paso, o cuando alguien te pida “hazlo con agentes”.',
      texto: `Quiero {{OBJETIVO}} con {{DATOS}}. Antes de construir nada, propón la arquitectura:

- El patrón más simple que funcione. Recuerda la diferencia entre un [[flujo fijo|flujo-fijo]] y un agente que decide sus pasos; elige el agente solo si los pasos no se pueden prever.
- Qué parte es código y qué parte es IA: lo que se puede contar o calcular, con código.
- Si hay varios agentes: el [[contrato|contrato]] de cada uno (qué recibe, qué devuelve y en qué formato) y una [[puerta de control|puerta]] entre pasos.
- El [[coste por tarea terminada|coste-tarea]] estimado y por qué compensa.

[[Restricciones no negociables|restriccion]]: {{DATOS PERSONALES, ENVÍOS, LÍMITES}}. Devuélvelo como una tabla y di qué patrones descartas y por qué. No crees nada todavía.`,
    },
    {
      id: 'patron-encargo',
      titulo: 'Escribir el encargo de un subagente',
      cuando: 'Cada vez que delegues un trabajo en un agente que empieza sin tu conversación.',
      texto: `Encargo para el subagente {{NOMBRE}}. Tiene que ser un [[encargo autosuficiente|encargo]]: no ve nuestra conversación.

- Objetivo: {{QUÉ CONSEGUIR}}, y cuándo está terminado.
- Alcance: solo {{CARPETA / DEPARTAMENTO / ARCHIVOS}}. No toques nada más.
- Herramientas: solo lectura{{, salvo escribir en salidas/...}} ([[mínimo privilegio|minimo-privilegio]]).
- Entrega: {{JSON con estos campos}} en {{salidas/...}}. Nada de texto libre: lo junta el código.
- Si algo no encaja, no lo inventes: márcalo como "no consta" y sigue.`,
    },
    {
      id: 'patron-revisor',
      titulo: 'Añadir un revisor independiente',
      cuando: 'Cuando el resultado lo va a leer dirección, un cliente o afecta a personas.',
      texto: `Añade al final un [[revisor independiente|revisor]]: un agente distinto del que produjo el resultado, sin permiso para editar archivos.

Criterios, todos [[comprobables|comprobable]]:
1. Cada cifra del resultado existe en {{TABLA DE ORIGEN}} con el mismo valor, periodo y perímetro.
2. Ningún grupo de menos de {{5}} personas; ningún nombre ni identificador.
3. Ninguna afirmación sin el dato que la sostiene.

Devuelve una tabla de incidencias o "sin incidencias". Lo irreversible (enviar, publicar) queda para mí: [[persona en lo irreversible|humano]].`,
    },
    {
      id: 'patron-medir',
      titulo: 'Medir antes de multiplicar',
      cuando: 'Antes de lanzar un clasificador o un agente sobre cientos o miles de elementos.',
      texto: `Antes de lanzarlo a {{TODOS LOS ELEMENTOS}}, pruébalo con el [[conjunto de referencia|referencia]] de {{datos/referencia/...}} ({{50}} casos con la respuesta correcta).

Dime: acierto (x de {{50}}), los fallos agrupados por tipo y qué cambiarías en las instrucciones o en los ejemplos para corregirlos.

[[Criterio de aceptación|aceptacion]]: no se lanza hasta superar {{45 de 50}}. Si después de dos ajustes no llega, para y explícame por qué.`,
    },
  ];

  const RETO = {
    titulo: 'Diseña el sistema de cribado de 400 candidaturas',
    nivel: 'sin ayuda',
    enunciado: 'Selección recibe 400 CV para 6 puestos de almacén y quiere “que la IA haga una primera criba”. Diseña el sistema: patrón, qué es código y qué IA, agentes con sus contratos, revisor y dónde decide una persona. Ten en cuenta que, según el Reglamento europeo de IA, los sistemas usados para seleccionar personas son de alto riesgo.',
    pistas: ['¿Qué parte de la criba es una regla (requisitos mínimos) y no necesita IA?', '¿Qué datos de un CV no debería ver nunca el sistema?', '¿Quién toma la decisión sobre cada persona?'],
    solucion: RETO_SOLUCION,
    comentarios: ['Los requisitos mínimos son una regla: código, más barato y explicable.', 'Anonimizar antes evita que el sistema use datos protegidos, aunque sea sin querer.', 'La IA ordena y justifica con evidencia; descartar o entrevistar lo decide una persona.'],
  };

  window.LECCIONES['orquestacion/patrones'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "patrones-agentes" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'Quiero que esto lo hagan agentes, como en las demos.',
        quien: 'Lo que te dirán (o pensarás) en cuanto la IA funcione en un caso.',
        texto: 'Montar agentes es fácil; montar un sistema que acierta, que cuesta lo razonable y que se puede revisar, no. La diferencia está en elegir el patrón: cuántas piezas, quién decide los pasos, qué es código y qué IA, y quién comprueba. Esta lección es la que más vas a usar como arquitecto.',
      })}

      ${enUnMinuto([
        { t: 'Lo más simple que funcione', d: 'Una petición antes que una cadena; una cadena antes que un agente. Si los pasos se conocen, los fijas tú.' },
        { t: 'Medir antes de multiplicar', d: '50 casos con respuesta conocida antes de lanzar 12 agentes: un fallo se multiplica igual que el trabajo.' },
        { t: 'Quien revisa no es quien hace', d: 'Un revisor con criterios escritos y sin permiso de escritura. Y lo irreversible, siempre a una persona.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'orquestacion/patrones',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'La encuesta de clima, bien diseñada', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">“Propón el patrón y por qué descartas los demás”</span> antes de cualquier agente.</p>
              <p><span class="text-white">Lo que se cuenta, con código.</span> La IA clasifica y redacta; no suma.</p>
              <p><span class="text-white">Una cifra de acierto antes de lanzar</span> y un revisor que no es el autor al final.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para el chat', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Qué patrón necesita?', html: `
            ${respondedor(RESPONDEDOR)}
            ${selectorProyecto(PROYECTOS)}
          ` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un equipo de agentes heredado', html: `
            ${encuentraFallos(DISENO)}
            ${sesionReal(SESION_ARREGLO)}
          ` },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Los seis patrones (consulta)', html: `
            ${esquema({
              titulo: 'la encuesta de clima: paralelo con revisor',
              nodos: [
                { quien: 'Datos', t: 'Comentarios', d: 'Exportación de la encuesta.' },
                { quien: 'Código', t: 'Anonimizar y partir', d: '12 bloques por departamento.' },
                { quien: 'Claude', t: '12 agentes', d: 'Misma skill, JSON cerrado.' },
                { quien: 'Código', t: 'Juntar y contar', d: 'Regla de 5.' },
                { quien: 'Claude', t: 'Redactor y revisor', d: 'El revisor, sin escribir.' },
                { quien: 'Tú', t: 'Revisar y enviar', d: 'Lo irreversible.' },
              ],
              nota: 'Antes de la tercera caja: medir el clasificador con 50 casos de referencia. Si no llega al umbral, no se lanza.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de un patrón mal elegido', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'El equipo del cierre', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: diseñar un equipo de agentes')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Montamos el revisor de cifras del Copiloto',
              tiempo: '35 min',
              donde: 'En people-analytics, con Claude Code. Usa datos ficticios.',
              pasos: [
                { t: 'Pide el diseño, no los agentes', detalle: 'Usa el prompt comentado de arriba. Aprueba o corrige la tabla antes de seguir.', espera: 'Una tabla con cada pieza: código o IA, entrada, salida y comprobación. Si propone recalcular KPI con IA, corrígelo.' },
                { t: 'Crea el revisor', detalle: 'Crea .claude/agents/revisor-cifras.md con la plantilla de abajo. Fíjate en tools: solo lectura.', copiar: 'Crea .claude/agents/revisor-cifras.md con el contenido que te pego. Después dime qué herramientas tiene y cuáles no.', espera: 'Confirma Read, Grep y Glob; ni Edit, ni Write, ni Bash.' },
                { t: 'Siembra un error a propósito', detalle: 'Un revisor solo se prueba si hay algo que encontrar.', copiar: 'Copia salidas/informe.md a salidas/informe_prueba.md y cambia una cifra (por ejemplo, la rotación) y añade un dato de un equipo de 3 personas. No me digas cuáles.', espera: 'Un informe de prueba con dos errores que tú no has visto.' },
                { t: 'Lanza el revisor', copiar: 'Usa el subagente revisor-cifras para revisar salidas/informe_prueba.md contra salidas/kpis.csv.', espera: 'Encuentra los dos errores y los devuelve en la tabla. Si no los encuentra, afina sus criterios.' },
                { t: 'Engánchalo al final del cierre', copiar: 'Añade al proceso del cierre un último paso: después de redactar, el revisor-cifras revisa el informe. Si hay incidencias, me las enseñas antes de dar nada por terminado. Nada se envía.', espera: 'El cierre termina con el informe y la tabla del revisor, y nada sale de salidas/.' },
                { t: 'Documenta el diseño', copiar: 'Rellena docs/arquitectura-agentes.md con la plantilla que te pego, a partir de lo que hemos montado, y haz un commit: "Revisor de cifras del Copiloto".', espera: 'El diseño por escrito en el repositorio: patrón, piezas, revisor, medición y límites.' },
              ],
            })}
            ${plantilla('Plantilla: .claude/agents/revisor-cifras.md', AGENTE_REVISOR, 'El cuerpo es su papel completo: no ve tu conversación. tools sin Edit ni Write: no puede “arreglar” lo que encuentra.')}
            ${plantilla('Plantilla: docs/arquitectura-agentes.md', FICHA_DISENO, 'Una por sistema. Es lo que enseñas a IT, a tu jefa o a un cliente antes de construir.')}
            ${hazloAhora({
              minutos: 20,
              texto: 'Elige un proceso de tu trabajo que alguien quiera “automatizar con IA” (consultas de empleados, encuesta, informe trimestral…). Pásalo por el respondedor y por el árbol, y rellena las dos primeras secciones de la plantilla de diseño: patrón y qué es código y qué IA.',
              entregable: 'una página que puedes llevar a la reunión: “esto necesita este patrón, por esto, y esto otro es código”.',
            })}
            ${retoConSolucion(RETO)}
            ${fichaEnlace('patrones-agentes', 'Patrones de agentes: cuál elegir', 'Los seis patrones, las preguntas para decidir y los síntomas de un patrón mal elegido, en una página.')}
            ${versionCliente('El diseño del equipo de agentes es lo que un cliente paga antes que el código: la tabla de piezas, el revisor y el coste por ejecución. Y auditar un sistema de agentes que “a veces da cifras raras” es un servicio por sí mismo.')}
            ${piezaInsignia('El Copiloto ya tiene equipo: el código calcula, un redactor escribe y un revisor independiente comprueba cada cifra antes de que la veas. Nada se envía sin ti.')}
            ${repaso([
              { p: '¿Qué diferencia un flujo de un agente?', r: 'En el flujo, los pasos los fijas tú; en el agente, los decide el modelo sobre la marcha. El flujo es más barato y fácil de comprobar.' },
              { p: '¿Cuándo compensa poner agentes en paralelo?', r: 'Cuando el trabajo se parte en bloques grandes e independientes y el valor paga varias veces el coste de una conversación.' },
              { p: '¿Por qué el recuento no lo hace la IA?', r: 'Contar y sumar es código: exacto, gratis y verificable. Un modelo que suma de memoria se equivoca y no deja rastro.' },
              { p: '¿Qué tres cosas necesita un buen revisor?', r: 'Ser independiente del autor, criterios escritos y comprobables, y no tener permiso para editar.' },
              { p: '¿Qué haces antes de lanzar un clasificador a 3.000 comentarios?', r: 'Medirlo con un conjunto de referencia (por ejemplo, 50 casos con la respuesta correcta) y fijar un umbral para lanzarlo.' },
              { p: 'En un sistema que criba CV, ¿quién decide?', r: 'Una persona. La IA ordena y justifica con evidencia; es un uso de alto riesgo según el Reglamento europeo de IA.' },
            ])}
          ` },
        ],
      })}

      ${fuente('patrones y costes: Anthropic, “Building effective agents” (2024) y “How we built our multi-agent research system” (2025); subagentes: code.claude.com/docs/en/sub-agents, consultados en noviembre de 2026. Las cifras de acierto de la sesión son ilustrativas.')}
    `,
  };
})();
