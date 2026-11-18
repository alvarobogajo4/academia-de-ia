// Pilar 01, lección "Scaffolding: el esqueleto del pipeline antes que la lógica" (formato v2)
// Caso: el cierre mensual de People Analytics → pieza 1 del proyecto insignia (cierre del Día Cero).
// Fuente de las reglas por zona: code.claude.com/docs/en/memory (ver docs/fuentes.md)

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const PIEZAS_PIPE = [
    { id: 'cierre', donde: 'src/cierre.py', quien: 'El director de orquesta.', cuando: 'Llama a las demás etapas en orden. Leyéndolo, se entiende el cierre entero en 30 segundos.' },
    { id: 'cargar', donde: 'src/cargar.py', quien: 'Lee la exportación del HRIS.', cuando: 'Comprueba que están las columnas esperadas antes de seguir.' },
    { id: 'limpiar', donde: 'src/limpiar.py', quien: 'Corrige fechas, unifica departamentos, quita duplicados.', cuando: 'Escribe en datos/procesados/.' },
    { id: 'kpis', donde: 'src/kpis.py', quien: 'Calcula los indicadores con las definiciones de CLAUDE.md.', cuando: 'Una función por KPI: fácil de comprobar una a una.' },
    { id: 'informe', donde: 'src/informe.py', quien: 'Monta tablas, gráficos y el texto para dirección.', cuando: 'Escribe en salidas/.' },
    { id: 'entorno', donde: 'requirements.txt y .venv/', quien: 'Las librerías del proyecto (pandas…), aisladas del resto del ordenador.', cuando: 'Cualquiera reproduce tu entorno con un comando.' },
    { id: 'regla', donde: '.claude/rules/datos.md', quien: 'Reglas que Claude carga solo al tocar archivos de datos/.', cuando: 'No ocupan contexto el resto del tiempo.' },
    { id: 'git', donde: '.gitignore', quien: 'La lista de lo que nunca entra en el historial.', cuando: 'Se crea antes del primer commit, no después.' },
  ];

  const REGLA_DATOS = `---
paths:
  - "datos/**"
---
# Reglas para los datos
- Nunca modifiques ni borres nada de datos/crudos/.
- Lee los crudos solo para cargarlos; escribe siempre en datos/procesados/.
- Antes de guardar un procesado, comprueba que el número de empleados cuadra con el original.
- Ningún archivo de salida lleva nombres ni DNI.`;

  const GITIGNORE = `# Datos reales y regenerables: nunca al historial
datos/crudos/
datos/procesados/
# Entorno de Python y secretos
.venv/
.env
# Ajustes personales de Claude Code
.claude/settings.local.json`;

  // Orden correcto del Día Cero (para el ejercicio)
  const ORDEN = [
    ['Crear la carpeta y la estructura', 'Sin sitio para cada cosa, lo demás se desordena.'],
    ['Datos ficticios y diccionario de datos', 'Para trabajar sin tocar datos reales desde el primer minuto.'],
    ['CLAUDE.md con las definiciones', 'Antes del código: el código debe nacer siguiendo tus reglas.'],
    ['Esqueleto del pipeline (funciones vacías)', 'Revisar el diseño cuando cambiarlo es gratis.'],
    ['Entorno de Python', 'Las librerías del proyecto, aisladas y reproducibles.'],
    ['.gitignore', 'Antes del primer commit: lo que entra en el historial ya no se borra fácilmente.'],
    ['Primer commit', 'La foto del punto de partida limpio.'],
  ];

  window.LECCIONES['dia-cero/scaffolding'] = {
    html: () => `
      ${encargo({
        cita: 'Le pedí a Claude “hazme el cierre mensual” y me devolvió un script de 400 líneas. Funciona, creo. No sabría decir qué hace cada parte.',
        quien: 'Tú, la primera vez que lo intentas sin esqueleto.',
        texto: 'Un script enorme es imposible de revisar, de explicar a tu jefe y de arreglar cuando algo falla. El scaffolding (andamio) es diseñar primero las piezas vacías, con su nombre y su función, y rellenarlas después una a una. Así Claude no inventa la arquitectura: la decides tú.',
      })}

      <section class="space-y-4">
        ${apartado('El pipeline del cierre, pieza a pieza')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Cinco etapas en ${codigo('src/')}, más el entorno, una regla por zona y el ${codigo('.gitignore')}. Hoy se crean <span class="text-white">vacías</span>: nombre, entradas, salidas y una frase de lo que harán.</p>
        ${dondeVa(PIEZAS_PIPE, ['cierre', 'regla', 'git'],
          '<span class="text-white">Por qué vacías:</span> en el esqueleto ves el diseño entero en una pantalla. Si algo no encaja (falta una etapa, sobra otra), lo cambias en un minuto. Con 400 líneas escritas, ese mismo cambio cuesta una tarde.')}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ordena el Día Cero')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Pulsa los pasos en el orden en que los harías. Si te equivocas, verás por qué.</p>
        <div class="rounded-lg border border-borde bg-panel p-5">
          <div id="sc-opciones" class="flex flex-wrap gap-2"></div>
          <ol id="sc-orden" class="mt-4 space-y-2"></ol>
          <p id="sc-nota" class="mt-3 min-h-[1.5rem] text-sm leading-relaxed" aria-live="polite"></p>
          <button id="sc-reset" type="button" class="mt-2 text-sm text-tenue underline underline-offset-4 hover:text-white">Empezar de nuevo</button>
        </div>
      </section>

      ${construimos({
        titulo: 'Montamos el esqueleto y hacemos el primer commit',
        tiempo: '30 min',
        donde: 'Sobre tu proyecto people-analytics, con Claude Code.',
        pasos: [
          { t: 'Pide el esqueleto, con plan antes de escribir', detalle: 'Pedir el plan primero es un hábito de arquitecto: apruebas el diseño, no el código.', copiar: 'Crea el esqueleto del pipeline del cierre mensual en src/, SIN lógica todavía: cargar.py, limpiar.py, kpis.py, informe.py y cierre.py. En cada archivo, solo las funciones con su nombre, sus parámetros, un docstring en español con lo que harán (entrada y salida) y raise NotImplementedError. cierre.py llama a las demás en orden. Enséñame el plan antes de crear los archivos.', espera: 'Claude te enseña el plan (archivos y funciones). Lo apruebas y aparecen cinco archivos sin cálculos.' },
          { t: 'Revisa el esqueleto tú', detalle: 'Abre src/cierre.py. ¿Entiendes el recorrido del cierre en 30 segundos? ¿Falta algo de tu proceso real (por ejemplo, una validación con nómina)? Es el momento barato de pedir cambios.', espera: 'Puedes explicar en voz alta qué hace cada etapa sin mirar el código.' },
          { t: 'Prepara el entorno de Python', detalle: 'Un entorno virtual es una caja con las librerías de este proyecto, separada del resto del ordenador. Deja que Claude lo cree:', copiar: 'Crea un entorno virtual .venv, instala pandas y openpyxl y guarda las dependencias en requirements.txt.', espera: 'Existe la carpeta .venv y un requirements.txt con pandas y openpyxl.' },
          { t: 'Crea la regla para la carpeta de datos', detalle: 'Crea el archivo .claude/rules/datos.md y pega la plantilla de abajo. Solo se cargará cuando Claude trabaje con archivos de datos/.', espera: 'El archivo existe en .claude/rules/. Empieza por las líneas --- con paths.' },
          { t: 'Inicializa git con el .gitignore antes de nada', copiar: 'Inicializa git en este proyecto. Crea un .gitignore que excluya datos/crudos/, datos/procesados/, .venv/, .env y .claude/settings.local.json. Enséñamelo antes de hacer ningún commit.', espera: 'Te enseña el .gitignore. Comprueba que datos/crudos/ está en la lista.' },
          { t: 'Haz el primer commit y compruébalo', copiar: 'Haz el primer commit con el mensaje "Día Cero del Copiloto de People Analytics". Después dime qué archivos han entrado y confirma que no hay nada de datos/crudos ni de .venv.', espera: 'Un commit con la estructura, los README, los datos ficticios, el diccionario, CLAUDE.md, src/ y la regla. Nada de crudos ni de .venv.' },
        ],
      })}

      ${plantilla('Plantilla: .claude/rules/datos.md', REGLA_DATOS, 'La cabecera paths hace que la regla solo se cargue al leer o editar archivos de datos/.')}
      ${plantilla('Plantilla: .gitignore de un proyecto de datos de RR. HH.', GITIGNORE)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Con un equipo:</span> el esqueleto es el contrato. Una persona puede rellenar ${codigo('kpis.py')} mientras otra hace ${codigo('informe.py')}, sin pisarse, porque las entradas y salidas ya están acordadas.</p>
        <p><span class="text-white">Con agentes:</span> cada etapa será, en el pilar 05, el trabajo de un agente distinto (limpiador, analista, redactor). Un buen esqueleto hoy es un buen reparto de agentes mañana.</p>
      `)}

      ${hazloAhora({
        minutos: 20,
        texto: 'Escribe en docs/proceso-actual.md cómo haces hoy el cierre mensual, paso a paso: qué haces, con qué herramienta (Excel, Power BI, HRIS…), cuánto tardas y qué parte es manual o repetitiva. Sé honesto con los tiempos.',
        entregable: 'el mapa de tu proceso actual con tiempos. Es la base del caso de negocio: “hoy son X horas al mes; con el Copiloto, Y”.',
      })}

      ${versionCliente('El esqueleto es tu propuesta técnica. Antes de programar, enseñas al cliente las cinco etapas y lo que hará cada una, y se aprueba un plan, no un script. Reduce malentendidos y te permite presupuestar por etapas.')}

      ${piezaInsignia('Día Cero completo: el Copiloto tiene estructura, datos ficticios, reglas, esqueleto del pipeline, entorno y su primer commit. Desde aquí, cada pilar rellena piezas.')}

      ${repaso([
        { p: '¿Por qué se crean las funciones vacías antes de escribir la lógica?', r: 'Para revisar el diseño completo cuando cambiarlo cuesta un minuto, y para que Claude siga tu arquitectura en vez de inventarla.' },
        { p: '¿Por qué el .gitignore va antes del primer commit?', r: 'Porque lo que entra en el historial de git ya no se borra fácilmente: si los datos crudos se cuelan en un commit, quedan ahí.' },
        { p: '¿Cuándo se carga .claude/rules/datos.md?', r: 'Solo cuando Claude lee o edita archivos que coinciden con datos/**. El resto del tiempo no ocupa contexto.' },
      ])}

      ${fuente('reglas por zona: documentación oficial de Claude Code, “How Claude remembers your project” (code.claude.com/docs/en/memory), consultada en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      let hechos = [];
      const mezcla = [3, 0, 5, 2, 6, 1, 4];
      const pintar = (nota = '', ok = true) => {
        $('#sc-opciones').innerHTML = mezcla.filter(i => !hechos.includes(i)).map(i =>
          `<button type="button" data-i="${i}" class="rounded-md border border-borde px-3 py-1.5 text-sm text-tinta/90 hover:border-senal">${ORDEN[i][0]}</button>`).join('');
        $('#sc-orden').innerHTML = hechos.map((i, n) => `
          <li class="flex gap-3 rounded-md border border-ok/40 bg-ok/[.05] p-3 text-sm">
            <span class="tabular-nums text-ok">${n + 1}</span>
            <span><span class="text-white">${ORDEN[i][0]}</span> <span class="text-tenue">· ${ORDEN[i][1]}</span></span></li>`).join('');
        const nota$ = $('#sc-nota');
        nota$.textContent = hechos.length === ORDEN.length ? 'Orden perfecto: así se monta un Día Cero.' : nota;
        nota$.className = `mt-3 min-h-[1.5rem] text-sm leading-relaxed ${hechos.length === ORDEN.length || ok ? 'text-ok' : 'text-[#B91C1C]'}`;
        raiz.querySelectorAll('#sc-opciones [data-i]').forEach(b => (b.onclick = () => {
          const i = +b.dataset.i, toca = hechos.length;
          if (i === toca) { hechos.push(i); pintar(); }
          else pintar(`Todavía no. Antes va “${ORDEN[toca][0]}”: ${ORDEN[toca][1]}`, false);
        }));
      };
      $('#sc-reset').onclick = () => { hechos = []; pintar(); };
      pintar();
    },
  };
})();
