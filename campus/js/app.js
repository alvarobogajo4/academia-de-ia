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

  // ---------- Bloques: módulos en el orden de estudio (window.BLOQUES en js/datos/temario.js) ----------
  const bloques = () => (window.BLOQUES || [{ id: '1', titulo: 'Módulos', lema: '', modulos: window.TEMARIO.map((M) => M.id) }])
    .map((B) => ({ ...B, Ms: B.modulos.map((id) => window.C.modulo(id)).filter(Boolean) }));
  // Niveles v9 (window.NIVELES) con sus bloques; sin niveles, un solo grupo
  const niveles = () => { const Bs = bloques(); return window.NIVELES ? window.NIVELES.map((N) => ({ ...N, Bs: Bs.filter((B) => B.nivel === N.id) })).filter((N) => N.Bs.length) : [{ id: '', titulo: '', Bs }]; };
  const numBloque = (B) => (isNaN(+B.id) ? '★' : B.id);
  // Módulo y lección de la dirección actual (antes se buscaba el número en el texto de la dirección y fallaba: «/02» casaba con «/02-05»)
  function moduloActual(ruta) {
    const [, vista, arg] = ruta.replace(/^#/, '').split('/');
    if (vista === 'leccion') return window.C.leccion(arg)?.modulo;
    if (['modulo', 'prueba', 'manual', 'cierre'].includes(vista)) return arg;
    return null;
  }
  const leccionActual = (ruta) => (ruta.match(/#\/leccion\/([\w-]+)/) || [])[1];

  // ---------- Barra lateral: bloques → módulos; el módulo actual, desplegado ----------
  function lateral(ruta = location.hash) {
    const mAct = moduloActual(ruta); const lAct = leccionActual(ruta);
    $('#modulos').innerHTML = niveles().map((N, ni) => `
      ${N.id ? `<p class="px-2 pb-1 ${ni ? 'pt-5' : ''} text-[12px] font-semibold text-white/45">Nivel ${N.id} · ${N.titulo}</p>` : ''}
      ${N.Bs.map((B) => B.Ms.map((M, mi) => {
      const activo = M.id === mAct;
      const [h, t] = avance(M);
      const Ls = window.C.leccionesDe(M.id);
      return `<div>
        <a href="${disponible(M) ? `#/modulo/${M.id}` : '#/'}" ${activo ? 'aria-current="true"' : ''} class="flex items-center gap-3 rounded px-2 py-2 ${activo ? 'bg-white/15 font-semibold text-white' : disponible(M) ? 'text-white/80 hover:bg-white/5 hover:text-white' : 'text-white/40 hover:text-white/60'}">
          <span class="w-6 shrink-0 text-xs font-semibold ${activo ? 'text-white/85' : 'text-white/50'}" title="${window.C.nombreBloque(B)} · ${B.titulo}">${mi ? '' : numBloque(B)}</span><span class="flex-1">${M.titulo}${B.rehacer ? '<span class="mt-0.5 block text-[11px] font-normal text-white/40">por rehacer · módulo ' + M.id + '</span>' : ''}</span>
          ${disponible(M) ? `<span class="text-xs tabular-nums ${activo ? 'text-white/85' : 'text-white/50'}">${h}/${t}</span>` : '<span class="text-[11px] text-white/30">pronto</span>'}</a>
        ${activo && Ls.length ? `<ol class="mb-2 ml-9 space-y-0.5 border-l border-white/15">${Ls.map((L) => `
          <li><a href="#/leccion/${L.id}" class="-ml-px flex gap-2 border-l-2 py-1 pl-3 text-[13px] ${L.id === lAct ? 'border-white text-white' : 'border-transparent text-white/60 hover:text-white'}">
          <span class="${progreso.hecha(L.id) ? 'text-[#7FD1A6]' : 'text-white/30'}">${progreso.hecha(L.id) ? '✓' : '○'}</span>${L.titulo}</a></li>`).join('')}
          ${window.C.opcionalesDe(M.id).map((L) => `
          <li><a href="#/leccion/${L.id}" class="-ml-px flex gap-2 border-l-2 py-1 pl-3 text-[13px] italic ${L.id === lAct ? 'border-white text-white' : 'border-transparent text-white/45 hover:text-white'}">
          <span class="${progreso.hecha(L.id) ? 'text-[#7FD1A6]' : 'text-white/30'}">${progreso.hecha(L.id) ? '✓' : '+'}</span>${L.titulo}</a></li>`).join('')}
          ${window.VistaModulo.tiene(M.id) ? `<li><a href="#/cierre/${M.id}" class="-ml-px flex gap-2 border-l-2 py-1 pl-3 text-[13px] ${ruta.includes('/cierre/') ? 'border-white text-white' : 'border-transparent text-white/60 hover:text-white'}"><span class="text-white/30">◇</span>Cierre</a></li>` : ''}
          ${window.PRUEBAS_V5[M.id] ? `<li><a href="#/prueba/${M.id}" class="-ml-px flex gap-2 border-l-2 py-1 pl-3 text-[13px] ${ruta.includes('/prueba/') ? 'border-white text-white' : 'border-transparent text-white/60 hover:text-white'}"><span class="text-white/30">◆</span>Prueba final</a></li>` : ''}</ol>` : ''}
      </div>`;
    }).join('')).join('')}`).join('');
    document.querySelectorAll('.enlace-lateral').forEach((a) => a.classList.toggle('bg-white/10', ruta.includes(a.dataset.ruta)));
  }

  // ---------- Panel «Temario»: todo el máster de un vistazo, por bloques ----------
  function temario() {
    const ruta = location.hash; const mAct = moduloActual(ruta); const lAct = leccionActual(ruta);
    const total = window.TEMARIO.reduce((s, M) => s + (M.lecciones || []).length, 0);
    const hechas = window.TEMARIO.reduce((s, M) => s + avance(M)[0], 0);
    $('#temario-cuerpo').innerHTML = `
      <p class="max-w-2xl text-[15px] text-tenue">${niveles().length} niveles, ${bloques().length} bloques y ${total} lecciones, en el orden en que se estudian. Llevas ${hechas} de ${total}. Los bloques marcados «por rehacer» conservan su numeración antigua hasta que los rehagamos.</p>
      <div class="mt-8 space-y-10">${niveles().map((N) => `${N.id ? `<h3 class="border-b border-linea pb-2 font-serif text-2xl text-navy">Nivel ${N.id} · ${N.titulo}</h3>` : ''}${N.Bs.map((B) => `
        <section class="grid gap-5 lg:grid-cols-[13rem_1fr]">
          <div><p class="cifra text-4xl text-navy">${isNaN(+B.id) ? '★' : `Bloque ${B.id}`}</p><p class="mt-1 text-lg font-extrabold text-navy">${B.titulo}</p><p class="mt-1 text-sm text-tenue">${B.lema}</p>${B.rehacer ? '<p class="mt-2 inline-block rounded-full bg-suave px-2.5 py-0.5 text-[12px] font-semibold text-tenue">Por rehacer</p>' : ''}</div>
          <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">${B.Ms.map((M) => {
            const Ls = window.C.leccionesDe(M.id); const [h, t] = avance(M); const act = M.id === mAct;
            return `<div class="rounded-2xl border-2 ${act ? 'border-acento' : 'border-linea'} bg-white p-4">
              <a href="${disponible(M) ? `#/modulo/${M.id}` : '#/'}" class="flex items-baseline gap-3 hover:text-accion"><span class="cifra text-2xl text-tenue">${B.rehacer ? M.id : numBloque(B)}</span><span class="font-extrabold leading-tight text-navy">${M.titulo}</span></a>
              <p class="mt-1 text-[13px] tabular-nums text-tenue">${disponible(M) ? `${h} de ${t} lecciones${act ? ' · estás aquí' : ''}` : 'Próximamente'}</p>
              ${Ls.length ? `<ol class="mt-3 space-y-0.5">${Ls.map((L) => `<li><a href="#/leccion/${L.id}" class="flex gap-2 rounded px-1.5 py-1 text-[13.5px] leading-snug ${L.id === lAct ? 'bg-suave font-semibold text-navy' : 'text-tinta hover:bg-suave'}">
                <span class="w-9 shrink-0 tabular-nums ${progreso.hecha(L.id) ? 'font-semibold text-ok' : 'text-tenue'}">${progreso.hecha(L.id) ? '✓' : window.C.etiqueta(L)}</span><span>${L.titulo}</span></a></li>`).join('')}</ol>` : ''}
            </div>`;
          }).join('')}</div>
        </section>`).join('')}`).join('')}</div>`;
  }
  // ---------- Chuleta «Antes de un prompt» (piloto 2026-11-28) ----------
  // Para tenerla a mano al trabajar: los puntos clave y la plantilla principal de cada lección con campo chuleta.
  function chuleta() {
    // La lección en la que estás, primero y abierta; las demás, plegadas (en el orden de estudio)
    const actual = leccionActual(location.hash);
    const Ls = window.TEMARIO.flatMap((M) => window.C.leccionesDe(M.id)).filter((L) => L.chuleta)
      .sort((a, b) => (b.id === actual) - (a.id === actual));
    const pl = (L) => (L.esencial?.plantillas || []).find((p) => p.nombre === L.chuleta.plantilla);
    const cuerpo = (L) => `<div class="mt-3 space-y-3">
        <p class="text-sm font-semibold text-tenue">La estructura</p>
        <ul class="space-y-2">${L.chuleta.puntos.map((t) => `<li class="flex gap-3 text-[15px] leading-relaxed text-tinta"><span class="mt-1.5 h-3.5 w-3.5 shrink-0 rounded border-2 border-navy" aria-hidden="true"></span><span>${t}</span></li>`).join('')}</ul>
        ${L.clave?.frases?.length ? `<p class="text-sm font-semibold text-tenue">Las frases que no pueden faltar</p>
        <ul class="space-y-2.5">${L.clave.frases.map((F) => `<li class="text-[14.5px] leading-snug"><span class="block text-tenue">${F.cuando}</span><span class="font-mono font-semibold text-navy">${F.frase}</span></li>`).join('')}</ul>` : ''}
        ${pl(L) ? window.C.plantilla(pl(L)) : ''}
        <p class="text-sm text-tenue">De la lección <a href="#/leccion/${L.id}" class="font-medium text-accion hover:underline">${window.C.etiqueta(L)} · ${L.titulo}</a>${progreso.hecha(L.id) ? '' : ' (aún no la has completado)'}.</p></div>`;
    return `<p class="text-[15px] leading-relaxed text-tenue">Repásalo antes de escribir. Si no encuentras la plantilla que necesitas, búscala en el <a href="#/selector" class="font-medium text-accion hover:underline">Selector de prompts</a>.</p>
      ${Ls.length ? Ls.map((L, i) => `<details class="border-t border-linea pt-4" ${L.id === actual || (!actual && i === 0) ? 'open' : ''}>
        <summary class="flex cursor-pointer items-baseline justify-between gap-3"><span class="font-serif text-lg text-navy">${L.chuleta.titulo}</span><span class="shrink-0 text-sm text-tenue">${window.C.etiqueta(L)}${L.id === actual ? ' · esta lección' : ''}</span></summary>
        ${cuerpo(L)}</details>`).join('') : '<p class="text-[15px] text-tenue">Todavía no hay lecciones con chuleta.</p>'}`;
  }
  const abrirChuleta = () => { $('#panel-titulo').textContent = 'Antes de un prompt'; $('#panel-cuerpo').innerHTML = chuleta(); $('#panel').classList.remove('hidden'); $('#cerrar').focus(); };

  const abrirTemario = () => { temario(); $('#temario').classList.remove('hidden'); $('#temario-cerrar').focus(); };
  const cerrarTemario = () => { if ($('#temario').classList.contains('hidden')) return; $('#temario').classList.add('hidden'); $('#ver-temario').focus(); };

  // ---------- Portada (diseño «Mezcla»): qué toca hoy, tus cifras, tu mapa de competencias y los módulos ----------
  function inicio() {
    const total = window.TEMARIO.reduce((s, M) => s + (M.lecciones || []).length, 0);
    const u = window.Acceso && window.Acceso.usuario;
    const aviso = u && u.fallos && u.fallos.length
      ? `<div class="mb-8">${window.C.caja('ojo', 'Contenido no disponible', `no se pudo cargar el módulo ${u.fallos.join(', ')}. ${u.admin ? 'Publícalo desde <a href="#/publicar" class="font-medium text-accion underline">Publicar contenido</a>.' : 'Inténtalo más tarde o avisa al responsable del campus.'}`)}</div>` : '';
    // Datos: siguiente lección del plan, racha, avance, entregables y preparación para el primer rol elegido
    const plan = window.VistaPlan.calculos();
    const sig = plan.pendientes.map((it) => it.id && window.C.leccion(it.id)).find(Boolean);
    const pr = window.VistaProgreso.calculos();
    const ents = Object.values(window.LECCIONES_V5).filter((L) => L.entregable);
    const entOk = ents.filter((L) => window.Estado.entregableCompetente(L.id, L.entregable.rubrica.length)).length;
    const rol = window.ROLES.find((r) => r.id === window.Estado.roles()[0]);
    const fecha = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    // Cifras del panel «Hoy toca» (diseño «Claustro»): filas en un marco de líneas finas
    const ficha = (cifra, texto) => `<div class="flex items-baseline justify-between gap-4 border-b border-white/20 py-3 last:border-0">
      <span class="text-[14.5px] text-white/80">${texto}</span><span class="cifra text-[28px] text-white sm:text-[32px]">${cifra}</span></div>`;
    // Mapa de competencias: dominio de cada una; en naranja, las clave del rol elegido
    const clave = rol ? rol.clave : [];
    const barras = window.COMPETENCIAS.map((c) => { const d = window.VistaRoles.dominio(c.id); return { c, pct: Math.max(d.pct, 2), real: d.pct, clave: clave.includes(c.id) }; });
    const modActual = sig ? sig.modulo : null;
    // La entrada animada de la portada, solo la primera vez en cada sesión del navegador
    let anima = false; try { anima = !sessionStorage.getItem('campus-entrada'); sessionStorage.setItem('campus-entrada', '1'); } catch (e) {}
    const pctHechas = total ? Math.round((pr.hechas / total) * 100) : 0;
    raiz.innerHTML = `${aviso}
      <section class="banda degradado sombra-marca print-color relative -mx-4 -mt-8 overflow-hidden bg-navy px-5 pb-9 pt-9 text-white sm:mx-0 sm:mt-0 sm:rounded-[28px] sm:px-12 sm:pb-12 sm:pt-11 lg:-mt-4 ${anima ? 'anima' : ''}">
        <svg class="anillos" viewBox="0 0 720 720" aria-hidden="true"><circle cx="360" cy="360" r="350"/><circle cx="360" cy="360" r="280"/><circle cx="360" cy="360" r="210"/><circle cx="360" cy="360" r="140"/></svg>
        <div class="relative grid items-end gap-9 xl:grid-cols-[1.4fr_1fr]">
          <div>
            <p class="entra text-[14.5px] text-white/75">${fecha.charAt(0).toUpperCase() + fecha.slice(1)}${sig ? ` / Lección ${window.C.etiqueta(sig)} / ${sig.minutos + (sig.minPractica || 0)} min${sig.entregable ? ' / entregable para tu portafolio' : ''}` : ''}</p>
            ${sig ? `<h1 class="entra e2 titular mt-4 text-[44px] sm:text-[72px]">Hoy toca: ${esc(sig.titulo.charAt(0).toLowerCase() + sig.titulo.slice(1))}</h1>
            <p class="entra e3 lectura mt-5 max-w-xl text-[19px] leading-relaxed text-white/85">${esc(sig.subtitulo || '')}</p>
            <div class="entra e4 mt-8 flex flex-wrap items-center gap-3">
              <a href="#/leccion/${sig.id}" class="rounded-full bg-sobre px-6 py-3.5 text-base font-semibold text-acento hover:bg-white">Continuar la lección <span class="flecha" aria-hidden="true">→</span></a>
              <a href="#/plan" class="rounded-full border border-white/50 px-6 py-3.5 font-semibold text-white hover:border-white">Ver mi plan de la semana</a>
            </div>`
            : `<h1 class="titular mt-4 text-[44px] sm:text-[72px]">Has terminado todas las lecciones</h1><p class="mt-4 text-white/80">Repasa con las tarjetas y prepara tus entrevistas.</p>`}
          </div>
          <div class="entra e5 rounded-3xl border border-white/30 bg-white/5 px-5 py-2 backdrop-blur-sm sm:px-6">
            ${ficha(`${pr.hechas}/${total}`, 'Lecciones completadas')}
            <div class="-mt-1 mb-2 h-[3px] overflow-hidden rounded-full bg-white/15"><div class="llena h-full rounded-full bg-brillo" style="width:${pctHechas}%"></div></div>
            ${ficha(`${pr.racha} ${pr.racha === 1 ? 'día' : 'días'}`, 'Racha estudiando')}
            ${ficha(`${entOk}/${ents.length}`, 'Entregables competentes')}
            ${rol ? ficha(`${window.VistaRoles.preparacion(rol)} %`, `Preparación · ${esc(rol.titulo.split(' (')[0])}`)
                  : `<a href="#/roles" class="block py-3 text-[14.5px] text-white/85 hover:text-white"><span class="block font-semibold text-white">Elige tu rol objetivo</span>y verás cuánto te falta</a>`}
          </div>
        </div>
      </section>

      <section class="mt-12">
        <div class="flex flex-wrap items-end justify-between gap-2"><div><h2 class="font-serif text-3xl text-navy">Tu mapa de competencias</h2>
          <p class="mt-1 text-[15px] text-tenue">Las 12 que piden los puestos a los que apuntas.${rol ? ' En azul, las clave para tu rol.' : ''}</p></div>
          <a href="#/roles" class="text-sm font-semibold text-accion hover:underline">Ver el detalle por rol</a></div>
        <div class="mt-5 rounded-3xl border border-linea bg-white p-5 sm:p-6">
          <div class="grid h-36 grid-cols-12 items-end gap-1.5 sm:gap-2.5">${barras.map((b) => `<div class="relative h-full overflow-hidden rounded-lg bg-suave" title="${b.c.id} ${esc(b.c.titulo)}: ${b.real} %">
            <div class="barra-sube absolute inset-x-0 bottom-0 rounded-lg ${b.clave ? 'bg-acento' : 'bg-tenue/40'}" style="height:${b.pct}%"></div></div>`).join('')}</div>
          <div class="mt-2 grid grid-cols-12 gap-1.5 text-center text-[11px] font-bold text-tenue sm:gap-2.5 sm:text-xs">${barras.map((b) => `<span>${b.c.id}</span>`).join('')}</div>
          ${rol ? `<p class="mt-3 flex gap-5 text-[13.5px] text-tinta/80"><span><i class="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-acento"></i>Clave para tu rol</span><span><i class="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-tenue/40"></i>Resto</span></p>` : ''}
        </div>
      </section>

      <section class="mt-12">
        <h2 class="font-serif text-3xl text-navy">El máster por niveles</h2>
        <p class="mt-1 text-[15px] text-tenue">${niveles().length} niveles y ${bloques().length} bloques, en el orden en que se estudian, con ${total} lecciones (más las opcionales para ampliar).</p>
        <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">${niveles().map((N) => `<div class="eleva rounded-[20px] border border-linea bg-white/85 p-4">
          <p class="text-[13.5px] text-tenue">${N.id ? `Nivel ${N.id} · ${N.titulo}` : 'Módulos'}</p>
          <ul class="mt-2">${N.Bs.flatMap((B) => B.Ms.map((M) => [B, M])).map(([B, M]) => {
            const ok = disponible(M); const [h, t] = avance(M); const act = M.id === modActual;
            return `<li><a href="${ok ? `#/modulo/${M.id}` : '#/'}" class="group flex items-baseline justify-between gap-3 border-b border-linea/70 py-2.5 last:border-0 ${ok ? '' : 'opacity-60'}">
              <span class="min-w-0"><span class="block text-[17px] font-medium leading-snug ${act ? 'text-accion' : 'text-navy group-hover:text-accion'}"><span class="mr-1.5 text-[13px] tabular-nums text-tenue">${numBloque(B)}</span>${M.titulo}</span>
                ${act ? '<span class="mt-1 inline-block rounded-full bg-acento px-2.5 py-0.5 text-[12px] font-semibold text-sobre">Estás aquí</span>' : ''}</span>
              <span class="shrink-0 text-[13px] tabular-nums ${h && h === t ? 'text-ok' : 'text-tenue'}">${ok ? `${h === t && t ? '✓ ' : ''}${h}/${t}` : 'Pronto'}</span></a></li>`;
          }).join('')}</ul></div>`).join('')}</div>
      </section>

      <section class="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        ${[['#/diagnostico', 'Diagnóstico', '16 preguntas con casos de tu puesto: qué dominas, qué reforzar y por dónde empezar.'],
           ['#/roles', 'Mi rol objetivo', 'Los puestos a los que apuntas, las competencias que piden y cuánto te falta.'],
           ['#/plan', 'Mi plan', 'Qué toca esta semana, diagnóstico, repaso e hitos hasta tu fecha objetivo.'],
           ['#/selector', 'Selector de prompts', '¿Chat, agente o sistema? ¿Empiezas, continúas o corriges? Tu plantilla exacta.'],
           ['#/entrevista', 'Modo entrevista', 'Preguntas de entrevista y de repaso al azar, con respuesta modelo.'],
           ['#/tarjetas', 'Tarjetas de repaso', 'Términos y preguntas de tus lecciones, con repaso espaciado.'],
           ['#/progreso', 'Mi progreso', 'Tu nivel, ritmo, calendario y objetivos de la semana.'],
           ['#/biblioteca', 'Biblioteca', 'Esquemas, plantillas y tablas de decisión para copiar o descargar.'],
           ['#/manual/02', 'Manuales en PDF', 'Cada módulo, maquetado para imprimir y estudiar.'],
           ...(enLocal ? [['../index.html', 'Academia anterior', 'El contenido que aún no se ha pasado al formato nuevo.']] : [])]
          .map(([h, t, d]) => `<a href="${h}" class="eleva rounded-2xl border border-linea bg-white p-5"><p class="font-extrabold text-navy">${t}</p><p class="mt-1 text-sm text-tenue">${d}</p></a>`).join('')}
      </section>`;
  }

  // ---------- Página de módulo ----------
  function modulo(mid) {
    const M = window.C.modulo(mid); const Ls = window.C.leccionesDe(mid); const P = window.PRUEBAS_V5[mid];
    const Os = window.C.opcionalesDe(mid);
    const nota = progreso.prueba(mid);
    raiz.innerHTML = `
      <header class="mb-10 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">${window.C.nombreModulo(mid)}</p>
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
                <span class="hidden shrink-0 text-sm text-tenue sm:block">${L.minutos + (L.minPractica || 0)} min</span></a></li>`).join('')}
              ${P ? `<li><a href="#/prueba/${mid}" class="flex items-center gap-4 px-5 py-4 hover:bg-suave"><span class="grid h-8 w-8 shrink-0 place-items-center rounded-full ${nota >= P.aprobado ? 'bg-ok text-white' : 'bg-navy text-white'} text-sm">◆</span>
                <span class="flex-1"><span class="block font-medium text-navy">Prueba final</span><span class="block text-sm text-tenue">${preguntasPrueba(mid).length} preguntas · se aprueba con ${P.aprobado} %${nota != null ? ` · tu mejor nota: ${nota} %` : ''}</span></span></a></li>` : ''}
            </ol></section>
          ${Os.length ? `<section class="space-y-3"><h2 class="font-serif text-2xl font-semibold text-navy">Para ampliar <span class="font-sans text-base font-normal text-tenue">· opcionales: no cuentan para tu avance ni para tu plan</span></h2>
            <ol class="divide-y divide-linea rounded-lg border border-dashed border-linea">${Os.map((L) => `
              <li><a href="#/leccion/${L.id}" class="flex items-center gap-4 px-5 py-4 hover:bg-suave">
                <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full ${progreso.hecha(L.id) ? 'bg-ok text-white' : 'border border-dashed border-tenue text-tenue'} text-xs font-semibold">${progreso.hecha(L.id) ? '✓' : L.orden}</span>
                <span class="min-w-0 flex-1"><span class="block font-medium text-navy">${L.titulo}</span><span class="block text-sm text-tenue">${L.subtitulo}</span></span>
                <span class="hidden shrink-0 text-sm text-tenue sm:block">${L.minutos + (L.minPractica || 0)} min</span></a></li>`).join('')}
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
        <p class="text-sm font-semibold text-accion">${window.C.nombreModulo(mid)} · ${M.titulo}</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy">Prueba final</h1>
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
    const Ms = [...window.Contenido.modulos(), window.Contenido.personal];
    raiz.innerHTML = `
      <header class="mb-8 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Administración</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy">Publicar contenido</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">Empaqueta las lecciones de tu ordenador y las sube al almacén privado. Hazlo cada vez que cambies o añadas lecciones.</p>
      </header>
      ${window.Contenido.local() ? window.C.caja('ojo', 'Modo desarrollo', 'estás viendo los archivos locales (<code>?local</code>). Publicar sube esos mismos archivos.') : ''}
      <ol class="mt-6 divide-y divide-linea rounded-lg border border-linea">${Ms.map((M) => `
        <li class="flex flex-wrap items-center gap-4 px-5 py-4">
          <span class="font-semibold text-tenue">${window.C.numModulo(M.id)}</span>
          <span class="min-w-0 flex-1"><span class="block font-medium text-navy">${M.titulo}</span><span class="block text-sm text-tenue">${M.archivos.length} archivos → ${window.Contenido.ruta(M)}</span></span>
          <span data-res="${M.id}" class="text-sm text-tenue"></span>
          <button data-publicar="${M.id}" class="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white hover:bg-navy2">Publicar</button>
        </li>`).join('')}</ol>
      <p class="mt-6 text-sm text-tenue">Solo funciona desde tu ordenador (donde están los archivos de las lecciones). Los alumnos verán los cambios la próxima vez que entren.</p>`;
    raiz.querySelectorAll('[data-publicar]').forEach((b) => (b.onclick = async () => {
      const M = Ms.find((x) => x.id === b.dataset.publicar); const res = raiz.querySelector(`[data-res="${M.id}"]`);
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
    const panel = $('#panel'); panel.classList.add('hidden'); $('#temario').classList.add('hidden');
    $('#acciones').innerHTML = ''; cerrarMovil();
    let miga = 'Campus';
    if (vista === 'leccion' && window.C.leccion(arg)) {
      const L = window.C.leccion(arg); const M = window.C.modulo(L.modulo);
      miga = `${L.formato === 10 ? window.VistaLeccionV10.ruta(L) : `${window.C.nombreModulo(M.id)} · ${M.titulo}`} <span class="mx-1">/</span> <span class="text-tinta">${L.formato === 10 ? `Tema ${L.etiqueta} · ` : ''}${L.titulo}</span>`;
      $('#acciones').innerHTML = `<button id="ver-esencial" class="rounded-md bg-navy px-3 py-2 text-sm font-medium text-white hover:bg-navy2">Lo esencial</button>`;
      $('#ver-esencial').onclick = () => { $('#panel-titulo').textContent = 'Lo esencial'; $('#panel-cuerpo').innerHTML = window.VistaLeccion.panelEsencial(L); panel.classList.remove('hidden'); };
      // Las lecciones v7 se repintan al cambiar de etapa; las v6 solo saltan a la sección
      const etapa = seccion || '';
      if (raiz.dataset.vista !== arg || ((L.sesiones || L.formato === 10) && raiz.dataset.etapa !== etapa)) { window.VistaLeccion.render(L, raiz, etapa); window.scrollTo(0, 0); }
      raiz.dataset.vista = arg; raiz.dataset.etapa = etapa;
      if (seccion && !L.sesiones && L.formato !== 10) setTimeout(() => document.getElementById(seccion)?.scrollIntoView(), 0);
    } else {
      raiz.dataset.vista = ''; raiz.dataset.etapa = '';
      if (vista === 'modulo' && window.C.modulo(arg) && disponible(window.C.modulo(arg))) { if (window.VistaModulo.tiene(arg)) window.VistaModulo.apertura(arg, raiz); else modulo(arg); miga = `${window.C.nombreModulo(arg)} · ${window.C.modulo(arg).titulo}`; }
      else if (vista === 'cierre' && window.VistaModulo.tiene(arg)) { window.VistaModulo.cierre(arg, raiz); miga = `${window.C.nombreModulo(arg)} · Cierre`; }
      else if (vista === 'biblioteca') { window.VistaBiblioteca.render(raiz); miga = 'Biblioteca'; }
      else if (vista === 'progreso') { window.VistaProgreso.render(raiz); miga = 'Mi progreso'; }
      else if (vista === 'plan') { window.VistaPlan.render(raiz); miga = 'Mi plan'; }
      else if (vista === 'roles') { window.VistaRoles.render(raiz); miga = 'Mi rol objetivo'; }
      else if (vista === 'diagnostico') { window.VistaDiagnostico.render(raiz); miga = 'Diagnóstico'; }
      else if (vista === 'tarjetas') { window.VistaTarjetas.render(raiz); miga = 'Tarjetas de repaso'; }
      else if (vista === 'entrevista') { window.VistaEntrevista.render(raiz); miga = 'Modo entrevista'; }
      else if (vista === 'selector') { window.VistaSelector.render(raiz); miga = 'Selector de prompts'; }
      else if (vista === 'publicar' && window.Acceso.usuario?.admin && enLocal) { publicar(); miga = 'Publicar contenido'; }
      else if (vista === 'subrayar' && (window.C.leccion(arg)?.sesiones || window.C.leccion(arg)?.formato === 10)) { window.VistaManual.tema(arg, raiz); miga = `Para subrayar · ${window.C.leccion(arg).titulo}`; }
      else if (vista === 'manual' && window.C.modulo(arg) && disponible(window.C.modulo(arg))) { window.VistaManual.render(arg, raiz); miga = `Manual · ${window.C.nombreModulo(arg)}`; }
      else if (vista === 'prueba' && window.PRUEBAS_V5[arg]) { prueba(arg); miga = `Prueba · ${window.C.nombreModulo(arg)}`; }
      else inicio();
      window.scrollTo(0, 0);
    }
    $('#miga').innerHTML = miga;
    document.title = `${$('#miga').textContent.split('/').pop().trim()} · Academia de IA`;
    lateral();
  }

  // Menú móvil y panel
  // En el móvil el menú se abre encima; en el ordenador se oculta o se muestra y se recuerda en este navegador
  const escritorio = () => window.matchMedia('(min-width: 1024px)').matches;
  function cerrarMovil() { $('#lateral').classList.add('-translate-x-full'); $('#velo').classList.add('hidden'); if (!escritorio()) $('#abrir').setAttribute('aria-expanded', 'false'); }
  function fijarOculto(si) {
    $('#app').classList.toggle('sin-lateral', si);
    $('#abrir').setAttribute('aria-expanded', String(!si));
    try { localStorage.setItem('campus-lateral', si ? 'oculto' : 'visible'); } catch (e) {}
  }
  try { if (localStorage.getItem('campus-lateral') === 'oculto') $('#app').classList.add('sin-lateral'); } catch (e) {}
  $('#abrir').setAttribute('aria-expanded', String(escritorio() && !$('#app').classList.contains('sin-lateral')));
  $('#abrir').onclick = () => {
    if (escritorio()) return fijarOculto(!$('#app').classList.contains('sin-lateral'));
    $('#lateral').classList.remove('-translate-x-full'); $('#velo').classList.remove('hidden'); $('#abrir').setAttribute('aria-expanded', 'true');
  };
  $('#velo').onclick = cerrarMovil;
  $('#ver-temario').onclick = abrirTemario;
  $('#ver-chuleta').onclick = abrirChuleta;
  $('#panel-cuerpo').addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) $('#panel').classList.add('hidden'); });
  $('#temario-cerrar').onclick = $('#temario-velo').onclick = cerrarTemario;
  // Pulsar un enlace del temario cierra el panel (también si lleva a la página en la que ya estás)
  $('#temario-cuerpo').addEventListener('click', (e) => { if (e.target.closest('a')) $('#temario').classList.add('hidden'); });
  $('#cerrar').onclick = $('#panel-velo').onclick = () => $('#panel').classList.add('hidden');
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('#panel').classList.add('hidden'); cerrarTemario(); cerrarMovil(); } });
  // Progreso de lectura (línea fina arriba), solo en las lecciones
  function lectura() {
    const b = $('#lectura-prog'); if (!b) return;
    if (!/#\/leccion\//.test(location.hash)) { b.style.width = '0'; return; }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    b.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
  }
  window.addEventListener('scroll', lectura, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(lectura, 50));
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

// ---------- Tema (automático, claro u oscuro), recordado en este navegador ----------
(function () {
  const b = document.getElementById('tema');
  if (!b) return;
  const orden = ['auto', 'claro', 'oscuro'];
  // En el móvil solo el símbolo, para que quepa la barra superior
  const texto = { auto: ['◐', 'Automático'], claro: ['☀', 'Claro'], oscuro: ['☾', 'Oscuro'] };
  let t = 'auto';
  try { t = localStorage.getItem('campus-tema') || 'auto'; } catch (e) {}
  const pintar = () => {
    const [ic, nom] = texto[t] || texto.auto;
    b.innerHTML = `<span aria-hidden="true">${ic}</span><span class="hidden sm:inline"> ${nom}</span>`;
    b.setAttribute('aria-label', `Tema: ${t === 'auto' ? 'automático' : t}. Pulsa para cambiarlo`);
    if (t === 'auto') delete document.documentElement.dataset.tema; else document.documentElement.dataset.tema = t;
  };
  b.onclick = () => { t = orden[(orden.indexOf(t) + 1) % orden.length]; try { localStorage.setItem('campus-tema', t); } catch (e) {} pintar(); };
  pintar();
})();
