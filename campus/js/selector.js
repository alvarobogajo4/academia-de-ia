// Selector de prompts: tres preguntas (dónde, momento, tamaño) → la plantilla exacta y por qué.
// No duplica plantillas: las busca en las lecciones por id y nombre (una sola fuente).
window.VistaSelector = (function () {
  const { esc, plantilla, sello } = window.C;
  let eleccion = { donde: null, momento: null, tamano: null };

  const DONDE = [
    ['chat', 'Chat', 'Una pregunta en la conversación de Claude: quiero una respuesta, un texto o un análisis.'],
    ['agente', 'Agente', 'Un encargo a Claude (con archivos) o a Claude Code: quiero que cree o cambie archivos, una web o un proyecto.'],
    ['sistema', 'Sistema', 'Un paso de Power Automate, la API o una tarea programada: se ejecutará solo, muchas veces.'],
    ['nose', 'No lo sé', 'Ayúdame a decidirlo.'],
  ];
  const MOMENTO = [
    ['empezar', 'Empezar', 'Algo nuevo: primer mensaje.'],
    ['continuar', 'Continuar', 'Retomo algo de otro día o de otra conversación.'],
    ['mejorar', 'Mejorar', 'Ya existe y funciona; quiero cambiar o añadir algo.'],
    ['corregir', 'Corregir', 'El resultado no me gusta o está mal.'],
    ['cerrar', 'Cerrar', 'Termino por hoy y quiero poder seguir otro día.'],
  ];
  const TAMANO = [['peq', 'Pequeña', 'Una respuesta o un cambio concreto.'], ['grande', 'Grande', 'Varios pasos, archivos o sesiones.']];

  // [lección, nombre de la plantilla, por qué esta]
  const R = {
    chat: {
      empezar: { peq: ['02-01', 'Resumen de rotación para dirección, con las siete piezas', 'Para una petición simple bastan tarea, contexto mínimo y formato.'], grande: ['02-01', 'Revisar un borrador contra una política, con etiquetas', 'Una petición con varias partes se ordena por secciones para que no se pierda nada.'] },
      continuar: { peq: ['01-00', 'Siguiente paso en la misma conversación', 'En la misma conversación no repitas el contexto: pide el siguiente paso.'], grande: ['01-03', 'Resumen para el relevo', 'Si la conversación anterior era larga, empieza otra con su resumen: rinde mejor que seguir.'] },
      mejorar: { peq: ['01-00', 'Siguiente paso en la misma conversación', 'Di qué mantener y qué cambiar, sin repetir lo anterior.'], grande: ['02-05', 'Autocrítica con criterios', 'Para mejorar algo grande, primero que lo evalúe con tus criterios y después que lo cambie.'] },
      corregir: { peq: ['02-05', 'Corrección precisa', 'Señala qué está mal, dónde y cómo debería ser.'], grande: ['02-05', 'Empezar de nuevo sin perder lo hecho', 'Tras dos correcciones sin éxito, una petición nueva con lo aprendido funciona mejor.'] },
      cerrar: { peq: ['01-03', 'Resumen para el relevo', 'Pide un resumen del estado para poder retomarlo.'], grande: ['01-03', 'Resumen para el relevo', 'Pide un resumen del estado para poder retomarlo.'] },
    },
    agente: {
      empezar: { peq: ['06-01', 'Encargo a un agente con límites', 'Un encargo pequeño necesita objetivo, límites, cuándo parar y evidencia.'], grande: ['05-03', 'Primer mensaje de un proyecto grande', 'El primer mensaje de un proyecto grande prepara (estructura, plan, progreso), no construye.'] },
      continuar: { peq: ['01-00', 'Retomar un proyecto en una sesión nueva', 'El contexto vive en CLAUDE.md y progreso.md: apunta a ellos.'], grande: ['05-03', 'Mensaje de arranque de cada sesión', 'En proyectos por fases, cada sesión arranca leyendo el estado y la fase que toca.'] },
      mejorar: { peq: ['01-00', 'Petición de mejora sobre algo que ya existe', 'Qué cambia, cómo lo reconocerás y qué no tocar, con su plan antes de actuar.'], grande: ['10-02', 'Función nueva en algo que ya existe', 'Una mejora grande: describe qué podrá hacer el usuario paso a paso y aprueba el diseño antes de construir.'] },
      corregir: { peq: ['02-05', 'Corrección precisa', 'Señala qué está mal y cómo debería ser; pide que te enseñe la comprobación.'], grande: ['10-04', 'Petición nueva tras dos fallos', 'Tras dos correcciones fallidas: /clear y una petición nueva con lo que ya se probó.'] },
      cerrar: { peq: ['10-04', 'Cierre de sesión', 'Deja el estado escrito: qué se hizo, qué falta y cómo seguir.'], grande: ['06-03', 'Cierre de fase con evidencia', 'Una fase termina con su comprobación, el progreso anotado y el commit propuesto.'] },
    },
    sistema: {
      empezar: { peq: ['09-02', 'Prompt para un paso de flujo', 'Dentro de un flujo: instrucción fija y salida JSON que el flujo pueda validar.'], grande: ['07-01', 'Instrucciones de sistema para un proceso', 'Para una integración completa: rol, entrada, salida exacta y error definido.'] },
      mejorar: { peq: ['07-02', 'Corrector con rúbrica', 'En un sistema no se mejora a ojo: se mide con casos y se compara antes y después.'], grande: ['07-02', 'Corrector con rúbrica', 'En un sistema no se mejora a ojo: se mide con casos y se compara antes y después.'] },
      corregir: { peq: ['07-02', 'Corrector con rúbrica', 'Añade el caso fallido a tu conjunto de pruebas y corrige midiendo.'], grande: ['07-02', 'Corrector con rúbrica', 'Añade el caso fallido a tu conjunto de pruebas y corrige midiendo.'] },
    },
  };

  const buscar = (id, nombre) => (window.C.leccion(id)?.esencial.plantillas || []).find((p) => p.nombre === nombre);

  const grupo = (clave, titulo, opciones) => `<fieldset class="space-y-3"><legend class="font-serif text-xl font-semibold text-navy">${titulo}</legend>
    <div class="grid gap-3 sm:grid-cols-2 ${opciones.length > 4 ? 'xl:grid-cols-5' : opciones.length > 2 ? 'xl:grid-cols-4' : ''}">${opciones.map(([v, t, d]) => `
      <button type="button" data-${clave}="${v}" class="rounded-lg border-2 p-4 text-left ${eleccion[clave] === v ? 'border-navy bg-suave' : 'border-linea hover:border-navy'}">
        <span class="flex items-center gap-2 font-semibold text-navy">${clave === 'donde' && v !== 'nose' ? sello(v) : t}</span><span class="mt-1 block text-sm text-tenue">${d}</span></button>`).join('')}</div></fieldset>`;

  function resultado() {
    const { donde, momento, tamano } = eleccion;
    if (donde === 'nose') return `<div class="rounded-lg bg-suave p-5 text-[15px] leading-relaxed">
      <p class="font-semibold text-navy">Tres preguntas para decidir</p>
      <ol class="mt-2 list-decimal space-y-1 pl-5"><li>¿Tiene que crear o cambiar archivos, una web o un proyecto? → <strong>Agente</strong>.</li>
      <li>¿Debe repetirse solo, sin ti, con cada caso? → <strong>Sistema</strong>.</li><li>Si no, quieres una respuesta, un texto o un análisis → <strong>Chat</strong>.</li></ol>
      <p class="mt-3">Más detalle en <a href="#/leccion/01-00" class="font-medium text-accion underline">La brújula</a>.</p></div>`;
    if (!donde || !momento || !tamano) return '<p class="text-[15px] text-tenue">Elige las tres opciones y aparecerá tu plantilla.</p>';
    const r = R[donde]?.[momento]?.[tamano];
    if (!r) return `<div class="rounded-lg bg-suave p-5 text-[15px]">Un prompt de <strong>sistema</strong> no se «continúa» ni se «cierra»: está fijo dentro del proceso. Si quieres cambiarlo, elige <em>Mejorar</em> o <em>Corregir</em>.</div>`;
    const [id, nombre, porque] = r; const p = buscar(id, nombre); const L = window.C.leccion(id);
    if (!p) return `<div class="rounded-lg bg-suave p-5 text-[15px]">La plantilla «${esc(nombre)}» está en la lección ${id}, que aún no está cargada en tu campus. Publica su módulo o vuelve a entrar.</div>`;
    return `<div class="space-y-4">
      ${window.C.caja('consejo', 'Por qué esta', porque)}
      ${plantilla(p, { origen: `Tema ${window.C.etiqueta(L)} · ${esc(L.titulo)}` })}
      <p class="text-[15px]"><a href="#/leccion/${id}" class="font-medium text-accion underline">Ver la lección donde se explica</a> · Rellena los [huecos] y, si dudas, vuelve aquí.</p></div>`;
  }

  function render(raiz) {
    raiz.innerHTML = `<header class="mb-10 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Herramienta</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy">Selector de prompts</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">Dime dónde estás, en qué momento y el tamaño de la tarea, y te doy la plantilla exacta y por qué.</p>
      </header>
      <div class="space-y-10">${grupo('donde', '1 · ¿Dónde vas a hablar con Claude?', DONDE)}
        ${eleccion.donde && eleccion.donde !== 'nose' ? grupo('momento', '2 · ¿En qué momento estás?', MOMENTO) : ''}
        ${eleccion.donde && eleccion.donde !== 'nose' && eleccion.momento ? grupo('tamano', '3 · ¿Qué tamaño tiene?', TAMANO) : ''}
        <section id="resultado" class="space-y-3"><h2 class="font-serif text-2xl font-semibold text-navy">Tu plantilla</h2>${resultado()}</section></div>`;
    raiz.querySelectorAll('[data-donde],[data-momento],[data-tamano]').forEach((b) => (b.onclick = () => {
      const [clave, valor] = Object.entries(b.dataset)[0];
      eleccion[clave] = valor;
      if (clave === 'donde') { eleccion.momento = null; eleccion.tamano = null; }
      if (clave === 'momento') eleccion.tamano = eleccion.tamano || null;
      render(raiz);
      if (clave === 'tamano' || valor === 'nose') document.getElementById('resultado')?.scrollIntoView({ behavior: 'smooth' });
    }));
    // Copiar y .md los gestiona el manejador global de js/nucleo.js
  }

  return { render };
})();
