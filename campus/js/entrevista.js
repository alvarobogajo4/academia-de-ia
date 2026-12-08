// Modo entrevista: preguntas al azar del banco de entrevista (window.ENTREVISTA, módulo 08)
// y del repaso de todas las lecciones. Respondes (por escrito o en voz alta), ves la respuesta modelo y te puntúas.
window.VistaEntrevista = (function () {
  const { esc } = window.C;
  let fuente = 'entrevista';   // 'entrevista' | 'repaso' | 'todo'
  let rolSel = '';             // '' = todos los roles; si no, id de window.ROLES
  let cola = []; let actual = null; let marcador = { bien: 0, medias: 0, mal: 0 };

  // Roles que se ofrecen en el filtro: los elegidos en «Mi rol objetivo» o, si no hay, los de prioridad 1
  function rolesFiltro() {
    const mios = (window.Estado.roles ? window.Estado.roles() : []).map((id) => window.ROLES.find((r) => r.id === id)).filter(Boolean);
    return mios.length ? mios : window.ROLES.filter((r) => r.prioridad === 1);
  }

  function banco() {
    // Banco general (módulo 08) + preguntas de entrevista de cada tema (formato v8: L.entrevista)
    const deTemas = Object.values(window.LECCIONES_V5).flatMap((L) => (L.entrevista || []).map(([p, r]) => ({ p, r, l: L.id, t: `Tema ${window.C.etiqueta(L)}` })));
    const ent = [...(window.ENTREVISTA || []), ...deTemas].map((q) => ({ ...q, origen: 'Entrevista' }));
    const rep = Object.values(window.LECCIONES_V5).flatMap((L) => (L.repaso || []).map(([p, r]) => ({ p, r, l: L.id, t: `Lección ${window.C.etiqueta(L)}`, origen: 'Repaso' })));
    const todo = fuente === 'entrevista' ? ent : fuente === 'repaso' ? rep : [...ent, ...rep];
    const R = rolSel && window.ROLES.find((r) => r.id === rolSel);
    if (!R) return todo;
    // Con un rol elegido: las preguntas de su familia y las de lecciones que trabajan sus competencias clave o importantes
    const comps = new Set([...R.clave, ...(R.importante || [])]);
    return todo.filter((q) => (q.f ? q.f === R.familia : (window.LECCION_COMPETENCIAS[q.l] || []).some((c) => comps.has(c))));
  }
  const barajar = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  function siguiente() { if (!cola.length) cola = barajar(banco()); actual = cola.shift() || null; }

  function render(raiz) {
    if (!actual) siguiente();
    const L = actual && window.C.leccion(actual.l);
    raiz.innerHTML = `<header class="mb-8 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Herramienta</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy">Modo entrevista</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">Responde como en una entrevista real (por escrito o en voz alta) y compárate con la respuesta modelo.</p>
      </header>
      <div class="mb-3 flex flex-wrap items-center gap-2 text-sm"><span class="mr-1 font-semibold text-navy">Preparar para:</span>${[['', 'Todos los roles'], ...rolesFiltro().map((r) => [r.id, r.titulo.split(' (')[0]])].map(([v, t]) => `
        <button data-rol="${v}" class="rounded-full border px-3 py-1.5 ${rolSel === v ? 'border-acento bg-acento text-white' : 'border-linea hover:border-navy'}">${esc(t)}</button>`).join('')}
        <a href="#/roles" class="text-accion hover:underline">Elegir mis roles</a></div>
      <div class="mb-6 flex flex-wrap items-center gap-2 text-sm">${[['entrevista', 'Preguntas de entrevista'], ['repaso', 'Repaso de las lecciones'], ['todo', 'Todo']].map(([v, t]) => `
        <button data-fuente="${v}" class="rounded-full border px-3 py-1.5 ${fuente === v ? 'border-navy bg-navy text-white' : 'border-linea hover:border-navy'}">${t}</button>`).join('')}
        <span class="ml-auto text-tenue">Esta sesión: <span class="font-semibold text-ok">${marcador.bien}</span> bien · <span class="font-semibold text-accion">${marcador.medias}</span> a medias · <span class="font-semibold text-[#B91C1C]">${marcador.mal}</span> a repasar</span></div>
      ${actual ? `<div class="max-w-3xl space-y-4 rounded-lg border border-linea p-6">
        <p class="text-sm font-semibold text-tenue">${esc(actual.origen)} · ${esc(actual.t)}</p>
        <p class="font-serif text-2xl font-semibold leading-snug text-navy">${actual.p}</p>
        <textarea id="mi-respuesta" rows="4" placeholder="Tu respuesta (opcional): escríbela o dila en voz alta antes de mirar." class="w-full rounded-md border border-linea px-3 py-2 text-[15px] focus:border-navy focus:outline-none"></textarea>
        <button id="ver" class="rounded-md bg-navy px-4 py-2 font-medium text-white hover:bg-navy2">Ver la respuesta modelo</button>
        <div id="modelo" class="hidden space-y-4">
          <div class="rounded-lg bg-suave p-4 text-[15px] leading-relaxed"><p class="mb-1 font-semibold text-navy">Respuesta modelo</p>${actual.r}</div>
          ${L ? `<p class="text-sm"><a href="#/leccion/${L.id}" class="font-medium text-accion underline">Repasar: ${esc(L.titulo)}</a></p>` : ''}
          <div class="flex flex-wrap gap-2"><span class="self-center text-sm text-tenue">¿Cómo te ha ido?</span>
            <button data-nota="bien" class="rounded-md border border-ok px-3 py-1.5 text-sm font-medium text-ok hover:bg-ok hover:text-white">La sabía</button>
            <button data-nota="medias" class="rounded-md border border-linea px-3 py-1.5 text-sm font-medium hover:border-navy">A medias</button>
            <button data-nota="mal" class="rounded-md border border-[#B91C1C] px-3 py-1.5 text-sm font-medium text-[#B91C1C] hover:bg-[#B91C1C] hover:text-white">No la sabía</button></div>
        </div></div>` : '<p class="text-tenue">No hay preguntas disponibles: publica o carga los módulos.</p>'}
      <p class="mt-6 max-w-3xl text-sm text-tenue">Consejo: para practicar con preguntas nuevas y corrección, usa la plantilla «Entrevistador técnico» de la lección 01.A1 con «Practicar en Claude».</p>`;
    raiz.querySelectorAll('[data-fuente]').forEach((b) => (b.onclick = () => { fuente = b.dataset.fuente; cola = []; actual = null; render(raiz); }));
    raiz.querySelectorAll('[data-rol]').forEach((b) => (b.onclick = () => { rolSel = b.dataset.rol; cola = []; actual = null; render(raiz); }));
    const ver = raiz.querySelector('#ver');
    if (ver) ver.onclick = () => { raiz.querySelector('#modelo').classList.remove('hidden'); ver.classList.add('hidden'); };
    raiz.querySelectorAll('[data-nota]').forEach((b) => (b.onclick = () => {
      marcador[b.dataset.nota]++;
      if (b.dataset.nota === 'mal') cola.splice(Math.min(3, cola.length), 0, actual);   // vuelve dentro de poco
      siguiente(); render(raiz);
    }));
  }
  return { render };
})();
