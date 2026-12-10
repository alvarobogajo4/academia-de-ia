// Núcleo del campus: utilidades, piezas visuales comunes, progreso y descargas.
window.C = (function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // [huecos] de las plantillas, resaltados para que se vea qué hay que rellenar
  const resaltar = (t) => esc(t).replace(/\[([^\]\n]+)\]/g, '<span class="rounded bg-accion/10 px-1 text-accion">[$1]</span>');
  const dos = (n) => String(n).padStart(2, '0');

  // ---------- Progreso (lo guarda js/estado.js: en este navegador y en la cuenta del alumno) ----------
  const E = () => window.Estado;
  const progreso = {
    hecha: (id) => E().hecha(id),
    alternar(id) { const L = window.LECCIONES_V5[id]; E().alternarLeccion(id, L ? L.minutos : 0); },
    practica: (id) => { const L = window.LECCIONES_V5[id]; return L ? L.practica.map((_, i) => i).filter((i) => E().practicaHecha(id, i)) : []; },
    marcarPractica(id, i, si) { const L = window.LECCIONES_V5[id]; E().marcarPractica(id, i, si, L ? L.practica[i][2] : 0); },
    prueba: (mid) => E().prueba(mid),
    guardarPrueba(mid, nota) { E().guardarPrueba(mid, nota); },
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
  // Sello: qué tipo de trabajo es un prompt. chat = pregunta en la conversación · agente = encargo que actúa en tus archivos
  // (Claude con archivos, en la nube o en una carpeta del ordenador, o Claude Code; chat y Cowork son una sola app desde 2026)
  // ambos = sirve en los dos · sistema = vive dentro de un flujo o de la API y se ejecuta sin ti
  const SELLOS = {
    chat: ['Chat', 'bg-[#E0F2FE] text-[#075985]', 'Una pregunta en la conversación de Claude: te responde, no actúa en tus archivos.'],
    agente: ['Agente', 'bg-[#EDE9FE] text-[#5B21B6]', 'Un encargo: Claude actúa en tus archivos y proyectos en varios pasos (en la app de Claude o en Claude Code).'],
    ambos: ['Chat o agente', 'bg-[#E2E8F0] text-[#1E293B]', 'Sirve igual en una conversación y en un agente.'],
    sistema: ['Sistema', 'bg-[#FEF3C7] text-[#92400E]', 'Vive dentro de un flujo de Power Automate, de la API o de una tarea programada y se ejecuta sin ti.'],
  };
  const sello = (d) => SELLOS[d] ? `<span title="${SELLOS[d][2]}" class="print-color inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-semibold ${SELLOS[d][1]}">${SELLOS[d][0]}</span>` : '';
  // Dónde se aplican los prompts de una lección (a partir de sus plantillas)
  const superficies = (L) => ['chat', 'agente', 'ambos', 'sistema'].filter((d) => (L.esencial?.plantillas || []).some((p) => p.donde === d));

  // Plantilla copiable y descargable. tipo: 'prompt' | 'carpetas' | 'plantilla'
  const plantilla = (p, opciones = {}) => `<div class="sin-corte min-w-0 max-w-full rounded-2xl border border-linea bg-white">
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-linea bg-suave px-4 py-2 print-color">
      ${sello(p.donde)}<span class="text-sm font-semibold text-navy">${esc(p.nombre)}</span>
      ${opciones.origen ? `<span class="text-xs text-tenue">${opciones.origen}</span>` : ''}
      <span class="no-imprimir ml-auto flex gap-3 text-sm font-medium">
        ${p.donde === 'chat' || p.donde === 'ambos' ? `<button class="practicar text-accion hover:underline" data-texto="${esc(p.texto)}" title="Copia el prompt y abre Claude en otra pestaña: solo tienes que pegarlo y rellenar los huecos">Practicar en Claude ↗</button>` : ''}
        ${p.donde === 'agente' ? `<span class="text-xs font-normal text-tenue" title="Cópialo como encargo en Claude (con archivos) o en Claude Code">Encargo para Claude o Claude Code</span>` : ''}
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
    // Practicar: copia el prompt y abre Claude en una pestaña nueva (el texto no viaja en la dirección)
    const pr = e.target.closest('.practicar');
    if (pr) {
      navigator.clipboard?.writeText(pr.dataset.texto).catch(() => {});
      window.open('https://claude.ai/new', '_blank', 'noopener');
      pr.textContent = 'Copiado: pégalo en Claude';
      setTimeout(() => (pr.textContent = 'Practicar en Claude ↗'), 4000);
    }
  });

  // ---------- Datos del temario ----------
  const modulo = (id) => window.TEMARIO.find((m) => m.id === id);
  const leccion = (id) => window.LECCIONES_V5[id];
  const leccionesDe = (mid) => (modulo(mid).lecciones || []).map((x) => leccion(x)).filter(Boolean);
  // Lecciones opcionales (ampliación): se cargan y se pueden estudiar, pero no cuentan para el avance ni para el plan
  const opcionalesDe = (mid) => (modulo(mid).opcionales || []).map((x) => leccion(x)).filter(Boolean);
  const esOpcional = (id) => window.TEMARIO.some((m) => (m.opcionales || []).includes(id));
  // Bloque v9 de un módulo (window.BLOQUES) y su nombre visible («Bloque 2» o «Proyecto final»)
  const bloqueDe = (mid) => (window.BLOQUES || []).find((B) => B.modulos.includes(mid));
  const nombreBloque = (B) => (B ? (isNaN(+B.id) ? B.titulo : `Bloque ${B.id}`) : '');
  // Cómo se nombra un módulo en pantalla: «Bloque 2» si ya sigue el índice v9; «Módulo 06» si está por rehacer
  const yaV9 = (B) => B && !B.rehacer && B.modulos.length === 1;
  const nombreModulo = (mid) => { const B = bloqueDe(mid); return yaV9(B) ? nombreBloque(B) : `Módulo ${mid}`; };
  const numModulo = (mid) => { const B = bloqueDe(mid); return yaV9(B) ? (isNaN(+B.id) ? '★' : B.id) : mid; };
  // Etiqueta de una lección: la propia (temas v10), «bloque.orden» si el módulo ya sigue el índice v9, o «MM.O» si está por rehacer
  const etiqueta = (L) => { if (L.etiqueta) return L.etiqueta; const B = bloqueDe(L.modulo);
    return B && !B.rehacer && !isNaN(+B.id) && B.modulos.length === 1 ? `${B.id}.${L.orden}` : `${L.modulo}.${L.orden}`; };

  return { $, esc, resaltar, dos, progreso, titulo, caja, tabla, plantilla, descargar, modulo, leccion, leccionesDe, opcionalesDe, esOpcional, etiqueta, bloqueDe, nombreBloque, nombreModulo, numModulo, SELLOS, sello, superficies };
})();
