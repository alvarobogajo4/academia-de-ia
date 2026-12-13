// Hábitos base: el hilo que une las lecciones (2026-11-30). Catálogo en js/datos/habitos.js.
// Una sesión que necesita un hábito anterior lleva `recuerda: { h, p, r }`: una pregunta de recuperación (no una explicación)
// con su respuesta plegada y el enlace a la sesión de origen. De esos campos salen, sin duplicar nada:
// - en la sesión: el recuadro «Lo que ya sabes»;  - en la apertura: «Lo que ya traes»;
// - en la sesión de origen: «Vuelve en…»;  - en Tarjetas: 'u:LID:sid';  - en Mi progreso: hábitos practicados.
window.Habitos = (function () {
  const RUTA = ['01', '13', '02', '03', '05', '15', '14', '04', '06', '10', '11', '09', '07', '08', '12'];   // mismo orden que Mi plan
  const lista = () => window.HABITOS || [];
  const habito = (id) => lista().find((H) => H.id === id);
  const C = () => window.C;

  // Posición de una lección en la ruta (módulo según RUTA, después su orden dentro del módulo)
  function pos(L) {
    const M = C().modulo(L.modulo) || {};
    const i = [...(M.lecciones || []), ...(M.opcionales || [])].indexOf(L.id);
    return RUTA.indexOf(L.modulo) * 100 + (i < 0 ? 99 : i);
  }
  const etiqueta = (L) => C().etiqueta(L);

  // Todas las veces que vuelve cada hábito: [{ h, L, S, R }] en orden de ruta
  function usos() {
    return Object.values(window.LECCIONES_V5 || {}).filter((L) => L.sesiones)
      .flatMap((L) => L.sesiones.filter((S) => S.recuerda && habito(S.recuerda.h)).map((S) => ({ h: S.recuerda.h, L, S, R: S.recuerda })))
      .sort((a, b) => pos(a.L) - pos(b.L));
  }
  // Origen de un hábito: la lección y la sesión donde nace
  function origen(H) {
    const [lid, sid] = H.origen.split(':'); const L = C().leccion(lid);
    return { L, S: L?.sesiones?.find((S) => S.id === sid), lid, sid };
  }
  const enlaceOrigen = (H) => {
    const O = origen(H);
    if (!O.L) return `la lección ${O.lid.replace('-', '.')}`;
    return `<a class="text-accion hover:underline" href="#/leccion/${O.lid}/${O.sid}">${etiqueta(O.L)} · ${O.L.titulo}${O.S ? `, sesión «${O.S.corto}»` : ''}</a>`;
  };

  // Recuadro «Lo que ya sabes» dentro de una sesión: primero la pregunta, la respuesta plegada
  function bloque(S, imprimir) {
    const R = S.recuerda; const H = R && habito(R.h); if (!H) return '';
    const resp = `<p class="text-[15.5px] leading-relaxed text-tinta">${R.r}</p>
      <p class="mt-2 text-sm text-tenue">Viene de ${enlaceOrigen(H)}.${imprimir ? '' : ' También vuelve en tus Tarjetas de repaso.'}</p>`;
    return `<aside class="sin-corte rounded-2xl border border-linea border-l-4 border-l-brillo bg-white px-5 py-4" aria-label="Lo que ya sabes">
      <p class="text-[13px] font-semibold text-accion">Lo que ya sabes · ${H.nombre}</p>
      <p class="lectura mt-1.5 text-[17px] leading-relaxed text-navy">${R.p}</p>
      ${imprimir ? `<div class="mt-3">${resp}</div>` : `<details class="mt-3"><summary class="cursor-pointer text-sm font-medium text-accion hover:underline">Piensa tu respuesta y ábrela</summary><div class="mt-2">${resp}</div></details>`}
    </aside>`;
  }

  // En la sesión donde nace un hábito: dónde vuelve
  function vuelveEn(L, S) {
    const Hs = lista().filter((H) => H.origen === `${L.id}:${S.id}`); if (!Hs.length) return '';
    const todos = usos();
    return Hs.map((H) => {
      const us = todos.filter((u) => u.h === H.id && u.L.id !== L.id);
      const ls = [...new Map(us.map((u) => [u.L.id, u])).values()];
      const enl = ls.slice(0, 4).map((u) => `<a class="text-accion hover:underline" href="#/leccion/${u.L.id}/${u.S.id}">${etiqueta(u.L)}</a>`);
      const donde = ls.length > 4 ? `${enl.join(', ')} y ${['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis'][ls.length - 4] || ls.length - 4} más` : enl.length > 1 ? `${enl.slice(0, -1).join(', ')} y ${enl[enl.length - 1]}` : enl.join('');
      return `<p class="sin-corte text-[14.5px] leading-relaxed text-tenue"><span class="font-semibold text-navy">Hábito base del máster: ${H.nombre}.</span> ${ls.length ? `Vuelve en ${donde}, donde te lo preguntaremos.` : 'Lo irás usando en los módulos siguientes.'}</p>`;
    }).join('');
  }

  // Apertura: los hábitos en los que se apoya la lección
  function traes(L) {
    const us = (L.sesiones || []).filter((S) => S.recuerda && habito(S.recuerda.h));
    if (!us.length) return '';
    const Hs = [...new Set(us.map((S) => S.recuerda.h))].map(habito);
    return `<section class="space-y-4"><h3 class="font-serif text-2xl text-navy">Lo que ya traes</h3>
      <p class="text-[15px] text-tenue">Esta lección se apoya en ${Hs.length === 1 ? 'un hábito' : `${['', '', 'dos', 'tres', 'cuatro', 'cinco', 'seis'][Hs.length] || Hs.length} hábitos`} de lecciones anteriores. Te ${Hs.length === 1 ? 'lo' : 'los'} preguntaremos en la sesión donde ${Hs.length === 1 ? 'hace' : 'hacen'} falta, antes de la idea nueva.</p>
      <ul class="divide-y divide-linea rounded-xl border border-linea bg-white">${Hs.map((H) => `<li class="px-5 py-3"><p class="font-semibold text-navy">${H.nombre}</p>
        <p class="mt-0.5 text-[15px] leading-relaxed text-tinta">${H.regla}</p><p class="mt-1 text-sm text-tenue">De ${enlaceOrigen(H)}</p></li>`).join('')}</ul></section>`;
  }

  // Tarjetas de repaso: 'u:LID:sid'
  const claves = (L) => (L.sesiones || []).filter((S) => S.recuerda && habito(S.recuerda.h)).map((S) => `u:${L.id}:${S.id}`);
  function tarjeta(k) {
    const [, lid, sid] = k.split(':'); const L = C().leccion(lid); const S = L?.sesiones?.find((x) => x.id === sid);
    const H = S?.recuerda && habito(S.recuerda.h); if (!H) return null;
    return { k, L, frente: S.recuerda.p, dorso: `${S.recuerda.r}<br><span class="text-tenue">Hábito base:</span> ${H.nombre}. ${H.regla}`, tipo: 'Hábito base' };
  }

  // Mi progreso: cuántas veces has practicado cada hábito (lecciones completadas donde nace o vuelve)
  function practica() {
    const E = window.Estado; const todos = usos();
    return lista().map((H) => {
      const ids = [...new Set([H.origen.split(':')[0], ...todos.filter((u) => u.h === H.id).map((u) => u.L.id)])].filter((id) => C().leccion(id));
      return { H, total: ids.length, hechas: ids.filter((id) => E.hecha(id)).length };
    });
  }

  return { lista, habito, usos, bloque, vuelveEn, traes, claves, tarjeta, practica };
})();
