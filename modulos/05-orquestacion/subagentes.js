// Pilar 05, lección "Subagentes y contexto aislado" (formato v4)
// Delegar lo que llenaría tu conversación en un agente con su propia mesa, que devuelve solo la conclusión.
// Fuente: code.claude.com/docs/en/sub-agents (ver docs/fuentes.md).

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'sub-centros',
    titulo: '38 Excel de ausencias, una conversación limpia',
    situacion: 'Cada centro manda su Excel de ausencias con formatos distintos. Necesitas saber cuáles tienen problemas antes del cierre, pero no quieres que 38 archivos llenen la conversación en la que estás preparando el informe.',
    turnos: [
      { de: 'tu', t: 'Usa un subagente para revisar los 38 Excel de datos/ficticios/ausencias_centros/. Encargo: para cada archivo, comprueba que tiene las columnas CENTRO, EMPLEADO_ID, FECHA_INICIO, FECHA_FIN y TIPO, que no hay fechas de fin anteriores a las de inicio y que no hay filas duplicadas. Devuélveme solo una tabla: archivo | problema | filas afectadas. Si un archivo está bien, no lo incluyas. No modifiques nada.' },
      { de: 'claude', t: '<p>Lanzo un subagente de revisión con ese encargo, en segundo plano. Mientras tanto, puedo seguir con el informe.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'El encargo es autosuficiente: dónde, qué comprobar, qué devolver y qué no hacer. El subagente no ve vuestra conversación; con esto no le hace falta.' },
      { de: 'claude', t: '<p>El subagente ha terminado. 5 de 38 archivos con problemas:</p><p>Tarragona: falta la columna TIPO · Sevilla: 12 fechas de fin anteriores al inicio · Lyon: columnas en francés (CENTRE, DATE_DEBUT…) · Oporto y Milán: 4 y 9 filas duplicadas.</p><p>Ha leído unos 41.000 tokens en su propio contexto; a esta conversación solo ha llegado la tabla.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Esta es la ventaja: la lectura pesada ocurrió en otra mesa. Tu conversación sigue limpia para el informe, y la tabla es lo único que necesitabas.' },
      { de: 'tu', t: 'Esto lo voy a pedir cada mes. Conviértelo en un subagente del proyecto: .claude/agents/revisor-ausencias.md, solo lectura, con el modelo más rápido que valga para esto y el formato de tabla fijo.' },
      { de: 'claude', t: '<p>Propuesta de <span class="font-mono text-[13px]">.claude/agents/revisor-ausencias.md</span>: <span class="font-mono text-[13px]">tools: Read, Grep, Glob</span>, <span class="font-mono text-[13px]">model: haiku</span>, las cinco columnas y las tres comprobaciones en el cuerpo, y la tabla como única salida. ¿Lo creo?</p>' },
      { de: 'mentor', tipo: 'bien', t: 'De un encargo puntual a una pieza del proyecto: el mes que viene basta con “usa el revisor-ausencias”. Y con herramientas de solo lectura no puede “arreglar” un Excel por su cuenta.' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para delegar bien',
    intro: 'Un subagente empieza de cero: todo lo que necesita tiene que ir en el encargo.',
    frases: [
      { idea: 'Delegar una lectura pesada', frase: 'Usa un subagente para {revisar / buscar en} {ruta}. Devuélveme solo {tabla / lista} con {campos}. No modifiques nada.', nota: 'Lo que lee se queda en su contexto; a ti te llega la conclusión.' },
      { idea: 'Invocar uno del proyecto', frase: 'Usa el subagente {nombre} para {tarea}.', nota: 'También con @ y su nombre. Claude lo elige solo si su descripción encaja con la tarea.' },
      { idea: 'Varios en paralelo', frase: 'Lanza tres subagentes en paralelo: uno para {módulo A}, otro para {B} y otro para {C}. Cada uno devuelve {formato}.', nota: 'Investigaciones independientes: cada uno en su mesa.' },
      { idea: 'Esperar el resultado', frase: 'Lanza el subagente y espera su informe antes de seguir.', nota: 'Por defecto trabajan en segundo plano y puedes seguir con otra cosa.' },
      { idea: 'Convertirlo en pieza del proyecto', frase: 'Esto lo pediré cada mes: conviértelo en un subagente en .claude/agents/{nombre}.md, con solo las herramientas que necesita.', nota: 'Encargo repetido → archivo del proyecto, versionado con git.' },
      { idea: 'Continuar uno que ya trabajó', frase: 'Pídele al subagente {nombre} que revise también {lo nuevo}.', nota: 'Un subagente se puede retomar con todo lo que ya había visto.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const SALIDAS = {
    principal: { t: 'En tu conversación', porque: 'Hay ida y vuelta, compartís contexto o es rápido: un subagente empezaría de cero y añadiría espera.', ojo: 'Si la conversación se llena de salida que no vas a volver a mirar, entonces delega.' },
    subagente: { t: 'Un subagente', porque: 'Mucha lectura o salida que no necesitas ver: que la haga en su propio contexto y te traiga solo la conclusión.', ojo: 'Encargo autosuficiente y formato de salida definido: solo te llega su respuesta final.' },
    varios: { t: 'Varios subagentes en paralelo', porque: 'Son investigaciones independientes: cada una en su mesa, a la vez, y recibes un resumen de cada una.', ojo: 'Límites claros entre ellos para que no repitan trabajo, y salidas con el mismo formato.' },
    lectura: { t: 'Un subagente de solo lectura', porque: 'Necesitas una garantía de que no cambiará nada: un subagente puede tener solo herramientas de lectura, algo que tu conversación no te garantiza.', ojo: 'tools: Read, Grep, Glob. Sin Edit, Write ni Bash.' },
    archivo: { t: 'Un subagente del proyecto (.claude/agents/)', porque: 'Es un encargo que repetirás: guardado como archivo, se invoca por su nombre y viaja con el proyecto.', ojo: 'La descripción decide cuándo lo usa Claude: di qué hace y cuándo usarlo.' },
  };
  const REGLAS = [
    ['archivo', /(cada (mes|semana|lunes|cierre)|siempre que|lo repito|todos los meses|cada vez que)/],
    ['lectura', /(sin (tocar|cambiar|modificar)|que no (toque|cambie|modifique)|solo (leer|revisar)|auditar|revisor|seguridad)/],
    ['varios', /(a la vez|en paralelo|tres|varios (modulos|temas|paises)|cada (pais|modulo|sede) por separado)/],
    ['subagente', /(\d{2,} (archivos|excel|documentos|informes|pdf)|todos los (archivos|excel|documentos)|carpeta|buscar en|en que archivos|logs|leer mucho)/],
    ['principal', /(ajustar|cambiar el (color|titulo|formato)|ir probando|juntos|rapido|un cambio|iterar|poco a poco)/],
  ];
  const RESPONDEDOR = {
    id: 'sub-delegar',
    titulo: '¿Lo delego en un subagente?',
    etiqueta: 'Dónde hacerlo',
    intro: 'Describe la tarea y te digo si va en tu conversación, en un subagente, en varios o en uno guardado en el proyecto. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: revisar los 38 Excel de ausencias de los centros',
    ejemplos: ['Revisar los 38 Excel de ausencias de los centros', 'Ajustar el formato del informe con Claude, cambio a cambio', 'Revisar la seguridad del código sin que pueda tocar nada', 'Investigar a la vez nóminas, formación y selección', 'Revisar las ausencias cada mes antes del cierre'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? SALIDAS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Quiero hacer esto: "${texto}". ¿Lo hago en esta conversación o lo delegas en un subagente? Ten en cuenta cuánta lectura implica, si necesito ver el detalle o solo la conclusión y si debe tener restringidas las herramientas.`,
  };

  const AGENTE_MALO = {
    id: 'sub-archivo',
    titulo: 'El subagente que nunca se usa (y cuando se usa, falla)',
    intro: 'Archivo .claude/agents/ayudante.md de un proyecto heredado. Pulsa cada línea con un problema.',
    lineas: [
      { t: '---' },
      { t: 'name: ayudante', fallo: 'Nombre genérico: no dice qué hace. Mejor revisor-ausencias, clasificador-comentarios…' },
      { t: 'description: Ayuda con cosas de datos.', fallo: 'Claude decide cuándo delegar leyendo la descripción. Esta no dice qué hace ni cuándo usarlo, así que casi nunca lo elige.' },
      { t: 'tools: (vacío: todas)', fallo: 'Sin lista, tiene todas las herramientas. Un revisor solo necesita leer.' },
      { t: 'model: opus', fallo: 'Para comprobar columnas y fechas, un modelo rápido suele bastar. Se elige por tarea.' },
      { t: '---' },
      { t: 'Haz lo mismo que te expliqué en la conversación de ayer.', fallo: 'No ve ninguna conversación: ni la de ayer ni la de hoy. El cuerpo es todo lo que sabe.' },
      { t: 'Revisa los archivos de ausencias.', fallo: '¿Dónde? Sin ruta, empieza buscando.' },
      { t: 'Comprueba que las fechas son correctas.' },
      { t: 'Cuéntame lo que encuentres.', fallo: 'Sin formato de salida: cada vez devolverá un texto distinto, y es lo único que llega a tu conversación.' },
      { t: 'Si ves algo mal, corrígelo directamente.', fallo: 'Un revisor que corrige esconde los problemas en lugar de enseñarlos. Y no puede saber si “mal” es un error o un caso real.' },
    ],
  };

  const A_FONDO = [
    { t: 'Una mesa aparte', d: 'Un subagente trabaja en su propia ventana de contexto, con su propio papel (el cuerpo de su archivo), sus herramientas y sus permisos. Lo que lee se queda allí: a tu conversación solo llega su respuesta final.' },
    { t: 'Qué recibe y qué no', d: 'Recibe su papel, el encargo que le escribe Claude, el entorno de trabajo y las reglas del proyecto (CLAUDE.md, salvo Explore y Plan, que arrancan sin ellas). No recibe tu conversación, ni los archivos que ya se leyeron, ni las skills que usaste.' },
    { t: 'De serie y propios', d: 'Claude Code trae subagentes de serie (Explore para buscar en solo lectura, Plan para investigar en modo plan, general-purpose para tareas de varios pasos). Los tuyos van en <span class="font-mono text-[13px]">.claude/agents/</span> (proyecto) o <span class="font-mono text-[13px]">~/.claude/agents/</span> (todos tus proyectos), como Markdown con cabecera.' },
    { t: 'La cabecera manda', d: '<span class="font-mono text-[13px]">name</span> y <span class="font-mono text-[13px]">description</span> son obligatorios; <span class="font-mono text-[13px]">tools</span> limita sus herramientas, <span class="font-mono text-[13px]">model</span> elige el modelo, <span class="font-mono text-[13px]">skills</span> le precarga skills e <span class="font-mono text-[13px]">isolation: worktree</span> lo aísla en una copia del proyecto.' },
    { t: 'En segundo plano, por defecto', d: 'Cuando Claude lanza un subagente, por defecto trabaja en segundo plano y puedes seguir. Pueden ir varios a la vez, y un subagente puede lanzar otros (hasta tres niveles).' },
    { t: 'Cuándo no', d: 'La documentación oficial lo dice claro: si hay mucho ida y vuelta, si las fases comparten mucho contexto, si es un cambio rápido o si la espera importa, mejor en tu conversación. Un subagente arranca de cero y tarda en reunir contexto.' },
  ];
  const COMPARATIVA = {
    titulo: 'Dónde hacer el trabajo',
    cols: ['Qué es', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Tu conversación', celdas: ['Tú y Claude, con todo el contexto compartido.', 'Ida y vuelta, cambios rápidos, fases que comparten contexto.', 'Una tarea lateral va a llenarla de salida que no volverás a mirar.'] },
      { nombre: 'Subagente puntual', celdas: ['Claude delega un encargo y recibe la conclusión.', 'Mucha lectura de la que solo quieres el resultado.', 'Necesitas ver y discutir el detalle.'] },
      { nombre: 'Subagente del proyecto', celdas: ['Un archivo en .claude/agents/ con papel, herramientas y modelo.', 'El encargo se repite o necesita herramientas restringidas.', 'Lo usarás una vez: basta con delegarlo en el momento.'] },
      { nombre: 'Varios en paralelo', celdas: ['Varios subagentes a la vez, cada uno con su parte.', 'Investigaciones independientes.', 'Dependen unos de otros: hazlo en cadena.'] },
    ],
    nota: 'La regla corta: si el detalle no lo vas a volver a mirar, que lo lea otro.',
  };
  const ARBOL = {
    id: 'sub-arbol',
    titulo: '¿Dónde hago este trabajo?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Necesitas ver y discutir el detalle, o ir ajustando con Claude?', si: 'principal', no: 'q2' },
      q2: { p: '¿Debe tener garantizado que no cambiará nada?', si: 'lectura', no: 'q3' },
      q3: { p: '¿Se divide en partes independientes?', si: 'varios', no: 'q4' },
      q4: { p: '¿Va a leer mucho o producir mucha salida que no necesitas?', ayuda: 'Decenas de archivos, registros, búsquedas por todo el proyecto.', si: 'q5', no: 'principal-rapido' },
      q5: { p: '¿Lo vas a repetir?', si: 'archivo', no: 'subagente' },
    },
    resultados: {
      principal: { t: 'En tu conversación', porque: 'El contexto compartido es una ventaja cuando hay ida y vuelta.', ojo: 'Si se llena, /compact o /clear entre tareas (pilar 02).' },
      lectura: { t: 'Subagente de solo lectura', porque: 'tools sin Edit, Write ni Bash es una garantía que tu conversación no da.', ojo: 'Guárdalo como archivo del proyecto: la restricción viaja con él.' },
      varios: { t: 'Varios subagentes en paralelo', porque: 'Partes independientes, cada una en su mesa.', ojo: 'Mismo formato de salida y alcances que no se solapen.' },
      'principal-rapido': { t: 'En tu conversación', porque: 'Tarea corta y ligera: un subagente solo añadiría espera.', ojo: 'Delegar no es gratis: arranca de cero.' },
      archivo: { t: 'Subagente guardado en el proyecto', porque: 'Encargo repetido: se invoca por su nombre, con su papel y herramientas fijos.', ojo: 'Descripción con qué hace y cuándo usarlo.' },
      subagente: { t: 'Subagente puntual', porque: 'Lectura pesada una vez: que te traiga la conclusión.', ojo: 'Encargo autosuficiente y formato de salida.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Claude olvida criterios del principio después de leer muchos archivos.', causa: 'La lectura pesada llenó el contexto de tu conversación.', arreglo: 'Delega esas lecturas en subagentes que devuelvan solo la conclusión.' },
    { sintoma: 'El subagente hace algo distinto de lo que esperaba.', causa: 'El encargo daba por supuesto lo hablado en la conversación.', arreglo: 'Encargo autosuficiente: dónde, qué, qué devolver y qué no hacer.' },
    { sintoma: 'Mi subagente del proyecto no se usa nunca.', causa: 'La descripción no dice qué hace ni cuándo usarlo.', arreglo: 'Reescribe la descripción, o invócalo por su nombre.' },
    { sintoma: 'Todo va más lento desde que delego.', causa: 'Se delegan tareas cortas que necesitaban el contexto de la conversación.', arreglo: 'Delega solo lo pesado y autocontenido.' },
  ];
  const AMBITOS = {
    intro: 'La técnica es la misma: lo pesado se lee en otra mesa y vuelve resumido.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Leer 40 informes anuales para extraer cinco ratios.', cambia: 'Subagentes en paralelo por empresa con una ficha fija de salida.', riesgo: 'Ejercicios fiscales distintos: la ficha incluye el periodo de cada dato.' },
      { ambito: 'Operaciones', caso: 'Buscar en 6 meses de registros de errores de una aplicación interna.', cambia: 'Un subagente de solo lectura devuelve los 10 errores más frecuentes con su recuento.', riesgo: 'Registros con datos personales: que devuelva patrones, no líneas completas.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Escribir el encargo de un subagente',
    encargo: 'Antes del cierre, alguien tiene que mirar si los centros han mandado bien sus Excel.',
    planteamiento: [
      '¿Qué necesito? Saber qué archivos fallan, no ver los 38.',
      '¿Qué no sabe el subagente? Nada: empieza de cero.',
      '¿Cómo se verifica? Comprobaciones concretas por archivo.',
      '¿Riesgos? Que “corrija” datos, o que devuelva nombres de empleados.',
    ],
    partes: [
      { etiqueta: 'Dónde', texto: 'Revisa los Excel de datos/ficticios/ausencias_centros/.', por: 'Sin ruta, empieza buscando.' },
      { etiqueta: 'Qué comprobar', texto: 'Para cada archivo: que tiene las columnas CENTRO, EMPLEADO_ID, FECHA_INICIO, FECHA_FIN y TIPO; que ninguna FECHA_FIN es anterior a FECHA_INICIO; y que no hay filas duplicadas.', por: 'Comprobaciones que se pueden verificar, no “mira si está bien”.' },
      { etiqueta: 'Qué devolver', texto: 'Devuelve solo una tabla: archivo | problema | filas afectadas. Si un archivo está bien, no lo incluyas.', por: 'Es lo único que llega a tu conversación: que sea exactamente lo que necesitas.' },
      { etiqueta: 'Qué no hacer', texto: 'No modifiques ningún archivo y no incluyas identificadores de empleados en la respuesta.', por: 'Revisa, no corrige; y la tabla puede acabar en un correo.' },
    ],
    descartado: '“Revisa los Excel de ausencias como hablamos”: el subagente no sabe qué hablasteis. Tampoco pegar los 38 archivos en tu conversación: el informe que estás preparando se quedaría sin espacio.',
    cierre: 'Dónde, qué comprobar, qué devolver y qué no hacer: si un compañero nuevo lo entendería sin preguntarte, el subagente también.',
  };
  const AGENTE_BUENO = `---
name: revisor-ausencias
description: Revisa los Excel de ausencias que mandan los centros
  antes del cierre mensual. Úsalo cuando haya que comprobar
  columnas, fechas o duplicados en datos/*/ausencias_centros/.
tools: Read, Grep, Glob
model: haiku
---

Revisas los Excel de ausencias de los centros. No modificas nada.

Para cada archivo de la carpeta que te indiquen, comprueba:
1. Columnas: CENTRO, EMPLEADO_ID, FECHA_INICIO, FECHA_FIN, TIPO.
2. Ninguna FECHA_FIN anterior a FECHA_INICIO.
3. Ninguna fila duplicada.

Devuelve solo una tabla: archivo | problema | filas afectadas.
Si un archivo está bien, no lo incluyas. Si todos están bien:
"Sin incidencias". Nunca incluyas EMPLEADO_ID ni nombres.`;

  const RECAMARA = [
    {
      id: 'sub-delegar',
      titulo: 'Delegar una lectura pesada',
      cuando: 'Algo va a llenar tu conversación de archivos, registros o búsquedas que no volverás a mirar.',
      texto: `Usa un subagente para {{TAREA}} en {{RUTA}}. Trabaja en [[contexto aislado|contexto-aislado]]: a esta conversación solo debe llegar la conclusión.

Es un [[encargo autosuficiente|encargo]]: comprueba {{CRITERIOS CONCRETOS}}. Devuelve solo {{TABLA / LISTA}} con {{CAMPOS}}.

No modifiques nada. [[Minimización de datos|minimizacion]]: ningún identificador de persona en la respuesta.`,
    },
    {
      id: 'sub-crear',
      titulo: 'Convertir un encargo repetido en subagente del proyecto',
      cuando: 'Has pedido lo mismo dos o tres veces.',
      texto: `Esto lo pediré cada {{PERIODO}}. Conviértelo en un subagente en .claude/agents/{{nombre-que-diga-que-hace}}.md:

- description: qué hace y cuándo usarlo, para que lo elijas sin que te lo diga.
- tools: solo las que necesita ([[mínimo privilegio|minimo-privilegio]]).
- model: el más rápido que valga para esta tarea; dime por qué.
- Cuerpo: papel, comprobaciones, formato de salida fijo y qué no hacer nunca. No verá ninguna conversación.

Enséñamelo antes de crearlo.`,
    },
    {
      id: 'sub-auditar',
      titulo: 'Auditar los subagentes de un proyecto',
      cuando: 'Heredas un proyecto con .claude/agents/ o tus agentes “a veces” no se usan.',
      texto: `Revisa todos los archivos de .claude/agents/. Para cada uno, una fila: nombre | ¿la descripción dice qué hace y cuándo? | herramientas que tiene y las que necesita ([[mínimo privilegio|minimo-privilegio]]) | ¿el cuerpo es un [[encargo autosuficiente|encargo]] o da por supuesta una conversación? | ¿formato de salida definido?

Propón los cambios en una tabla. No cambies nada todavía.`,
    },
  ];

  window.LECCIONES['orquestacion/subagentes'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "subagentes" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'Después de revisar 40 archivos en la misma conversación, Claude empezó a olvidar los criterios que le di al principio.',
        quien: 'Lo que pasa cuando todo ocurre en la misma mesa.',
        texto: 'Cada archivo que Claude lee ocupa sitio en su contexto. Un subagente es un ayudante con su propia mesa: lee lo que haga falta allí y te trae solo la conclusión. Tu conversación sigue limpia para lo importante. A cambio, empieza de cero: el encargo tiene que bastarle.',
      })}

      ${enUnMinuto([
        { t: 'Su mesa, no la tuya', d: 'Lo que lee el subagente se queda en su contexto; a ti te llega su respuesta final.' },
        { t: 'Empieza de cero', d: 'No ve tu conversación: dónde, qué comprobar, qué devolver y qué no hacer, por escrito.' },
        { t: 'Lo repetido, a archivo', d: '.claude/agents/ con descripción clara, herramientas mínimas y el modelo justo.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'orquestacion/subagentes',
        items: [
          { id: 'mira', t: 'Míralo', sub: '38 Excel sin llenar la conversación', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">El encargo autosuficiente</span> es lo que hace que funcione: el subagente no sabe nada más.</p>
              <p><span class="text-white">La salida, definida por ti</span>: es lo único que vuelve.</p>
              <p><span class="text-white">Lo que se repite, a .claude/agents/</span>, con solo lectura.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para delegar', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Lo delego?', html: respondedor(RESPONDEDOR) },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un subagente que no sirve', html: encuentraFallos(AGENTE_MALO) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Contexto aislado (consulta)', html: `
            ${esquema({
              titulo: 'delegar una lectura pesada',
              nodos: [
                { quien: 'Tú', t: 'Conversación', d: 'Preparando el informe.' },
                { quien: 'Claude', t: 'Encargo', d: 'Autosuficiente, con formato.' },
                { quien: 'Claude', t: 'Subagente', d: 'Lee 38 archivos en su mesa.' },
                { quien: 'Datos', t: 'Tabla', d: 'Lo único que vuelve.' },
                { quien: 'Tú', t: 'Sigues', d: 'Con el contexto limpio.' },
              ],
              nota: 'Los 41.000 tokens de lectura no entran nunca en tu conversación.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de delegar mal (o no delegar)', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu primer subagente', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: el encargo de un subagente')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Creamos el revisor de ausencias del Copiloto',
              tiempo: '20 min',
              donde: 'En people-analytics, con Claude Code y datos ficticios.',
              pasos: [
                { t: 'Prepara datos de prueba', copiar: 'Crea en datos/ficticios/ausencias_centros/ 10 Excel de ausencias ficticios con las columnas CENTRO, EMPLEADO_ID, FECHA_INICIO, FECHA_FIN y TIPO. Mete errores en tres de ellos (una columna que falte, fechas al revés, duplicados) sin decirme cuáles.', espera: '10 archivos; no sabes cuáles fallan.' },
                { t: 'Crea el subagente', copiar: 'Crea .claude/agents/revisor-ausencias.md con el contenido que te pego.', espera: 'El archivo existe. Con tools solo de lectura.' },
                { t: 'Úsalo', copiar: 'Usa el subagente revisor-ausencias para revisar datos/ficticios/ausencias_centros/.', espera: 'Una tabla con los tres archivos con errores y nada más.' },
                { t: 'Comprueba que no corrige', copiar: '¿Ha modificado el subagente algún archivo? Compruébalo con git status.', espera: 'Ningún archivo modificado.' },
              ],
            })}
            ${plantilla('Plantilla: .claude/agents/revisor-ausencias.md', AGENTE_BUENO, 'La descripción decide cuándo lo usa Claude; el cuerpo es todo lo que sabe.')}
            ${hazloAhora({
              minutos: 15,
              texto: 'Busca en tu semana una tarea de “mirar mucho para saber poco”: revisar archivos de centros, buscar en carpetas, comprobar formatos. Escribe su encargo con las cuatro partes del prompt comentado.',
              entregable: 'el encargo de tu primer subagente de trabajo real.',
            })}
            ${retoConSolucion({
              titulo: 'Diseña el subagente que busca datos personales en el proyecto',
              nivel: 'sin ayuda',
              enunciado: 'Antes de compartir el proyecto quieres comprobar que no hay datos personales en ningún archivo del repositorio (salidas, notebooks, docs). Escribe el archivo del subagente: nombre, descripción, herramientas, modelo y cuerpo.',
              pistas: ['¿Qué herramientas necesita de verdad?', '¿Qué debe devolver para que tú puedas actuar, sin repetir los datos que encuentre?', '¿Qué carpetas no debe abrir?'],
              solucion: `---
name: buscador-datos-personales
description: Busca datos personales (nombres, DNI, correos,
  teléfonos, IBAN) en los archivos del repositorio. Úsalo antes
  de compartir o publicar una versión del proyecto.
tools: Read, Grep, Glob
model: sonnet
---

Buscas datos personales en los archivos que entran en git.
No abras datos/crudos/ ni datos/procesados/ (fuera de git).
Busca: DNI/NIE, correos, teléfonos, IBAN, columnas de nombre
y apellidos con valores, y EMPLEADO_ID en salidas y notebooks.

Devuelve una tabla: archivo | línea | tipo de dato.
NUNCA copies el dato encontrado en la respuesta.
Si no hay nada: "Sin datos personales". No modifiques nada.`,
              comentarios: ['Solo lectura: encuentra, no borra.', 'La respuesta dice dónde y qué tipo, sin repetir el dato.', 'No abre las carpetas de datos: no le hace falta y reduce exposición.'],
            })}
            ${fichaEnlace('subagentes', 'Subagentes: cuándo delegar', 'Conversación, subagente puntual, del proyecto o varios en paralelo, con las preguntas para decidir.')}
            ${versionCliente('Los subagentes del proyecto son parte de lo que entregas: cada uno con su descripción, sus herramientas mínimas y su formato de salida. El cliente puede leer cada archivo y saber exactamente qué hace y qué no puede hacer.')}
            ${piezaInsignia('El Copiloto tiene su primer ayudante: el revisor de ausencias comprueba los archivos de los centros antes del cierre, sin tocar nada y sin llenar tu conversación.')}
            ${repaso([
              { p: '¿Qué llega a tu conversación cuando trabaja un subagente?', r: 'Solo su respuesta final. Lo que lee se queda en su contexto.' },
              { p: '¿Ve un subagente tu conversación?', r: 'No. Recibe su papel, el encargo, el entorno y las reglas del proyecto. El encargo tiene que ser autosuficiente.' },
              { p: '¿Cuándo no compensa un subagente?', r: 'Con mucho ida y vuelta, contexto compartido, cambios rápidos o cuando la espera importa.' },
              { p: '¿Qué hace que Claude elija tu subagente sin que lo nombres?', r: 'Una descripción que diga qué hace y cuándo usarlo.' },
            ])}
          ` },
        ],
      })}

      ${fuente('subagentes: documentación oficial de Claude Code (code.claude.com/docs/en/sub-agents), consultada en noviembre de 2026. Las cifras de la sesión son ilustrativas.')}
    `,
  };
})();
