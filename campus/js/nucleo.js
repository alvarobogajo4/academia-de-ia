// Núcleo del campus: utilidades, piezas visuales comunes, progreso y descargas.
window.C = (function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // [huecos] de las plantillas, resaltados para que se vea qué hay que rellenar
  const resaltar = (t) => esc(t).replace(/\[([^\]\n]+)\]/g, '<span class="rounded bg-accion/10 px-1 text-accion">[$1]</span>');
  const dos = (n) => String(n).padStart(2, '0');

  // ---------- Progreso (en este navegador; el campus con cuentas lo llevará a la nube) ----------
  const K = 'campus-progreso';
  const leer = () => { try { return JSON.parse(localStorage.getItem(K)) || { completadas: [], practica: {}, pruebas: {} }; } catch { return { completadas: [], practica: {}, pruebas: {} }; } };
  const guardar = (p) => { try { localStorage.setItem(K, JSON.stringify(p)); } catch {} };
  const progreso = {
    hecha: (id) => leer().completadas.includes(id),
    alternar(id) { const p = leer(); p.completadas = p.completadas.includes(id) ? p.completadas.filter((x) => x !== id) : [...p.completadas, id]; guardar(p); },
    practica: (id) => leer().practica[id] || [],
    marcarPractica(id, i, si) { const p = leer(); const s = new Set(p.practica[id] || []); si ? s.add(i) : s.delete(i); p.practica[id] = [...s]; guardar(p); },
    prueba: (id) => leer().pruebas[id],
    guardarPrueba(id, nota) { const p = leer(); p.pruebas[id] = Math.max(nota, p.pruebas[id] || 0); guardar(p); },
  };

  // ---------- Piezas visuales ----------
  const titulo = (id, n, t) => `<h2 id="${id}" class="scroll-mt-24 flex items-baseline gap-3 font-serif text-2xl font-semibold text-navy"><span class="font-sans text-sm font-semibold text-tenue">${dos(n)}</span>${t}</h2>`;
  const caja = (tipo, etiqueta, html) => {
    const c = { regla: 'border-navy bg-[#EEF2FB]', ojo: 'border-ojo bg-[#FFF6E0]', consejo: 'border-ok bg-[#E9F5EF]' }[tipo];
    return `<div class="sin-corte print-color border-l-4 ${c} px-5 py-4 text-[15px] leading-relaxed"><span class="font-semibold text-navy">${etiqueta}:</span> ${html}</div>`;
  };
  const tabla = (cab, filas, ancho = 520) => `<div class="overflow-x-auto rounded-lg border border-linea"><table class="w-full text-left text-[15px]" style="min-width:${ancho}px">
    <thead class="print-color bg-navy text-white"><tr>${cab.map((c) => `<th class="px-4 py-3 font-semibold">${c}</th>`).join('')}</tr></thead>
    <tbody>${filas.map((f, i) => `<tr class="print-color ${i % 2 ? 'bg-suave' : 'bg-white'}">${f.map((c, j) => `<td class="px-4 py-3 align-top ${j === 0 ? 'font-medium text-navy' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  // Plantilla copiable y descargable. tipo: 'prompt' | 'carpetas' | 'plantilla'
  const plantilla = (p, opciones = {}) => `<div class="sin-corte rounded-lg border border-linea bg-white">
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-linea bg-suave px-4 py-2 print-color">
      <span class="text-sm font-semibold text-navy">${esc(p.nombre)}</span>
      ${opciones.origen ? `<span class="text-xs text-tenue">${opciones.origen}</span>` : ''}
      <span class="no-imprimir ml-auto flex gap-3 text-sm font-medium">
        <button class="copiar text-accion hover:underline" data-texto="${esc(p.texto)}">Copiar</button>
        <button class="descargar text-accion hover:underline" data-nombre="${esc(p.nombre)}" data-texto="${esc(p.texto)}">.md</button>
      </span></div>
    ${p.uso ? `<p class="border-b border-linea px-4 py-2 text-sm text-tenue">${p.uso}</p>` : ''}
    <pre class="copiable px-4 py-3 font-mono text-[13px] leading-relaxed text-tinta">${resaltar(p.texto)}</pre></div>`;

  // ---------- Descargas (sin librerías: un Blob y un enlace temporal) ----------
  const nombreArchivo = (n) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function descargar(nombre, texto, ext = 'md') {
    const url = URL.createObjectURL(new Blob([texto], { type: 'text/markdown;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `${nombreArchivo(nombre)}.${ext}` });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('.copiar');
    if (b) {
      try { await navigator.clipboard.writeText(b.dataset.texto); b.textContent = 'Copiado'; } catch { b.textContent = 'Selecciona y copia'; }
      setTimeout(() => (b.textContent = 'Copiar'), 1500);
      return;
    }
    const d = e.target.closest('.descargar');
    if (d) descargar(d.dataset.nombre, d.dataset.texto);
  });

  // ---------- Datos del temario ----------
  const modulo = (id) => window.TEMARIO.find((m) => m.id === id);
  const leccion = (id) => window.LECCIONES_V5[id];
  const leccionesDe = (mid) => (modulo(mid).lecciones || []).map((x) => leccion(x)).filter(Boolean);

  return { $, esc, resaltar, dos, progreso, titulo, caja, tabla, plantilla, descargar, modulo, leccion, leccionesDe };
})();
