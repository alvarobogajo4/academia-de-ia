// Campus: enrutador, portada, página de módulo y prueba de módulo.
// Direcciones: #/ · #/modulo/02 · #/leccion/02-05[/seccion] · #/biblioteca · #/manual/02 · #/prueba/02 · #/plan · #/roles · #/progreso
window.App = (function () {
  const { $, esc, dos, progreso } = window.C;
  const raiz = $('#contenido');
  // La academia anterior solo existe en tu ordenador: en la web publicada no se enlaza
  const enLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (!enLocal) $('#enlace-anterior')?.remove();
  const disponible = (M) => window.C.leccionesDe(M.id).length > 0;
  const avance = (M) => { const Ls = window.C.leccionesDe(M.id); return [Ls.filter((L) => progreso.hecha(L.id)).length, Ls.length]; };

  // ---------- Barra lateral ----------
  function lateral(ruta = location.hash) {
    $('#modulos').innerHTML = window.TEMARIO.map((M) => {
      const activo = ruta.includes(`/${M.id}`) || ruta.includes(`/${M.id}-`);
      const [h, t] = avance(M);
      const Ls = window.C.leccionesDe(M.id);
      return `<div>
        <a href="${disponible(M) ? `#/modulo/${M.id}` : '#/'}" class="flex items-center gap-3 rounded px-2 py-2 ${activo ? 'bg-white/10 text-white' : disponible(M) ? 'text-white/80 hover:bg-white/5 hover:text-white' : 'text-white/40 hover:text-white/60'}">
          <span class="w-6 text-xs font-semibold text-white/50">${M.id}</span><span class="flex-1">${M.titulo}</span>
          ${disponible(M) ? `<span class="text-xs text-white/50">${h}/${t}</span>` : '<span class="text-[10px] uppercase tracking-wide text-white/30">pronto</span>'}</a>
        ${activo && Ls.length ? `<ol class="mb-2 ml-9 space-y-0.5 border-l border-white/15">${Ls.map((L) => `
          <li><a href="#/leccion/${L.id}" class="-ml-px flex gap-2 border-l-2 py-1 pl-3 text-[13px] ${ruta.includes(L.id) ? 'border-white text-white' : 'border-transparent text-white/60 hover:text-white'}">
          <span class="${progreso.hecha(L.id) ? 'text-[#7FD1A6]' : 'text-white/30'}">${progreso.hecha(L.id) ? '✓' : '○'}</span>${L.titulo}</a></li>`).join('')}
          ${window.C.opcionalesDe(M.id).map((L) => `
          <li><a href="#/leccion/${L.id}" class="-ml-px flex gap-2 border-l-2 py-1 pl-3 text-[13px] italic ${ruta.includes(L.id) ? 'border-white text-white' : 'border-transparent text-white/45 hover:text-white'}">
          <span class="${progreso.hecha(L.id) ? 'text-[#7FD1A6]' : 'text-white/30'}">${progreso.hecha(L.id) ? '✓' : '+'}</span>${L.titulo}</a></li>`).join('')}
          ${window.PRUEBAS_V5[M.id] ? `<li><a href="#/prueba/${M.id}" class="-ml-px flex gap-2 border-l-2 py-1 pl-3 text-[13px] ${ruta.includes('/prueba/') ? 'border-white text-white' : 'border-transparent text-white/60 hover:text-white'}"><span class="text-white/30">◆</span>Prueba del módulo</a></li>` : ''}</ol>` : ''}
      </div>`;
    }).join('');
    document.querySelectorAll('.enlace-lateral').forEach((a) => a.classList.toggle('bg-white/10', ruta.includes(a.dataset.ruta)));
  }

  // ---------- Portada ----------
  function inicio() {
    const total = window.TEMARIO.reduce((s, M) => s + (M.lecciones || []).length, 0);
    const u = window.Acceso && window.Acceso.usuario;
    const aviso = u && u.fallos && u.fallos.length
      ? `<div class="mb-8">${window.C.caja('ojo', 'Contenido no disponible', `no se pudo cargar el módulo ${u.fallos.join(', ')}. ${u.admin ? 'Publícalo desde <a href="#/publicar" class="font-medium text-accion underline">Publicar contenido</a>.' : 'Inténtalo más tarde o avisa al responsable del campus.'}`)}</div>` : '';
    raiz.innerHTML = `${aviso}`;
    raiz.innerHTML += `
      <header class="mb-10 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Máster en Arquitectura de IA</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">De usar Claude a diseñar sistemas con IA</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">${window.TEMARIO.length} módulos (el último, tu proyecto final) y unas ${total} lecciones. Cada lección: la idea, cómo se hace, práctica con tu trabajo y lo esencial a un clic.</p>
      </header>
      <div class="grid gap-4 md:grid-cols-2">${window.TEMARIO.map((M, i) => {
        const ok = disponible(M); const [h, t] = avance(M);
        return `<a href="${ok ? `#/modulo/${M.id}` : '#/'}" class="group flex flex-col rounded-lg border p-6 ${ok ? 'border-navy hover:bg-suave' : 'border-linea opacity-70'} ${i === 1 && ok ? 'print-color bg-navy text-white hover:bg-navy2' : ''}">
          <div class="flex items-baseline justify-between"><span class="font-serif text-3xl font-semibold ${i === 1 && ok ? 'text-white/40' : 'text-linea'}">${M.id}</span>
          <span class="text-xs font-semibold ${ok ? (i === 1 ? 'text-[#7FD1A6]' : 'text-ok') : 'text-tenue'}">${ok ? `Disponible · ${h}/${t}` : 'Próximamente'}</span></div>
          <p class="mt-3 font-serif text-2xl font-semibold ${i === 1 && ok ? '' : 'text-navy'}">${M.titulo}</p>
          <p class="mt-1 text-[15px] ${i === 1 && ok ? 'text-white/80' : 'text-tenue'}">${M.lema}</p></a>`;
      }).join('')}</div>
      <div class="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <a href="#/entrevista" class="rounded-lg bg-suave p-5 hover:bg-linea/60"><p class="font-semibold text-navy">Modo entrevista</p><p class="mt-1 text-sm text-tenue">Preguntas de entrevista y de repaso al azar, con respuesta modelo.</p></a>
        <a href="#/selector" class="rounded-lg bg-suave p-5 hover:bg-linea/60"><p class="font-semibold text-navy">Selector de prompts</p><p class="mt-1 text-sm text-tenue">¿Chat, agente o sistema? ¿Empiezas, continúas, mejoras o corriges? Tu plantilla exacta.</p></a>
        <a href="#/roles" class="rounded-lg bg-suave p-5 hover:bg-linea/60"><p class="font-semibold text-navy">Mi rol objetivo</p><p class="mt-1 text-sm text-tenue">Los puestos a los que apuntas, las competencias que piden y cuánto te falta.</p></a>
        <a href="#/plan" class="rounded-lg bg-suave p-5 hover:bg-linea/60"><p class="font-semibold text-navy">Mi plan</p><p class="mt-1 text-sm text-tenue">Qué toca esta semana, diagnóstico, repaso e hitos hasta tu fecha objetivo.</p></a>
        <a href="#/progreso" class="rounded-lg bg-suave p-5 hover:bg-linea/60"><p class="font-semibold text-navy">Mi progreso</p><p class="mt-1 text-sm text-tenue">Tu nivel, ritmo, calendario y objetivos de la semana.</p></a>
        <a href="#/biblioteca" class="rounded-lg bg-suave p-5 hover:bg-linea/60"><p class="font-semibold text-navy">Biblioteca</p><p class="mt-1 text-sm text-tenue">Esquemas, plantillas y tablas de decisión para copiar o descargar.</p></a>
        <a href="#/manual/02" class="rounded-lg bg-suave p-5 hover:bg-linea/60"><p class="font-semibold text-navy">Manuales en PDF</p><p class="mt-1 text-sm text-tenue">Cada módulo, maquetado para imprimir y estudiar.</p></a>
        ${enLocal ? '<a href="../index.html" class="rounded-lg bg-suave p-5 hover:bg-linea/60"><p class="font-semibold text-navy">Academia anterior</p><p class="mt-1 text-sm text-tenue">El contenido que aún no se ha pasado al formato nuevo.</p></a>' : ''}
      </div>`;
  }

  // ---------- Página de módulo ----------
  function modulo(mid) {
    const M = window.C.modulo(mid); const Ls = window.C.leccionesDe(mid); const P = window.PRUEBAS_V5[mid];
    const Os = window.C.opcionalesDe(mid);
    const nota = progreso.prueba(mid);
    raiz.innerHTML = `
      <header class="mb-10 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Módulo ${mid}</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">${M.titulo}</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">${M.lema}</p>
      </header>
      <div class="grid gap-10 lg:grid-cols-[1fr_18rem]">
        <div class="space-y-8">
          <section class="space-y-3"><h2 class="font-serif text-2xl font-semibold text-navy">Al terminar sabrás…</h2>
            <ol class="grid gap-3 sm:grid-cols-2">${(M.objetivos || []).map((o, i) => `<li class="rounded-lg bg-suave p-4 text-[15px] leading-relaxed"><span class="font-semibold text-accion">${i + 1}.</span> ${o}</li>`).join('')}</ol></section>
          <section class="space-y-3"><h2 class="font-serif text-2xl font-semibold text-navy">Lecciones</h2>
            <ol class="divide-y divide-linea rounded-lg border border-linea">${Ls.map((L) => `
              <li><a href="#/leccion/${L.id}" class="flex items-center gap-4 px-5 py-4 hover:bg-suave">
                <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full ${progreso.hecha(L.id) ? 'bg-ok text-white' : 'border-2 border-navy text-navy'} text-sm font-semibold">${progreso.hecha(L.id) ? '✓' : L.orden}</span>
                <span class="min-w-0 flex-1"><span class="block font-medium text-navy">${L.titulo}</span><span class="block text-sm text-tenue">${L.subtitulo}</span></span>
                <span class="hidden shrink-0 text-sm text-tenue sm:block">${L.minutos + L.minPractica} min</span></a></li>`).join('')}
              ${P ? `<li><a href="#/prueba/${mid}" class="flex items-center gap-4 px-5 py-4 hover:bg-suave"><span class="grid h-8 w-8 shrink-0 place-items-center rounded-full ${nota >= P.aprobado ? 'bg-ok text-white' : 'bg-navy text-white'} text-sm">◆</span>
                <span class="flex-1"><span class="block font-medium text-navy">Prueba del módulo</span><span class="block text-sm text-tenue">${preguntasPrueba(mid).length} preguntas · se aprueba con ${P.aprobado} %${nota != null ? ` · tu mejor nota: ${nota} %` : ''}</span></span></a></li>` : ''}
            </ol></section>
          ${Os.length ? `<section class="space-y-3"><h2 class="font-serif text-2xl font-semibold text-navy">Para ampliar <span class="font-sans text-base font-normal text-tenue">· opcionales: no cuentan para tu avance ni para tu plan</span></h2>
            <ol class="divide-y divide-linea rounded-lg border border-dashed border-linea">${Os.map((L) => `
              <li><a href="#/leccion/${L.id}" class="flex items-center gap-4 px-5 py-4 hover:bg-suave">
                <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full ${progreso.hecha(L.id) ? 'bg-ok text-white' : 'border border-dashed border-tenue text-tenue'} text-xs font-semibold">${progreso.hecha(L.id) ? '✓' : L.orden}</span>
                <span class="min-w-0 flex-1"><span class="block font-medium text-navy">${L.titulo}</span><span class="block text-sm text-tenue">${L.subtitulo}</span></span>
                <span class="hidden shrink-0 text-sm text-tenue sm:block">${L.minutos + L.minPractica} min</span></a></li>`).join('')}
            </ol></section>` : ''}
        </div>
        <aside class="space-y-3">
          <p class="font-semibold text-navy">Material del módulo</p>
          <a href="#/manual/${mid}" class="block rounded-lg border border-navy p-4 hover:bg-suave"><span class="font-medium text-navy">Manual en PDF</span><span class="mt-1 block text-sm text-tenue">Todas las lecciones, autoevaluación, soluciones y glosario. Para imprimir.</span></a>
          <button id="pack" class="block w-full rounded-lg border border-linea p-4 text-left hover:border-navy"><span class="font-medium text-navy">Pack de plantillas (.md)</span><span class="mt-1 block text-sm text-tenue">Todas las plantillas del módulo en un archivo.</span></button>
          <a href="#/biblioteca" class="block rounded-lg border border-linea p-4 hover:border-navy"><span class="font-medium text-navy">Biblioteca</span><span class="mt-1 block text-sm text-tenue">Lo esencial de todas las lecciones.</span></a>
        </aside>
      </div>`;
    $('#pack').onclick = () => window.C.descargar(`pack-plantillas-modulo-${mid}`, window.VistaBiblioteca.pack(mid));
  }

  // ---------- Prueba de módulo ----------
  // Preguntas que cuentan: se quitan las de lecciones opcionales («MM.A1») y las de lecciones de otro módulo
  // (una lección fusionada conserva sus casos aquí, pero se estudian en su nueva lección). Cada una guarda su índice original (repaso).
  function preguntasPrueba(mid) {
    const P = window.PRUEBAS_V5[mid]; if (!P) return [];
    return P.preguntas.map((q, i) => ({ ...q, i })).filter((q) => { const et = (q.d || '').split(' · ')[0]; return !/\.A\d/.test(et) && (!et || et.startsWith(`${mid}.`)); });
  }
  function prueba(mid) {
    const P = window.PRUEBAS_V5[mid]; const M = window.C.modulo(mid); const Q = preguntasPrueba(mid);
    raiz.innerHTML = `
      <header class="mb-8 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Módulo ${mid} · ${M.titulo}</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy">Prueba del módulo</h1>
        <p class="mt-3 font-serif text-xl text-tenue">${Q.length} casos prácticos. Se aprueba con un ${P.aprobado} %. Al corregir verás por qué cada respuesta es la buena.</p>
      </header>
      <form id="prueba" class="max-w-3xl space-y-6">${Q.map((q, n) => `
        <fieldset class="rounded-lg border border-linea p-5" data-q="${q.i}">
          <legend class="px-1 text-sm font-semibold text-tenue">Pregunta ${n + 1}${q.d ? ` · ${q.d}` : ''}</legend>
          <p class="text-[16px] font-medium leading-relaxed text-navy">${q.p}</p>
          <div class="mt-3 space-y-2">${q.o.map((o, j) => `<label class="flex cursor-pointer gap-3 rounded-md border border-linea px-3 py-2 text-[15px] hover:border-navy"><input type="radio" name="q${q.i}" value="${j}" class="mt-1 accent-[#14234B]"><span>${o}</span></label>`).join('')}</div>
          <p class="explicacion mt-3 hidden text-[15px] leading-relaxed"></p>
        </fieldset>`).join('')}
        <div class="flex flex-wrap items-center gap-4"><button class="rounded-md bg-navy px-5 py-3 font-medium text-white hover:bg-navy2">Corregir</button><p id="nota" class="text-[15px]"></p></div>
      </form>`;
    $('#prueba').onsubmit = (e) => {
      e.preventDefault();
      let bien = 0; const fallos = [];
      Q.forEach((q) => {
        const f = raiz.querySelector(`[data-q="${q.i}"]`); const r = f.querySelector('input:checked');
        const ok = r && +r.value === q.c; if (ok) bien++; else fallos.push(q.i);
        f.className = `rounded-lg border-2 p-5 ${ok ? 'border-ok' : 'border-[#B91C1C]'}`;
        const ex = f.querySelector('.explicacion'); ex.classList.remove('hidden');
        ex.innerHTML = `<span class="font-semibold ${ok ? 'text-ok' : 'text-[#B91C1C]'}">${ok ? 'Correcto.' : `La buena es la ${'abcd'[q.c]}).`}</span> ${q.e}`;
      });
      const pct = Math.round((bien / Q.length) * 100);
      progreso.guardarPrueba(mid, pct); window.Estado.registrarFallos(mid, fallos); lateral();
      $('#nota').innerHTML = `<span class="font-semibold ${pct >= P.aprobado ? 'text-ok' : 'text-[#B91C1C]'}">${bien}/${Q.length} · ${pct} % · ${pct >= P.aprobado ? 'Aprobado' : 'Repasa las lecciones de las preguntas falladas y vuelve a intentarlo'}</span>`;
    };
  }

  // ---------- Publicar contenido (solo administradores) ----------
  function publicar() {
    const Ms = window.Contenido.modulos();
    raiz.innerHTML = `
      <header class="mb-8 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Administración</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy">Publicar contenido</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">Empaqueta las lecciones de tu ordenador y las sube al almacén privado. Hazlo cada vez que cambies o añadas lecciones.</p>
      </header>
      ${window.Contenido.local() ? window.C.caja('ojo', 'Modo desarrollo', 'estás viendo los archivos locales (<code>?local</code>). Publicar sube esos mismos archivos.') : ''}
      <ol class="mt-6 divide-y divide-linea rounded-lg border border-linea">${Ms.map((M) => `
        <li class="flex flex-wrap items-center gap-4 px-5 py-4">
          <span class="font-semibold text-tenue">${M.id}</span>
          <span class="min-w-0 flex-1"><span class="block font-medium text-navy">${M.titulo}</span><span class="block text-sm text-tenue">${M.archivos.length} archivos → m${M.id}.js</span></span>
          <span data-res="${M.id}" class="text-sm text-tenue"></span>
          <button data-publicar="${M.id}" class="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white hover:bg-navy2">Publicar</button>
        </li>`).join('')}</ol>
      <p class="mt-6 text-sm text-tenue">Solo funciona desde tu ordenador (donde están los archivos de las lecciones). Los alumnos verán los cambios la próxima vez que entren.</p>`;
    raiz.querySelectorAll('[data-publicar]').forEach((b) => (b.onclick = async () => {
      const M = window.C.modulo(b.dataset.publicar); const res = raiz.querySelector(`[data-res="${M.id}"]`);
      b.disabled = true; res.className = 'text-sm text-tenue'; res.textContent = 'Publicando…';
      try { const n = await window.Contenido.publicar(window.Acceso.cliente(), M); res.className = 'text-sm text-ok'; res.textContent = `Publicado · ${Math.round(n / 1024)} KB`; }
      catch (e) { res.className = 'text-sm text-[#B91C1C]'; res.textContent = e.message; }
      b.disabled = false;
    }));
  }

  // ---------- Enrutador ----------
  function mostrar() {
    const partes = (location.hash.replace(/^#\/?/, '') || '').split('/');
    const [vista, arg, seccion] = partes;
    const panel = $('#panel'); panel.classList.add('hidden');
    $('#acciones').innerHTML = ''; $('#lateral').classList.add('-translate-x-full'); $('#velo').classList.add('hidden');
    let miga = 'Campus';
    if (vista === 'leccion' && window.C.leccion(arg)) {
      const L = window.C.leccion(arg); const M = window.C.modulo(L.modulo);
      miga = `Módulo ${M.id} · ${M.titulo} <span class="mx-1">/</span> <span class="text-tinta">${L.titulo}</span>`;
      $('#acciones').innerHTML = `<button id="ver-esencial" class="rounded-md bg-navy px-3 py-2 text-sm font-medium text-white hover:bg-navy2">Lo esencial</button>`;
      $('#ver-esencial').onclick = () => { $('#panel-cuerpo').innerHTML = window.VistaLeccion.panelEsencial(L); panel.classList.remove('hidden'); };
      if (!raiz.dataset.vista || raiz.dataset.vista !== arg) { window.VistaLeccion.render(L, raiz); window.scrollTo(0, 0); }
      raiz.dataset.vista = arg;
      if (seccion) setTimeout(() => document.getElementById(seccion)?.scrollIntoView(), 0);
    } else {
      raiz.dataset.vista = '';
      if (vista === 'modulo' && window.C.modulo(arg) && disponible(window.C.modulo(arg))) { modulo(arg); miga = `Módulo ${arg} · ${window.C.modulo(arg).titulo}`; }
      else if (vista === 'biblioteca') { window.VistaBiblioteca.render(raiz); miga = 'Biblioteca'; }
      else if (vista === 'progreso') { window.VistaProgreso.render(raiz); miga = 'Mi progreso'; }
      else if (vista === 'plan') { window.VistaPlan.render(raiz); miga = 'Mi plan'; }
      else if (vista === 'roles') { window.VistaRoles.render(raiz); miga = 'Mi rol objetivo'; }
      else if (vista === 'tarjetas') { window.VistaTarjetas.render(raiz); miga = 'Tarjetas de repaso'; }
      else if (vista === 'entrevista') { window.VistaEntrevista.render(raiz); miga = 'Modo entrevista'; }
      else if (vista === 'selector') { window.VistaSelector.render(raiz); miga = 'Selector de prompts'; }
      else if (vista === 'publicar' && window.Acceso.usuario?.admin && enLocal) { publicar(); miga = 'Publicar contenido'; }
      else if (vista === 'manual' && window.C.modulo(arg) && disponible(window.C.modulo(arg))) { window.VistaManual.render(arg, raiz); miga = `Manual del módulo ${arg}`; }
      else if (vista === 'prueba' && window.PRUEBAS_V5[arg]) { prueba(arg); miga = `Prueba del módulo ${arg}`; }
      else inicio();
      window.scrollTo(0, 0);
    }
    $('#miga').innerHTML = miga;
    document.title = `${$('#miga').textContent.split('/').pop().trim()} · Academia de IA`;
    lateral();
  }

  // Menú móvil y panel
  $('#abrir').onclick = () => { $('#lateral').classList.remove('-translate-x-full'); $('#velo').classList.remove('hidden'); };
  $('#velo').onclick = () => { $('#lateral').classList.add('-translate-x-full'); $('#velo').classList.add('hidden'); };
  $('#cerrar').onclick = $('#panel-velo').onclick = () => $('#panel').classList.add('hidden');
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#panel').classList.add('hidden'); });
  // Arranca cuando js/acceso.js ha comprobado la sesión
  let iniciado = false;
  function iniciar() {
    if (iniciado) return; iniciado = true;
    const u = window.Acceso && window.Acceso.usuario;
    $('#usuario').innerHTML = u ? `<span class="min-w-0 truncate" title="${esc(u.correo)}">${esc(u.correo)}</span><button id="salir" class="shrink-0 text-white/60 hover:text-white">Salir</button>` : '';
    if ($('#salir')) $('#salir').onclick = () => window.Acceso.salir();
    if (u && u.admin && enLocal) $('#usuario').insertAdjacentHTML('beforebegin', '<a href="#/publicar" data-ruta="publicar" class="enlace-lateral flex rounded px-2 py-2 text-white/60 hover:bg-white/5 hover:text-white">Publicar contenido</a>');
    window.addEventListener('hashchange', mostrar);
    window.Estado.alCambiar(() => lateral());
    mostrar();
  }

  return { lateral, mostrar, iniciar, preguntasPrueba };
})();
