// Sección "Ruta del arquitecto" (#ruta): competencias con autoevaluación, plan de 12 meses y reglas de un buen agente.
// Datos en js/datos/ruta.js. Se añade a window.SECCIONES (cargar después de js/secciones.js).
// La autoevaluación se guarda solo en este navegador: es una ayuda personal, no progreso del curso.

(function () {
  const CLAVE = 'curso-claude-ruta';
  const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; } };
  const NIVELES = ['Empiezo', 'Lo aplico', 'Lo enseño'];
  const claseNivel = (on) => `ruta-nivel rounded-full border px-2.5 py-1 text-xs ${on ? 'border-ok bg-ok/10 text-ok' : 'border-borde text-tinta hover:border-senal/60'}`;

  const dondeSeAprende = (c) => {
    const p = c.pilar && PILARES.find(x => x.id === c.pilar);
    if (p) return `<a href="#${p.id}" class="inline-flex items-center gap-2 text-senal underline underline-offset-4">${piloto(estado(p))} Pilar ${p.num} · ${p.titulo}</a> <span class="text-tenue">(${TEXTO_ESTADO[estado(p)].toLowerCase()})</span>`;
    return `<span class="text-tenue"><span class="font-medium text-tinta">Fuera de la academia:</span> ${c.fuera}</span>`;
  };

  window.SECCIONES.ruta = {
    titulo: 'Ruta del arquitecto',
    html() {
      const yo = leer();
      return `
        <div class="mx-auto max-w-5xl space-y-14 pb-16">
          <header>
            <h1 class="font-display text-4xl font-bold text-white sm:text-5xl">Ruta del arquitecto</h1>
            <p class="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-tenue">Qué sabe hacer un arquitecto de IA, cómo se demuestra cada cosa y un plan de 12 meses para dar el salto en tu empresa. La academia cubre seis de las diez competencias; las otras cuatro se aprenden en el trabajo, y aquí tienes dónde.</p>
          </header>

          <section class="space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">Las diez competencias</h2>
            <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Marca en qué punto estás en cada una (se guarda solo en este navegador). La pregunta no es si lo has leído, sino qué podrías demostrar mañana.</p>
            <ol class="space-y-3">
              ${RUTA_COMPETENCIAS.map((c, i) => `
                <li class="rounded-lg border border-borde bg-panel p-5">
                  <div class="flex flex-wrap items-baseline justify-between gap-3">
                    <p class="font-display text-xl font-semibold text-white"><span class="mr-2 tabular-nums text-senal">${String(i + 1).padStart(2, '0')}</span>${c.t}</p>
                    <div class="flex flex-wrap gap-1.5" role="group" aria-label="Tu nivel en ${c.t}">
                      ${NIVELES.map((n, k) => `<button type="button" data-ruta="${c.id}" data-nivel="${k}" aria-pressed="${yo[c.id] === k}" class="${claseNivel(yo[c.id] === k)}">${n}</button>`).join('')}
                    </div>
                  </div>
                  <div class="mt-3 grid gap-4 text-sm leading-relaxed text-tinta/90 md:grid-cols-2">
                    <p><span class="font-medium text-white">Qué sabe hacer:</span> ${c.sabe}</p>
                    <p><span class="font-medium text-white">Cómo lo demuestras:</span> ${c.demuestra}</p>
                  </div>
                  <p class="mt-3 text-sm leading-relaxed">${dondeSeAprende(c)}</p>
                </li>`).join('')}
            </ol>
            <p class="ruta-resumen min-h-[1.25rem] text-sm text-tenue" aria-live="polite"></p>
          </section>

          <section class="space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">Plan de 12 meses en tu empresa</h2>
            <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Cada trimestre, un objetivo que se ve desde fuera. El orden importa: primero una victoria medible con tu propio trabajo, después la compartes, después la conviertes en sistema y, al final, en el método del equipo.</p>
            <div class="grid gap-4 lg:grid-cols-2">
              ${RUTA_PLAN.map(f => `
                <article class="rounded-lg border border-borde bg-panel p-5">
                  <p class="text-sm text-tenue">${f.foco}</p>
                  <p class="font-display text-xl font-semibold text-white">${f.t}</p>
                  <p class="mt-2 text-sm leading-relaxed text-tinta"><span class="font-medium text-white">Objetivo:</span> ${f.objetivo}</p>
                  <ul class="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-tinta/90">${f.hacer.map(h => `<li>${h}</li>`).join('')}</ul>
                  <p class="mt-3 rounded-md border border-ok/40 bg-ok/[.05] p-3 text-sm leading-relaxed text-tinta"><span class="font-medium text-ok">Entregable:</span> ${f.entregable}</p>
                </article>`).join('')}
            </div>
          </section>

          <section class="space-y-4">
            <h2 class="font-display text-2xl font-semibold text-white">Diez reglas para montar un buen agente</h2>
            <ol class="grid gap-3 sm:grid-cols-2">
              ${RUTA_REGLAS_AGENTE.map(([t, d], i) => `
                <li class="rounded-lg border border-borde bg-panel p-4">
                  <p class="font-medium text-white"><span class="mr-1.5 tabular-nums text-senal">${i + 1}.</span>${t}</p>
                  <p class="mt-1 text-sm leading-relaxed text-tinta/90">${d}</p>
                </li>`).join('')}
            </ol>
            <p class="text-xs text-tenue/80">Fuente de las reglas 1, 3 y 10: Anthropic, “Building effective agents” y “How we built our multi-agent research system” (anthropic.com/engineering), consultadas en noviembre de 2026.</p>
          </section>

          <section class="rounded-lg border border-[#E9D9A6] bg-[#FEF7E0] p-5">
            <p class="text-sm font-medium text-[#8A5A00]">La prueba del arquitecto</p>
            <p class="mt-1 max-w-[62ch] text-sm leading-relaxed text-tinta">Ante cualquier proyecto deberías poder responder esto en voz alta, sin mirar nada. Si alguna te cuesta, ahí está tu siguiente lección.</p>
            <ul class="mt-3 grid gap-2 text-sm text-white sm:grid-cols-2">${RUTA_SENALES.map(s => `<li class="rounded-md bg-panel px-3 py-2">${s}</li>`).join('')}</ul>
          </section>
        </div>`;
    },
    init(raiz) {
      const resumen = () => {
        const yo = leer();
        const n = (k) => RUTA_COMPETENCIAS.filter(c => yo[c.id] === k).length;
        const sin = RUTA_COMPETENCIAS.filter(c => yo[c.id] === undefined).length;
        raiz.querySelector('.ruta-resumen').textContent = sin === RUTA_COMPETENCIAS.length ? '' :
          `Tu foto: ${n(2)} que enseñas · ${n(1)} que aplicas · ${n(0)} en las que empiezas${sin ? ` · ${sin} sin marcar` : ''}.`;
      };
      raiz.querySelectorAll('.ruta-nivel').forEach(b => (b.onclick = () => {
        const yo = leer(), id = b.dataset.ruta, k = +b.dataset.nivel;
        if (yo[id] === k) delete yo[id]; else yo[id] = k;   // pulsar otra vez el mismo nivel lo desmarca
        try { localStorage.setItem(CLAVE, JSON.stringify(yo)); } catch {}
        raiz.querySelectorAll(`.ruta-nivel[data-ruta="${id}"]`).forEach(x => {
          const on = yo[id] === +x.dataset.nivel;
          x.setAttribute('aria-pressed', on);
          x.className = claseNivel(on);
        });
        resumen();
      }));
      resumen();
    },
  };
})();
