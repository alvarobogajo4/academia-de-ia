// Pilar 06, lección "Memoria a corto y largo plazo, /rules y .cursorrules" (Decisión de arquitecto, formato v4)
// Qué recuerda el sistema, dónde y quién lo escribe: conversación, CLAUDE.md, reglas por zona y memoria automática.
// Fuentes: code.claude.com/docs/en/memory y /context-window; cursor.com/docs/context/rules (ver docs/fuentes.md).

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'mem-becarios',
    titulo: 'El Copiloto “recuerda” algo que era solo para octubre',
    situacion: 'En octubre pediste excluir a los becarios del cálculo de plantilla para un informe puntual. En noviembre, sin decir nada, el cierre vuelve a excluirlos.',
    turnos: [
      { de: 'tu', t: 'El cierre de noviembre excluye a los becarios y yo no lo he pedido. ¿De dónde sale esa instrucción? Busca en CLAUDE.md, en .claude/rules/ y en tu memoria automática.' },
      { de: 'claude', t: '<p>No está en CLAUDE.md ni en las reglas. Está en mi memoria automática: el 14 de octubre guardé la nota <span class="font-mono text-[13px]">project: excluir becarios del cálculo de plantilla</span> a partir de tu petición de ese día.</p><p>Esa nota se carga al empezar cada sesión, así que la he aplicado como si fuera una regla.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Aquí está el problema: algo puntual acabó en la memoria de largo plazo. La memoria automática es útil, pero la escribe Claude: hay que revisarla de vez en cuando, como revisarías las notas de un compañero.' },
      { de: 'tu', t: 'Borra esa nota: fue solo para el informe de octubre. Y enséñame todas las notas de la memoria automática de este proyecto con la fecha en que se guardaron, para revisarlas.' },
      { de: 'claude', t: '<p>Nota borrada. Quedan 6:</p><p>1. user: prefiere tablas antes que texto · 2. feedback: verificar cifras contra nómina antes de entregar · 3. project: la exportación de People Connect usa fechas DD/MM/AAAA · 4. project: comité el primer jueves de cada mes · 5. reference: diccionario de datos en docs/diccionario.md · 6. project: Logística cambió de responsable en septiembre.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'La 3 debería ir a CLAUDE.md o a una regla de datos/: es una regla del proyecto que también necesitan tus compañeros, y la memoria automática solo vive en tu ordenador. La 6 caducará: borrarla cuando deje de ser útil.' },
      { de: 'tu', t: 'Pasa la nota 3 a .claude/rules/datos.md, que se carga solo al trabajar con datos/, y bórrala de la memoria.' },
      { de: 'claude', t: '<p>Hecho: añadida a .claude/rules/datos.md (con <span class="font-mono text-[13px]">paths: datos/**</span>) y borrada de la memoria automática. Ahora viaja con el proyecto en git.</p>' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para gestionar la memoria',
    intro: 'Cada tipo de memoria se pide de una forma distinta.',
    frases: [
      { idea: 'Algo solo para hoy', frase: 'Solo para este informe: {instrucción}. No lo guardes en ninguna memoria.', nota: 'Así no acaba en la memoria automática como si fuera una regla.' },
      { idea: 'Algo para siempre en el proyecto', frase: 'Añade a CLAUDE.md: {regla comprobable}. Enséñame dónde la pones.', nota: 'Lo que tus compañeros también necesitan va a CLAUDE.md, que viaja con git.' },
      { idea: 'Algo solo para una carpeta', frase: 'Crea una regla en .claude/rules/{tema}.md con paths: {carpeta}/** para {regla}.', nota: 'Se carga solo cuando Claude trabaja con esos archivos.' },
      { idea: 'Revisar la memoria automática', frase: 'Enséñame las notas de tu memoria automática de este proyecto. Dime cuáles son puntuales, cuáles deberían estar en CLAUDE.md y cuáles han caducado.', nota: 'También con /memory. Revísala cada pocas semanas.' },
      { idea: 'Que algo se recuerde', frase: 'Recuerda que {preferencia personal}.', nota: 'Claude lo guarda en su memoria automática: local a tu ordenador.' },
      { idea: 'Ver qué se ha cargado', frase: '/context', nota: 'Muestra qué ocupa el contexto, incluidos los archivos de memoria.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const SITIOS = {
    hoy: { t: 'En la conversación (corto plazo)', porque: 'Es puntual: vale para la tarea de hoy y se olvida con /clear.', ojo: 'Dilo explícitamente (“solo para este informe”) para que no acabe en la memoria automática.' },
    carpeta: { t: '.claude/rules/&lt;tema&gt;.md con paths:', porque: 'Solo importa cuando se trabaja con ciertos archivos: se carga entonces y el resto del tiempo no ocupa contexto.', ojo: 'Es el equivalente de .cursor/rules/ en Cursor (y del antiguo .cursorrules).' },
    proyecto: { t: 'CLAUDE.md del proyecto', porque: 'Vale para todo el proyecto y para todas las personas: viaja con git.', ojo: 'Corto y comprobable: menos de 200 líneas. Es coste fijo en cada sesión.' },
    personal: { t: '~/.claude/CLAUDE.md (o CLAUDE.local.md)', porque: 'Es preferencia tuya, no del proyecto: ~/.claude/CLAUDE.md para todos tus proyectos, CLAUDE.local.md solo para este (fuera de git).', ojo: 'No pongas aquí reglas del proyecto: tus compañeros no las verían.' },
    automatica: { t: 'Memoria automática (la escribe Claude)', porque: 'Son aprendizajes sobre cómo trabajas o datos de contexto que Claude anota solo, en tu ordenador.', ojo: 'Revísala: puede guardar algo puntual como si fuera una regla. Lo que deban saber otros, a CLAUDE.md.' },
    barrera: { t: 'No es memoria: es una barrera', porque: 'Algo que no puede pasar nunca no se “recuerda”: se impide con un permiso o un hook.', ojo: 'Puedes explicarlo en CLAUDE.md, pero la garantía es el permiso o el hook (siguientes lecciones).' },
  };
  const REGLAS = [
    ['barrera', /(nunca|jamas|prohibid|que no pueda|bloquear|impedir)/],
    ['hoy', /(solo (en |para )?(hoy|este|esta|el informe)|este mes|esta vez|puntual|por ahora)/],
    ['carpeta', /(carpeta|archivos de|en datos\/|en src\/|cuando (trabaje|toque|edite)|solo (los|las) (csv|excel|notebooks))/],
    ['personal', /(prefiero|me gusta|mi estilo|mis proyectos|en todos mis|yo (siempre|suelo))/],
    ['automatica', /(se acuerde|que aprenda|recuerde (que|como)|aprenda de)/],
    ['proyecto', /(definicion|kpi|formula|regla de|todo el proyecto|el equipo|mis companeros|siempre en este proyecto)/],
  ];
  const RESPONDEDOR = {
    id: 'mem-donde',
    titulo: '¿Dónde debe recordarse esto?',
    etiqueta: 'Se guarda en',
    intro: 'Describe lo que quieres que Claude recuerde (o no) y te digo dónde va: la conversación, CLAUDE.md, una regla por carpeta, tu archivo personal, la memoria automática o una barrera. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: la definición de rotación voluntaria',
    ejemplos: ['Excluir a los becarios solo en este informe', 'La definición de rotación voluntaria', 'En la carpeta datos, las fechas van en DD/MM/AAAA', 'Prefiero las respuestas en tablas', 'Que nunca lea el archivo .env', 'Que se acuerde de que el comité es el primer jueves'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? SITIOS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Quiero que tengas en cuenta esto: "${texto}". ¿Dónde lo guardo: solo en esta conversación, en CLAUDE.md, en una regla de .claude/rules/ con paths, en mi CLAUDE.md personal, en tu memoria automática, o es algo que necesita un permiso o un hook? Explícame por qué antes de guardarlo.`,
  };

  const MONTAJE = {
    id: 'mem-montaje',
    titulo: 'La memoria de un proyecto heredado',
    intro: 'Así estaba la memoria del proyecto de absentismo que heredas. Pulsa lo que esté mal.',
    lineas: [
      { t: 'CLAUDE.md (612 líneas)', fallo: 'Muy por encima de las 200 líneas recomendadas: coste fijo enorme y reglas que se diluyen. Lo de consulta, a skills o reglas por zona.' },
      { t: '  "IMPORTANTE: NUNCA leas el .env"', fallo: 'Una prohibición escrita como memoria es una petición. La garantía es un permiso deny Read(./.env).' },
      { t: '  "Este mes, excluir el centro de Lyon"', fallo: 'Puntual en la memoria de largo plazo: dentro de tres meses seguirá excluyéndolo.' },
      { t: '.cursorrules (reglas de cuando se usaba Cursor)', fallo: 'Claude Code no lo lee. Si sus reglas valen, se pasan a CLAUDE.md o a .claude/rules/.' },
      { t: 'AGENTS.md y CLAUDE.md con reglas distintas', fallo: 'Con los dos, Claude Code lee CLAUDE.md. Las reglas de AGENTS.md no se aplican: mejor un único origen (CLAUDE.md que importe @AGENTS.md).' },
      { t: '.claude/rules/datos.md con paths: datos/**' },
      { t: 'CLAUDE.local.md con las definiciones de KPI', fallo: 'CLAUDE.local.md es personal y no va a git: tus compañeros no tendrían las definiciones. Van en CLAUDE.md.' },
      { t: 'memoria automática: 40 notas, la más antigua de hace un año', fallo: 'Nadie la revisa: notas caducadas que se aplican como si fueran ciertas. Se carga hasta 200 líneas de MEMORY.md.' },
      { t: '~/.claude/CLAUDE.md: "respóndeme en tablas"' },
    ],
  };

  const A_FONDO = [
    { t: 'Corto plazo: la conversación', d: 'Todo lo que se ha dicho y leído en esta sesión. Se vacía con <span class="font-mono text-[13px]">/clear</span> y se resume con <span class="font-mono text-[13px]">/compact</span>. Es la memoria más barata y la que más se pierde.' },
    { t: 'Largo plazo que escribes tú: CLAUDE.md', d: 'Se cargan y se suman varios: el personal (<span class="font-mono text-[13px]">~/.claude/CLAUDE.md</span>), el del proyecto (<span class="font-mono text-[13px]">./CLAUDE.md</span>, va a git) y el local (<span class="font-mono text-[13px]">CLAUDE.local.md</span>, fuera de git). Si se contradicen, Claude puede seguir cualquiera.' },
    { t: 'Por zonas: .claude/rules/', d: 'Archivos con la cabecera <span class="font-mono text-[13px]">paths:</span> que se cargan solo al leer o editar archivos que coinciden. Sin <span class="font-mono text-[13px]">paths</span>, se cargan siempre. Es lo mismo que <span class="font-mono text-[13px]">.cursor/rules/</span> en Cursor; <span class="font-mono text-[13px]">AGENTS.md</span> es el formato que comparten varias herramientas, y Claude Code solo lo lee si no hay CLAUDE.md.' },
    { t: 'Largo plazo que escribe Claude: memoria automática', d: 'Notas (sobre ti, correcciones, el proyecto, referencias) en <span class="font-mono text-[13px]">~/.claude/projects/&lt;proyecto&gt;/memory/</span>. Se cargan las primeras 200 líneas o 25 KB de MEMORY.md. Es local a tu ordenador: no viaja con git.' },
    { t: 'Qué sobrevive a /compact', d: 'El CLAUDE.md de la raíz, las reglas sin paths y la memoria automática se vuelven a cargar desde disco. Lo que solo estaba en la conversación se resume, y los detalles pueden perderse.' },
    { t: 'Memoria no es obligación', d: 'Todo lo anterior es contexto: Claude lo sigue casi siempre. Para lo que no puede fallar, permisos y hooks.' },
  ];
  const COMPARATIVA = {
    titulo: 'Dónde se recuerda cada cosa',
    cols: ['Quién lo escribe y quién lo ve', 'Úsalo para', 'No lo uses para'],
    filas: [
      { nombre: 'Conversación', celdas: ['Tú y Claude; solo esta sesión.', 'Lo puntual: “solo para este informe”.', 'Algo que querrás mañana.'] },
      { nombre: 'CLAUDE.md del proyecto', celdas: ['Tú; todo el equipo (va a git).', 'Definiciones, reglas de datos, cómo trabajamos.', 'Métodos largos u ocasionales: a skills.'] },
      { nombre: '.claude/rules/ con paths', celdas: ['Tú; todo el equipo, solo en esa zona.', 'Reglas de una carpeta (datos/, src/).', 'Reglas generales: CLAUDE.md.'] },
      { nombre: 'Personal (~/.claude/CLAUDE.md, CLAUDE.local.md)', celdas: ['Tú; solo tú.', 'Tus preferencias de trabajo.', 'Reglas del proyecto: tus compañeros no las verán.'] },
      { nombre: 'Memoria automática', celdas: ['Claude; solo en tu ordenador.', 'Lo que aprende de cómo trabajas.', 'Reglas del equipo, o sin revisarla nunca.'] },
    ],
    nota: 'Y lo que no puede fallar no es memoria: permisos y hooks.',
  };
  const ARBOL = {
    id: 'mem-arbol',
    titulo: '¿Dónde debe recordarse esto?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Es algo que no puede pasar nunca?', si: 'barrera', no: 'q2' },
      q2: { p: '¿Vale solo para la tarea de hoy?', si: 'hoy', no: 'q3' },
      q3: { p: '¿Es preferencia tuya, no del proyecto?', si: 'personal', no: 'q4' },
      q4: { p: '¿Solo importa al trabajar con ciertos archivos o carpetas?', si: 'carpeta', no: 'proyecto' },
    },
    resultados: {
      barrera: { t: 'Permiso o hook (y explicado en CLAUDE.md)', porque: 'La memoria se sigue casi siempre; una barrera, siempre.', ojo: 'Siguientes lecciones del pilar.' },
      hoy: { t: 'En la conversación', porque: 'Puntual: que se olvide con /clear.', ojo: 'Dilo: “no lo guardes”.' },
      personal: { t: 'Tu CLAUDE.md personal o CLAUDE.local.md', porque: 'Tus preferencias, sin imponerlas al equipo.', ojo: 'La memoria automática también aprende preferencias: revísala.' },
      carpeta: { t: '.claude/rules/ con paths', porque: 'Se carga solo cuando hace falta.', ojo: 'Comprueba los globs: una ruta mal escrita y la regla no se carga nunca.' },
      proyecto: { t: 'CLAUDE.md del proyecto', porque: 'Vale para todos, siempre, y viaja con git.', ojo: 'Comprobable y corto.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Claude aplica algo que pedí una sola vez hace semanas.', causa: 'Quedó en la memoria automática.', arreglo: 'Revisa las notas (/memory) y borra lo puntual.' },
    { sintoma: 'En el otro ordenador, Claude no sabe lo que sabía.', causa: 'Estaba en la memoria automática o en CLAUDE.local.md, que no viajan.', arreglo: 'Lo que deba saberse en todas partes, a CLAUDE.md o a reglas en git.' },
    { sintoma: 'Tras /compact, Claude olvida una norma.', causa: 'Solo estaba en la conversación.', arreglo: 'Si es duradera, a CLAUDE.md o a una regla sin paths.' },
    { sintoma: 'Una regla de la carpeta datos/ no se aplica nunca.', causa: 'El glob de paths no coincide con las rutas reales.', arreglo: 'Pide a Claude que lea un archivo de esa carpeta y compruebe con /context que la regla se carga.' },
  ];
  const AMBITOS = {
    intro: 'Las mismas capas; cambia qué es puntual y qué es regla.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Asistente que analiza tu cartera.', cambia: 'Perfil de riesgo en tu CLAUDE.md personal; reglas de datos-cartera/ en una regla con paths; la operación de hoy, en la conversación.', riesgo: 'Que la memoria automática guarde posiciones concretas que cambian cada semana.' },
      { ambito: 'Brecha salarial', caso: 'Registro retributivo anual.', cambia: 'Categorías y regla de 5 en CLAUDE.md; las excepciones de este año, en la conversación y en docs/decisiones.md.', riesgo: 'Excepciones de un año aplicadas al siguiente.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Auditar la memoria de un proyecto',
    encargo: 'Heredas un proyecto en el que Claude “hace cosas raras” que nadie le ha pedido.',
    planteamiento: [
      '¿Qué decido? Qué se queda, qué se mueve y qué se borra.',
      '¿Qué no sabe Claude? Qué es puntual y qué es regla: eso lo decides tú.',
      '¿Cómo se verifica? Con /clear y una pregunta de comprobación.',
      '¿Riesgos? Borrar una regla que sí era necesaria.',
    ],
    partes: [
      { etiqueta: 'Inventario', texto: 'Haz un inventario de todo lo que se carga en este proyecto: CLAUDE.md (todos los niveles), .claude/rules/, AGENTS.md o .cursorrules si existen, y tu memoria automática. Para cada pieza: líneas y qué contiene.', por: 'Muchos problemas vienen de capas que nadie recordaba.' },
      { etiqueta: 'Clasificación', texto: 'Clasifica cada instrucción: regla del proyecto, regla de una carpeta, preferencia personal, algo puntual o caducado, o algo que no puede fallar (necesita barrera). Señala contradicciones entre capas.', por: 'Clasificar por alcance decide el sitio.' },
      { etiqueta: 'Propuesta', texto: 'Propón dónde va cada una, en una tabla: instrucción | dónde está | dónde debería estar | por qué. No cambies nada todavía.', por: 'Decides con la tabla delante.' },
    ],
    descartado: 'Borrar la memoria automática entera y empezar de cero: se pierden aprendizajes útiles (cómo prefieres las tablas, qué cifras verificar) junto con los errores.',
    cierre: 'Repite esta auditoría cada pocas semanas: la memoria también se ensucia.',
  };
  const REGLA_DATOS = `---
paths:
  - "datos/**"
---
# Reglas para los datos
- La exportación de People Connect usa fechas DD/MM/AAAA.
- Nunca modifiques datos/crudos/: escribe en datos/procesados/.
- Antes de guardar un procesado, la plantilla debe cuadrar con nómina.`;

  const RECAMARA = [
    {
      id: 'mem-auditar',
      titulo: 'Auditar la memoria de un proyecto',
      cuando: 'Heredas un proyecto o Claude aplica cosas que nadie le ha pedido.',
      texto: `Haz un [[inventario antes de actuar|inventario]] de todo lo que se carga en este proyecto: CLAUDE.md de todos los niveles, .claude/rules/, AGENTS.md o .cursorrules y tu memoria automática.

Clasifica cada instrucción por su [[alcance|alcance]]: proyecto, carpeta, personal, puntual o caducada. Lo que no puede fallar, márcalo para una [[barrera técnica|barrera]].

Tabla: instrucción | dónde está | dónde debería estar | por qué. No cambies nada todavía.`,
    },
    {
      id: 'mem-regla-zona',
      titulo: 'Crear una regla para una carpeta',
      cuando: 'Una norma solo importa al trabajar con ciertos archivos.',
      texto: `Crea .claude/rules/{{tema}}.md con paths: {{carpeta}}/** y estas reglas [[comprobables|comprobable]]: {{REGLAS}}.

Después, lee un archivo de esa carpeta y confirma que la regla se ha cargado. Así no es [[coste fijo de contexto|coste-fijo]]: solo se carga cuando hace falta.`,
    },
  ];

  window.LECCIONES['infraestructura/memoria'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "memoria-capas" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'En noviembre el cierre volvió a excluir a los becarios. Yo solo lo había pedido para el informe de octubre.',
        quien: 'Lo que pasa cuando no sabes qué recuerda tu sistema.',
        texto: 'Un sistema que olvida lo importante es inútil; uno que recuerda lo que no debe es peligroso. Claude tiene varias memorias: la conversación, los CLAUDE.md, las reglas por carpeta y una memoria automática que escribe él. Decidir qué va en cada una, y revisarlas, es parte de dejar un proyecto listo para otros.',
      })}

      ${enUnMinuto([
        { t: 'Hoy, en la conversación', d: 'Lo puntual se dice y se olvida. Dilo: “no lo guardes”.' },
        { t: 'Siempre, en archivos', d: 'CLAUDE.md para el equipo, reglas con paths para una carpeta, tu archivo personal para tus preferencias.' },
        { t: 'La automática, revisada', d: 'La escribe Claude y vive en tu ordenador: revisa sus notas cada pocas semanas.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'infraestructura/memoria',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Los becarios que vuelven', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">Pregunta de dónde sale</span> una instrucción que no has dado: CLAUDE.md, reglas o memoria automática.</p>
              <p><span class="text-white">Lo puntual no se guarda.</span> Lo del equipo, a git.</p>
              <p><span class="text-white">Revisa la memoria automática</span> como revisarías las notas de un compañero.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para la memoria', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿Dónde se recuerda?', html: respondedor(RESPONDEDOR) },
          { id: 'arregla', t: 'Arréglalo', sub: 'Una memoria heredada', html: encuentraFallos(MONTAJE) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Las capas de memoria (consulta)', html: `
            ${esquema({
              titulo: 'qué se carga y cuándo',
              nodos: [
                { quien: 'Tú', t: '~/.claude/CLAUDE.md', d: 'Siempre, en todos tus proyectos.' },
                { quien: 'Código', t: 'CLAUDE.md', d: 'Siempre, en este proyecto (git).' },
                { quien: 'Claude', t: 'Memoria automática', d: 'Siempre: MEMORY.md, en tu ordenador.' },
                { quien: 'Código', t: '.claude/rules/', d: 'Al tocar archivos de su zona.' },
                { quien: 'Tú', t: 'Conversación', d: 'Hasta /clear.' },
              ],
              nota: 'Todas se suman. Si se contradicen, Claude puede seguir cualquiera: un único sitio para cada regla.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de una memoria desordenada', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'La memoria del Copiloto', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: auditar la memoria')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Ordenamos la memoria del Copiloto',
              tiempo: '20 min',
              donde: 'En people-analytics, con Claude Code.',
              pasos: [
                { t: 'Audita', detalle: 'Usa el prompt comentado de arriba.', espera: 'Una tabla con cada instrucción, dónde está y dónde debería estar.' },
                { t: 'Mueve y borra', copiar: 'Aplica la tabla: mueve cada instrucción a su sitio y borra lo puntual o caducado de la memoria automática. Enséñame el antes y el después de CLAUDE.md.', espera: 'CLAUDE.md más corto; reglas de datos/ en su archivo.' },
                { t: 'Comprueba tras /clear', detalle: 'Ejecuta /clear y después pregunta:', copiar: '¿Qué reglas de datos tiene este proyecto y de dónde sale cada una? ¿Excluyes a los becarios?', espera: 'Tras /clear, Claude responde con las reglas del proyecto y no aplica nada puntual.' },
                { t: 'Commit', copiar: 'Haz commit de los cambios de CLAUDE.md y .claude/rules/: "Memoria del Copiloto ordenada".', espera: 'Lo del equipo, en git; la memoria automática se queda en tu ordenador.' },
              ],
            })}
            ${plantilla('Plantilla: .claude/rules/datos.md', REGLA_DATOS, 'Se carga solo al leer o editar archivos de datos/.')}
            ${hazloAhora({
              minutos: 10,
              texto: 'Ejecuta /memory en tu proyecto real y lee las notas de la memoria automática. Marca cuáles son puntuales, cuáles caducadas y cuáles deberían estar en CLAUDE.md.',
              entregable: 'una memoria limpia y la lista de lo que pasa al equipo.',
            })}
            ${retoConSolucion({
              titulo: 'Decide dónde va cada cosa del panel de vivienda',
              nivel: 'sin ayuda',
              enunciado: 'Cinco instrucciones: (1) “usa siempre el IPC armonizado para deflactar”; (2) “en la carpeta descargas/, no renombres los archivos de Eurostat”; (3) “este trimestre, excluye Irlanda por el cambio de serie”; (4) “prefiero los gráficos sin título”; (5) “nunca publiques el panel sin que lo revise”. ¿Dónde va cada una?',
              pistas: ['¿Cuál es puntual?', '¿Cuál solo importa en una carpeta?', '¿Cuál no puede fallar?'],
              solucion: `1 → CLAUDE.md del proyecto (regla de método, para todos)
2 → .claude/rules/descargas.md con paths: descargas/**
3 → la conversación de este trimestre (+ docs/decisiones.md)
4 → tu ~/.claude/CLAUDE.md (preferencia personal)
5 → permiso o hook que bloquee publicar; explicado en CLAUDE.md`,
              comentarios: ['La 3 es la trampa: si se guarda, Irlanda desaparece para siempre.', 'La 5 no es memoria: es una barrera.'],
            })}
            ${fichaEnlace('memoria-capas', 'Las capas de memoria', 'Conversación, CLAUDE.md, reglas por carpeta, personal y memoria automática: qué va en cada una y los síntomas de una memoria desordenada.')}
            ${versionCliente('Al entregar un proyecto, la memoria se entrega ordenada: CLAUDE.md corto y comprobable, reglas por zona y ninguna dependencia de tu memoria automática, que no viaja. El cliente debe obtener el mismo comportamiento en su ordenador.')}
            ${piezaInsignia('El Copiloto recuerda lo que debe: reglas del equipo en git, reglas de datos por zona y nada puntual convertido en norma.')}
            ${repaso([
              { p: '¿Quién escribe la memoria automática y dónde vive?', r: 'Claude, en tu ordenador (~/.claude/projects/…/memory/). No viaja con git.' },
              { p: '¿Cuándo se carga una regla de .claude/rules/ con paths?', r: 'Al leer o editar archivos que coinciden con sus rutas.' },
              { p: '¿Qué es .cursorrules y lo lee Claude Code?', r: 'El formato antiguo de reglas de Cursor. Claude Code no lo lee: sus reglas se pasan a CLAUDE.md o a .claude/rules/.' },
              { p: '¿Dónde va una instrucción que vale solo para hoy?', r: 'En la conversación, diciendo que no se guarde.' },
            ])}
          ` },
        ],
      })}

      ${fuente('memoria: documentación oficial de Claude Code (code.claude.com/docs/en/memory y /context-window) y de Cursor (cursor.com/docs/context/rules), consultadas en noviembre de 2026.')}
    `,
  };
})();
