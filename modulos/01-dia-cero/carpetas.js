// Pilar 01, lección "Carpetas: el repositorio de un proyecto de datos de HR" (formato v2)
// Caso: el cierre mensual de People Analytics → pieza 1 del proyecto insignia.

(function () {
  const { encargo, apartado, caja, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const CARPETAS = [
    { id: 'crudos', donde: 'datos/crudos/', quien: 'Las exportaciones originales del HRIS, tal cual llegan.', cuando: 'Nadie las modifica y no van a git. Si algo sale mal, se vuelve a ellas.' },
    { id: 'ficticios', donde: 'datos/ficticios/', quien: 'Datos inventados con la misma forma que los reales.', cuando: 'Para desarrollar, probar y enseñar el proyecto sin exponer a nadie.' },
    { id: 'procesados', donde: 'datos/procesados/', quien: 'Lo que sale de tu limpieza: tablas listas para calcular.', cuando: 'Se regeneran con un comando, así que tampoco van a git.' },
    { id: 'src', donde: 'src/', quien: 'El código del pipeline: cargar, limpiar, calcular, redactar.', cuando: 'Lo que hace el trabajo cada mes. Sí va a git.' },
    { id: 'notebooks', donde: 'notebooks/', quien: 'Exploraciones y pruebas.', cuando: 'El borrador. Lo que funciona se pasa a src/.' },
    { id: 'salidas', donde: 'salidas/', quien: 'Informes, gráficos y tablas que se entregan.', cuando: 'El resultado de cada cierre, con fecha en el nombre.' },
    { id: 'docs', donde: 'docs/', quien: 'Diccionario de datos, definiciones, decisiones y fuentes.', cuando: 'Lo que un compañero nuevo necesita leer el primer día.' },
    { id: 'claude', donde: '.claude/', quien: 'Reglas por zona, skills, agentes y permisos del proyecto.', cuando: 'La configuración de cómo trabaja la IA aquí (pilares 04 a 06).' },
  ];

  const ARBOL = `people-analytics/
├── CLAUDE.md
├── datos/
│   ├── crudos/        ← originales del HRIS (fuera de git)
│   ├── ficticios/     ← inventados, para desarrollar
│   └── procesados/    ← regenerables (fuera de git)
├── src/               ← el pipeline del cierre
├── notebooks/         ← exploración
├── salidas/           ← informes y gráficos entregables
├── docs/              ← diccionario de datos y decisiones
└── .claude/           ← reglas, skills y agentes`;

  window.LECCIONES['dia-cero/carpetas'] = {
    html: ({ pilar }) => `
      ${encargo(pilar.encargo)}

      <section class="space-y-4">
        ${apartado('Un sitio para cada cosa, y cada sitio con una regla')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">En un proyecto de datos de RR. HH. la estructura no es estética: decide <span class="text-white">qué datos personales se pueden tocar</span>, qué se puede regenerar y qué se entrega. Claude lee tu proyecto como un compañero nuevo: si los nombres dicen qué hay dentro, acierta más y gasta menos contexto buscando.</p>
        ${dondeVa(CARPETAS, ['crudos', 'ficticios'],
          '<span class="text-white">La separación que más importa:</span> crudos frente a ficticios. Con los datos reales en una sola carpeta, en el pilar 06 podrás bloquearla con una única regla. Y con datos ficticios puedes desarrollar, enseñar el proyecto a tu jefe o a un cliente y pedir ayuda a Claude sin exponer a nadie.')}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿dónde va cada archivo?')}
        ${decide({
          id: 'carpetas',
          titulo: 'Ocho archivos de tu cierre mensual',
          opciones: { crudos: 'datos/crudos', ficticios: 'datos/ficticios', procesados: 'datos/procesados', src: 'src', notebooks: 'notebooks', salidas: 'salidas', docs: 'docs', claude: '.claude' },
          casos: [
            { s: 'Exportacion_plantilla_2025-10.xlsx, tal cual sale del HRIS.', ok: 'crudos', por: 'Es el original: no se toca y no va a git. Todo lo demás se puede regenerar a partir de él.' },
            { s: 'plantilla_limpia_2025-10.csv, generada por tu script de limpieza.', ok: 'procesados', por: 'Es un resultado intermedio: si se pierde, se vuelve a generar con un comando.' },
            { s: 'limpiar.py, que corrige fechas y unifica nombres de departamento.', ok: 'src', por: 'Es código que se ejecuta cada mes: va al pipeline y a git.' },
            { s: 'exploracion_absentismo.ipynb, donde pruebas ideas.', ok: 'notebooks', por: 'Es exploración. Cuando un cálculo funciona, se pasa a src/ para que forme parte del cierre.' },
            { s: 'informe_cierre_2025-10.pdf para el comité de dirección.', ok: 'salidas', por: 'Es lo que se entrega. Con la fecha en el nombre, cada mes queda archivado.' },
            { s: 'diccionario_kpi.md con cómo se calcula cada indicador.', ok: 'docs', por: 'Es conocimiento del proyecto. Además, lo subirás como conocimiento a tu Project de Claude.ai.' },
            { s: 'plantilla_300_inventados.csv para hacer pruebas.', ok: 'ficticios', por: 'Datos inventados con la forma de los reales: con ellos se desarrolla y se enseña.' },
            { s: 'Una regla para Claude que solo aplica cuando trabaja con datos.', ok: 'claude', por: 'Las reglas por zona viven en .claude/rules/. La crearás en la lección de scaffolding.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Creamos el repositorio del Copiloto',
        tiempo: '25 min',
        donde: 'En tu ordenador, con VS Code y Claude Code. Solo datos ficticios.',
        pasos: [
          { t: 'Crea la carpeta del proyecto y ábrela en VS Code', detalle: 'En PowerShell, dentro de tu carpeta de proyectos:', copiar: 'mkdir people-analytics; cd people-analytics; code .', espera: 'VS Code se abre con la carpeta vacía.' },
          { t: 'Arranca Claude Code dentro del proyecto', detalle: 'Abre el terminal de VS Code (Ctrl + ñ) y escribe:', copiar: 'claude', espera: 'Claude te pregunta si confías en la carpeta. Di que sí: es tu proyecto.' },
          { t: 'Pide la estructura, con una nota en cada carpeta', detalle: 'La nota (README) hace que cualquiera, persona o IA, sepa qué va dentro sin preguntar.', copiar: 'Crea esta estructura de carpetas: datos/crudos, datos/ficticios, datos/procesados, src, notebooks, salidas, docs y .claude. En cada una, un README.md de una sola línea que diga qué va dentro y si va a git o no (datos/crudos y datos/procesados no van). No crees código todavía.', espera: 'Ocho carpetas, cada una con su README.md de una línea.' },
          { t: 'Genera datos ficticios con la forma de tu HRIS', detalle: 'Así desarrollas sin tocar a nadie real.', copiar: 'Crea datos/ficticios/plantilla.csv con 300 empleados inventados de 2025 y estas columnas: id_empleado, departamento (5 departamentos), pais, puesto, fecha_alta, fecha_baja (vacía si sigue activo), tipo_baja (voluntaria | involuntaria), jornada, salario_bruto_anual, genero. Sin nombres ni DNI. Que la rotación voluntaria anual ronde el 12 %.', espera: 'El archivo existe. Ábrelo y comprueba que las columnas son esas y que no hay nombres.' },
          { t: 'Escribe el diccionario de datos', detalle: 'Es el documento que más tiempo ahorra en un equipo de datos: qué significa cada columna.', copiar: 'Crea docs/diccionario-datos.md describiendo cada columna de datos/ficticios/plantilla.csv: tipo, valores posibles, ejemplo y si es un dato personal. Usa una tabla.', espera: 'Una tabla con las 10 columnas. Revisa la de “dato personal”: salario y género deben estar marcados.' },
          { t: 'Comprueba que la estructura “habla”', copiar: 'Me acaba de llegar la exportación de noviembre del HRIS. ¿En qué carpeta la guardo y por qué? ¿Puede ir a git?', espera: 'Te dice datos/crudos, y que no va a git, apoyándose en los README. Si duda, mejora el README de esa carpeta.' },
        ],
      })}

      ${plantilla('Plantilla: estructura de un proyecto de datos de RR. HH.', ARBOL, 'Pégala en docs/ o en tu CLAUDE.md como mapa del proyecto.')}

      ${hazloAhora({
        minutos: 15,
        texto: 'Abre la carpeta donde preparas hoy el cierre mensual. Sin mover nada, haz un inventario en una hoja: cada archivo, a cuál de las ocho carpetas iría y si contiene datos personales. Marca las versiones duplicadas (“FINAL”, “FINAL_v2”…) y anota cuál es la buena.',
        entregable: 'el mapa de migración de tu carpeta real. Es la primera prueba para tu caso de negocio: muestra el riesgo de hoy (versiones y datos personales dispersos).',
      })}

      ${versionCliente('Esta estructura es tu estándar de entrega: todos tus clientes reciben las mismas carpetas, con las mismas reglas. Quien herede el proyecto lo entiende en cinco minutos. Eso es lo que venden las consultoras serias: método, no solo resultados.')}

      ${piezaInsignia('El Copiloto ya tiene su repositorio, con datos ficticios y diccionario de datos. Siguiente lección: las reglas que Claude leerá en cada sesión.')}

      ${repaso([
        { p: '¿Por qué los datos reales del HRIS van en una carpeta separada de todo lo demás?', r: 'Para que no se toquen ni se suban a git, y para poder protegerlos con una sola regla de permisos (pilar 06).' },
        { p: '¿Para qué sirven los datos ficticios si ya tienes los reales?', r: 'Para desarrollar, probar y enseñar el proyecto (a tu jefe, a un cliente o a Claude) sin exponer datos personales.' },
        { p: '¿Qué diferencia datos/procesados de datos/crudos?', r: 'Los procesados se regeneran con un comando a partir de los crudos; los crudos son el original y no se pueden recuperar si se estropean.' },
      ])}

      ${fuente('estructura basada en prácticas habituales de proyectos de datos y en las recomendaciones de organización de Claude Code (code.claude.com/docs/en/memory).')}
    `,
  };
})();
