// Apertura y cierre de módulo (formato v7, fase 3 de docs/plan-v7.md). Datos en window.GUIAS_MODULO[mid]
// (lecciones/mNN/guia.js, contenido protegido). Direcciones: #/modulo/02 (apertura) y #/cierre/02 (cierre).
window.VistaModulo = (function () {
  const { esc, tabla, progreso } = window.C;
  const sub = (t, extra = '') => `<h2 class="font-serif text-3xl text-navy">${t}${extra}</h2>`;
  const lectura = (ps) => (Array.isArray(ps) ? ps : [ps]).map((p) => `<p class="lectura text-[18px] leading-[1.75] text-tinta">${p}</p>`).join('');
  const bloqueDe = (mid) => (window.BLOQUES || []).find((B) => B.modulos.includes(mid));
  const guardado = {
    leer: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    escribir: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  const tiene = (mid) => !!(window.GUIAS_MODULO || {})[mid];

  function cabecera(mid, pre, titulo, lema) {
    const B = bloqueDe(mid);
    return `<header class="mb-10 border-b border-linea pb-8">
      <p class="text-sm font-semibold text-accion">${pre}${B ? ` · ${window.C.nombreBloque(B)}${isNaN(+B.id) ? '' : ` · ${B.titulo}`}` : ''}</p>
      <h1 class="mt-2 font-serif text-5xl leading-[1.02] text-navy sm:text-6xl">${titulo}</h1>
      ${lema ? `<p class="lectura mt-4 max-w-2xl text-xl leading-relaxed text-tinta/80">${lema}</p>` : ''}
    </header>`;
  }

  // ---------- Apertura ----------
  function apertura(mid, raiz) {
    const M = window.C.modulo(mid); const G = window.GUIAS_MODULO[mid]; const Ls = window.C.leccionesDe(mid);
    const Os = window.C.opcionalesDe(mid); const P = window.PRUEBAS_V5[mid]; const nota = progreso.prueba(mid);
    const minutos = Ls.reduce((s, L) => s + L.minutos + (L.minPractica || 0), 0);
    const ents = Ls.filter((L) => L.entregable).length;
    const kDiag = `campus-diagnostico-${mid}`; const previo = guardado.leer(kDiag);
    raiz.innerHTML = `
      ${cabecera(mid, window.C.nombreModulo(mid), M.titulo, M.lema)}
      <div class="grid gap-12 lg:grid-cols-[1fr_17rem]">
        <div class="min-w-0 max-w-3xl space-y-12">
          <section class="space-y-5">${sub('Por qué importa este módulo')}${lectura(G.porque)}
            <div class="print-color rounded-xl bg-suave px-5 py-4"><p class="text-[13px] font-semibold text-accion">El hilo del módulo</p><p class="mt-1 text-[16px] leading-relaxed text-tinta">${G.caso}</p></div>
          </section>
          <section class="space-y-4">${sub('Al terminar sabrás')}
            <ol class="space-y-3">${(M.objetivos || []).map((o, i) => `<li class="flex gap-4"><span class="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-navy text-sm font-semibold text-navy">${i + 1}</span><p class="text-[16px] leading-relaxed text-tinta">${o}</p></li>`).join('')}</ol>
          </section>
          <section class="space-y-4">${sub('Antes de empezar')}
            <ul class="space-y-2">${G.requisitos.map((r) => `<li class="flex gap-3 text-[16px] leading-relaxed text-tinta"><span class="text-tenue">—</span><span>${r}</span></li>`).join('')}</ul>
          </section>
          <section class="space-y-4" id="diagnostico">${sub('Diagnóstico: ¿por dónde empiezo?')}
            <p class="text-[15px] text-tenue">Una pregunta por lección, sin nota. Te dice qué lecciones puedes recorrer rápido y cuáles conviene estudiar a fondo.</p>
            <form id="diag" class="space-y-4">${G.diagnostico.map((q, i) => `
              <fieldset class="rounded-xl border border-linea bg-white p-5">
                <legend class="sr-only">Pregunta ${i + 1}</legend>
                <p class="text-[16px] font-medium leading-relaxed text-navy">${q.p}</p>
                <div class="mt-3 space-y-2">${q.o.map((o, j) => `<label class="flex cursor-pointer gap-3 rounded-lg border border-linea px-3 py-2 text-[15px] hover:border-navy"><input type="radio" name="d${i}" value="${j}" ${previo && previo[i] === j ? 'checked' : ''} class="mt-1 accent-[#141414]"><span>${o}</span></label>`).join('')}</div>
              </fieldset>`).join('')}
              <button class="rounded-lg bg-navy px-5 py-2.5 font-semibold text-white hover:bg-navy2">Ver mi diagnóstico</button>
            </form>
            <div id="diag-res" aria-live="polite"></div>
          </section>
        </div>
        <aside class="space-y-3 lg:sticky lg:top-24 lg:self-start">
          <p class="font-semibold text-navy">El módulo en cifras</p>
          <dl class="grid grid-cols-3 gap-3 lg:grid-cols-1">${[[Ls.length, 'lecciones'], [`${Math.round(minutos / 60)} h`, 'de estudio y práctica'], [ents, ents === 1 ? 'entregable' : 'entregables']].map(([c, t]) => `<div class="rounded-xl border border-linea bg-white p-4"><dt class="sr-only">${t}</dt><dd><span class="cifra block text-3xl text-navy">${c}</span><span class="text-sm text-tenue">${t}</span></dd></div>`).join('')}</dl>
          <a href="#/manual/${mid}" class="block rounded-xl border border-navy p-4 hover:bg-suave"><span class="font-medium text-navy">Manual en PDF</span><span class="mt-1 block text-sm text-tenue">Todas las lecciones, con soluciones y glosario.</span></a>
          <button id="pack" class="block w-full rounded-xl border border-linea p-4 text-left hover:border-navy"><span class="font-medium text-navy">Pack de plantillas (.md)</span><span class="mt-1 block text-sm text-tenue">Todas las plantillas del módulo en un archivo.</span></button>
        </aside>
      </div>

      <section class="mt-14 max-w-3xl space-y-4">${sub('El recorrido')}
        <ol class="divide-y divide-linea rounded-xl border border-linea bg-white">${Ls.map((L) => `
          <li><a href="#/leccion/${L.id}" class="flex items-center gap-4 px-5 py-4 hover:bg-suave">
            <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full ${progreso.hecha(L.id) ? 'bg-ok text-white' : 'border-2 border-navy text-navy'} text-sm font-semibold">${progreso.hecha(L.id) ? '✓' : L.orden}</span>
            <span class="min-w-0 flex-1"><span class="block font-medium text-navy">${L.titulo}</span><span class="block text-sm text-tenue">${L.sesiones ? `${L.sesiones.length} sesiones · ` : ''}${L.entregable ? 'entregable · ' : ''}${L.minutos + (L.minPractica || 0)} min</span></span>
            <span data-ritmo="${L.id}" class="shrink-0 text-sm"></span></a></li>`).join('')}
          <li><a href="#/cierre/${mid}" class="flex items-center gap-4 px-5 py-4 hover:bg-suave"><span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-suave text-sm font-semibold text-navy">C</span>
            <span class="flex-1"><span class="block font-medium text-navy">Cierre del módulo</span><span class="block text-sm text-tenue">Síntesis, vocabulario y proyecto del módulo</span></span></a></li>
          ${P ? `<li><a href="#/prueba/${mid}" class="flex items-center gap-4 px-5 py-4 hover:bg-suave"><span class="grid h-8 w-8 shrink-0 place-items-center rounded-full ${nota >= P.aprobado ? 'bg-ok' : 'bg-navy'} text-sm text-white">◆</span>
            <span class="flex-1"><span class="block font-medium text-navy">Prueba del módulo</span><span class="block text-sm text-tenue">${window.App.preguntasPrueba(mid).length} preguntas · se aprueba con ${P.aprobado} %${nota != null ? ` · tu mejor nota: ${nota} %` : ''}</span></span></a></li>` : ''}
        </ol>
        ${Os.length ? `<p class="pt-2 text-[15px] text-tenue">Para ampliar (no cuentan para tu avance): ${Os.map((L) => `<a href="#/leccion/${L.id}" class="text-accion hover:underline">${L.titulo}</a>`).join(', ')}.</p>` : ''}
      </section>`;

    // Diagnóstico: cada acierto = puedes ir rápido en esa lección; cada fallo = estúdiala a fondo
    const pintar = (resp) => {
      const r = G.diagnostico.map((q, i) => ({ q, L: window.C.leccion(q.l), ok: resp[i] === q.c }));
      const rapido = r.filter((x) => x.ok).length;
      raiz.querySelector('#diag-res').innerHTML = `<div class="space-y-3 rounded-xl border-2 border-navy bg-white p-5">
        <p class="font-semibold text-navy">${rapido === r.length ? 'Dominas lo esencial: recorre las lecciones rápido y céntrate en los entregables.' : `Puedes ir rápido en ${rapido} de ${r.length} lecciones.`}</p>
        <ul class="space-y-1.5">${r.map((x) => `<li class="flex flex-wrap gap-x-3 text-[15px]"><span class="w-44 shrink-0 font-semibold ${x.ok ? 'text-ok' : 'text-accion'}">${x.ok ? 'Puedes ir rápido' : 'Estúdiala a fondo'}</span><a href="#/leccion/${x.q.l}" class="text-tinta hover:underline">${x.L ? `${window.C.etiqueta(x.L)} · ${x.L.titulo}` : x.q.l}</a></li>`).join('')}</ul>
        <p class="text-sm text-tenue">Sin nota y solo en este navegador. La prueba del módulo es la que cuenta para tu plan.</p></div>`;
      r.forEach((x) => { const s = raiz.querySelector(`[data-ritmo="${x.q.l}"]`); if (s) { s.textContent = x.ok ? 'Ir rápido' : 'A fondo'; s.className = `shrink-0 text-sm font-semibold ${x.ok ? 'text-ok' : 'text-accion'}`; } });
    };
    raiz.querySelector('#diag').onsubmit = (e) => {
      e.preventDefault();
      const resp = G.diagnostico.map((_, i) => { const x = raiz.querySelector(`input[name="d${i}"]:checked`); return x ? +x.value : null; });
      if (resp.some((x) => x === null)) { raiz.querySelector('#diag-res').innerHTML = '<p class="text-[15px] text-accion">Responde las seis preguntas para ver tu diagnóstico.</p>'; return; }
      guardado.escribir(kDiag, resp); pintar(resp);
    };
    if (previo && previo.every((x) => x != null)) pintar(previo);
    raiz.querySelector('#pack').onclick = () => window.C.descargar(`pack-plantillas-modulo-${mid}`, window.VistaBiblioteca.pack(mid));
  }

  // ---------- Cierre ----------
  function cierre(mid, raiz) {
    const M = window.C.modulo(mid); const G = window.GUIAS_MODULO[mid]; const Ls = window.C.leccionesDe(mid);
    const P = window.PRUEBAS_V5[mid]; const S = G.sintesis;
    const vocab = Ls.flatMap((L) => (L.sesiones || []).filter((x) => x.dilo).map((x) => ({ ...x.dilo, L })));
    const ents = Ls.filter((L) => L.entregable);
    const proyecto = { id: `proyecto-${mid}`, entregable: G.proyecto };
    raiz.innerHTML = `
      ${cabecera(mid, `${window.C.nombreModulo(mid)} · Cierre`, 'Lo que te llevas del módulo', M.titulo)}
      <div class="max-w-3xl space-y-14">
        <section class="space-y-4">${sub('Las ideas del módulo')}
          <div class="banda degradado print-color rounded-3xl bg-navy p-6 text-white"><ol class="space-y-3 text-[16px] leading-relaxed">${S.ideas.map((r, i) => `<li class="flex gap-4"><span class="cifra text-xl text-white/50">${i + 1}</span><span>${r}</span></li>`).join('')}</ol></div>
        </section>
        <section class="space-y-4">${sub(S.decision.titulo)}${tabla(S.decision.cab, S.decision.filas)}</section>
        <section class="space-y-4">${sub('Lección a lección')}
          <div class="divide-y divide-linea rounded-xl border border-linea bg-white">${Ls.map((L) => `<div class="px-5 py-4">
            <a href="#/leccion/${L.id}" class="font-semibold text-navy hover:text-accion">${window.C.etiqueta(L)} · ${L.titulo}</a>
            <ul class="mt-2 space-y-1.5">${(L.sesiones ? L.sesiones.map((x) => x.llevate) : L.esencial.resumen).map((t) => `<li class="flex gap-3 text-[15px] leading-relaxed text-tinta"><span class="text-tenue">—</span><span>${t}</span></li>`).join('')}</ul></div>`).join('')}</div>
        </section>
        ${vocab.length ? `<section class="space-y-4">${sub('Vocabulario del módulo')}
          <p class="text-[15px] text-tenue">${vocab.length} términos del oficio. Úsalos con tu equipo, con perfiles técnicos y con dirección.</p>
          <dl class="divide-y divide-linea rounded-xl border border-linea bg-white">${vocab.map((D) => `<div class="grid gap-1 px-5 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <dt class="font-semibold text-navy">${D.termino}<span class="block text-sm font-normal text-tenue">${D.en || ''} · ${window.C.etiqueta(D.L)}</span></dt>
            <dd class="text-[15px] leading-relaxed text-tinta">${D.define}</dd></div>`).join('')}</dl></section>` : ''}
        <section class="space-y-4">${sub('Tus entregables')}
          <ul class="space-y-2">${ents.map((L) => { const ok = window.Estado.entregableCompetente(L.id, L.entregable.rubrica.length);
            return `<li><a href="#/leccion/${L.id}/taller" class="flex items-center gap-4 rounded-xl border ${ok ? 'border-ok' : 'border-linea'} bg-white px-5 py-3 hover:border-navy">
              <span class="grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${ok ? 'bg-ok text-white' : 'border border-linea text-tenue'}">${ok ? '✓' : ''}</span>
              <span class="flex-1 text-[15px] text-tinta">${L.entregable.titulo}</span><span class="text-sm text-tenue">${window.C.etiqueta(L)}</span></a></li>`; }).join('')}</ul>
        </section>
        <section class="space-y-4">${sub('Proyecto del módulo')}
          <p class="text-[15px] text-tenue">Une los entregables del módulo en una sola pieza aplicada a tu trabajo. Es la que mejor demuestra el módulo en una entrevista.</p>
          ${window.VistaLeccion.entregable(proyecto, false)}
        </section>
        ${P ? `<section class="rounded-2xl bg-suave p-6">
          <p class="font-serif text-2xl text-navy">Para terminar, la prueba del módulo</p>
          <p class="mt-1 text-[15px] text-tenue">${window.App.preguntasPrueba(mid).length} casos prácticos; se aprueba con un ${P.aprobado} %. Las que falles pasarán a tu repaso espaciado.</p>
          <a href="#/prueba/${mid}" class="btn-pri mt-4 inline-block rounded-xl px-6 py-3 font-extrabold">Hacer la prueba del módulo</a></section>` : ''}
      </div>`;
    // Autoevaluación del proyecto: se guarda como un entregable más (clave proyecto-MM)
    raiz.querySelectorAll('[data-nivel]').forEach((b) => (b.onclick = () => {
      const [i, n] = b.dataset.nivel.split(':').map(Number); const y = window.scrollY;
      window.Estado.fijarNivel(proyecto.id, i, n); cierre(mid, raiz); window.scrollTo(0, y);
    }));
  }

  return { apertura, cierre, tiene };
})();
