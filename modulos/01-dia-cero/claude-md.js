// Pilar 01, lección "CLAUDE.md y el prompt inicial: dónde va cada cosa" (formato v2: aprender haciendo)
// Fuentes: code.claude.com/docs/en/memory y /sub-agents (ver docs/fuentes.md)
// Caso: el cierre mensual de People Analytics del alumno → primera pieza del proyecto insignia.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';
  const rojo = 'text-[#B91C1C]';

  // Todos los sitios donde pueden vivir instrucciones para Claude
  const LUGARES = [
    { id: 'project', donde: 'Claude.ai · Project', ruta: 'Project → Instrucciones del proyecto', quien: 'Claude lo lee al empezar cada chat de ese Project.', cuando: 'Tu “prompt inicial” en la web: para ti y para compañeros sin Claude Code.' },
    { id: 'claude-md', donde: 'Claude Code · CLAUDE.md', ruta: 'people-analytics/CLAUDE.md', quien: 'Claude Code lo lee al arrancar cada sesión, y también cada subagente que crees.', cuando: 'Lo que vale para todo el proyecto: datos, definiciones de KPI, reglas.' },
    { id: 'agente', donde: 'Un subagente · su prompt', ruta: '.claude/agents/limpiador.md', quien: 'El cuerpo del archivo es su prompt inicial. Recibe además tu CLAUDE.md, pero no tu conversación.', cuando: 'Solo lo de su papel: “eres el limpiador; solo tocas datos/”.' },
    { id: 'skill', donde: 'Una skill · SKILL.md', ruta: '.claude/skills/cierre-mensual/SKILL.md', quien: 'Se carga solo cuando hace falta.', cuando: 'Procedimientos de varios pasos: el cierre mensual completo.' },
    { id: 'mensaje', donde: 'El mensaje de hoy', ruta: 'lo que escribes en el chat', quien: 'Vive en esta conversación y nada más.', cuando: 'Lo puntual: “este mes, excluye a los becarios”.' },
    { id: 'api', donde: 'Tu propia aplicación', ruta: 'client.messages.create(system=…)', quien: 'Tu código lo envía en cada llamada a la API.', cuando: 'Cuando el producto es tuyo y Claude es una pieza dentro (lo verás más adelante).' },
  ];

  // Ejercicio de colocación
  const SITIOS = { project: 'Instrucciones del Project', 'claude-md': 'CLAUDE.md', agente: 'Prompt del subagente', skill: 'Skill', mensaje: 'El mensaje de hoy' };
  const CASOS = [
    { s: 'Rotación voluntaria = bajas voluntarias del mes / plantilla media × 100.', ok: 'claude-md', por: 'Es una definición que todo el proyecto debe usar siempre, también los subagentes (que reciben el CLAUDE.md).' },
    { s: 'Eres el redactor: escribes para el comité de dirección, una página como máximo.', ok: 'agente', por: 'Es el papel de un solo agente. Si fuera al CLAUDE.md, el limpiador de datos también “escribiría para dirección”.' },
    { s: 'Los 9 pasos del cierre: descargar, limpiar, cuadrar plantilla, calcular, revisar, redactar…', ok: 'skill', por: 'Un procedimiento largo que se usa una vez al mes: como skill no ocupa contexto el resto del tiempo.' },
    { s: 'Este mes excluye a los becarios del cálculo.', ok: 'mensaje', por: 'Es solo para hoy. Si lo guardas, el mes que viene también los excluiría.' },
    { s: 'Tu compañera de selección usa Claude en la web y quiere siempre una tabla y tres alertas.', ok: 'project', por: 'Ella trabaja en Claude.ai: sus reglas permanentes van en las instrucciones de su Project.' },
    { s: 'No publicar nunca grupos de menos de 5 personas.', ok: 'claude-md', por: 'Debe cumplirse en todo el proyecto y en todos los agentes. (Y si los datos son reales, además una barrera técnica: pilar 06.)' },
  ];

  const PLANTILLA_MD = `# Copiloto de People Analytics

## Qué es
Cierre mensual de RR. HH.: limpiar la exportación del HRIS, calcular los KPI y redactar el informe para dirección.

## Datos
- datos/crudos/ → exportaciones originales del HRIS. No se modifican nunca y no van a git.
- datos/ficticios/ → datos inventados con la misma forma. Úsalos para desarrollar y probar.
- Columnas: id_empleado, departamento, pais, puesto, fecha_alta, fecha_baja, tipo_baja (voluntaria | involuntaria), jornada (completa | parcial), salario_bruto_anual, genero.
- Fechas AAAA-MM-DD. Importes en euros.

## Definiciones de KPI (usa SIEMPRE estas)
- Plantilla media del mes = (plantilla el día 1 + plantilla el último día) / 2.
- Rotación voluntaria del mes = bajas voluntarias del mes / plantilla media × 100.
- Antigüedad media = media de años desde fecha_alta, solo plantilla activa.
<!-- Sustituye estas definiciones por las oficiales de tu empresa. Este comentario no le llega a Claude. -->

## Datos personales
- Nunca muestres nombres, DNI ni salarios individuales en informes, gráficos ni ejemplos.
- No publiques grupos de menos de 5 personas.

## Cómo trabajamos
- Python con pandas. Código en src/, resultados en salidas/.
- Antes de dar un KPI, comprueba que la plantilla total cuadra con la exportación.
- Explica en 2 líneas qué vas a hacer antes de escribir código.`;

  const PLANTILLA_PROJECT = `Eres el analista de People Analytics del equipo de RR. HH.

Cuando te pase datos o preguntas sobre plantilla:
- Usa SIEMPRE estas definiciones: [pega aquí las de tu CLAUDE.md].
- Responde con: 1) resumen en 3 líneas, 2) tabla de KPI, 3) tres alertas o preguntas para dirección.
- Si una cifra no cuadra con la plantilla total, dilo antes de seguir.
- Nunca muestres datos individuales ni grupos de menos de 5 personas.
- Si te falta un dato, pregunta; no lo inventes.`;

  window.LECCIONES['dia-cero/claude-md'] = {
    html: () => `
      ${encargo({
        cita: 'Cada mes le explico a Claude lo mismo: qué columnas tiene la exportación, cómo calculamos la rotación y que no salgan nombres. Y si lo prueba un compañero, le sale distinto.',
        quien: 'Tú, preparando el cierre mensual de RR. HH.',
        texto: 'El problema no es Claude: es que tus reglas viven en tu cabeza y en el chat de hoy. La solución es escribirlas una vez, en el sitio correcto, para que las lea siempre: tú, tu compañero y cualquier agente que montes después. Hoy ponemos la primera piedra de tu proyecto insignia.',
      })}

      <section class="space-y-4">
        ${apartado('Primero: dónde puede ir una instrucción')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Hay seis sitios, y cada uno lo lee alguien distinto en un momento distinto. Saber elegir es la diferencia entre “usar Claude” y montar un sistema.</p>
        ${dondeVa(LUGARES, ['claude-md', 'project'],
          `<span class="text-white">Regla de bolsillo:</span> ¿lo necesita siempre todo el proyecto? <b>CLAUDE.md</b> (o las instrucciones del Project en la web). ¿Solo un papel? <b>Su prompt</b>. ¿Son pasos que se usan a veces? <b>Skill</b>. ¿Solo hoy? <b>El mensaje</b>.`)}
        ${caja('La duda clave: ¿y los agentes?', `
          <p>Cuando creas un subagente, este recibe <span class="text-white">su propio prompt inicial</span> (el cuerpo de su archivo) <span class="text-white">más tu CLAUDE.md</span>, salvo que pongas ${codigo('omitClaudeMd: true')}. No recibe tu conversación ni tu memoria automática.</p>
          <p>Por eso <span class="text-white">no copies las reglas del proyecto en cada agente</span>: van una vez en CLAUDE.md y todos las heredan. En el prompt del agente, solo su papel. Y lo de la tarea concreta, en el encargo que le hace Claude.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿dónde lo pondrías?')}
        <div class="rounded-lg border border-borde bg-panel">
          <div class="flex items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
            <p class="text-sm font-medium text-white">Seis instrucciones de tu cierre mensual</p>
            <p id="cm-marcador" class="text-sm tabular-nums text-tenue" aria-live="polite">0 de ${CASOS.length}</p>
          </div>
          <ol id="cm-casos" class="divide-y divide-borde"></ol>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Cómo es un buen CLAUDE.md de People Analytics')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Este es el de tu proyecto insignia. Fíjate en tres cosas: las <span class="text-white">definiciones de KPI</span> están escritas como fórmulas (así todos calculan igual), las <span class="text-white">reglas de datos personales</span> son concretas, y el comentario ${codigo('&lt;!-- --&gt;')} es una nota para ti que Claude no lee.</p>
        ${plantilla('Plantilla: CLAUDE.md del Copiloto de People Analytics', PLANTILLA_MD, 'Cópiala tal cual para el ejercicio. Para tu trabajo real, cambia las columnas por las de tu exportación y las definiciones por las oficiales de tu empresa.')}
        ${caja('Tres reglas para escribirlo', `
          <p><span class="text-white">Comprobable:</span> “plantilla media = (día 1 + último día) / 2” funciona; “calcula bien la rotación” no.</p>
          <p><span class="text-white">Corto:</span> menos de 200 líneas. Se carga entero en cada sesión y en cada agente: cada línea cuesta.</p>
          <p><span class="text-white">Es una petición, no una cerradura:</span> con datos reales, lo que no debe pasar nunca se bloquea además con permisos (pilar 06).</p>
        `)}
      </section>

      ${construimos({
        titulo: 'Montamos el proyecto y comprobamos que Claude lo recuerda',
        tiempo: '30 min',
        donde: 'En tu ordenador, con VS Code y Claude Code. Usa los datos ficticios: no hace falta ningún dato real.',
        pasos: [
          { t: 'Crea la carpeta del proyecto y ábrela en VS Code', detalle: 'En una terminal de PowerShell, dentro de tu carpeta de proyectos:', copiar: 'mkdir people-analytics; cd people-analytics; code .', espera: 'VS Code se abre con la carpeta vacía.' },
          { t: 'Arranca Claude Code dentro del proyecto', detalle: 'Abre el terminal de VS Code (Ctrl + ñ) y escribe:', copiar: 'claude', espera: 'Claude te pregunta si confías en la carpeta. Di que sí: es tu proyecto.' },
          { t: 'Pide la estructura de carpetas', copiar: 'Crea estas carpetas vacías: datos/crudos, datos/ficticios, src, salidas y docs. No crees código todavía.', espera: 'Aparecen las cinco carpetas en el explorador de VS Code.' },
          { t: 'Genera datos ficticios con la forma de tu HRIS', detalle: 'Así desarrollas sin tocar a nadie real.', copiar: 'Crea datos/ficticios/plantilla.csv con 300 empleados inventados de 2025 y estas columnas: id_empleado, departamento (5 departamentos), pais, puesto, fecha_alta, fecha_baja (vacía si sigue activo), tipo_baja (voluntaria | involuntaria), jornada, salario_bruto_anual, genero. Sin nombres ni DNI. Que la rotación voluntaria anual ronde el 12 %.', espera: 'El archivo existe. Ábrelo y comprueba que las columnas son esas y que no hay nombres.' },
          { t: 'Crea el CLAUDE.md con la plantilla', detalle: 'Crea un archivo llamado CLAUDE.md en la raíz del proyecto y pega la plantilla de arriba. (El comando /init sirve cuando ya hay código; en un proyecto vacío lo escribimos nosotros.)', espera: 'CLAUDE.md está en la raíz, junto a las carpetas, no dentro de ninguna.' },
          { t: 'La prueba de fuego: una sesión nueva', detalle: 'Cierra Claude con /exit y vuelve a abrirlo con claude. En la sesión anterior Claude ya “sabía” todo por la conversación; solo una sesión nueva demuestra que las reglas viajan. Pregunta:', copiar: '¿Cómo se calcula la rotación voluntaria en este proyecto y qué no puedes mostrar nunca?', espera: 'Responde con TU fórmula (plantilla media de día 1 y último día) y la regla de los grupos de menos de 5, sin que se lo hayas dicho en esta sesión. Con /context puedes ver CLAUDE.md en la lista de archivos de memoria.' },
          { t: 'Primer cálculo siguiendo tus reglas', copiar: 'Calcula la rotación voluntaria de marzo de 2025 con los datos ficticios, siguiendo CLAUDE.md. Enséñame la plantilla del día 1, la del último día, la plantilla media y las bajas voluntarias que has usado.', espera: 'Te da los cuatro números intermedios. Comprueba uno en Excel (filtra fecha_baja en marzo y tipo_baja = voluntaria): verificar es parte del trabajo.' },
          { t: 'Guarda la primera foto con git', copiar: 'Inicializa git en este proyecto, añade un .gitignore que excluya datos/crudos/ y haz el primer commit.', espera: 'Hay un .gitignore con datos/crudos/ y un primer commit. Tu proyecto insignia ya existe.' },
        ],
      })}

      ${hazloAhora({
        minutos: 20,
        texto: 'Lleva lo mismo a Claude.ai en tu empresa. Crea un Project llamado “People Analytics · cierre mensual”, pega en sus instrucciones la plantilla de abajo con las definiciones oficiales de tu empresa, y súbele como conocimiento tu diccionario de KPI (sin datos de personas). Después hazle una pregunta real que te haya hecho un responsable este mes.',
        entregable: 'un Project que tú y tu equipo podéis usar desde mañana, que siempre calcula igual.',
      })}

      ${plantilla('Plantilla: instrucciones del Project en Claude.ai', PLANTILLA_PROJECT, 'Es la versión “web” de tu CLAUDE.md: más corta y centrada en cómo responder.')}

      ${versionCliente('Esta carpeta, con su CLAUDE.md y sus datos ficticios, es tu “kit de arranque”. Para un cliente cambias las columnas de su HRIS y sus definiciones: en una hora tiene el proyecto montado y, de regalo, el manual de cómo trabaja la IA en su empresa. Es lo primero que entregas.')}

      ${piezaInsignia('Ya existe el repositorio del Copiloto de People Analytics, con sus reglas. Todo lo que construyamos después (prompts, skills, agentes) leerá este CLAUDE.md.')}

      ${repaso([
        { p: 'Creas un subagente “limpiador”. ¿Lee tu CLAUDE.md? ¿Y tu conversación?', r: 'Lee tu CLAUDE.md (salvo que tenga omitClaudeMd: true). No ve tu conversación ni tu memoria automática: lo que necesite saber de la tarea va en el encargo.' },
        { p: '¿Dónde pones el “prompt inicial” cuando trabajas en Claude.ai?', r: 'En las instrucciones del Project. Se aplican a todos los chats de ese Project.' },
        { p: '¿Por qué la prueba del CLAUDE.md se hace en una sesión nueva?', r: 'Porque en la sesión donde lo escribiste Claude ya lo sabe por la conversación. Solo una sesión nueva demuestra que las reglas se cargan desde el archivo.' },
        { p: 'Un procedimiento de 9 pasos que usas una vez al mes: ¿CLAUDE.md o skill?', r: 'Skill. Solo se carga cuando se usa; en CLAUDE.md ocuparía contexto en todas las sesiones y en todos los agentes.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “How Claude remembers your project” (code.claude.com/docs/en/memory) y “Subagents” (code.claude.com/docs/en/sub-agents), consultadas en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const aciertos = new Set();
      $('#cm-casos').innerHTML = CASOS.map((c, i) => `
        <li class="p-5" data-c="${i}">
          <p class="text-white"><span class="mr-2 text-sm tabular-nums text-tenue">${i + 1}</span>${c.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">${Object.entries(SITIOS).map(([k, v]) => `<button data-k="${k}" class="cm-op ${btn}">${v}</button>`).join('')}</div>
          <p class="cm-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('#cm-casos [data-c]').forEach(li => {
        const i = +li.dataset.c, c = CASOS[i];
        li.querySelectorAll('.cm-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.k === c.ok;
          li.querySelectorAll('.cm-op').forEach(x => x.classList.remove('border-ok', 'border-[#B91C1C]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#B91C1C]');
          const e = li.querySelector('.cm-exp');
          e.className = `cm-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : rojo}`;
          e.textContent = bien ? `Correcto. ${c.por}` : `Mejor: ${SITIOS[c.ok]}. ${c.por}`;
          if (bien) aciertos.add(i);
          const m = $('#cm-marcador');
          m.textContent = `${aciertos.size} de ${CASOS.length}`;
          m.className = `text-sm tabular-nums ${aciertos.size === CASOS.length ? 'text-ok' : 'text-tenue'}`;
        }));
      });
    },
  };
})();
