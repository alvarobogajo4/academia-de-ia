// Pilar 02, lección "Higiene de sesión: /clear, /compact y una tarea por sesión" (formato v3)
// Fuentes: code.claude.com/docs/en/context-window y /memory (ver docs/fuentes.md)
// Formato v3: Entender → Decidir → Practicar → Aplicar. La ficha "higiene-sesion" reutiliza `datos`.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const HERRAMIENTAS = [
    { id: 'clear', donde: '/clear', ruta: 'entre tareas que no tienen que ver', quien: 'Vacía la conversación. CLAUDE.md, reglas y memoria se vuelven a cargar.', cuando: 'Al cambiar de tarea. La conversación vieja solo estorba y encarece.' },
    { id: 'compact', donde: '/compact con foco', ruta: '/compact focus on la función de rotación', quien: 'Sustituye la conversación por un resumen que conserva lo que tú indicas.', cuando: 'Cuando una tarea larga sigue, pero el historial ya pesa.' },
    { id: 'archivo', donde: 'Un archivo', ruta: 'docs/decisiones.md o CLAUDE.md', quien: 'Lo que debe sobrevivir a cualquier /clear o /compact.', cuando: 'Antes de cerrar una tarea: las decisiones, por escrito.' },
    { id: 'subagente', donde: 'Un subagente', ruta: 'su propia ventana de contexto', quien: 'Lee mucho y te devuelve solo la conclusión.', cuando: 'Para investigar sin llenar tu mesa (pilar 05).' },
  ];

  const A_FONDO = [
    { t: 'Cada mensaje paga toda la mesa', d: 'En cada respuesta, Claude vuelve a procesar la conversación entera que hay en el contexto. Una sesión larga no solo es más lenta: cada mensaje nuevo cuesta más que el anterior.' },
    { t: 'Más contexto no es más inteligencia', d: 'Con muchas tareas mezcladas, lo importante compite con lo viejo: decisiones descartadas, errores ya resueltos, archivos que ya no tocan. La calidad baja aunque haya sitio de sobra.' },
    { t: '/clear vacía, los archivos quedan', d: 'Tras <span class="font-mono text-[13px]">/clear</span> la conversación desaparece, pero CLAUDE.md, las reglas y la memoria se vuelven a cargar desde el disco. Lo que estaba solo en el chat se pierde.' },
    { t: '/compact resume, y resumir es perder', d: 'Sustituye el historial por un resumen. Con foco (<span class="font-mono text-[13px]">/compact focus on …</span>) decides qué conservar; sin foco, lo decide el resumen. Los detalles finos (una cifra, un nombre de columna) pueden perderse.' },
    { t: 'También se compacta solo', d: 'Si la conversación se acerca al límite, Claude Code compacta por su cuenta. Es mejor llegar antes: tú eliges el momento y el foco.' },
    { t: '/context te enseña la mesa', d: 'Muestra qué ocupa el contexto ahora: CLAUDE.md, herramientas, conversación. Mírala antes de decidir si limpiar.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Cinco formas de seguir trabajando, frente a frente',
    cols: ['Qué pasa con la conversación', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Seguir sin más', celdas: ['Todo se queda en la mesa.', 'La sesión es corta y sigues con la misma tarea.', 'Has cambiado de tarea o las respuestas empiezan a mezclar cosas.'] },
      { nombre: '/compact con foco', celdas: ['Se sustituye por un resumen de lo que indicas.', 'La misma tarea sigue y el historial pesa.', 'Cambias de tarea (mejor /clear) o necesitas cifras exactas del chat: guárdalas antes en un archivo.'] },
      { nombre: '/clear', celdas: ['Se vacía; las reglas de los archivos se vuelven a cargar.', 'Terminas una tarea y empiezas otra distinta.', 'Hay decisiones de esta tarea que solo están en el chat: escríbelas antes.'] },
      { nombre: 'Sesión nueva (/exit y volver)', celdas: ['Empiezas de cero, como cualquier compañero.', 'Quieres comprobar que tus reglas viven en archivos, o cambias de proyecto.', 'Solo quieres cambiar de tarea en el mismo proyecto: /clear basta.'] },
      { nombre: 'Un subagente', celdas: ['Tu conversación no se toca; el trabajo pesado ocurre en otra mesa.', 'Hay que leer mucho para obtener una conclusión corta.', 'Necesitas ir viendo y corrigiendo cada paso: hazlo tú en tu sesión.'] },
    ],
    nota: '<span class="text-white">Antes de limpiar, una pregunta:</span> ¿hay algo en esta conversación que necesitaré después? Si la respuesta es sí, va a un archivo primero. Limpiar es gratis; perder una decisión, no.',
  };

  const ARBOL = {
    id: 'higiene-que-hago',
    titulo: '¿Qué hago con esta sesión?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Hay decisiones o datos importantes que solo están en el chat?', ayuda: 'Una definición acordada, un criterio para casos raros, una cifra de control.', si: 'archivo', no: 'q2' },
      q2: { p: '¿Vas a empezar una tarea distinta de la que estabas haciendo?', si: 'clear', no: 'q3' },
      q3: { p: 'Para lo siguiente, ¿hay que leer mucho material para obtener una respuesta corta?', ayuda: '40 exportaciones antiguas, un manual largo, todo un repositorio.', si: 'subagente', no: 'q4' },
      q4: { p: '¿Las respuestas van lentas, repiten errores ya resueltos o mezclan cosas?', si: 'compact', no: 'q5' },
      q5: { p: '¿Quieres comprobar que el proyecto funciona sin lo que hay en esta conversación?', ayuda: 'Por ejemplo, tras escribir o cambiar el CLAUDE.md.', si: 'nueva', no: 'seguir' },
    },
    resultados: {
      archivo: { t: 'Primero, guárdalo en un archivo', porque: 'Lo que vale para mañana no puede vivir en el chat: docs/decisiones.md para decisiones, CLAUDE.md si es una regla permanente.', ojo: 'Después vuelve a empezar el árbol: guardar no sustituye a limpiar.' },
      clear: { t: '/clear', porque: 'Tareas distintas no se ayudan entre sí: la conversación vieja solo ocupa sitio y encarece cada mensaje.', ojo: 'Si la tarea nueva necesita algo de la anterior, pídele que lea el archivo donde lo dejaste.' },
      subagente: { t: 'Un subagente', porque: 'Lee en su propia ventana de contexto y te devuelve solo la conclusión: tu mesa queda limpia.', ojo: 'Dile exactamente qué quieres de vuelta (formato y extensión); si no, te devolverá demasiado.' },
      compact: { t: '/compact con foco', porque: 'La tarea sigue, pero el historial estorba. Un resumen centrado en lo que importa recupera calidad y velocidad.', ojo: 'Di el foco: “/compact focus on el error de fechas y lo ya descartado”. Sin foco decide el resumen.' },
      nueva: { t: 'Sesión nueva', porque: 'Es la única prueba de que tus reglas viven en archivos y no en la conversación.', ojo: 'Si algo “se olvida” en la sesión nueva, faltaba en CLAUDE.md o en docs/.' },
      seguir: { t: 'Sigue trabajando', porque: 'La mesa está razonable y la tarea es la misma: limpiar ahora no aporta nada.', ojo: 'Vuelve a preguntártelo al terminar la tarea.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Cada respuesta tarda más que la anterior.', causa: 'La conversación ha crecido y cada mensaje procesa todo el historial.', arreglo: '/compact con foco si la tarea sigue; /clear si ya es otra.' },
    { sintoma: 'Vuelve a proponer una solución que ya descartamos.', causa: 'Lo descartado está enterrado en una conversación larga, o se perdió en una compactación sin foco.', arreglo: 'Escribe lo descartado en docs/decisiones.md y compacta indicando que lo conserve.' },
    { sintoma: 'En el informe aparecen cosas de la limpieza de datos.', causa: 'Dos tareas mezcladas en la misma sesión.', arreglo: 'Una tarea por sesión: /clear entre una y otra, con las decisiones en un archivo.' },
    { sintoma: 'Después de /clear ya no sabe cómo tratamos las bajas con fecha futura.', causa: 'La decisión solo estaba en el chat.', arreglo: 'Antes de limpiar, guarda las decisiones. Si es una regla permanente, a CLAUDE.md.' },
    { sintoma: 'Tras compactar, una cifra de control ha cambiado.', causa: 'El resumen redondeó o perdió un detalle exacto.', arreglo: 'Las cifras de control van a un archivo o se recalculan con código, nunca se confían al resumen.' },
    { sintoma: 'Abro sesión y /context ya muestra mucho ocupado.', causa: 'No es la conversación: es un CLAUDE.md enorme o muchas herramientas cargadas.', arreglo: 'Revisa el CLAUDE.md (lección de CLAUDE.md, pilar 01) y lo que tienes conectado.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { clear: '/clear', compact: '/compact con foco', archivo: 'Guardarlo en un archivo', subagente: 'Un subagente', nada: 'Nada, seguir' };

  const CASOS_1 = [
    { s: 'Has terminado la limpieza de la exportación de People Connect y vas a empezar el informe.', ok: 'clear', por: 'Tareas distintas: la conversación de limpieza no ayuda al informe y lo encarece.' },
    { s: 'Llevas dos horas con el mismo error del script y las respuestas van lentas.', ok: 'compact', por: 'La tarea sigue: resume conservando el error y lo ya probado, por ejemplo “/compact focus on el error de fechas y lo que ya hemos descartado”.' },
    { s: 'Has decidido cómo tratar las bajas con fecha futura y lo necesitarás el mes que viene.', ok: 'archivo', por: 'Lo que debe durar va a docs/decisiones.md (o a CLAUDE.md si es una regla). El chat se olvida.' },
    { s: 'Necesitas revisar 40 exportaciones antiguas de People Connect para saber cuándo cambió una columna.', ok: 'subagente', por: 'Mucha lectura para una respuesta corta: que lo lea otro y te traiga la conclusión.' },
    { s: 'Acabas de abrir la sesión y llevas tres mensajes.', ok: 'nada', por: 'La mesa está casi vacía: limpiar ahora no aporta nada.' },
    { s: 'Te ha costado explicar a Claude que en tu empresa “plantilla” excluye a los becarios.', ok: 'archivo', por: 'Es una definición permanente: a CLAUDE.md, para no volver a explicarla nunca.' },
  ];

  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Has terminado de depurar la descarga de precios del SPY y vas a empezar a entrenar el modelo.', ok: 'clear', por: 'Otra tarea. Lo único que necesita el entrenamiento es el archivo de datos limpio, no la conversación de depuración.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Has descubierto que el modelo usaba datos del día siguiente (fuga de información) y has decidido cómo evitarlo.', ok: 'archivo', por: 'Es la decisión más importante del proyecto: a CLAUDE.md como regla y, mejor aún, con un test.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Quieres saber qué tablas de Eurostat tienen la renta disponible por países, revisando la documentación de una docena de tablas.', ok: 'subagente', por: 'Mucho material para una respuesta corta (qué tabla usar): que lo lea un subagente.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Llevas una hora afinando las medidas DAX del panel; la tarea sigue, pero Claude empieza a repetir propuestas.', ok: 'compact', por: 'Misma tarea, historial pesado: compacta con foco en las medidas que funcionan y lo descartado.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Acabas de acordar con Claude cómo calcular la retribución equivalente a jornada completa.', ok: 'archivo', por: 'Es una definición normativa del proyecto: CLAUDE.md, para que todas las sesiones calculen igual.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Abres Claude para preguntar una duda rápida sobre una fórmula de Excel.', ok: 'nada', por: 'Una pregunta corta en una sesión casi vacía: no hay nada que limpiar.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Terminas el resumen semanal de incidencias y pasas a preparar el presupuesto del trimestre.', ok: 'clear', por: 'Dos tareas sin relación: /clear entre ellas.' },
  ];

  const DIAGNOSTICO = { bien: 'Bien hecho', perder: 'Perderá algo importante', mezclar: 'Mezcla tareas', tarde: 'Llega tarde o sobra' };
  const CASOS_3 = [
    { s: 'Termina la limpieza, escribe las decisiones en docs/decisiones.md y hace /clear antes del informe.', ok: 'bien', por: 'El orden correcto: primero guardar, después limpiar.' },
    { s: 'Hace /clear justo después de acordar con Claude cómo tratar los becarios, sin escribirlo en ningún sitio.', ok: 'perder', por: 'La decisión solo estaba en el chat. Primero al archivo, después /clear.' },
    { s: 'Limpia datos, calcula KPI, redacta el informe y prepara la presentación en la misma conversación.', ok: 'mezclar', por: 'Cuatro tareas en una sesión: más lenta, más cara y con respuestas que mezclan contextos.' },
    { s: 'Hace /compact sin foco en mitad de un error difícil y después no recuerda qué se había descartado.', ok: 'perder', por: 'Sin foco, el resumen decide qué conservar. Indica siempre qué es importante.' },
    { s: 'Hace /clear cada dos mensajes “por si acaso”.', ok: 'tarde', por: 'Limpia de más: pierde el hilo de la tarea en curso y obliga a repetir contexto. Se limpia al cambiar de tarea.' },
    { s: 'Espera a que Claude Code compacte solo, cuando la conversación ya está al límite.', ok: 'tarde', por: 'Funciona, pero eliges tarde y sin foco. Mejor compactar tú antes, diciendo qué conservar.' },
  ];

  const RETO_SOLUCION = `## Plan de sesiones · cierre trimestral del panel de vivienda

Sesión 1 · Descargar y limpiar
- Tarea: descargar las tablas de Eurostat del trimestre y limpiarlas con src/preparar.py.
- Antes de cerrar: anotar en docs/fuentes.md los códigos de tabla y la fecha de descarga.
- Cierre: /clear.

Sesión 2 · Revisar cambios de metodología (subagente)
- Un subagente lee las notas metodológicas de las tablas y devuelve, en 5 líneas,
  si algún país ha cambiado de serie o de base.
- Lo que devuelva va a docs/decisiones.md.

Sesión 3 · Recalcular indicadores y medidas DAX
- Empieza leyendo docs/decisiones.md.
- Si la tarea se alarga: /compact focus on las medidas que ya cuadran y lo descartado.
- Cifra de control (ratio precio/renta de un país conocido) en docs/control.md, no en el chat.
- Cierre: /clear.

Sesión 4 · Redactar la nota trimestral
- Lee docs/decisiones.md y docs/control.md; escribe la nota.
- Sesión nueva al día siguiente para revisarla en frío.`;

  // ---------- Etapa 4 · Aplicar ----------
  const PLANTILLA_DECISIONES = `# Registro de decisiones

## AAAA-MM-DD · Título corto de la decisión
- Contexto: qué problema apareció.
- Decisión: qué hacemos a partir de ahora (concreto y comprobable).
- Alternativa descartada: qué no hacemos y por qué.
- Dónde se aplica: archivo o función afectada.

## 2026-11-19 · Bajas con fecha futura
- Contexto: la exportación de People Connect incluye bajas registradas con fecha del mes siguiente.
- Decisión: se excluyen del mes del cierre y se cuentan en el mes de su fecha_baja.
- Alternativa descartada: contarlas en el mes de registro (inflaría la rotación del mes actual).
- Dónde se aplica: src/limpiar.py, función marcar_bajas_futuras.`;

  const COMENTADO = {
    titulo: 'Cerrar una tarea antes de limpiar',
    encargo: 'He terminado la limpieza de datos y quiero empezar el informe sin perder nada.',
    planteamiento: [
      '<span class="text-white">¿Qué de esta conversación necesitaré después?</span> Las decisiones y lo que queda pendiente. El resto (pruebas, errores ya resueltos) puede desaparecer.',
      '<span class="text-white">¿Quién lo va a leer?</span> La siguiente sesión, que no ha visto nada de esta. Tiene que entenderse sin la conversación.',
      '<span class="text-white">¿Cómo sé que no se pierde nada?</span> Le pido que distinga entre decisiones, pendientes y reglas permanentes, y que me diga dónde va cada una.',
      '<span class="text-white">¿Y después?</span> /clear, y la tarea nueva empieza leyendo el archivo.',
    ],
    partes: [
      { etiqueta: 'Qué estamos cerrando', texto: 'Hemos terminado la tarea de limpieza de la exportación de People Connect. Antes de hacer /clear quiero dejar por escrito todo lo que la siguiente sesión necesite.', por: 'Decir que viene un /clear le explica por qué importa: lo que no quede escrito se perderá. Así prioriza lo que hay que conservar.' },
      { etiqueta: 'Qué guardar y dónde', texto: 'Añade a docs/decisiones.md cada decisión que hemos tomado, con el formato del archivo (contexto, decisión, alternativa descartada, dónde se aplica). Si alguna es una regla que debe cumplirse siempre, no la escribas ahí: dime qué línea añadirías a CLAUDE.md y espera a que lo apruebe.', por: 'Separa lo que es historia del proyecto (decisiones) de lo que es regla permanente (CLAUDE.md). Pedirle que espere tu aprobación evita que cambie las reglas del proyecto por su cuenta.' },
      { etiqueta: 'Lo pendiente', texto: 'Escribe al final de docs/decisiones.md una sección “Pendiente” con lo que queda por hacer, en 3 puntos como máximo.', por: 'Es el puente con la siguiente sesión: sabrá por dónde seguir sin que se lo expliques.' },
      { etiqueta: 'El criterio', texto: 'Escríbelo para alguien que no ha visto esta conversación. No incluyas cifras que no puedan recalcularse con el código; si hay una cifra de control, indica cómo se obtiene.', por: 'La prueba de un buen cierre es que lo entienda un compañero nuevo. Y las cifras se recalculan, no se copian: así no arrastras un error del chat.' },
    ],
    descartado: '“Resume lo que hemos hecho.” Saldría un resumen narrativo de la conversación (primero probamos esto, luego aquello), útil para leerlo hoy pero no para trabajar mañana. Lo que necesita la siguiente sesión no es la historia, sino las decisiones y lo pendiente.',
    cierre: 'Úsalo al final de cada tarea larga, antes de /clear. En Claude.ai sirve igual: pide el cierre, pégalo al empezar el chat siguiente dentro de tu Project.',
  };

  const AMBITOS = {
    intro: 'La higiene de sesión es la misma en cualquier proyecto. Lo que cambia es qué no puede perderse nunca al limpiar.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu TFM de trading sobre el SPY.', cambia: 'Separa sesiones por fase: datos, ingeniería de variables, entrenamiento, evaluación. Entre fases, /clear; lo que pasa de una a otra son archivos (datos, parámetros, resultados), nunca la conversación.', riesgo: 'Resultados de un backtest anotados solo en el chat. Tras compactar, una métrica redondeada parece mejor de lo que era: los resultados van a un archivo generado por código.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'El panel de asequibilidad con datos de Eurostat.', cambia: 'La revisión de la documentación de muchas tablas es trabajo de subagente. Los códigos de tabla y las fechas de descarga, a docs/fuentes.md antes de limpiar.', riesgo: 'Perder de qué tabla salió una serie. Sin la fuente anotada, nadie podrá actualizar el panel el trimestre que viene.' },
      { ambito: 'Brecha salarial', caso: 'El registro retributivo anual.', cambia: 'Sesiones más cortas y más limpias: cuanto menos se arrastra en la conversación, menos datos sensibles quedan a la vista. Las decisiones metodológicas, al registro de decisiones.', riesgo: 'Que el chat acumule tablas con datos individuales. Trabaja con agregados o ficticios, y limpia al terminar cada tarea.' },
    ],
  };

  window.LECCIONES['economia/limpiar-contexto'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "higiene-sesion" (una sola fuente)
    html: () => `
      ${encargo({
        cita: 'Empecé la mañana limpiando datos, seguí con los KPI y acabé con el informe, todo en la misma conversación. Por la tarde Claude mezclaba cosas y cada respuesta tardaba más.',
        quien: 'Tú, en un día de cierre mensual.',
        texto: 'Una conversación larga con tareas mezcladas es como una mesa con los papeles de tres proyectos: cuesta más encontrar lo que importa, y cada mensaje se paga con todo lo que hay encima. La higiene de sesión es un hábito barato que mejora a la vez la calidad, la velocidad y el coste.',
      })}

      ${etapa(1, 'Entender', 'Qué hay sobre la mesa de Claude, qué cuesta mantenerlo ahí y qué sobrevive cuando limpias.')}

      <section class="space-y-4">
        ${apartado('Cuatro herramientas y una regla')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90"><span class="text-white">La regla: una tarea por sesión.</span> Lo que vale para siempre va a un archivo; la conversación es de usar y tirar.</p>
        ${dondeVa(HERRAMIENTAS, ['clear', 'archivo'], `Tras ${codigo('/compact')}, la documentación indica que el CLAUDE.md de la raíz y la memoria automática se vuelven a leer del disco; lo dicho solo en el chat queda resumido y puede perder detalles. Tienes el detalle completo en la lección de <a href="#infraestructura/memoria" class="text-senal underline underline-offset-4">memoria del pilar 06</a>.`)}
      </section>

      ${esquema({
        titulo: 'un día de cierre con buena higiene',
        nodos: [
          { quien: 'Tú', t: 'Tarea 1: limpiar', d: 'Sesión centrada en la exportación de People Connect.' },
          { quien: 'Claude', t: 'Cierre de tarea', d: 'Decisiones y pendientes a docs/decisiones.md.' },
          { quien: 'Tú', t: '/clear', d: 'La conversación se vacía; las reglas siguen.' },
          { quien: 'Tú', t: 'Tarea 2: KPI', d: 'Empieza leyendo docs/decisiones.md.' },
          { quien: 'Claude', t: '/compact con foco', d: 'Solo si la tarea se alarga.' },
        ],
        nota: 'Entre tareas no viaja la conversación, viajan archivos. Es exactamente lo que hará el Copiloto automatizado: cada etapa recibe solo lo que necesita.',
      })}

      ${aFondo('Cómo funciona la mesa de trabajo de Claude', A_FONDO)}

      ${etapa(2, 'Decidir', 'Cuándo seguir, cuándo resumir, cuándo vaciar y cuándo pasar el trabajo a otra mesa. Y qué guardar antes de tocar nada.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una sesión sin higiene', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto. El criterio es el mismo en el cierre de RR. HH., en tu TFM o en un panel de Eurostat.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Un día de cierre')}
        ${decide({ id: 'higiene-1', titulo: 'Seis momentos de un día de cierre', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Las mismas cinco opciones en proyectos que no son de RR. HH. Si dudas, recorre el árbol de arriba.</p>
        ${decide({ id: 'higiene-2', titulo: 'Siete momentos de cuatro proyectos distintos', opciones: OPCIONES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica la sesión de otro')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Seis hábitos de un compañero. ¿Cuáles están bien y qué problema tiene cada uno de los demás?</p>
        ${decide({ id: 'higiene-3', titulo: 'Seis hábitos de sesión', opciones: DIAGNOSTICO, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Planifica las sesiones del cierre trimestral de tu panel de vivienda',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Cada trimestre actualizas el panel de asequibilidad: descargar tablas de Eurostat, revisar si ha cambiado alguna metodología, recalcular indicadores y medidas DAX y redactar una nota. Escribe el plan de sesiones: cuántas, qué hace cada una, qué se guarda en archivos antes de limpiar y dónde usarías /clear, /compact o un subagente.',
        pistas: [
          '¿Qué parte exige leer mucho para obtener una respuesta corta?',
          '¿Qué información tiene que pasar de una sesión a otra, y en qué archivo?',
          '¿Dónde dejas la cifra de control para que no dependa de ningún resumen?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Cuatro sesiones, una por tarea: nada viaja por la conversación, todo por archivos (fuentes, decisiones, control).',
          'La revisión de metodología es el caso típico de subagente: mucho que leer, cinco líneas de conclusión.',
          'La revisión en frío en una sesión nueva comprueba que la nota se entiende sin el contexto del día.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'El hábito en tu proyecto: un registro de decisiones, el prompt para cerrar bien una tarea y un día de cierre de principio a fin.')}

      ${plantilla('Plantilla: docs/decisiones.md', PLANTILLA_DECISIONES, 'Lo que sobrevive a cualquier /clear. Una entrada por decisión, con la alternativa descartada: dentro de seis meses es lo que querrás saber.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: cerrar una tarea antes de limpiar')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Un día de cierre con buena higiene (y las primeras funciones reales)',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code. De paso, rellenamos las primeras piezas del esqueleto.',
        pasos: [
          { t: 'Tarea 1 en una sesión limpia: la limpieza', copiar: 'Vamos a trabajar solo en src/limpiar.py. Implementa la función que unifica los nombres de departamento (mayúsculas, espacios, tildes) y la que marca como error las filas con fecha_baja anterior a fecha_alta. Pruébalas con datos/ficticios/plantilla.csv y enséñame cuántas filas toca cada una.', espera: 'Dos funciones implementadas y probadas, con sus cifras.' },
          { t: 'Cierra la tarea dejando lo decidido por escrito', detalle: 'Crea docs/decisiones.md con la plantilla de arriba y usa el prompt comentado para rellenarlo, o la versión corta:', copiar: 'Añade a docs/decisiones.md las decisiones que hemos tomado en esta tarea, con el formato del archivo, y una sección "Pendiente" de 3 puntos como máximo.', espera: 'Un archivo con las decisiones y lo pendiente. Esto es lo que sobrevive.' },
          { t: 'Cambia de tarea con /clear', copiar: '/clear', espera: 'La conversación se vacía. Tus reglas de CLAUDE.md siguen aplicándose.' },
          { t: 'Tarea 2 en la sesión limpia: el primer KPI', copiar: 'Lee docs/decisiones.md. Después implementa en src/kpis.py la función de rotación voluntaria mensual según la definición de CLAUDE.md, y una prueba que la compruebe con un caso calculado a mano.', espera: 'La función y su prueba pasando. Claude conoce las decisiones de la tarea anterior sin arrastrar su conversación.' },
          { t: 'Si la tarea se alarga, compacta con foco', copiar: '/compact focus on la función de rotación, su prueba y lo que falta por hacer', espera: 'La conversación se sustituye por un resumen centrado en lo que pediste. Comprueba con /context que la mesa ha bajado.' },
        ],
      })}

      ${hazloAhora({
        minutos: 10,
        texto: 'En el Claude.ai de tu empresa, aplica la misma regla esta semana: un chat por tarea, dentro de tu Project. Cuando un chat se haga largo, pide el cierre de tarea del prompt comentado, abre uno nuevo y pega ese cierre. Gracias a las instrucciones del Project, cada chat nuevo empieza ya sabiendo tus reglas.',
        entregable: 'un hábito que hace que tu límite de uso rinda más y que las respuestas sean más precisas.',
      })}

      ${caja('Pensar a escala', `
        <p><span class="text-white">En el Copiloto automatizado</span> no habrá conversación: cada etapa será una llamada independiente con solo lo que necesita. Es la versión industrial de “una tarea por sesión”.</p>
        <p><span class="text-white">En un equipo,</span> ${codigo('docs/decisiones.md')} es también la memoria del proyecto para las personas: quien llegue nuevo entiende por qué las cosas son como son.</p>
      `)}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('higiene-sesion', 'Higiene de sesión', 'Las cinco formas de seguir trabajando, las preguntas para decidir y los síntomas, en una página.')}

      ${versionCliente('El registro de decisiones es parte del entregable: el cliente recibe no solo el código, sino el porqué de cada criterio (cómo se trataron las bajas, qué se excluyó). Eso es lo que permite auditar un análisis de RR. HH.')}

      ${piezaInsignia('El Copiloto tiene sus primeras funciones reales (limpieza y rotación voluntaria, con prueba) y un registro de decisiones en docs/decisiones.md.')}

      ${repaso([
        { p: '¿Cuándo usas /clear y cuándo /compact?', r: '/clear al cambiar a una tarea que no tiene que ver; /compact (con foco) cuando la misma tarea sigue pero el historial pesa.' },
        { p: '¿Qué sobrevive a un /clear?', r: 'Lo que está en archivos: CLAUDE.md, reglas, memoria, docs/decisiones.md. La conversación no.' },
        { p: '¿Por qué conviene decir el foco al compactar?', r: 'Porque el resumen conserva lo que tú indicas, en vez de lo que la compactación automática supone que es importante.' },
        { p: '¿Qué haces antes de limpiar una sesión?', r: 'Preguntarte si hay algo que necesitarás después y, si lo hay, escribirlo en un archivo: decisiones en docs/decisiones.md, reglas permanentes en CLAUDE.md.' },
        { p: 'Tienes que revisar 40 documentos para una respuesta de dos líneas. ¿Qué usas?', r: 'Un subagente: lee en su propia mesa y te devuelve solo la conclusión, sin llenar tu conversación.' },
        { p: '¿Por qué una cifra de control no se confía a un resumen?', r: 'Porque al compactar puede redondearse o perderse. Las cifras se guardan en archivos o se recalculan con código.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “Explore the context window” (qué sobrevive a la compactación, /compact con foco, /clear entre tareas) y “How Claude remembers your project”, consultadas en noviembre de 2026.')}
    `,
  };
})();
