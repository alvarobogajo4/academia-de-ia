// Tarjetas de repaso: glosario y preguntas de repaso de las lecciones.
// Primero las que te tocan hoy (repaso espaciado 2/7/21 días en js/estado.js); después, nuevas de tus lecciones completadas
// (o del módulo que elijas). Claves: 'g:LID:i' (glosario), 'r:LID:i' (repaso) y 'u:LID:sid' (hábito base que vuelve, js/habitos.js).
// Piloto «lo clave» (lecciones con campo clave, hoy la 02.3): 'f:LID:i' (frase clave: situación → la frase que pones)
// y 'e:LID:i' (error frecuente: ¿qué harías en su lugar?). Las claves 'h:' del piloto anterior ya no se muestran.
window.VistaTarjetas = (function () {
  const { esc } = window.C;
  const E = () => window.Estado;
  const NUEVAS_POR_SESION = 10;
  let origen = 'completadas';   // 'completadas' | id de módulo
  let cola = null; let actual = null; let vistas = 0;

  const tarjeta = (k) => {
    const [tipo, lid, i] = k.split(':'); const L = window.C.leccion(lid); if (!L) return null;
    if (tipo === 'g') { const g = (L.glosario || [])[+i]; return g && { k, L, frente: g[0], dorso: g[1], tipo: 'Glosario' }; }
    if (tipo === 'e') { const e = (L.errores || [])[+i]; return e && { k, L, frente: `«${e[0]}» ¿Qué harías en su lugar?`, dorso: e[1], tipo: 'Error frecuente' }; }
    if (tipo === 'f') { const F = (L.clave?.frases || [])[+i]; return F && { k, L, frente: `${F.cuando}. ¿Qué frase pones?`, dorso: `<span class="font-mono font-semibold text-navy">${F.frase}</span><br><span class="text-tenue">Evita:</span> ${F.evita}`, tipo: 'Frase clave' }; }
    if (tipo === 'h') return null;
    if (tipo === 'u') return window.Habitos ? window.Habitos.tarjeta(k) : null;
    const r = (L.repaso || [])[+i]; return r && { k, L, frente: r[0], dorso: r[1], tipo: 'Repaso' };
  };
  function nuevas() {
    const Ls = origen === 'completadas' ? Object.values(window.LECCIONES_V5).filter((L) => E().hecha(L.id)) : window.C.leccionesDe(origen);
    // Primero los hábitos base que vuelven y lo que se usa al escribir (frases clave y errores); después glosario y repaso
    return Ls.flatMap((L) => [...(window.Habitos ? window.Habitos.claves(L) : []), ...(L.clave?.frases || []).map((_, i) => `f:${L.id}:${i}`), ...(L.clave ? (L.errores || []).map((_, i) => `e:${L.id}:${i}`) : []),
      ...(L.glosario || []).map((_, i) => `g:${L.id}:${i}`), ...(L.repaso || []).map((_, i) => `r:${L.id}:${i}`)])
      .filter((k) => !E().tarjeta(k)).slice(0, NUEVAS_POR_SESION);
  }
  function preparar() { cola = [...E().tarjetasPendientes(), ...nuevas()].map(tarjeta).filter(Boolean); vistas = 0; siguiente(); }
  function siguiente() { actual = cola.shift() || null; }

  function render(raiz) {
    if (!cola) preparar();
    const mods = window.TEMARIO.filter((M) => window.C.leccionesDe(M.id).length);
    raiz.innerHTML = `<header class="mb-8 border-b border-linea pb-8">
        <p class="text-sm font-semibold text-accion">Herramienta</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-navy">Tarjetas de repaso</h1>
        <p class="mt-3 max-w-2xl font-serif text-xl text-tenue">Términos, preguntas, frases clave, errores frecuentes y hábitos base. Piensa la respuesta, gira la tarjeta y sé sincero: vuelven a los 2, 7 y 21 días.</p>
      </header>
      <div class="mb-6 flex flex-wrap items-center gap-3 text-sm">
        <label class="text-tenue">Tarjetas nuevas de
          <select id="origen" class="ml-2 rounded border border-linea px-2 py-1.5 text-tinta">
            <option value="completadas" ${origen === 'completadas' ? 'selected' : ''}>mis lecciones completadas</option>
            ${mods.map((M) => `<option value="${M.id}" ${origen === M.id ? 'selected' : ''}>${window.C.nombreModulo(M.id)} · ${esc(M.titulo)}</option>`).join('')}
          </select></label>
        <span class="ml-auto text-tenue">Quedan ${cola.length + (actual ? 1 : 0)} en esta sesión · ${vistas} repasadas</span></div>
      ${actual ? `<div class="max-w-2xl rounded-xl border-2 border-navy p-8">
        <p class="text-sm font-semibold text-tenue">${actual.tipo} · Lección ${actual.L.modulo}.${actual.L.orden} · ${esc(actual.L.titulo)}</p>
        <p class="mt-4 font-serif text-2xl font-semibold leading-snug text-navy">${actual.frente}</p>
        <button id="girar" class="mt-6 rounded-md bg-navy px-4 py-2 font-medium text-white hover:bg-navy2">Mostrar respuesta</button>
        <div id="dorso" class="mt-6 hidden space-y-4"><p class="rounded-lg bg-suave p-4 text-[16px] leading-relaxed">${actual.dorso}</p>
          <div class="flex flex-wrap gap-2"><button data-ok="1" class="rounded-md border border-ok px-3 py-1.5 text-sm font-medium text-ok hover:bg-ok hover:text-white">La sabía</button>
          <button data-ok="0" class="rounded-md border border-[#B91C1C] px-3 py-1.5 text-sm font-medium text-[#B91C1C] hover:bg-[#B91C1C] hover:text-white">No la sabía</button></div></div>
      </div>` : `<div class="max-w-2xl rounded-lg bg-suave p-6 text-[15px] leading-relaxed">${vistas ? `Hecho: ${vistas} tarjetas por hoy. Vuelve mañana o elige otro módulo.` : 'No tienes tarjetas para hoy. Completa lecciones o elige un módulo arriba para empezar.'}</div>`}`;
    raiz.querySelector('#origen').onchange = (e) => { origen = e.target.value; preparar(); render(raiz); };
    const girar = raiz.querySelector('#girar');
    if (girar) girar.onclick = () => { raiz.querySelector('#dorso').classList.remove('hidden'); girar.classList.add('hidden'); };
    raiz.querySelectorAll('[data-ok]').forEach((b) => (b.onclick = () => { E().calificarTarjeta(actual.k, b.dataset.ok === '1'); vistas++; siguiente(); render(raiz); }));
  }
  return { render, pendientes: () => E().tarjetasPendientes().length };
})();
