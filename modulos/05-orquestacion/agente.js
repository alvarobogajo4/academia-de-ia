// Pilar 05, lección "Qué es un agente: el bucle pensar → usar herramienta → mirar" (formato v4)
// Un agente actúa en un bucle: reúne contexto, actúa y verifica. Lo que lo hace fiable es poder comprobar su trabajo.
// Fuentes: code.claude.com/docs/en/how-claude-code-works; Anthropic, "Building effective agents" (ver docs/fuentes.md).

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'ag-rotacion',
    titulo: 'La rotación de octubre da un 40 %',
    situacion: 'El cierre de octubre saca una rotación del 40 %. Lo normal ronda el 1-2 % mensual. En un chat te darían posibles causas; en Claude Code, un agente puede buscarla, arreglarla y comprobarlo.',
    turnos: [
      { de: 'tu', t: 'La rotación de octubre sale 40 % y debería rondar el 1-2 % mensual. Averigua por qué antes de cambiar nada. Cómo sabrás que está bien: la plantilla media debe cuadrar con nómina (812 personas) y las bajas del mes, con People Connect (14). Los datos ficticios están en datos/ficticios/.' },
      { de: 'claude', t: '<p><b>Reúno contexto.</b> Leo src/kpis.py y la definición de rotación en CLAUDE.md. Ejecuto el cálculo por partes:</p><p>Plantilla media: 812 ✓. Bajas: <b>327</b> ✗ (deberían ser 14).</p><p>Miro las 327: 313 son <span class="font-mono text-[13px]">MOTIVO = TRASLADO</span>. En la exportación, un cambio de centro aparece como una baja y un alta. El cálculo las cuenta como bajas reales.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Este es el bucle: mirar, actuar (ejecutar por partes) y comprobar contra tus dos cifras de control. Sin ellas, podría haber “arreglado” la fórmula a ojo y entregarte un 3 % igual de falso.' },
      { de: 'tu', t: 'Propón el cambio antes de hacerlo. Y dime si hay otros motivos de baja que tampoco deberían contar.' },
      { de: 'claude', t: '<p>Propuesta: excluir <span class="font-mono text-[13px]">TRASLADO</span> y <span class="font-mono text-[13px]">CAMBIO_SOCIEDAD</span> (movimientos internos), y documentarlo en la definición de CLAUDE.md. <span class="font-mono text-[13px]">FIN_CONTRATO</span> sí cuenta según vuestra definición actual; lo señalo por si queréis revisarlo.</p>' },
      { de: 'tu', t: 'De acuerdo. Hazlo, vuelve a ejecutar el cierre y enséñame las dos cifras de control.' },
      { de: 'claude', t: '<p><b>Actúo</b>: cambio en src/kpis.py y en la definición de CLAUDE.md. <b>Verifico</b>: plantilla media 812 ✓, bajas 14 ✓, rotación de octubre <b>1,7 %</b>.</p><p>He añadido una comprobación al cierre: si las bajas no coinciden con el total de People Connect, se detiene.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Fíjate en lo que le diste: el objetivo, “antes de cambiar nada” y dos cifras que una persona puede comprobar. Lo que convierte a un modelo en un agente útil es poder verificar su propio trabajo. Y la comprobación se queda en el proceso para el mes que viene.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases que hacen que el bucle termine bien',
    intro: 'Un agente necesita saber qué conseguir, qué puede tocar y cómo comprobar que lo ha logrado.',
    frases: [
      { idea: 'Dar el criterio de terminado', frase: 'Cómo sabrás que está bien: {cifra de control que una persona puede comprobar}.', nota: 'Es lo que cierra el bucle. Sin esto, “terminado” significa “ya no se me ocurre nada más”.' },
      { idea: 'Investigar antes de actuar', frase: 'Averigua la causa antes de cambiar nada y enséñame la evidencia.', nota: 'Separa reunir contexto de actuar: decides tú con la causa delante.' },
      { idea: 'Proponer antes de cambiar', frase: 'Propón el cambio antes de hacerlo: qué archivos, qué cambia y por qué.', nota: 'El agente sigue el bucle; tú apruebas el paso que cambia cosas.' },
      { idea: 'Verificar ejecutando', frase: 'Después del cambio, vuelve a ejecutar y enséñame las cifras de control, no solo el código.', nota: '“He cambiado la fórmula” no es lo mismo que “la cifra cuadra”.' },
      { idea: 'Dejar la comprobación puesta', frase: 'Añade esta comprobación al proceso para que se pare si vuelve a pasar.', nota: 'El arreglo de hoy se convierte en una puerta para siempre.' },
      { idea: 'Poner límites al bucle', frase: 'Si después de dos intentos no cuadra, para y explícame qué has visto.', nota: 'Un agente sin límite puede seguir probando cosas cada vez más raras.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const SALIDAS = {
    chat: { t: 'Un chat basta (Claude.ai)', porque: 'Es saber o redactar: no hay que abrir archivos, ejecutar nada ni comprobar un resultado.', ojo: 'Si pegas datos de personas en el chat, aplica la política de datos de tu empresa.' },
    agente: { t: 'Un agente (Claude Code)', porque: 'Hay que mirar archivos, hacer algo y comprobar el resultado, quizá varias vueltas: es un bucle con herramientas.', ojo: 'Dale el criterio de terminado: una cifra o una prueba que puedas comprobar tú.' },
    criterio: { t: 'Un agente, pero antes define cómo se comprueba', porque: 'Es trabajo de agente, pero “que esté bien” no se puede verificar: el bucle no sabría cuándo parar.', ojo: 'Escribe una cifra de control, una prueba o una lista de condiciones antes de encargarlo.' },
    codigo: { t: 'Un script, no un agente cada vez', porque: 'Es un paso determinista que se repite: hacerlo con IA cada vez es más caro y menos fiable que un script.', ojo: 'Pide al agente que escriba el script una vez; después, se ejecuta sin IA.' },
  };
  const REGLAS = [
    ['codigo', /(cada (lunes|mes|semana|dia)|todos los (meses|lunes|dias)).*(mismo|igual|copiar|pegar|juntar|renombrar|convertir)|(juntar|unir|convertir|renombrar) .*excel/],
    ['criterio', /(que (este|quede) bien|mejora(lo|r)?|optimiza|que funcione mejor|hazlo bonito|lo que haga falta)/],
    ['agente', /(revisa|arregla|corrige|averigua|por que (sale|da)|encuentra|busca en (la carpeta|los archivos)|excel|archivos|carpeta|script|ejecuta|calcula)/],
    ['chat', /(que (es|significa|diferencia)|explica|redacta|resume|traduce|idea|correo|email|como se dice)/],
  ];
  const RESPONDEDOR = {
    id: 'ag-que-necesito',
    titulo: '¿Chat, agente o script?',
    etiqueta: 'Lo que necesitas',
    intro: 'Describe la tarea y te digo si basta un chat, si es trabajo de agente o si debería ser un script. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: averigua por qué la rotación sale un 40 % y corrígelo',
    ejemplos: ['¿Qué diferencia hay entre rotación voluntaria y total?', 'Averigua por qué la rotación sale un 40 % y corrígelo', 'Revisa los 40 Excel de ausencias y dime cuáles tienen errores', 'Mejora el informe de clima', 'Cada lunes juntar los Excel de los centros en uno', 'Redacta un correo para aplazar el comité'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? SALIDAS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Tengo esta tarea: "${texto}". ¿Es algo para resolver en una respuesta, para que lo hagas como agente (mirando archivos, actuando y comprobando) o para un script que se ejecute sin IA? Si es para ti, dime qué criterio usarías para saber que has terminado.`,
  };

  const ENCARGO_MALO = {
    id: 'ag-encargo',
    titulo: 'El encargo que dejó el agente dando vueltas',
    intro: 'Un compañero escribió esto en Claude Code y, una hora después, el agente seguía cambiando cosas. Pulsa lo que esté mal.',
    lineas: [
      { t: 'Arregla el Excel de absentismo, que está mal.', fallo: '¿Qué está mal? Sin síntoma concreto, el agente tiene que adivinar qué buscar.' },
      { t: 'Está en algún sitio de la carpeta compartida.', fallo: 'Sin ruta, empieza por buscar entre cientos de archivos: tiempo y contexto gastados antes de empezar.' },
      { t: 'Haz lo que haga falta.', fallo: 'Sin límites: puede reescribir fórmulas, borrar hojas o tocar otros archivos.' },
      { t: 'No me preguntes, que estoy en una reunión.', fallo: 'Quita el punto de aprobación justo antes de los cambios. Mejor: que investigue y proponga, y apruebas al volver.' },
      { t: 'Si alguna cifra no sale, pon una estimación razonable.', fallo: 'Le pides que invente datos. Lo correcto: marcar “no consta” y explicarlo.' },
      { t: 'Usa los datos de octubre de People Connect.' },
      { t: 'Cuando acabes, sobrescribe el original.', fallo: 'Irreversible y sin copia: el resultado va a un archivo nuevo y el original no se toca.' },
      { t: 'Avísame cuando esté bien.', fallo: '¿“Bien” según qué? Sin criterio de terminado, el bucle no sabe cuándo parar: por eso seguía dando vueltas.' },
    ],
  };

  const A_FONDO = [
    { t: 'Tres piezas: modelo, herramientas y bucle', d: 'El <span class="text-white">modelo</span> razona y decide; las <span class="text-white">herramientas</span> actúan (leer, buscar, ejecutar, editar); el <span class="text-white">bucle</span> las une: cada resultado informa la siguiente decisión. Claude Code es el entorno que aporta las herramientas y el bucle.' },
    { t: 'Reunir contexto → actuar → verificar', d: 'Así describe Anthropic el trabajo de Claude Code. No es lineal: si la verificación falla, vuelve a reunir contexto. Las tres fases se mezclan según la tarea; una pregunta puede ser solo contexto, un arreglo pasa varias veces por las tres.' },
    { t: 'Verificar es lo que lo hace fiable', d: 'Un agente que puede comprobar su trabajo (una prueba, una cifra de control, un recuento) corrige sus propios errores. Uno que no puede, entrega lo primero que parece razonable. Tu trabajo como arquitecto es darle esa comprobación.' },
    { t: 'Tú sigues dentro del bucle', d: 'Puedes interrumpir, corregir el rumbo o pedir que proponga antes de cambiar. Los permisos deciden qué hace sin preguntar (pilar 06).' },
    { t: 'Cada vuelta cuesta', d: 'Cada lectura y cada resultado entran en el contexto. Un encargo vago gasta vueltas buscando qué hacer; un encargo con ruta, síntoma y criterio va directo.' },
  ];
  const COMPARATIVA = {
    titulo: 'Chat, agente o script',
    cols: ['Qué hace', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Chat (Claude.ai)', celdas: ['Responde con texto a partir de lo que le das.', 'Explicar, redactar, resumir, pensar en voz alta.', 'Hay que abrir archivos, ejecutar o comprobar: te dará instrucciones, no el resultado.'] },
      { nombre: 'Agente (Claude Code)', celdas: ['Mira, actúa y comprueba en tu proyecto, en bucle.', 'Investigar un fallo, construir, revisar muchos archivos.', 'No sabes decir cómo se comprueba el resultado: defínelo antes.'] },
      { nombre: 'Script', celdas: ['Código que hace siempre lo mismo, sin IA.', 'Un paso determinista que se repite (juntar Excel, calcular KPI).', 'Hace falta criterio: clasificar textos, redactar, juzgar.'] },
      { nombre: 'Agente programado (API)', celdas: ['Un programa que llama a Claude sin una persona delante.', 'Un proceso nocturno o una herramienta para cien personas.', 'Todavía lo usas tú solo: Claude Code basta, y lo monta IT si llega el momento.'] },
    ],
    nota: 'Lo habitual: el agente escribe el script una vez, y el script se ejecuta cada mes sin IA.',
  };
  const ARBOL = {
    id: 'ag-arbol',
    titulo: '¿Chat, agente o script?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Basta con saber o redactar, sin tocar archivos?', si: 'chat', no: 'q2' },
      q2: { p: '¿Es un paso determinista que se repetirá igual?', ayuda: 'Juntar Excel, renombrar columnas, calcular un KPI con su fórmula.', si: 'script', no: 'q3' },
      q3: { p: '¿Puedes decir cómo se comprueba que está bien?', ayuda: 'Una cifra de control, una prueba, una lista de condiciones.', si: 'q4', no: 'definir' },
      q4: { p: '¿Tiene que funcionar sin una persona delante, o para muchas personas?', si: 'api', no: 'agente' },
    },
    resultados: {
      chat: { t: 'Chat', porque: 'No hay bucle que hacer: una buena respuesta basta.', ojo: 'Si acabas copiando y pegando su respuesta en archivos, era trabajo de agente.' },
      script: { t: 'Script (escrito una vez por el agente)', porque: 'Lo determinista se hace con código: exacto, gratis y repetible.', ojo: 'Que el agente lo escriba con su prueba; después, se ejecuta sin IA.' },
      definir: { t: 'Primero, define cómo se comprueba', porque: 'Sin criterio, el bucle no sabe cuándo parar y entregará lo primero que parezca razonable.', ojo: 'Una cifra de control que puedas mirar en People Connect o en nómina es el mejor criterio.' },
      api: { t: 'Agente programado: habla con IT', porque: 'Sin persona delante o para muchas personas hace falta un programa con la API, permisos y mantenimiento.', ojo: 'Nivel “saber elegir”: diseñas tú, lo construye y mantiene IT o un proveedor.' },
      agente: { t: 'Agente en Claude Code', porque: 'Mirar, actuar y comprobar en tu proyecto: para eso existe.', ojo: 'Encargo con ruta, síntoma, límites y criterio de terminado.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'El agente da vueltas y no termina.', causa: 'No tiene criterio de terminado.', arreglo: 'Una cifra de control o una prueba, y un límite: “si tras dos intentos no cuadra, para”.' },
    { sintoma: 'Dice que está arreglado, y no lo está.', causa: 'Comprobó que el código cambió, no que el resultado sea correcto.', arreglo: 'Pide que ejecute y enseñe las cifras de control, no el código.' },
    { sintoma: 'Me devuelve instrucciones en lugar de hacerlo.', causa: 'Estás en un chat sin acceso a tus archivos.', arreglo: 'Es trabajo de agente: Claude Code, en la carpeta del proyecto.' },
    { sintoma: 'Ha cambiado cosas que no le pedí.', causa: 'Encargo sin límites (“haz lo que haga falta”).', arreglo: 'Alcance explícito y “propón antes de cambiar”. Y permisos (pilar 06).' },
  ];
  const AMBITOS = {
    intro: 'El bucle es el mismo; cambia qué cifra de control cierra el trabajo.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'El backtest del TFM da una rentabilidad imposible.', cambia: 'El criterio: ninguna fecha de prueba anterior a las de entrenamiento y una rentabilidad comparable con el índice.', riesgo: 'Que “arregle” el resultado ajustando parámetros hasta que parezca razonable.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'El índice de precios de un país no coincide con Eurostat.', cambia: 'La cifra de control es la web de Eurostat para un país y un trimestre concretos.', riesgo: 'Comparar con una tabla de otra base (año base distinto).' },
    ],
  };
  const COMENTADO = {
    titulo: 'Encargar una investigación a un agente',
    encargo: 'El absentismo de Logística se ha duplicado en un mes y te preguntan si es real.',
    planteamiento: [
      '¿Qué decisión apoya? Si hay un problema real en Logística o un error de datos.',
      '¿Qué no sabe Claude? Dónde están los datos, qué es “normal” y cómo se comprueba.',
      '¿Cómo se verifica? Días de baja de Logística contra el informe de incapacidades del mes.',
      '¿Riesgos? Que “corrija” cifras que eran reales, o que muestre a personas concretas.',
    ],
    partes: [
      { etiqueta: 'Síntoma y dónde', texto: 'El absentismo de Logística en octubre sale 9,8 % y en septiembre fue 4,6 %. Los datos ficticios están en datos/ficticios/ y el cálculo en src/kpis.py.', por: 'Síntoma con cifras y ruta: no gasta vueltas buscando.' },
      { etiqueta: 'Investigar antes de actuar', texto: 'Averigua si el salto es real o un error de datos o de cálculo, antes de cambiar nada. Enséñame la evidencia.', por: 'Separa contexto de acción: la conclusión puede ser “es real”.' },
      { etiqueta: 'Criterio de terminado', texto: 'Cómo sabrás que has terminado: los días de baja de Logística coinciden con el informe de incapacidades (datos/ficticios/it_octubre.csv), o sabes explicar por qué no.', por: 'Cierra el bucle con algo que tú puedes comprobar.' },
      { etiqueta: 'Límites', texto: 'Solo agregados por departamento: ningún nombre. Si hay que cambiar el cálculo, propónmelo antes. Si tras dos intentos no lo explicas, para y cuéntame qué has visto.', por: 'Datos personales protegidos, aprobación antes de cambiar y un límite al bucle.' },
    ],
    descartado: '“¿Por qué ha subido el absentismo en Logística?” a secas: sin datos ni criterio, la respuesta son hipótesis genéricas (gripe, verano, carga de trabajo) que no puedes llevar a ninguna reunión.',
    cierre: 'Síntoma, dónde, investigar antes, criterio de terminado y límites: el esqueleto de cualquier encargo a un agente.',
  };
  const PLANTILLA = `Síntoma: [qué ves, con cifras].
Dónde: [rutas de datos y código].
Primero: averigua la causa antes de cambiar nada y enséñame la evidencia.
Terminado cuando: [cifra de control o prueba que yo pueda comprobar].
Límites: [qué no tocar, datos personales, "propón antes de cambiar"].
Si tras [2] intentos no lo consigues: para y cuéntame qué has visto.`;

  const RECAMARA = [
    {
      id: 'agente-investigar',
      titulo: 'Encargar una investigación con su criterio de terminado',
      cuando: 'Una cifra que no cuadra, un proceso que falla, algo que “está raro”.',
      texto: `{{SÍNTOMA CON CIFRAS}}. Datos en {{RUTA}}, cálculo en {{RUTA}}.

Haz un [[inventario antes de actuar|inventario]]: averigua la causa antes de cambiar nada y enséñame la evidencia.

[[Criterio de terminado|terminado]]: {{CIFRA DE CONTROL}} coincide con {{FUENTE EXTERNA}}, o sabes explicar por qué no.

Si hay que cambiar algo, propónlo antes. Si tras dos intentos no lo explicas, para y cuéntame qué has visto.`,
    },
    {
      id: 'agente-verificar',
      titulo: 'Exigir verificación, no solo cambios',
      cuando: 'Después de cualquier arreglo, antes de darlo por bueno.',
      texto: `Vuelve a ejecutar el proceso completo y enséñame las [[cifras de control|control]] ({{CUÁLES}}), no el código.

Después, deja esa comprobación dentro del proceso como una [[puerta de control|puerta]]: si vuelve a no cuadrar, que se pare con un mensaje claro.`,
    },
    {
      id: 'agente-script',
      titulo: 'Convertir un trabajo repetido en un script',
      cuando: 'Le pides lo mismo a Claude cada semana o cada mes.',
      texto: `Esto lo hacemos cada {{PERIODO}}: {{TAREA}}. Escríbelo como un script en src/ para que se ejecute sin IA: es un paso determinista.

Incluye una prueba con los datos ficticios y una [[cifra de control|control]] al final. [[Criterio de aceptación|aceptacion]]: el script da el mismo resultado que el último que hicimos a mano.`,
    },
  ];

  window.LECCIONES['orquestacion/agente'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "chat-agente-script" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'Le pedí al chat que arreglara el Excel de absentismo y me devolvió instrucciones. Yo quería que lo arreglara.',
        quien: 'Lo que le pasa a casi todo el mundo la primera semana.',
        texto: 'Un chat responde con texto. Un agente actúa: abre el archivo, encuentra el error, lo corrige y comprueba que la cifra cuadra; si no cuadra, vuelve a empezar. Esa diferencia es la base de todo el pilar. Y lo que separa un agente útil de uno que da vueltas es algo que pones tú: cómo se comprueba que ha terminado.',
      })}

      ${enUnMinuto([
        { t: 'Mirar, actuar, comprobar', d: 'Un agente es un modelo con herramientas en un bucle: reúne contexto, actúa y verifica, y repite si no cuadra.' },
        { t: 'El criterio lo pones tú', d: 'Una cifra de control que puedas comprobar (nómina, People Connect) cierra el bucle.' },
        { t: 'Lo repetido, a script', d: 'Si es determinista y se repite, el agente lo escribe una vez y después se ejecuta sin IA.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'orquestacion/agente',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Una rotación del 40 %', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">Dos cifras de control</span> convirtieron “arréglalo” en un trabajo que se puede dar por terminado.</p>
              <p><span class="text-white">“Antes de cambiar nada”</span> separó investigar de actuar.</p>
              <p><span class="text-white">La comprobación se quedó en el proceso</span>: el mes que viene, se para solo.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para el chat', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Chat, agente o script?', html: respondedor(RESPONDEDOR) },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un encargo que no termina', html: encuentraFallos(ENCARGO_MALO) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'El bucle por dentro (consulta)', html: `
            ${esquema({
              titulo: 'el bucle de un agente',
              nodos: [
                { quien: 'Tú', t: 'Encargo', d: 'Síntoma, dónde, criterio y límites.' },
                { quien: 'Claude', t: 'Reunir contexto', d: 'Lee, busca, ejecuta por partes.' },
                { quien: 'Claude', t: 'Actuar', d: 'Propone y cambia.' },
                { quien: 'Código', t: 'Verificar', d: 'Ejecuta y compara con la cifra de control.' },
                { quien: 'Tú', t: 'Aprobar', d: 'Con la evidencia delante.' },
              ],
              nota: 'Si la verificación falla, vuelve a reunir contexto. Sin cifra de control, no hay forma de saber que ha fallado.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de un agente mal encargado', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu primer encargo de agente', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: encargar una investigación')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Observamos el bucle en tu proyecto',
              tiempo: '20 min',
              donde: 'En people-analytics, con Claude Code y datos ficticios.',
              pasos: [
                { t: 'Siembra un fallo', copiar: 'En una copia de datos/ficticios/plantilla.csv, añade 20 registros de traslado entre centros marcados como baja. No me digas cuáles.', espera: 'Un archivo de prueba con un error que no conoces.' },
                { t: 'Encarga la investigación', detalle: 'Usa la plantilla de abajo con tu cifra de control: las bajas reales del mes.', espera: 'Claude lee, ejecuta por partes y encuentra los traslados.' },
                { t: 'Observa las tres fases', detalle: 'Mientras trabaja, identifica cuándo reúne contexto, cuándo actúa y cuándo verifica.', espera: 'Puedes señalar al menos una vuelta: verifica, no cuadra y vuelve a mirar.' },
                { t: 'Deja la puerta puesta', copiar: 'Añade al cierre una comprobación: si las bajas no coinciden con el total de la exportación, que se pare con un mensaje claro. Haz commit.', espera: 'El cierre falla con el mensaje si siembras el error otra vez.' },
              ],
            })}
            ${plantilla('Plantilla: encargo para un agente', PLANTILLA, 'Seis líneas. La cuarta es la que más se olvida y la que más importa.')}
            ${hazloAhora({
              minutos: 10,
              texto: 'Piensa en la última cifra de tu trabajo que alguien puso en duda. Escribe cuál sería su cifra de control: ¿con qué fuente externa la contrastarías?',
              entregable: 'tu primer criterio de terminado, listo para el próximo encargo.',
            })}
            ${retoConSolucion({
              titulo: 'Escribe el encargo para la brecha salarial que no cuadra',
              nivel: 'sin ayuda',
              enunciado: 'El registro retributivo da una brecha del 31 % en Oficinas y el año pasado fue del 12 %. Escribe el encargo completo para Claude Code.',
              pistas: ['¿Qué cifra externa te diría que el cálculo es correcto?', '¿Qué no puede aparecer nunca en la respuesta?', '¿Qué hace si no lo explica?'],
              solucion: `Síntoma: la brecha de Oficinas sale 31 % (12 % el año pasado).
Dónde: datos/ficticios/retribucion_2026.csv y src/brecha.py.
Primero: averigua si es real o un error de datos o de cálculo,
antes de cambiar nada, y enséñame la evidencia.
Terminado cuando: la masa salarial total de Oficinas coincide
con nómina (datos/ficticios/nomina_resumen.csv), o sabes explicar
por qué no.
Límites: solo agregados por categoría y sexo, ningún grupo de
menos de 5 personas y ningún nombre. Propón antes de cambiar.
Si tras dos intentos no lo explicas: para y cuéntame qué has visto.`,
              comentarios: ['La masa salarial contra nómina es una cifra que cualquiera puede comprobar.', 'Grupos de menos de 5 identifican a personas, y aquí hablamos de salarios.', 'La conclusión puede ser “es real”: por eso investigar va antes que cambiar.'],
            })}
            ${fichaEnlace('chat-agente-script', 'Chat, agente o script', 'Qué usar en cada caso, las preguntas para decidir y los síntomas de un agente mal encargado.')}
            ${versionCliente('Con un cliente, cada encargo a un agente lleva su criterio de terminado por escrito, y cada entrega, la evidencia de que se cumple. “He revisado el cálculo” no vale; “las bajas coinciden con vuestro sistema: 14 de 14” sí.')}
            ${piezaInsignia('El Copiloto ya no solo calcula: cuando una cifra no cuadra, el agente investiga contra tus cifras de control y deja la comprobación puesta para el mes siguiente.')}
            ${repaso([
              { p: '¿Cuáles son las tres fases del bucle de un agente?', r: 'Reunir contexto, actuar y verificar; si la verificación falla, vuelve a empezar.' },
              { p: '¿Qué es un criterio de terminado y por qué importa?', r: 'Cómo se comprueba que el trabajo está bien (una cifra de control, una prueba). Sin él, el agente no sabe cuándo parar.' },
              { p: '¿Cuándo es mejor un script que un agente?', r: 'Cuando el paso es determinista y se repite: el agente lo escribe una vez y después se ejecuta sin IA.' },
              { p: '¿Por qué “investiga antes de cambiar nada”?', r: 'Para separar contexto de acción: decides con la causa delante, y la conclusión puede ser que la cifra era real.' },
            ])}
          ` },
        ],
      })}

      ${fuente('el bucle de agente: documentación oficial de Claude Code (code.claude.com/docs/en/how-claude-code-works) y Anthropic, “Building effective agents”, consultados en noviembre de 2026. Las cifras de la sesión son ilustrativas.')}
    `,
  };
})();
