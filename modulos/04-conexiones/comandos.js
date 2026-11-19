// Pilar 04, lección "Comandos personalizados: cuándo y cómo" (Decisión de arquitecto, formato v3)
// Fuente: code.claude.com/docs/en/skills (ver docs/fuentes.md)
// Caso: el cierre mensual del Copiloto convertido en /cierre-mensual.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const LUGARES = [
    { id: 'proyecto', donde: 'Comando del proyecto', ruta: '.claude/skills/cierre-mensual/SKILL.md', quien: 'Lo tiene cualquiera que clone el repositorio.', cuando: 'Flujos de este proyecto: viajan con git y el equipo trabaja igual.' },
    { id: 'personal', donde: 'Comando personal', ruta: '~/.claude/skills/<nombre>/SKILL.md', quien: 'Solo tú, en todos tus proyectos.', cuando: 'Hábitos tuyos que no dependen de un proyecto.' },
    { id: 'clasico', donde: 'Formato clásico', ruta: '.claude/commands/<nombre>.md', quien: 'Sigue funcionando. Si hay uno con el mismo nombre en skills/, gana la skill.', cuando: 'Si tienes comandos antiguos. Para los nuevos, skills/: admite archivos de apoyo.' },
    { id: 'project-web', donde: 'Claude.ai · Project', ruta: 'Project → Instrucciones', quien: 'No hay comandos, pero sí instrucciones fijas.', cuando: 'La versión “sin Claude Code” de una receta: solo escribes el mes.' },
  ];

  const A_FONDO = [
    { t: 'La receta se expande al lanzarla', d: `Al escribir ${codigo('/cierre-mensual 2026-10')}, Claude Code inserta el cuerpo de SKILL.md en la conversación, con ${codigo('$ARGUMENTS')} sustituido por “2026-10”. A partir de ahí, Claude sigue los pasos como si se los hubieras escrito tú.` },
    { t: 'Quién lo lanza', d: `Por defecto, tú y Claude. ${codigo('disable-model-invocation: true')}: solo tú, y su descripción ni siquiera ocupa contexto. ${codigo('user-invocable: false')}: solo Claude (conocimiento de fondo, no un comando).` },
    { t: 'Argumentos', d: `${codigo('$ARGUMENTS')} recoge todo lo que escribes detrás; ${codigo('$0')}, ${codigo('$1')}… cada palabra por separado. ${codigo('argument-hint')} es la pista que ves al autocompletar.` },
    { t: 'Permisos durante el comando', d: `${codigo('allowed-tools')} permite esas herramientas sin preguntarte durante el turno en que se lanza. No prohíbe las demás: tus reglas de permisos siguen mandando.` },
    { t: 'Un comando no es una garantía', d: 'Sigue siendo una instrucción que Claude interpreta. Lo hace igual cada vez mucho más que una petición suelta, pero lo que no puede fallar se comprueba con código (un script de verificación) o con un hook.' },
    { t: 'El comando dice qué hacer si algo falla', d: 'La parte más olvidada. Un comando bien escrito dice “si falla, detente y enséñamelo”. Sin eso, Claude intenta arreglar los errores por su cuenta, que en un cierre es lo más peligroso.' },
  ];

  const COMANDO = `---
name: cierre-mensual
description: Ejecuta el cierre mensual de RR. HH. del Copiloto (pipeline, verificación de cifras y borrador del informe para dirección). Úsalo cuando se pida el cierre de un mes.
argument-hint: "[AAAA-MM]"
disable-model-invocation: true
allowed-tools: Bash(python src/*) Read
---

# Cierre mensual de RR. HH.

Mes a cerrar: $ARGUMENTS (formato AAAA-MM). Si está vacío, pregunta qué mes antes de empezar.

## Pasos
1. Comprueba que existe la exportación de People Connect de ese mes. Mientras desarrollamos, usa solo datos/ficticios/.
2. Ejecuta \`python src/cierre.py --mes $ARGUMENTS\`. Si falla, detente y muestra el error: no lo arregles por tu cuenta.
3. Ejecuta \`python src/verificar_cifras.py\`. Si alguna cifra no cuadra, detente y dime cuál.
4. Comprueba que ninguna tabla de salidas/ muestra grupos de menos de 5 personas.
5. Redacta el borrador en salidas/informe_$ARGUMENTS.md siguiendo prompts/resumen_direccion.md.
6. Resume en cinco líneas: KPI principales frente al mes anterior, avisos y qué debo revisar yo.

No envíes nada a nadie. El envío lo decido yo después de revisar.`;

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Cuatro formas de repetir un trabajo',
    cols: ['Cómo funciona', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Pedirlo a mano', celdas: ['Lo escribes cada vez.', 'Es puntual o cambia mucho de una vez a otra.', 'Lo has pedido tres veces, u olvidar un paso es caro.'] },
      { nombre: 'Comando solo para ti', celdas: ['SKILL.md con disable-model-invocation: true.', 'Flujo repetido cuyo inicio decides tú, sobre todo si envía, publica o borra.', 'Claude debería aplicarlo solo, sin que te acuerdes de lanzarlo.'] },
      { nombre: 'Comando compartido', celdas: ['SKILL.md que lanzas tú o Claude.', 'Flujo útil y sin riesgo que Claude puede proponer cuando encaja.', 'Tiene consecuencias: Claude podría lanzarlo cuando no toca.'] },
      { nombre: 'Script', celdas: ['Código que se ejecuta igual siempre.', 'Los pasos son exactos y no necesitan criterio.', 'Hay que interpretar, redactar o decidir: eso lo hace el comando, que puede llamar al script.'] },
    ],
    nota: 'La combinación ganadora suele ser un comando que llama a scripts: el código hace lo exacto y el comando pone el orden, las paradas y el criterio.',
  };

  const ARBOL = {
    id: 'comandos-arbol',
    titulo: '¿Lo convierto en comando?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Todos los pasos son exactos, sin interpretar ni redactar nada?', ayuda: 'Renombrar archivos, unir dos CSV, calcular una tabla.', si: 'script', no: 'q2' },
      q2: { p: '¿Es puntual, o aún cambia mucho de una vez a otra?', ayuda: 'Si ya lo has pedido tres veces igual, o olvidar un paso es caro (datos personales, cifras para dirección), responde que no.', si: 'mano', no: 'q3' },
      q3: { p: '¿Envía, publica, borra o tiene consecuencias que no se deshacen?', si: 'solo-tu', no: 'q4' },
      q4: { p: '¿Debe empezar solo cuando tú lo decides (por ejemplo, al cerrar el mes)?', si: 'solo-tu', no: 'compartido' },
    },
    resultados: {
      script: { t: 'Un script (y quizá un comando que lo llame)', porque: 'Lo exacto lo hace mejor el código: siempre igual y gratis.', ojo: 'Si además hay que revisar o redactar, el comando llama al script y añade el criterio.' },
      mano: { t: 'Pídelo a mano, de momento', porque: 'Aún no sabes si se repite igual: un comando prematuro fija pasos que todavía cambian.', ojo: 'Apunta cada vez que lo pidas. A la tercera, vuelve aquí.' },
      'solo-tu': { t: 'Comando con disable-model-invocation: true', porque: 'Tú decides cuándo empieza; Claude no puede lanzarlo por su cuenta.', ojo: 'Escribe qué hacer si un paso falla: “detente y enséñamelo”.' },
      compartido: { t: 'Comando que también puede lanzar Claude', porque: 'Útil y sin riesgo: Claude puede proponerlo cuando encaja con lo que pides.', ojo: 'Su descripción ocupa contexto siempre: que sea corta y diga cuándo usarlo.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Claude lanzó el cierre a mitad de mes, con datos incompletos.', causa: 'El comando no tiene disable-model-invocation: true.', arreglo: 'Añádelo: el cierre empieza cuando tú lo decides.' },
    { sintoma: 'Un paso falló y Claude “lo arregló” cambiando el script sin decírmelo.', causa: 'El comando no dice qué hacer si algo falla.', arreglo: 'Añade a cada paso crítico: “si falla, detente y enséñame el error”.' },
    { sintoma: 'El comando me pregunta permiso en cada script.', causa: 'Faltan las herramientas que usa en allowed-tools.', arreglo: 'Añade, por ejemplo, Bash(python src/*). Solo lo que el comando necesita.' },
    { sintoma: 'Escribo /cierre-mensual y no aparece.', causa: 'Archivo en sitio equivocado o mal nombrado.', arreglo: 'Debe ser .claude/skills/cierre-mensual/SKILL.md (con mayúsculas). /skills lista los que Claude Code ve.' },
    { sintoma: 'Cada mes el resultado sale con una estructura distinta.', causa: 'Pasos vagos (“analiza los datos”) que dejan demasiada libertad.', arreglo: 'Pasos numerados y concretos, con el archivo de entrada, el de salida y el formato.' },
    { sintoma: 'Tengo 25 comandos y no recuerdo la mitad.', causa: 'Comandos para tareas puntuales.', arreglo: 'Borra los que no has usado en tres meses. /skill-doctor señala los que nunca se usan.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { 'solo-tu': 'Comando solo para ti', compartido: 'Comando compartido', script: 'Script', regla: 'Línea en CLAUDE.md', mano: 'Pedirlo a mano' };

  const CASOS_1 = [
    { s: 'Cada primer lunes de mes: ejecutar el pipeline, comprobar cifras y dejar el borrador del informe.', ok: 'solo-tu', por: 'Flujo repetido que empiezas tú cuando cierra el mes. Si Claude pudiera lanzarlo solo, lo haría con datos incompletos.' },
    { s: 'Enviar el informe a la directora por email.', ok: 'solo-tu', por: 'Enviar no tiene vuelta atrás: solo cuando tú lo decides, después de revisar.' },
    { s: 'Que todo el código Python del proyecto lleve comentarios en español.', ok: 'regla', por: 'No es un flujo, es una norma que vale siempre.' },
    { s: 'Unir la exportación de altas y la de bajas de People Connect en un solo CSV.', ok: 'script', por: 'Pasos exactos sin criterio: código. El comando del cierre puede llamarlo.' },
    { s: 'Hoy, una vez, renombrar cinco exportaciones antiguas.', ok: 'mano', por: 'No se repite: un comando para algo puntual es complejidad sin beneficio.' },
    { s: 'Explicar en lenguaje sencillo una tabla de KPI cuando alguien del equipo lo pide.', ok: 'compartido', por: 'Útil, sin riesgo y Claude puede proponerlo cuando encaja.' },
  ];

  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Cada viernes: descargar precios, recalcular señales y generar el informe de la semana.', ok: 'solo-tu', por: 'Flujo repetido que empiezas tú; además, no quieres que se recalcule a mitad de semana.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Calcular la rentabilidad acumulada a partir de las operaciones.', ok: 'script', por: 'Cálculo exacto: código, siempre igual.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Publicar el panel actualizado en la web del proyecto.', ok: 'solo-tu', por: 'Publicar es visible para otros: solo cuando tú lo decides.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Explicar qué significa el índice de asequibilidad a quien lo pregunte.', ok: 'compartido', por: 'Sin riesgo y útil en cualquier momento.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Cada año: preparar el registro retributivo con el mismo formato oficial.', ok: 'solo-tu', por: 'Repetido, con formato fijo y con consecuencias legales: tú decides cuándo.' },
    { s: '<span class="text-tenue">Operaciones ·</span> “Las fechas siempre en formato AAAA-MM-DD.”', ok: 'regla', por: 'Norma corta y permanente.' },
  ];

  const OPCIONES_3 = { bien: 'Está bien', 'falta-bloqueo': 'Falta que solo lo lance yo', 'falta-parada': 'Falta qué hacer si falla', vago: 'Pasos demasiado vagos' };
  const CASOS_3 = [
    { s: 'Comando /publicar-panel sin disable-model-invocation.', ok: 'falta-bloqueo', por: 'Publicar tiene consecuencias: Claude no debe poder lanzarlo solo.' },
    { s: '“1. Analiza los datos. 2. Saca conclusiones. 3. Haz el informe.”', ok: 'vago', por: 'Sin archivos, formato ni criterio: cada mes saldrá distinto.' },
    { s: '“2. Ejecuta src/cierre.py. 3. Ejecuta src/verificar_cifras.py. 4. Redacta.” (nada más)', ok: 'falta-parada', por: 'Si la verificación falla, ¿qué hace? Sin “detente”, seguirá redactando con cifras malas.' },
    { s: 'disable-model-invocation: true, pasos numerados con archivos, “si falla, detente” y “no envíes nada”.', ok: 'bien', por: 'Tiene todo: quién lo lanza, qué hace, cuándo para y qué no hace nunca.' },
    { s: 'Comando /borrar-temporales que Claude puede lanzar cuando lo crea útil.', ok: 'falta-bloqueo', por: 'Borrar no se deshace: solo tú.' },
  ];

  const RETO_SOLUCION = `---
name: informe-clima
description: Prepara el informe trimestral de la encuesta de clima para el comité. Úsalo al cerrar cada trimestre de encuesta.
argument-hint: "[AAAA-T]"
disable-model-invocation: true
allowed-tools: Bash(python src/*) Read
---

# Informe de clima: $ARGUMENTS

1. Ejecuta \`python src/cribar_comentarios.py --trimestre $ARGUMENTS\`. Si falla, detente.
2. Clasifica con prompts/clasificar_comentarios.md y el esquema JSON. Los de confianza baja, a salidas/revision_manual.csv.
3. Si hay más de un 15 % en revisión manual, detente y avísame antes de seguir.
4. Redacta con prompts/resumen_direccion.md y ejecuta \`python src/verificar_cifras.py\`. Si una cifra no cuadra, detente.
5. Ningún grupo de menos de 5 personas en ninguna tabla.
6. Resume: tres temas principales, cambio frente al trimestre anterior y qué debo revisar.

No envíes nada.`;

  // ---------- Etapa 4 · Aplicar ----------
  const COMENTADO = {
    titulo: 'Pedir a Claude que convierta tu proceso en comando',
    encargo: 'Que el cierre no dependa de que yo me acuerde de cada paso.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Que el cierre sea repetible y que Marta lo pueda lanzar.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Qué pasos hago de verdad y en qué orden. Están en docs/proceso-actual.md y en los scripts de src/.',
      '<span class="text-white">¿Cómo se verifica?</span> Lanzándolo en una sesión nueva y provocando un fallo: debe pararse.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que el comando envíe algo o arregle errores por su cuenta. Lo prohíbo por escrito.',
    ],
    partes: [
      { etiqueta: 'Contexto', texto: 'Lee docs/proceso-actual.md y los scripts de src/. Quiero convertir el cierre mensual de RR. HH. en un comando de Claude Code.', por: 'Claude parte de tu proceso real, no de un cierre genérico.' },
      { etiqueta: 'La tarea', texto: 'Crea .claude/skills/cierre-mensual/SKILL.md: recibe el mes (AAAA-MM) como argumento y sigue los pasos en el mismo orden que yo, llamando a los scripts que ya existen.', por: 'Reutilizar los scripts mantiene lo exacto en código; el comando solo ordena.' },
      { etiqueta: 'Las reglas de seguridad', texto: 'Solo lo lanzo yo (disable-model-invocation: true). Si un paso falla o una cifra no cuadra, detente y enséñamelo, sin arreglarlo. No envíes nada a nadie. Usa solo datos/ficticios/.', por: 'Son las tres cosas que convierten una receta en una receta segura: quién empieza, cuándo para y qué no hace nunca.' },
      { etiqueta: 'Verificación', texto: 'Antes de guardarlo, enséñame el archivo. Después, dime cómo provocar un fallo en el paso de verificación para comprobar que se detiene.', por: 'Pides la prueba junto con el comando: así no queda “hecho” sin probar.' },
    ],
    descartado: '“Haz un comando para el cierre.” Saldría un comando genérico que Claude podría lanzar solo, sin paradas, y quizá con un paso de envío incluido “para ahorrarte trabajo”.',
    cierre: 'Vale para cualquier proceso repetido: cambia el documento del proceso, el nombre y el argumento.',
  };

  const AMBITOS = {
    intro: 'La receta segura es la misma en cualquier ámbito: quién la lanza, qué pasos exactos, cuándo se detiene y qué no hace nunca.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: '/informe-semanal para el TFM de trading.', cambia: 'El argumento es la semana; los pasos llaman a los scripts de señales y backtest. Se detiene si faltan datos de algún día.', riesgo: 'Recalcular con datos incompletos y no darse cuenta: la parada por datos faltantes es obligatoria.' },
      { ambito: 'Vivienda y macroeconomía', caso: '/actualizar-panel cada trimestre.', cambia: 'Un paso compara las series nuevas con las anteriores y se detiene si Eurostat ha revisado datos pasados.', riesgo: 'Las revisiones de la fuente cambian el histórico sin avisar.' },
      { ambito: 'Brecha salarial', caso: '/registro-retributivo anual.', cambia: 'El formato de salida es oficial y fijo; el comando no redacta, rellena.', riesgo: 'Grupos pequeños por puesto y género: el paso de comprobación de mínimo 5 personas es imprescindible.' },
    ],
  };

  window.LECCIONES['conexiones/comandos'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "comandos"
    html: () => `
      ${encargo({
        cita: '¿Por qué el informe de octubre no cuadra con el de Finanzas?',
        quien: 'La directora de RR. HH., tercer mes de cierres con Claude.',
        texto: 'Cada mes le pides a Claude el cierre en seis mensajes. En octubre, con prisas, te saltaste “ejecuta verificar_cifras.py”, y una cifra mal calculada llegó al comité. Tu memoria es el punto débil del proceso. Un comando no se salta pasos, y además es lo que Marta necesita para hacer el cierre sin ti.',
      })}

      ${etapa(1, 'Entender', 'Qué es un comando, dónde vive y qué pasa por dentro cuando lo lanzas.')}

      <section class="space-y-4">
        ${apartado('Un comando es una receta con nombre')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Guardas los pasos en un archivo y les pones nombre. Desde entonces escribes ${codigo('/cierre-mensual 2026-10')} y Claude sigue la receta entera, igual cada vez. <span class="text-white">Regla de las tres veces:</span> si repites el mismo flujo tres veces, conviértelo en comando. Antes, si olvidar un paso es caro.</p>
        ${dondeVa(LUGARES, 'proyecto', `El comando del cierre va en el proyecto: así llega a Marta con un ${codigo('git pull')}.`)}
      </section>

      ${esquema({
        titulo: 'qué pasa al escribir /cierre-mensual 2026-10',
        nodos: [
          { quien: 'Tú', t: 'Lanzas el comando', d: 'Con el mes como argumento.' },
          { quien: 'Código', t: 'Claude Code expande la receta', d: 'Inserta SKILL.md con $ARGUMENTS = 2026-10.' },
          { quien: 'Claude', t: 'Sigue los pasos', d: 'Llama a los scripts en orden.' },
          { quien: 'Código', t: 'Scripts y verificación', d: 'Lo exacto lo hace Python.' },
          { quien: 'Claude', t: 'Se detiene o resume', d: 'Si algo no cuadra, para y te lo enseña.' },
        ],
        nota: 'El comando pone el orden y las paradas; los scripts, la exactitud. Ninguno de los dos envía nada.',
      })}

      ${aFondo('Cómo funciona un comando por dentro', A_FONDO)}

      <section class="space-y-4">
        ${apartado('El comando del cierre, línea a línea')}
        ${plantilla('.claude/skills/cierre-mensual/SKILL.md', COMANDO, 'La cabecera dice quién lo lanza y con qué permisos; el cuerpo, los pasos, cuándo parar y qué no hacer nunca.')}
      </section>

      ${etapa(2, 'Decidir', 'Comando, script, regla o nada: y si es comando, quién puede lanzarlo.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de un comando mal planteado', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto: tu cierre, otros proyectos y comandos ajenos que corregir.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Tu trabajo')}
        ${decide({ id: 'comandos-1', titulo: 'Seis situaciones de tu trabajo', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        ${decide({ id: 'comandos-2', titulo: 'Seis situaciones de cuatro proyectos', opciones: OPCIONES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Revisa comandos ajenos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Un compañero te enseña sus comandos. ¿Qué les falta?</p>
        ${decide({ id: 'comandos-3', titulo: 'Cinco comandos de un compañero', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Escribe el comando del informe de clima',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Escribe el SKILL.md de /informe-clima: recibe el trimestre (AAAA-T), criba, clasifica, redacta y verifica con los prompts y scripts del pilar 03. Decide quién lo lanza, qué permisos necesita, dónde se detiene y qué no hace nunca.',
        pistas: [
          '¿Qué pasa si la mitad de los comentarios salen con confianza baja?',
          '¿Qué scripts del pilar 03 puedes reutilizar?',
          '¿Qué comprobación de privacidad necesita una tabla por departamento?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'La parada del paso 3 (más de un 15 % en revisión) es una decisión de arquitecto: el umbral lo pones tú.',
          'Todos los pasos exactos llaman a scripts que ya existen; el comando no recalcula nada.',
          'El “no envíes nada” cierra el comando, igual que en el cierre mensual.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora con tu proceso: el prompt para crear el comando y la prueba de que se detiene.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: convertir el cierre en comando')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'El comando /cierre-mensual',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code.',
        pasos: [
          { t: 'Prepara el script para recibir el mes', copiar: 'Revisa src/cierre.py. Si no acepta ya un argumento --mes AAAA-MM, añádelo y haz que todos los pasos del pipeline usen ese mes. Enséñame el cambio antes de guardarlo.', espera: 'python src/cierre.py --mes 2026-10 funciona con los datos ficticios.' },
          { t: 'Crea el comando', detalle: 'Usa el prompt comentado de arriba, o crea el archivo a mano con la plantilla de la etapa 1.', espera: 'Al escribir /cie en Claude Code, aparece /cierre-mensual con la pista [AAAA-MM].' },
          { t: 'Lánzalo en una sesión nueva', copiar: '/cierre-mensual 2026-10', espera: 'Claude sigue los seis pasos en orden y termina con el resumen de cinco líneas, sin enviar nada.' },
          { t: 'Provoca un fallo', detalle: 'Cambia a mano una cifra en la salida o borra una columna del CSV ficticio y vuelve a lanzar el comando.', espera: 'Claude se detiene en la verificación y te dice qué no cuadra. Si intenta arreglarlo solo, refuerza ese paso.' },
          { t: 'Guárdalo para el equipo', copiar: 'Deshaz el cambio de prueba en los datos ficticios y haz un commit con .claude/skills/cierre-mensual/ y el cambio de src/cierre.py, con el mensaje "Comando /cierre-mensual (pilar 04)".', espera: 'Cualquiera que clone el repositorio tiene el comando.' },
        ],
      })}

      ${hazloAhora({
        minutos: 10,
        texto: 'En Claude.ai no hay comandos, pero sí el mismo hábito: guarda en un Project las instrucciones del informe que más repites, numeradas, con un “si falta un dato, pregúntame” y un “no inventes cifras”. La próxima vez, solo escribes el mes.',
        entregable: 'tu primera receta reutilizable en el trabajo, aunque aún no uses Claude Code allí.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('comandos', 'Comandos personalizados', 'Cuándo convertir algo en comando, quién debe poder lanzarlo y los síntomas de un comando mal planteado.')}

      ${versionCliente('Para un cliente, cada comando es un proceso documentado y repetible: “el cierre se hace con /cierre-mensual, y estos son sus seis pasos”. Eso es lo que permite que su equipo lo use sin ti, y lo que justifica un mantenimiento mensual en lugar de un trabajo de una sola vez.')}

      ${piezaInsignia('El cierre mensual ya es un comando: /cierre-mensual AAAA-MM ejecuta el pipeline, verifica las cifras, se detiene si algo no cuadra y deja el borrador sin enviar nada.')}

      ${repaso([
        { p: '¿Cuál es la regla para convertir algo en comando?', r: 'Repetir el mismo flujo tres veces, o antes si olvidar un paso es caro.' },
        { p: '¿Para qué sirve disable-model-invocation: true?', r: 'Para que solo tú lo lances: todo lo que envía, publica, borra o no debe arrancar solo.' },
        { p: '¿Qué hace allowed-tools, y qué no hace?', r: 'Permite esas herramientas sin preguntar durante ese turno. No prohíbe las demás.' },
        { p: '¿Qué reparto hay entre comando y scripts?', r: 'Los scripts hacen lo exacto; el comando pone el orden, las paradas y el criterio.' },
        { p: '¿Qué tres cosas convierten una receta en una receta segura?', r: 'Quién la lanza, cuándo se detiene y qué no hace nunca.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “Extend Claude with skills” (code.claude.com/docs/en/skills), consultada en noviembre de 2026.')}
    `,
  };
})();
