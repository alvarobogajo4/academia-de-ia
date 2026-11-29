// Casos por familia de puesto (2026-11-29). La lección es la misma para todos; un caso cambia solo lo que depende
// del ejemplo: el encargo y sus preguntas, el problema de cada sesión, la intro del taller y el enunciado del entregable.
// Datos: window.CASOS['F:LID'] = { familia, revision: 'pendiente' | 'revisado', apertura?, sesiones?: { s1: { problema } }, taller?, entregable? }
// en lecciones/mNN/casos.js (contenido protegido). La familia A (Personas y RR. HH.) es el caso base de la lección.
// El progreso se guarda por lección: cambiar de caso no lo toca.
window.Casos = (function () {
  const BASE = 'A';
  const nombre = (f) => (window.FAMILIAS_ROL || {})[f] || f;

  // Familia del alumno: la que eligió; si no eligió, la de su primer rol objetivo; si no, el caso base
  function familia() {
    const f = window.Estado.familia(); if (f) return f;
    const R = (window.ROLES || []).find((r) => r.id === window.Estado.roles()[0]);
    return R?.familia || BASE;
  }
  // Familias con caso para una lección (la base siempre)
  const disponibles = (lid) => [BASE, ...Object.keys(window.CASOS || {}).filter((k) => k.endsWith(`:${lid}`)).map((k) => k.split(':')[0])];

  // Devuelve la lección con el caso de la familia aplicado. Idempotente: guarda la lección base en _base.
  function aplicar(L) {
    const B = L._base || L;
    const C = (window.CASOS || {})[`${familia()}:${B.id}`];
    if (!C) return B;
    return {
      ...B, _base: B, _caso: C,
      apertura: { ...B.apertura, ...(C.apertura || {}) },
      sesiones: B.sesiones.map((S) => (C.sesiones?.[S.id] ? { ...S, ...C.sesiones[S.id] } : S)),
      taller: C.taller && B.taller ? { ...B.taller, ...C.taller } : B.taller,
      entregable: C.entregable && B.entregable ? { ...B.entregable, ...C.entregable } : B.entregable,
    };
  }

  // Línea bajo la cabecera de la lección: qué caso se ve y selector para cambiarlo
  function cabecera(L) {
    const ds = disponibles(L.id); if (ds.length < 2) return '';
    const actual = L._caso ? L._caso.familia : BASE;
    const pendiente = L._caso && L._caso.revision !== 'revisado';
    return `<div class="no-imprimir mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-tenue">
      <label for="caso-familia">Caso de</label>
      <select id="caso-familia" class="rounded-full border border-linea bg-white px-3 py-1 text-sm text-navy">
        ${ds.map((f) => `<option value="${f}" ${f === actual ? 'selected' : ''}>${nombre(f)}</option>`).join('')}</select>
      ${pendiente ? '<span class="text-ojo">Pendiente de revisión por una persona del ámbito</span>' : ''}</div>`;
  }
  function activar(raiz, repintar) {
    const s = raiz.querySelector('#caso-familia');
    if (s) s.onchange = () => { window.Estado.fijarFamilia(s.value); repintar(); };
  }

  return { familia, disponibles, aplicar, cabecera, activar, nombre };
})();
