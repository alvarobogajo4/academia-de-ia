// Biblioteca: reúne "lo esencial" de todas las lecciones (plantillas, esquemas y tablas de decisión).
// No guarda nada propio: lee los datos de cada lección, así nunca se desactualiza.
window.VistaBiblioteca = (function () {
  const { esc, tabla, plantilla, descargar } = window.C;
  let filtro = { modulo: 'todos', tipo: 'todos', texto: '' };

  // Todas las piezas, con su origen
  function piezas() {
    const out = [];
    Object.values(window.LECCIONES_V5).sort((a, b) => a.id.localeCompare(b.id)).forEach((L) => {
      L.esencial.plantillas.forEach((p) => out.push({ ...p, tipo: p.tipo || 'Plantilla', L }));
      if (L.esencial.tabla) out.push({ tipo: 'Tabla de decisión', nombre: L.esencial.tabla.titulo, tabla: L.esencial.tabla, L });
    });
    return out;
  }
  const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  // Pack en Markdown: todas las plantillas de un módulo en un solo archivo
  function pack(mid) {
    const M = window.C.modulo(mid);
    let md = `# Pack de plantillas · Módulo ${mid} · ${M.titulo}\n\nAcademia de IA. Los [huecos] entre corchetes se sustituyen por tu caso.\n`;
    window.C.leccionesDe(mid).forEach((L) => {
      md += `\n---\n\n## ${L.orden}. ${L.titulo}\n\n`;
      md += L.esencial.resumen.map((r) => `- ${r.replace(/<[^>]+>/g, '')}`).join('\n') + '\n';
      L.esencial.plantillas.forEach((p) => { md += `\n### ${p.nombre}\n\n${p.uso ? `_${p.uso.replace(/<[^>]+>/g, '')}_\n\n` : ''}\`\`\`\n${p.texto}\n\`\`\`\n`; });
    });
    return md;
  }

  function render(raiz) {
    const todas = piezas();
    const modulos = [...new Set(todas.map((p) => p.L.modulo))];
    const tipos = [...new Set(todas.map((p) => p.tipo))];
    const visibles = todas.filter((p) => (filtro.modulo === 'todos' || p.L.modulo === filtro.modulo)
      && (filtro.tipo === 'todos' || p.tipo === filtro.tipo)
      && (!filtro.texto || norm(`${p.nombre} ${p.texto || ''} ${p.uso || ''} ${p.L.titulo}`).includes(norm(filtro.texto))));
    const chip = (grupo, valor, texto) => `<button data-${grupo}="${esc(valor)}" class="rounded-full border px-3 py-1.5 text-sm ${filtro[grupo] === valor ? 'border-navy bg-navy text-white' : 'border-linea text-tinta hover:border-navy'}">${texto}</button>`;

    raiz.innerHTML = `
      <header class="mb-8 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Material de consulta</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy sm:text-5xl">Biblioteca</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">Esquemas, plantillas y tablas de decisión de todo el máster, listos para copiar o descargar.</p>
      </header>
      <div class="mb-6 space-y-3">
        <input id="buscar" type="search" value="${esc(filtro.texto)}" placeholder="Buscar: esquema, agente, JSON, carpetas…" class="w-full rounded-md border border-linea px-4 py-2.5 text-[15px] focus:border-navy focus:outline-none">
        <div class="flex flex-wrap gap-2">${chip('modulo', 'todos', 'Todos los módulos')}${modulos.map((m) => chip('modulo', m, `${m} · ${window.C.modulo(m).titulo}`)).join('')}</div>
        <div class="flex flex-wrap gap-2">${chip('tipo', 'todos', 'Todo')}${tipos.map((t) => chip('tipo', t, t)).join('')}</div>
      </div>
      <div class="mb-6 flex flex-wrap items-center gap-3 rounded-lg bg-suave px-4 py-3 text-sm">
        <span class="text-tenue">${visibles.length} piezas</span>
        ${modulos.map((m) => `<button data-pack="${m}" class="ml-auto font-medium text-accion hover:underline">Descargar pack · ${window.C.nombreModulo(m)} (.md)</button>
          <a href="#/manual/${m}" class="font-medium text-accion hover:underline">Manual · ${window.C.nombreModulo(m)} (PDF)</a>`).join('')}
      </div>
      <div class="grid grid-cols-1 gap-4 xl:grid-cols-2">${visibles.map((p) => p.tabla
        ? `<div class="space-y-2"><p class="text-sm"><span class="font-semibold text-navy">${p.nombre}</span> <a href="#/leccion/${p.L.id}" class="text-tenue hover:text-accion">· ${p.L.modulo}.${p.L.orden} ${p.L.titulo}</a></p>${tabla(p.tabla.cab, p.tabla.filas, 0)}</div>`
        : plantilla(p, { origen: `<a href="#/leccion/${p.L.id}" class="hover:text-accion">${p.tipo} · ${p.L.modulo}.${p.L.orden} ${esc(p.L.titulo)}</a>` })).join('') || '<p class="text-tenue">Nada coincide con la búsqueda.</p>'}</div>`;

    raiz.querySelector('#buscar').oninput = (e) => { filtro.texto = e.target.value; const pos = e.target.selectionStart; render(raiz); const b = raiz.querySelector('#buscar'); b.focus(); b.setSelectionRange(pos, pos); };
    raiz.querySelectorAll('[data-modulo]').forEach((b) => (b.onclick = () => { filtro.modulo = b.dataset.modulo; render(raiz); }));
    raiz.querySelectorAll('[data-tipo]').forEach((b) => (b.onclick = () => { filtro.tipo = b.dataset.tipo; render(raiz); }));
    raiz.querySelectorAll('[data-pack]').forEach((b) => (b.onclick = () => descargar(`pack-plantillas-modulo-${b.dataset.pack}`, pack(b.dataset.pack))));
  }

  return { render, pack };
})();
