// Pilar 06, lección "Permisos en proyectos complejos" (Decisión de arquitecto, formato v4)
// Qué hace Claude sin preguntar, qué consulta y qué no hará nunca: allow, ask y deny, y sus límites.
// Fuente: code.claude.com/docs/en/permissions (ver docs/fuentes.md). Ejemplo real: .claude/settings.json de esta academia.

(function () {
  const { encargo, apartado, caja, fuente, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, respondedor, recamara } = window.Piezas;

  const SESION = {
    id: 'per-copiloto',
    titulo: 'La política de permisos del Copiloto, antes de que lo use otra persona',
    situacion: 'Marta va a usar el Copiloto la semana que viene. Hasta ahora aprobabas cada acción a mano; ella no sabrá qué es seguro. Necesitas que el proyecto decida por ella.',
    turnos: [
      { de: 'tu', t: 'Marta va a usar este proyecto. Propón los permisos de .claude/settings.json: qué puede hacer Claude sin preguntar (lo rutinario), qué debe consultar (lo arriesgado pero necesario) y qué no hará nunca. Ten en cuenta que hay datos personales en datos/crudos/ y claves en .env. Enséñame la propuesta con el porqué de cada regla.' },
      { de: 'claude', t: '<p><b>deny</b>: <span class="font-mono text-[13px]">Read(./.env)</span>, <span class="font-mono text-[13px]">Read(./.env.*)</span>, <span class="font-mono text-[13px]">Edit(./datos/crudos/**)</span>, <span class="font-mono text-[13px]">Bash(git push *)</span>.</p><p><b>ask</b>: <span class="font-mono text-[13px]">Bash(git commit *)</span>, <span class="font-mono text-[13px]">Edit(./CLAUDE.md)</span>, <span class="font-mono text-[13px]">Edit(./.claude/**)</span>.</p><p><b>allow</b>: <span class="font-mono text-[13px]">Bash(python src/cierre.py *)</span>, <span class="font-mono text-[13px]">Bash(pytest *)</span>, <span class="font-mono text-[13px]">Bash(git status *)</span>, <span class="font-mono text-[13px]">Bash(git diff *)</span>.</p><p>Nota: un deny de Read también impide editar ese archivo.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Tres listas con criterio: lo que no debe pasar nunca, lo que pasa con permiso y lo rutinario. Y las reglas van en .claude/settings.json, que viaja con git: Marta las recibe sin hacer nada.' },
      { de: 'tu', t: 'Con Bash(git push *) en deny, ¿es imposible hacer push?' },
      { de: 'claude', t: '<p>No del todo. Las reglas de Bash comparan el texto del comando: <span class="font-mono text-[13px]">git -C . push</span> o <span class="font-mono text-[13px]">bash -c "git push"</span> no coinciden con el patrón. La documentación lo advierte: una regla de Bash no es una frontera de seguridad.</p><p>Para garantizarlo: un hook PreToolUse que revise el comando completo, o el sandbox. Para este proyecto, además, no hay ningún remoto configurado: sin remoto no hay adónde hacer push.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Esta es la pregunta de arquitecto: ¿es una garantía o una petición más fuerte? Las reglas de Read y Edit las aplica Claude Code de verdad; las de Bash se pueden rodear. Por eso las capas: permisos, hook y, en lo más crítico, que el riesgo ni exista (sin remoto).' },
      { de: 'tu', t: 'Aplica la propuesta y comprueba que funciona: intenta leer .env y editar un archivo de datos/crudos/. Deberían fallar.' },
      { de: 'claude', t: '<p>Probado: <span class="font-mono text-[13px]">Read(.env)</span> → denegado por la regla del proyecto. <span class="font-mono text-[13px]">Edit(datos/crudos/plantilla.csv)</span> → denegado. <span class="font-mono text-[13px]">python src/cierre.py</span> → se ejecuta sin preguntar.</p>' },
    ],
  };

  const FRASES = {
    titulo: 'Las frases para los permisos',
    intro: 'Los permisos se piden, se prueban y se revisan como cualquier otra pieza.',
    frases: [
      { idea: 'Proponer la política', frase: 'Propón los permisos de .claude/settings.json: allow para lo rutinario, ask para lo arriesgado pero necesario y deny para lo que no debe pasar nunca. Con el porqué de cada regla.', nota: 'Pídela antes de que el proyecto lo use otra persona.' },
      { idea: 'Proteger secretos y datos', frase: 'Añade deny para Read(./.env), Read(./.env.*) y Edit(./datos/crudos/**).', nota: 'Un deny de Read también bloquea editar esa ruta.' },
      { idea: 'Probar que funciona', frase: 'Intenta {acción prohibida} y dime qué regla lo ha bloqueado.', nota: 'Una regla que no has probado es una suposición.' },
      { idea: 'Distinguir garantía de petición', frase: '¿Esta regla se puede rodear? Si sí, ¿qué hook o qué sandbox la garantizaría?', nota: 'Las reglas de Bash comparan texto: se pueden rodear.' },
      { idea: 'Lo tuyo, fuera del equipo', frase: 'Esta regla es solo para mí: ponla en .claude/settings.local.json.', nota: 'settings.local.json no va a git.' },
      { idea: 'Cambiar de modo', frase: 'Shift+Tab', nota: 'Alterna entre manual, aceptar ediciones, plan y auto. El modo no salta un deny.' },
    ],
  };

  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const LISTAS = {
    deny: { t: 'deny (no lo hará nunca)', porque: 'No debe pasar en ningún caso: leer secretos, tocar datos originales, publicar. El deny gana a cualquier allow de cualquier nivel.', ojo: 'Si es un comando de Bash, la regla se puede rodear: refuérzala con un hook o el sandbox.' },
    ask: { t: 'ask (que pregunte)', porque: 'Es arriesgado pero necesario: lo quieres hacer, con una persona que lo apruebe cada vez.', ojo: 'Si preguntas por todo, se acaba aprobando sin leer: reserva ask para lo que de verdad importa.' },
    allow: { t: 'allow (sin preguntar)', porque: 'Es rutinario y no tiene riesgo: leer el código, ejecutar las pruebas, ver el estado de git.', ojo: 'Patrones concretos (Bash(pytest *)), nunca Bash a secas.' },
    hook: { t: 'Un hook, no solo un permiso', porque: 'Depende del contenido (lo que se escribe, no la ruta): un permiso no mira dentro. Un hook PreToolUse sí.', ojo: 'Siguiente lección.' },
  };
  const REGLAS = [
    ['hook', /(que contenga|si contiene|con dni|con nombres|el contenido|que no escriba (nombres|dni)|datos personales en (las )?salidas)/],
    ['deny', /(\.env|clave|secret|contrasena|token|datos\/crudos|crudos|borrar|rm |push|publicar|nomina|dni|nunca)/],
    ['ask', /(commit|claude\.md|settings|instalar|pip install|enviar|subir|cambiar (la )?configuracion)/],
    ['allow', /(leer (el )?codigo|pytest|pruebas|tests|git status|git diff|git log|ejecutar el cierre|python src|listar|buscar)/],
  ];
  const RESPONDEDOR = {
    id: 'per-lista',
    titulo: '¿allow, ask o deny?',
    etiqueta: 'Va en',
    intro: 'Describe una acción y te digo en qué lista de permisos va, o si necesita un hook. Funciona por reglas, sin IA.',
    placeholder: 'Por ejemplo: leer el archivo .env',
    ejemplos: ['Leer el archivo .env', 'Editar los archivos de datos/crudos', 'Hacer commit', 'Ejecutar las pruebas con pytest', 'Que no escriba DNI en las salidas', 'Instalar una librería con pip install'],
    responder(texto) {
      const r = REGLAS.find(([, re]) => re.test(norm(texto)));
      return r ? LISTAS[r[0]] : null;
    },
    preguntaClaude: (texto) => `Quiero decidir el permiso para esto: "${texto}". ¿Va en allow, ask o deny en .claude/settings.json, con qué patrón exacto? ¿Se puede rodear la regla? Si sí, ¿qué hook lo garantizaría?`,
  };

  const SETTINGS_MALO = {
    id: 'per-settings',
    titulo: 'El settings.json que te pasan',
    intro: 'Permisos de un proyecto de nóminas heredado. Pulsa cada línea con un problema.',
    lineas: [
      { t: '"defaultMode": "bypassPermissions",', fallo: 'Salta todas las preguntas de permiso. En un proyecto con datos de nómina, nunca como modo por defecto.' },
      { t: '"allow": [' },
      { t: '  "Bash",', fallo: 'Bash a secas permite cualquier comando. Patrones concretos: Bash(pytest *), Bash(python src/cierre.py *).' },
      { t: '  "Read(./.env)",', fallo: 'Permite leer los secretos sin preguntar. Va en deny.' },
      { t: '  "Bash(git status *)"' },
      { t: '],' },
      { t: '"deny": [' },
      { t: '  "Bash(git push)",', fallo: 'Sin * solo coincide con el comando exacto “git push”: “git push origin main” pasaría. Bash(git push *). Y aun así se puede rodear: hook o sin remoto.' },
      { t: '  "Edit(./datos/crudos/*)"', fallo: 'Un * no baja a subcarpetas: datos/crudos/2026/archivo.csv quedaría editable. ./datos/crudos/**.' },
      { t: ']' },
      { t: '// "nunca leas nominas_dni.xlsx" (solo en CLAUDE.md)', fallo: 'Una prohibición escrita en CLAUDE.md es una petición. Deny Read(./datos/crudos/**) la garantiza.' },
    ],
  };

  const POLITICA = `{
  "permissions": {
    "allow": [
      "Bash(python src/cierre.py *)",
      "Bash(pytest *)",
      "Bash(git status *)",
      "Bash(git diff *)",
      "Bash(git log *)"
    ],
    "ask": [
      "Bash(git commit *)",
      "Bash(pip install *)",
      "Edit(./CLAUDE.md)",
      "Edit(./.claude/**)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./datos/crudos/**)",
      "Edit(./datos/crudos/**)",
      "Bash(git push *)",
      "Bash(rm -rf *)"
    ]
  }
}`;

  const A_FONDO = [
    { t: 'Las aplica Claude Code, no el modelo', d: '“Permission rules are enforced by Claude Code, not by the model.” CLAUDE.md da forma a lo que Claude intenta; los permisos, a lo que se le permite.' },
    { t: 'deny → ask → allow', d: 'Se evalúan en ese orden y gana la primera coincidencia. Un allow no abre excepciones en un deny, y un deny de cualquier nivel (personal, proyecto, empresa) no se puede revocar desde otro.' },
    { t: 'Dónde se escriben', d: '<span class="font-mono text-[13px]">.claude/settings.json</span> (el equipo, va a git), <span class="font-mono text-[13px]">.claude/settings.local.json</span> (solo tú), <span class="font-mono text-[13px]">~/.claude/settings.json</span> (todos tus proyectos) y la política de la empresa, por encima de todo.' },
    { t: 'La sintaxis importa', d: '<span class="font-mono text-[13px]">Bash(git log *)</span> con el * tras el subcomando; <span class="font-mono text-[13px]">Read(./.env)</span> relativa al proyecto; <span class="font-mono text-[13px]">**</span> para incluir subcarpetas. Un deny de Read también bloquea Edit y Write sobre esa ruta.' },
    { t: 'El límite: Bash compara texto', d: '<span class="font-mono text-[13px]">Bash(git push *)</span> no para <span class="font-mono text-[13px]">git -C . push</span>; <span class="font-mono text-[13px]">Bash(rm *)</span> no para <span class="font-mono text-[13px]">bash -c "rm …"</span>. Para comandos, la frontera de verdad es un hook PreToolUse o el sandbox.' },
    { t: 'Modos', d: 'Manual (por defecto), aceptar ediciones, plan, auto, dontAsk y bypassPermissions; Shift+Tab los alterna. Ningún modo salta un deny, y un deny de un hook se cumple incluso en bypassPermissions.' },
  ];
  const COMPARATIVA = {
    titulo: 'Las tres listas y lo que hay más allá',
    cols: ['Qué pasa', 'Úsalo para', 'No lo uses para'],
    filas: [
      { nombre: 'allow', celdas: ['Claude lo hace sin preguntar.', 'Lo rutinario y sin riesgo: leer, probar, ver el estado.', 'Bash a secas o cualquier cosa que toque datos o secretos.'] },
      { nombre: 'ask', celdas: ['Claude pregunta cada vez.', 'Lo arriesgado pero necesario: commit, instalar, cambiar configuración.', 'Todo: si preguntas por todo, se aprueba sin leer.'] },
      { nombre: 'deny', celdas: ['Claude Code lo bloquea siempre.', 'Secretos, datos originales, publicar, borrar.', 'Algo que depende del contenido: un permiso mira la ruta, no lo que se escribe.'] },
      { nombre: 'Hook PreToolUse', celdas: ['Un script decide, mirando la acción completa.', 'Comandos que se pueden rodear; contenido (DNI en una salida).', 'Lo que un deny de Read o Edit ya resuelve.'] },
      { nombre: 'Sandbox', celdas: ['El sistema operativo limita archivos y red de los comandos.', 'Contener lo que ejecuta Bash, también lo que no prevés.', 'Windows nativo: no está disponible (usa WSL2).'] },
    ],
    nota: 'Las capas se suman: permisos para lo previsible, hooks para el contenido y lo que se puede rodear, sandbox para lo imprevisto.',
  };
  const ARBOL = {
    id: 'per-arbol',
    titulo: '¿Qué permiso necesita esta acción?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Depende de lo que se escribe o del comando completo, no de una ruta?', ayuda: 'Un DNI dentro de una salida, un push escrito de otra forma.', si: 'hook', no: 'q2' },
      q2: { p: '¿No debe pasar nunca?', si: 'deny', no: 'q3' },
      q3: { p: '¿Es necesario pero con riesgo o consecuencias?', si: 'ask', no: 'q4' },
      q4: { p: '¿Lo hace Claude a menudo y no tiene riesgo?', si: 'allow', no: 'defecto' },
    },
    resultados: {
      hook: { t: 'Hook PreToolUse (y deny si hay una ruta)', porque: 'Un permiso mira el nombre de la herramienta y la ruta o el texto del comando; un hook puede mirar el contenido.', ojo: 'Siguiente lección.' },
      deny: { t: 'deny', porque: 'Lo bloquea Claude Code, en cualquier modo.', ojo: 'Si es Bash, refuérzalo: se puede rodear.' },
      ask: { t: 'ask', porque: 'Una persona aprueba cada vez.', ojo: 'Pocas reglas ask, para que se lean.' },
      allow: { t: 'allow', porque: 'Menos interrupciones en lo rutinario.', ojo: 'Patrón concreto, nunca la herramienta entera.' },
      defecto: { t: 'Déjalo sin regla (pregunta por defecto)', porque: 'En modo manual, lo que no tiene regla se pregunta.', ojo: 'Si acabas aprobándolo siempre, pásalo a allow.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Claude pregunta tanto que aprobamos sin leer.', causa: 'Faltan allow para lo rutinario, o hay ask de más.', arreglo: 'allow para leer, probar y ver el estado; ask solo para lo que importa.' },
    { sintoma: 'Una acción “prohibida” se hizo igualmente.', causa: 'Era una regla de Bash que se rodeó, o solo estaba en CLAUDE.md.', arreglo: 'Hook PreToolUse o sandbox; y deny de verdad en settings.json.' },
    { sintoma: 'A mi compañera le pregunta cosas que a mí no.', causa: 'Tus reglas están en settings.local.json o en ~/.claude.', arreglo: 'Las reglas del equipo, en .claude/settings.json.' },
    { sintoma: 'Puede editar archivos de una subcarpeta protegida.', causa: 'El patrón usaba * en lugar de **.', arreglo: 'Edit(./datos/crudos/**) y probarlo.' },
  ];
  const AMBITOS = {
    intro: 'Las listas son las mismas; cambia qué no debe pasar nunca.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Asistente que analiza tu cartera.', cambia: 'deny para cualquier herramienta de un MCP de bróker que ejecute órdenes; allow para las de consulta.', riesgo: 'Una orden ejecutada por error es irreversible: deny, no ask.' },
      { ambito: 'Brecha salarial', caso: 'Registro retributivo.', cambia: 'deny Read de los ficheros con nombre y salario individual; el análisis trabaja con la tabla ya agregada.', riesgo: 'Que Claude lea salarios individuales “para comprobar”: deny, y que compruebe contra agregados.' },
    ],
  };
  const COMENTADO = {
    titulo: 'Pedir la política de permisos de un proyecto',
    encargo: 'El Copiloto lo va a usar otra persona del equipo la semana que viene.',
    planteamiento: [
      '¿Qué decido? Qué hace Claude solo, qué consulta y qué nunca.',
      '¿Qué no sabe Claude? Dónde están los datos personales y los secretos.',
      '¿Cómo se verifica? Intentando cada acción prohibida.',
      '¿Riesgos? Una regla mal escrita que parece proteger y no protege.',
    ],
    partes: [
      { etiqueta: 'Contexto de riesgo', texto: 'Este proyecto lo va a usar otra persona. Hay datos personales en datos/crudos/ y claves en .env. No hay remoto de git y no debe haberlo.', por: 'Lo que hay que proteger, dicho primero.' },
      { etiqueta: 'Las tres listas', texto: 'Propón los permisos de .claude/settings.json: allow para lo rutinario, ask para lo arriesgado pero necesario y deny para lo que no debe pasar nunca. El porqué de cada regla.', por: 'El criterio, no las reglas: las propone Claude, decides tú.' },
      { etiqueta: 'Garantía o petición', texto: 'Para cada deny, dime si se puede rodear y, si es así, qué hook o qué otra medida lo garantiza.', por: 'Separa lo que bloquea Claude Code de lo que solo lo dificulta.' },
      { etiqueta: 'Prueba', texto: 'Después de aplicarlo, intenta cada acción del deny y dime qué regla la bloquea.', por: 'Una regla sin probar es una suposición.' },
    ],
    descartado: 'Copiar los permisos de otro proyecto “que funcionaban”: protegen sus rutas, no las tuyas. Y bypassPermissions “para que no moleste”: en un proyecto con datos personales, nunca.',
    cierre: 'Contexto de riesgo, tres listas, garantía o petición, prueba: sirve para cualquier proyecto.',
  };

  const RECAMARA = [
    {
      id: 'permisos-politica',
      titulo: 'La política de permisos de un proyecto',
      cuando: 'Antes de que el proyecto lo use otra persona o toque datos reales.',
      texto: `Propón los permisos de .claude/settings.json para este proyecto. Hay que proteger: {{DATOS PERSONALES, SECRETOS, ACCIONES IRREVERSIBLES}}.

- allow: lo rutinario y sin riesgo, con patrones concretos ([[mínimo privilegio|minimo-privilegio]]).
- ask: lo arriesgado pero necesario.
- deny: lo que no debe pasar nunca.

Para cada deny, dime si se puede rodear y qué [[barrera técnica|barrera]] lo garantizaría (hook o sandbox). Después, prueba cada deny y dime qué regla lo bloquea.`,
    },
    {
      id: 'permisos-auditar',
      titulo: 'Auditar los permisos de un proyecto heredado',
      cuando: 'Heredas un proyecto con .claude/settings.json o algo “prohibido” ha pasado.',
      texto: `Revisa los permisos de todos los niveles (.claude/settings.json, settings.local.json, ~/.claude/settings.json) y el modo por defecto.

Señala: reglas demasiado amplias, patrones mal escritos (* frente a **, comandos sin *), prohibiciones que solo están en CLAUDE.md y reglas de Bash que se pueden rodear.

Tabla: regla | problema | riesgo | corrección. No cambies nada todavía.`,
    },
  ];

  window.LECCIONES['infraestructura/permisos'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "permisos-listas" y la Recámara los leen de aquí
    html: () => `
      ${encargo({
        cita: 'Escribí en CLAUDE.md “nunca abras el Excel con DNI”. Un día, buscando un error, lo abrió.',
        quien: 'Lo que pasa cuando una prohibición es solo una frase.',
        texto: 'CLAUDE.md da forma a lo que Claude intenta; los permisos deciden lo que se le permite. Son tres listas (sin preguntar, preguntando, nunca) que aplica Claude Code, no el modelo. Y tienen un límite que todo arquitecto debe conocer: las reglas de comandos comparan texto y se pueden rodear.',
      })}

      ${enUnMinuto([
        { t: 'Tres listas', d: 'allow para lo rutinario, ask para lo arriesgado pero necesario, deny para lo que no debe pasar nunca.' },
        { t: 'deny gana siempre', d: 'Ningún allow ni ningún modo lo abre. Y viajan con git en .claude/settings.json.' },
        { t: 'Bash se puede rodear', d: 'Para comandos y contenido, la garantía es un hook o el sandbox.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'infraestructura/permisos',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Permisos antes de que llegue Marta', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">Tres listas con su porqué</span>, en el archivo que viaja con git.</p>
              <p><span class="text-white">“¿Se puede rodear?”</span> separa una garantía de una petición más fuerte.</p>
              <p><span class="text-white">Cada deny, probado.</span></p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para los permisos', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: '¿allow, ask o deny?', html: respondedor(RESPONDEDOR) },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un settings.json heredado', html: encuentraFallos(SETTINGS_MALO) },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Cómo se evalúan (consulta)', html: `
            ${esquema({
              titulo: 'qué pasa cuando Claude quiere hacer algo',
              nodos: [
                { quien: 'Claude', t: 'Quiere actuar', d: 'Leer, editar, ejecutar.' },
                { quien: 'Código', t: 'Hook PreToolUse', d: 'Puede bloquear antes que nada.' },
                { quien: 'Código', t: 'deny', d: 'Si coincide, bloqueado.' },
                { quien: 'Código', t: 'ask', d: 'Si coincide, pregunta.' },
                { quien: 'Código', t: 'allow', d: 'Si coincide, lo hace.' },
                { quien: 'Tú', t: 'Modo', d: 'Lo que no tiene regla.' },
              ],
              nota: 'Todo esto lo aplica Claude Code. El modelo no puede saltárselo; solo puede intentar otra forma de hacer lo mismo, y por eso existen los hooks y el sandbox.',
            })}
            ${aFondo('Cómo funciona por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de unos permisos mal puestos', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'La política del Copiloto', html: `
            <section class="space-y-4">
              ${apartado('Así lo haría yo: la política de permisos')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Ponemos y probamos los permisos del Copiloto',
              tiempo: '20 min',
              donde: 'En people-analytics, con Claude Code. Cambiar permisos es cambiar una barrera: revisa cada regla antes de aceptarla.',
              pasos: [
                { t: 'Pide la política', detalle: 'Usa el prompt comentado de arriba.', espera: 'Tres listas con porqué y una nota de qué se puede rodear.' },
                { t: 'Compárala con la plantilla', detalle: 'Mira la plantilla de abajo. ¿Falta alguna ruta de tu proyecto? ¿Sobra algo?', espera: 'Una política adaptada a tus rutas.' },
                { t: 'Aplica y prueba', copiar: 'Aplica la política en .claude/settings.json. Después intenta leer .env, editar un archivo de datos/crudos/ y hacer git push, y dime qué regla bloquea cada uno.', espera: 'Los tres bloqueados, cada uno por su regla.' },
                { t: 'Commit', copiar: 'Haz commit de .claude/settings.json: "Permisos del Copiloto".', espera: 'Quien clone el proyecto recibe los mismos permisos.' },
              ],
            })}
            ${plantilla('Plantilla: permisos de .claude/settings.json', POLITICA, 'Adáptala a tus rutas. Esta academia usa una parecida: puedes verla en su .claude/settings.json.')}
            ${hazloAhora({
              minutos: 10,
              texto: 'Escribe tres listas para tu proyecto real: tres cosas que Claude puede hacer sin preguntar, tres que debe consultar y tres que no debe hacer nunca.',
              entregable: 'el borrador de tu política, listo para pedírsela a Claude.',
            })}
            ${retoConSolucion({
              titulo: 'Los permisos del asistente de nóminas',
              nivel: 'sin ayuda',
              enunciado: 'Un proyecto lee el resumen de nóminas (datos/agregados/), tiene los ficheros individuales con DNI en datos/individual/, genera informes en salidas/ y tiene un script enviar.py que manda el informe por correo. Escribe las tres listas.',
              pistas: ['¿Debe Claude leer los ficheros individuales?', '¿Qué pasa con enviar.py?', '¿Qué parte de esto se puede rodear?'],
              solucion: `deny:  Read(./datos/individual/**)   (bloquea también Edit y Write)
       Read(./.env), Read(./.env.*)
       Bash(python enviar.py *)
ask:   Bash(git commit *), Edit(./.claude/**)
allow: Read(./datos/agregados/**), Bash(python src/informe.py *),
       Bash(pytest *), Bash(git status *)

La regla de enviar.py se puede rodear (python ./enviar.py,
bash -c …): hook PreToolUse que bloquee cualquier comando que
mencione enviar.py, o que el envío lo haga una persona fuera
de Claude Code.`,
              comentarios: ['Los datos individuales no se leen nunca: el análisis trabaja con agregados.', 'Enviar es irreversible: deny, reforzado con un hook.'],
            })}
            ${fichaEnlace('permisos-listas', 'Permisos: allow, ask y deny', 'Las tres listas, cómo se evalúan, sus límites y los síntomas de unos permisos mal puestos.')}
            ${versionCliente('La política de permisos se entrega con el proyecto y se explica en una página: qué hace el sistema solo, qué pregunta y qué no hará nunca, y qué está garantizado técnicamente. Es lo primero que preguntará IT del cliente.')}
            ${piezaInsignia('El Copiloto tiene su política: lo rutinario sin preguntar, lo arriesgado con aprobación y los secretos y los datos originales fuera de su alcance, probado.')}
            ${repaso([
              { p: '¿En qué orden se evalúan los permisos?', r: 'deny → ask → allow; gana la primera coincidencia y un allow no abre un deny.' },
              { p: '¿Por qué Bash(git push *) no es una garantía?', r: 'Compara texto: git -C . push o bash -c "git push" no coinciden. La garantía es un hook o el sandbox.' },
              { p: '¿Dónde van los permisos del equipo y dónde los tuyos?', r: '.claude/settings.json (va a git) y .claude/settings.local.json (solo tú).' },
              { p: '¿Qué diferencia hay entre * y ** en una ruta?', r: '* no baja a subcarpetas; ** sí.' },
            ])}
          ` },
        ],
      })}

      ${fuente('permisos: documentación oficial de Claude Code (code.claude.com/docs/en/permissions), consultada en noviembre de 2026.')}
    `,
  };
})();
