// Sección "Kit de formación" (#formacion): todo lo necesario para dar la formación de Claude al equipo de RR. HH.
// Datos en js/datos/formacion.js. Se añade a window.SECCIONES (cargar después de js/secciones.js).
// Reutiliza las piezas v4 (pestañas, respondedor, copiar) y dibuja esquemas de pantalla en lugar de capturas.

(function () {
  const P = window.Piezas;
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const titulo = (t, sub) => `<div><h2 class="font-display text-2xl font-semibold text-white">${t}</h2>${sub ? `<p class="mt-1 max-w-[64ch] text-sm leading-relaxed text-tenue">${sub}</p>` : ''}</div>`;
  const tarjeta = (cuerpo, extra = '') => `<div class="min-w-0 rounded-lg border border-borde bg-panel p-5 ${extra}">${cuerpo}</div>`;

  // ---------- Respondedor: ¿dónde va esto en Claude? ----------
  const DESTINOS = {
    nunca: { t: 'En ningún sitio', porque: 'Son datos de personas identificables o sensibles. No se pegan en Claude salvo en un proceso aprobado por la empresa.', ojo: 'Trabaja con datos agregados o anonimizados.' },
    conector: { t: 'Un conector', porque: 'Es información viva de un sistema (correo, calendario, SharePoint, Teams): el conector de Microsoft 365 deja que Claude la busque.', ojo: 'Ve lo mismo que tú y, por defecto, solo lee.' },
    skill: { t: 'Una skill', porque: 'Es un procedimiento que repites en cualquier chat o proyecto: Claude lo carga cuando la tarea lo necesita.', ojo: 'La descripción decide cuándo se activa.' },
    proyectoDoc: { t: 'Conocimiento de un proyecto', porque: 'Es un documento de referencia que quieres que use en todos los chats de un tema.', ojo: 'Nada de listados de empleados.' },
    proyecto: { t: 'Instrucciones de un proyecto', porque: 'Es una regla o forma de trabajar que solo importa en un tema concreto.', ojo: 'Si vale para todo lo que haces, va en tus instrucciones de cuenta.' },
    cuenta: { t: 'Tus instrucciones de cuenta', porque: 'Es sobre ti y sobre cómo quieres las respuestas: vale para todos tus chats.', ojo: 'Cortas y comprobables: “respóndeme en tablas al comparar”, no “sé claro”.' },
    chat: { t: 'En el chat de hoy', porque: 'Es puntual: vale para esta tarea.', ojo: 'Si lo repites en cada chat, súbelo a tus instrucciones o a un proyecto.' },
  };
  const REGLAS = [
    ['nunca', /(dni|nie|salario de (un|una|cada)|nomina de|baja medica|diagnostic|datos de (un|una) (empleado|candidato)|listado de empleados|expediente)/],
    ['chat', /(este (correo|texto|mensaje)|esta respuesta|mas (corto|largo|formal|cercano)|esta vez|solo (para )?hoy)/],
    ['conector', /(mi correo|los correos|bandeja|email|outlook|calendario|agenda|reuniones|sharepoint|teams|onedrive)/],
    ['skill', /(plantilla|formato de (informe|presentacion)|marca|siempre (hago|sigo) los mismos pasos|procedimiento|cada vez que (hago|preparo))/],
    ['proyectoDoc', /(politica|convenio|manual|guia|calendario laboral|documento de referencia|pdf de)/],
    ['proyecto', /(seleccion|nominas|formacion|onboarding|acogida|consultas de empleados|solo (en|para) (el tema|seleccion|nominas))/],
    ['cuenta', /(soy |mi puesto|trabajo en|prefiero|me gusta|mi tono|respondeme|en tablas|idioma|no uses)/],
    ['chat', /(hoy|esta vez|este correo|ahora|solo para)/],
  ];
  const RESPONDEDOR = {
    id: 'form-donde',
    titulo: '¿Dónde va esto en Claude?',
    etiqueta: 'Va en',
    intro: 'Escribe lo que quieres que Claude sepa o haga y te digo dónde ponerlo. Funciona por reglas, sin IA. Úsalo en la sesión cuando alguien pregunte “¿y esto dónde lo pongo?”.',
    placeholder: 'Por ejemplo: prefiero las respuestas en tablas',
    ejemplos: ['Prefiero las respuestas en tablas', 'La política de vacaciones de la empresa', 'Revisar mi correo de la última semana', 'Siempre hago los mismos pasos para el informe mensual', 'Las reglas para preparar respuestas de selección', 'El DNI de un empleado', 'Que este correo sea más corto'],
    responder: (texto) => { const r = REGLAS.find(([, re]) => re.test(norm(texto))); return r ? DESTINOS[r[0]] : null; },
    preguntaClaude: (texto) => `Quiero que tengas en cuenta esto: "${texto}". ¿Dónde lo pongo: en mis instrucciones de cuenta, en las instrucciones o los archivos de un proyecto, en una skill, en un conector o solo en este chat? Explícame por qué.`,
  };

  // ---------- Esquema dibujado de una pantalla ----------
  const pantalla = (x) => `
    <figure class="min-w-0 rounded-lg border border-borde bg-panel">
      <div class="flex items-center gap-2 border-b border-borde bg-fondo px-4 py-2" aria-hidden="true">
        <span class="h-2.5 w-2.5 rounded-full bg-borde"></span><span class="h-2.5 w-2.5 rounded-full bg-borde"></span><span class="h-2.5 w-2.5 rounded-full bg-borde"></span>
        <span class="ml-2 truncate text-xs text-tenue">claude.ai</span>
      </div>
      <div class="space-y-3 p-4">
        <p class="font-display text-lg font-semibold text-white">${x.t}</p>
        <p class="flex flex-wrap items-center gap-1 text-sm">${x.ruta.map((r, i) => `${i ? '<span class="text-tenue">›</span>' : ''}<span class="rounded border border-senal/40 bg-senal/[.06] px-2 py-0.5 text-senal">${r}</span>`).join('')}</p>
        <ol class="space-y-2">
          ${x.zonas.map((z, i) => `<li class="flex gap-3 rounded-md border border-dashed border-tenue/50 p-2.5 text-sm leading-snug text-tinta"><span class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-senal text-xs font-semibold text-fondo">${i + 1}</span><span>${z}</span></li>`).join('')}
        </ol>
        <figcaption class="text-xs leading-relaxed text-tenue">${x.nota} Esquema orientativo, no una captura: los nombres de los menús pueden cambiar.</figcaption>
      </div>
    </figure>`;

  // ---------- Pestañas ----------
  const antes = () => `
    <section class="space-y-4">
      ${titulo('Lo que hay que pedir a IT', 'Plan Enterprise: casi todo lo que vas a enseñar depende de que un administrador lo active. Pídelo con dos o tres semanas de margen.')}
      <ul class="grid gap-3 md:grid-cols-2">
        ${FORM_IT.map(x => `<li class="rounded-lg border ${x.critico ? 'border-[#B91C1C]/40' : 'border-borde'} bg-panel p-4">
          <p class="font-medium text-white">${x.t}${x.critico ? ' <span class="text-xs font-normal text-[#B91C1C]">· sin esto no hay demo</span>' : ''}</p>
          <p class="mt-1 text-sm leading-relaxed text-tinta/90">${x.d}</p></li>`).join('')}
      </ul>
    </section>
    <section class="space-y-4">
      ${titulo('Manual previo para el equipo (30-40 minutos)', FORM_PREVIO_INTRO)}
      <ol class="space-y-4">
        ${FORM_PREVIO.map(x => `<li>${tarjeta(`
          <p class="font-display text-xl font-semibold text-white">${x.t}</p>
          <p class="mt-1 text-sm leading-relaxed text-tinta/90">${x.d}</p>
          ${x.prompt ? `<div class="mt-3">${P.copiable(x.prompt)}</div>` : ''}
          ${x.preguntas ? `<ol class="mt-3 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-tinta">${x.preguntas.map(q => `<li>${q}</li>`).join('')}</ol>` : ''}`)}</li>`).join('')}
      </ol>
      ${P.caja('Por qué el paso 4 lo hace Claude y no tú', '<p>Claude separa lo que va en tus instrucciones de cuenta de lo que va en un proyecto y descarta lo sensible. Además, te pregunta lo que falta. Es la misma técnica que enseñarás en la sesión: <span class="text-white">pedir que te pregunte antes de responder</span>.</p>')}
    </section>`;

  const sesion = () => `
    <section class="space-y-4">
      ${titulo('Agenda de 2 horas', 'Cuatro bloques, una idea principal en cada uno y siempre con el trabajo de cada persona.')}
      <ol class="space-y-3">
        ${FORM_AGENDA.map(b => `<li class="grid gap-3 rounded-lg border border-borde bg-panel p-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
          <p class="font-display text-xl font-semibold tabular-nums text-senal">${b.min}<span class="text-sm font-normal text-tenue"> min</span></p>
          <div class="min-w-0">
            <p class="font-display text-lg font-semibold text-white">${b.t}</p>
            <p class="text-sm text-tenue">${b.objetivo}</p>
            ${b.hacer.length ? `<ul class="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-tinta/90">${b.hacer.map(h => `<li>${h}</li>`).join('')}</ul>` : ''}
          </div></li>`).join('')}
      </ol>
    </section>
    <section class="space-y-3">
      ${titulo('Demo del bloque 3: diez preguntas de tu correo', 'Pruébala antes con tu cuenta. El mismo prompt lo lanzará cada persona con la suya.')}
      ${P.copiable(FORM_DEMO_CORREO)}
      <p class="text-sm leading-relaxed text-tenue">Qué señalar mientras sale: Claude busca en Outlook a través del conector; las respuestas siguen las instrucciones de cuenta de cada persona; y la columna 3 es la lista de documentos que convendría subir a un proyecto.</p>
    </section>
    <section class="space-y-3">
      ${titulo('Proyecto en directo: “' + FORM_PROYECTO.nombre + '”', 'Lo creas en tu pantalla mientras lo explicas: nombre, instrucciones y un documento público.')}
      ${P.copiable(FORM_PROYECTO.instrucciones)}
      <p class="text-sm leading-relaxed text-tinta/90"><span class="font-medium text-white">Conocimiento:</span> ${FORM_PROYECTO.conocimiento}</p>
      <p class="text-sm leading-relaxed text-tenue">Prueba en directo: una pregunta que está en la política (debe citar el apartado) y otra que no (debe decir que no lo sabe).</p>
    </section>
    <section class="space-y-4">
      ${titulo('Por qué está diseñada así', 'Para que lo que aprendan se use el lunes, no solo se entienda el día de la formación.')}
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">${FORM_PRINCIPIOS.map(x => tarjeta(`<p class="font-medium text-white">${x.t}</p><p class="mt-1 text-sm leading-relaxed text-tinta/90">${x.d}</p>`)).join('')}</div>
    </section>`;

  const chuletas = () => `
    <section class="space-y-4">
      ${titulo('Chuleta del prompt: cuatro partes', 'Lo que más os van a preguntar. Un buen primer mensaje tiene estas cuatro partes; no tiene por qué ser largo.')}
      <div class="grid gap-3 md:grid-cols-2">${FORM_PROMPT_PARTES.map((x, i) => tarjeta(`
        <p class="font-display text-xl font-semibold text-white"><span class="mr-1.5 tabular-nums text-senal">${i + 1}</span>${x.t}</p>
        <p class="mt-1 text-sm leading-relaxed text-tinta/90">${x.d}</p>
        <p class="mt-2 rounded-md bg-fondo px-3 py-2 text-sm italic leading-relaxed text-tinta">“${x.ej}”</p>`)).join('')}</div>
      ${P.copiable(FORM_PROMPT_PARTES.map(x => x.ej).join(' '))}
    </section>
    <section class="space-y-4">
      ${titulo('Cómo seguir después del primer mensaje', 'La conversación es donde se consigue el resultado: estas seis formas cubren casi todo.')}
      <div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3">${FORM_CONTINUAR.map(x => tarjeta(`<p class="font-medium text-white">${x.t}</p><p class="mt-1 text-sm text-senal">${x.ej}</p><p class="mt-1 text-sm leading-relaxed text-tinta/90">${x.d}</p>`)).join('')}</div>
      <div class="space-y-2">${FORM_PROMPT_DUDAS.map(x => `<details class="group rounded-lg border border-borde bg-panel"><summary class="cursor-pointer list-none px-4 py-3 font-medium text-white hover:bg-fondo">${x.p}</summary><p class="border-t border-borde px-4 py-3 text-sm leading-relaxed text-tinta">${x.r}</p></details>`).join('')}</div>
    </section>
    <section class="space-y-4">
      ${titulo('Dónde va cada cosa', 'El mapa de la sesión: cada tipo de información tiene su sitio.')}
      <div class="space-y-2">${FORM_DONDE.map(x => `<div class="grid gap-x-4 gap-y-1 rounded-lg border border-borde bg-panel p-4 md:grid-cols-[13rem_minmax(0,1fr)_minmax(0,1fr)]">
        <div class="min-w-0"><p class="font-medium text-white">${x.t}</p><p class="text-xs text-tenue">${x.ruta}</p></div>
        <p class="text-sm leading-relaxed text-tinta/90"><span class="font-medium text-ok">Sí:</span> ${x.si}</p>
        <p class="text-sm leading-relaxed text-tinta/90"><span class="font-medium text-[#B91C1C]">No:</span> ${x.no}</p></div>`).join('')}</div>
      ${P.respondedor(RESPONDEDOR)}
    </section>
    <section class="space-y-4">
      ${titulo('Dónde está cada cosa en la pantalla', 'Esquemas para proyectar o imprimir. No muestran datos de nadie y no caducan cuando cambia el diseño de Claude.')}
      <div class="grid gap-4 lg:grid-cols-2">${FORM_PANTALLAS.map(pantalla).join('')}</div>
    </section>`;

  const CATEGORIAS = [...new Set(FORM_FAQ.map(x => x.cat))];
  const preguntas = () => `
    <section class="space-y-4">
      ${titulo(`${FORM_FAQ.length} preguntas difíciles, con respuesta`, 'Repásalas antes de la sesión: tápate la respuesta e intenta contestar tú primero.')}
      <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrar preguntas">
        <button type="button" data-fq="" class="fq-filtro rounded-full border border-senal px-3 py-1 text-sm text-senal">Todas</button>
        ${CATEGORIAS.map(c => `<button type="button" data-fq="${c}" class="fq-filtro rounded-full border border-borde px-3 py-1 text-sm text-tinta hover:border-senal/60">${c}</button>`).join('')}
      </div>
      <div class="space-y-2">${FORM_FAQ.map(x => `<details class="group rounded-lg border border-borde bg-panel" data-fq-cat="${x.cat}">
        <summary class="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3 hover:bg-fondo"><span class="font-medium text-white">${x.p}</span><span class="shrink-0 text-xs text-tenue">${x.cat}</span></summary>
        <p class="border-t border-borde px-4 py-3 text-sm leading-relaxed text-tinta">${x.r}</p></details>`).join('')}</div>
    </section>`;

  const despues = () => `
    <section class="space-y-4">
      ${titulo('Plan B: si algo falla en directo', 'Lo que más suele fallar en una formación de este tipo, y qué hacer sin perder el ritmo.')}
      <div class="space-y-2">${FORM_PLANB.map(x => `<div class="grid gap-x-4 gap-y-1 rounded-lg border border-borde bg-panel p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <p class="font-medium text-white">${x.si}</p><p class="text-sm leading-relaxed text-tinta/90">${x.haz}</p></div>`).join('')}</div>
    </section>
    <section class="space-y-4">
      ${titulo('Cuatro semanas para que no se olvide', 'Un reto por semana en el canal del equipo. Lo que no se usa en la primera semana se pierde.')}
      <ol class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">${FORM_SEGUIMIENTO.map(x => `<li class="rounded-lg border border-ok/40 bg-ok/[.04] p-4"><p class="font-display text-lg font-semibold text-ok">${x.s}</p><p class="mt-1 text-sm leading-relaxed text-tinta">${x.reto}</p></li>`).join('')}</ol>
    </section>`;

  window.SECCIONES.formacion = {
    titulo: 'Kit de formación',
    html: () => `
      <div class="mx-auto max-w-5xl space-y-10 pb-16">
        <header>
          <h1 class="font-display text-4xl font-bold text-white sm:text-5xl">Kit de formación: Claude para el equipo</h1>
          <p class="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-tenue">Todo para dar una sesión de 2 horas al equipo de RR. HH.: qué pedir a IT, el manual previo, la agenda con sus demos, las chuletas, las preguntas difíciles y qué hacer si algo falla. Plan Enterprise.</p>
        </header>
        ${P.pestanas({
          id: 'formacion',
          items: [
            { id: 'antes', t: 'Antes', sub: 'IT y manual previo', html: antes() },
            { id: 'sesion', t: 'La sesión', sub: 'Agenda, demos y diseño', html: sesion() },
            { id: 'chuletas', t: 'Chuletas', sub: 'Prompt, dónde va cada cosa, pantallas', html: chuletas() },
            { id: 'preguntas', t: 'Preguntas difíciles', sub: `${FORM_FAQ.length} respuestas preparadas`, html: preguntas() },
            { id: 'despues', t: 'Plan B y después', sub: 'Si falla algo y seguimiento', html: despues() },
          ],
        })}
        <p class="text-xs text-tenue/80">Fuentes: centro de ayuda de Claude (support.claude.com: proyectos, personalización, memoria, importar memoria, conector de Microsoft 365, skills, Claude Design), claude.com (plugin de Recursos Humanos, Claude para PowerPoint) y Microsoft (memoria de Copilot), consultados en noviembre de 2026. Detalle en docs/fuentes.md.</p>
      </div>`,
    init(raiz) {
      P.activar(raiz, 'formacion');
      raiz.querySelectorAll('.fq-filtro').forEach(b => (b.onclick = () => {
        raiz.querySelectorAll('.fq-filtro').forEach(x => { const on = x === b; x.classList.toggle('border-senal', on); x.classList.toggle('text-senal', on); x.classList.toggle('border-borde', !on); });
        raiz.querySelectorAll('[data-fq-cat]').forEach(d => d.classList.toggle('hidden', !!b.dataset.fq && d.dataset.fqCat !== b.dataset.fq));
      }));
    },
  };
})();
