// Mi rol objetivo: eliges uno o varios roles del catálogo (js/datos/competencias.js) y ves
// cuánto dominas cada competencia que piden, qué lección toca después y qué falta fuera de la academia.
// Dominio de una competencia = lecciones obligatorias completadas que la trabajan / total (las opcionales no cuentan).
window.VistaRoles = (function () {
  const { esc } = window.C;
  const E = () => window.Estado;
  const RUTA = ['01', '13', '02', '03', '05', '15', '14', '04', '06', '10', '11', '09', '07', '08', '12'];   // mismo orden que Mi plan
  const PESO = { clave: 3, importante: 2 };
  let filtro = 'todos';   // familia del catálogo

  const comp = (id) => window.COMPETENCIAS.find((c) => c.id === id);
  const rol = (id) => window.ROLES.find((r) => r.id === id);
  // Lecciones obligatorias en orden de ruta, con sus competencias
  function obligatorias() {
    return RUTA.flatMap((mid) => window.C.leccionesDe(mid)).map((L) => ({ L, cs: window.LECCION_COMPETENCIAS[L.id] || [] }));
  }
  function dominio(cid) {
    const Ls = obligatorias().filter((x) => x.cs.includes(cid));
    const h = Ls.filter((x) => E().hecha(x.L.id)).length;
    // Entregables con rúbrica de las lecciones de esta competencia (competente = todos los criterios en competente o experto)
    const conEnt = Ls.filter((x) => x.L.entregable);
    const ent = { h: conEnt.filter((x) => E().entregableCompetente(x.L.id, x.L.entregable.rubrica.length)).length, t: conEnt.length };
    return { h, t: Ls.length, ent, pct: Ls.length ? Math.round((h / Ls.length) * 100) : 0, siguiente: Ls.find((x) => !E().hecha(x.L.id))?.L };
  }
  function preparacion(r) {
    const ps = [...r.clave.map((c) => [c, PESO.clave]), ...r.importante.map((c) => [c, PESO.importante])];
    const tot = ps.reduce((s, [, p]) => s + p, 0);
    return Math.round(ps.reduce((s, [c, p]) => s + dominio(c).pct * p, 0) / tot);
  }
  // La competencia clave más floja del rol y su siguiente lección
  function siguientePaso(r) {
    const d = r.clave.map((c) => ({ c, ...dominio(c) })).filter((x) => x.siguiente).sort((a, b) => a.pct - b.pct)[0];
    return d;
  }

  const barra = (pct) => `<div class="h-2 overflow-hidden rounded-full bg-suave"><div class="h-full rounded-full ${pct >= 80 ? 'bg-ok' : 'bg-navy'}" style="width:${pct}%"></div></div>`;
  // Lo personal (CV, fecha objetivo y qué te falta en tu caso) solo en la cuenta del propietario del campus (admin)
  const propio = () => !!(window.Acceso?.usuario?.admin && window.CV_ROLES);
  const prioridad1 = () => (propio() && window.CV_ROLES.objetivo ? `Objetivo · ${window.CV_ROLES.objetivo}` : 'Encaje directo');
  const etiquetaPrioridad = (p) => ['', prioridad1(), 'Con algo más de experiencia', 'Opcional o más adelante'][p];

  // Guía de CV y LinkedIn de la familia del rol (window.CV_ROLES: paquete personal, solo administradores)
  function guiaCV(r) {
    const G = window.CV_ROLES && window.CV_ROLES.familias[r.familia];
    if (!G) return '';
    const P = (nombre, texto) => window.C.plantilla({ tipo: 'Plantilla', nombre, texto });
    const piezas = (G.portafolio || []).map((id) => { const L = window.C.leccion(id); if (!L) return '';
      const ok = L.entregable && window.Estado.entregableCompetente(L.id, L.entregable.rubrica.length);
      return `<li><a href="#/leccion/${L.id}" class="text-accion hover:underline">${window.C.etiqueta(L)} · ${esc(L.entregable ? L.entregable.titulo : L.titulo)}</a>${ok ? ' <span class="text-ok">✓ competente</span>' : ''}</li>`; }).join('');
    return `<details class="rounded-md border border-linea"><summary class="cursor-pointer px-4 py-3 font-medium text-navy">Tu CV y LinkedIn para este rol</summary>
      <div class="space-y-4 border-t border-linea p-4">
        <p class="text-sm text-tenue">${esc(window.CV_ROLES.aviso)}</p>
        ${P('Titular de LinkedIn', `${G.titular}\n\nEn inglés:\n${G.titularEn}`)}
        ${P('«Acerca de» de LinkedIn', G.acerca.replace('[rol]', r.titulo.split(' (')[0]))}
        ${P('Líneas de CV', `${G.lineas.map((l) => `- ${l}`).join('\n')}\n\nFormación: ${window.CV_ROLES.formacion}`)}
        ${piezas ? `<div><p class="text-sm font-semibold text-navy">Piezas de portafolio que respaldan este CV</p><ul class="mt-1 space-y-1 text-sm">${piezas}</ul></div>` : ''}
      </div></details>`;
  }

  function tarjetaRol(r) {
    const pre = preparacion(r); const sp = siguientePaso(r);
    const linea = (cid, tipo) => { const d = dominio(cid); return `<li class="space-y-1">
        <div class="flex justify-between gap-3 text-sm"><span><span class="font-semibold text-navy">${cid}</span> ${esc(comp(cid).titulo)} <span class="text-tenue">· ${tipo}</span></span><span class="shrink-0 text-tenue">${d.h}/${d.t}</span></div>${barra(d.pct)}</li>`; };
    return `<article class="space-y-4 rounded-lg border border-navy p-6">
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0"><p class="text-sm font-semibold text-accion">${esc(window.FAMILIAS_ROL[r.familia])} · nivel realista: ${esc(r.nivel)}</p>
          <h3 class="mt-1 font-serif text-2xl font-semibold text-navy">${esc(r.titulo)}</h3></div>
        <div class="w-20 shrink-0 text-right"><p class="font-serif text-3xl font-semibold text-navy">${pre} %</p><p class="text-xs leading-tight text-tenue">preparación en la academia</p></div>
      </div>
      <ul class="space-y-3">${r.clave.map((c) => linea(c, 'clave')).join('')}${r.importante.map((c) => linea(c, 'importante')).join('')}</ul>
      ${sp ? `<a href="#/leccion/${sp.siguiente.id}" class="flex items-center justify-between gap-3 rounded-md bg-suave px-4 py-3 hover:bg-linea/60">
        <span class="min-w-0 text-[15px]"><span class="block text-xs text-tenue">Siguiente paso · refuerza ${sp.c} ${esc(comp(sp.c).titulo)}</span><span class="font-medium text-navy">${window.C.etiqueta(sp.siguiente)} · ${esc(sp.siguiente.titulo)}</span></span><span class="text-accion">→</span></a>` : ''}
      <p class="text-[15px]"><span class="font-semibold text-navy">Fuera de la academia:</span> ${esc((propio() && window.CV_ROLES.faltaPersonal?.[r.id]) || r.falta)}</p>
      ${propio() ? guiaCV(r) : ''}
      <button data-rol="${r.id}" class="text-sm text-tenue underline hover:text-navy">Quitar de mis roles</button>
    </article>`;
  }

  function render(raiz) {
    const mios = E().roles().map(rol).filter(Boolean);
    const fams = Object.keys(window.FAMILIAS_ROL);
    const catalogo = window.ROLES.filter((r) => filtro === 'todos' || r.familia === filtro).sort((a, b) => a.prioridad - b.prioridad);
    raiz.innerHTML = `
      <header class="mb-8 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Tu carrera</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy">Mi rol objetivo</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">Elige los puestos a los que apuntas. Verás qué competencias piden, cuánto las dominas con lo que has estudiado y qué lección toca para acercarte.</p>
      </header>
      <div class="space-y-12">
        <section class="space-y-4"><h2 class="font-serif text-2xl font-semibold text-navy">Mis roles</h2>
          ${mios.length ? `<div class="grid gap-6 xl:grid-cols-2">${mios.map(tarjetaRol).join('')}</div>`
            : `<p class="rounded-lg bg-suave p-5 text-[15px]">Aún no has elegido ningún rol. Empieza por los marcados como <strong>${prioridad1()}</strong> en el catálogo de abajo.</p>`}
        </section>
        <section class="space-y-4"><div><h2 class="font-serif text-2xl font-semibold text-navy">Mapa de competencias</h2>
          <p class="mt-1 text-[15px] text-tenue">Las 12 competencias que piden estos puestos. Cada lección indica cuáles trabaja; las opcionales no cuentan.</p></div>
          <ol class="grid gap-3 md:grid-cols-2">${window.COMPETENCIAS.map((c) => { const d = dominio(c.id); return `<li class="space-y-2 rounded-lg border border-linea p-4">
            <div class="flex justify-between gap-3"><p class="font-medium text-navy"><span class="text-accion">${c.id}</span> ${esc(c.titulo)}</p><span class="shrink-0 text-right text-sm text-tenue">${d.h}/${d.t} lecciones${d.ent.t ? `<br>${d.ent.h}/${d.ent.t} entregables` : ''}</span></div>
            ${barra(d.pct)}<p class="text-sm text-tenue">${esc(c.detalle)}</p></li>`; }).join('')}</ol>
        </section>
        <section class="space-y-4"><div><h2 class="font-serif text-2xl font-semibold text-navy">Catálogo de roles</h2>
          <p class="mt-1 text-[15px] text-tenue">${window.ROLES.length} puestos a los que puedes optar con tu perfil, con el nivel realista de entrada. Pulsa para añadirlos a los tuyos.</p></div>
          <div class="flex flex-wrap gap-2">${['todos', ...fams].map((f) => `<button data-filtro="${f}" class="rounded-full border px-3 py-1.5 text-sm ${filtro === f ? 'border-navy bg-navy text-white' : 'border-linea hover:border-navy'}">${f === 'todos' ? 'Todos' : esc(window.FAMILIAS_ROL[f])}</button>`).join('')}</div>
          <ul class="divide-y divide-linea rounded-lg border border-linea">${catalogo.map((r) => { const mio = E().roles().includes(r.id); return `<li class="flex flex-wrap items-center gap-4 px-5 py-4">
            <span class="min-w-0 flex-1"><span class="block font-medium text-navy">${esc(r.titulo)}</span>
              <span class="block text-sm text-tenue">${esc(window.FAMILIAS_ROL[r.familia])} · ${esc(r.nivel)} · <span class="${r.prioridad === 1 ? 'font-semibold text-ok' : ''}">${etiquetaPrioridad(r.prioridad)}</span> · clave: ${r.clave.join(', ')}</span></span>
            <span class="text-sm text-tenue">${preparacion(r)} %</span>
            <button data-rol="${r.id}" class="rounded-md px-3 py-2 text-sm font-medium ${mio ? 'border border-ok text-ok' : 'bg-navy text-white hover:bg-navy2'}">${mio ? '✓ En mis roles' : 'Añadir'}</button></li>`; }).join('')}</ul>
        </section>
      </div>`;
    raiz.querySelectorAll('[data-rol]').forEach((b) => (b.onclick = () => { E().alternarRol(b.dataset.rol); render(raiz); }));
    raiz.querySelectorAll('[data-filtro]').forEach((b) => (b.onclick = () => { filtro = b.dataset.filtro; render(raiz); }));
  }

  return { render, dominio, preparacion };
})();
