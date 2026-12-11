// Estado del alumno en el campus: progreso, actividad, objetivos y metas.
// Copia local (localStorage) para pintar al instante + copia en su cuenta (Supabase, tabla campus_progreso).
// Fusión entre dispositivos: cada dato lleva su marca de tiempo y gana el más reciente; la actividad se une.
window.Estado = (function () {
  const K = 'campus-estado-v2';
  const K_USUARIO = 'campus-usuario';
  const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const vacio = () => ({ v: 2, completadas: {}, practica: {}, pruebas: {}, actividad: [], objetivos: {}, metas: { leccionesSemana: 3, minutosSemana: 180, t: 0 },
    plan: { objetivo: '2027-03-31', horas: 9, t: 0 }, repaso: {}, hitos: {}, roles: { ids: [], t: 0 }, familia: { f: null, t: 0 }, diagnostico: { r: null, t: 0 }, entregables: {}, sesiones: {} });
  // Niveles de la rúbrica de un entregable: 0 insuficiente · 1 competente · 2 experto
  const NIVELES = ['Insuficiente', 'Competente', 'Experto'];
  // Lecciones fusionadas (2026-11-26): si completaste la antigua, cuenta como completada la que la absorbió
  const FUSIONADAS = { '02-06': '01-00', '05-06': '10-04', '07-06': '11-02', '03-05': '03-04', '02-07': '03-11', '02-02': '02-01', '10-02': '10-01', '10-05': '10-01', '10-06': '10-04', '06-03': '06-04', '06-07': '06-05' };
  function migrar(e) {
    Object.entries(FUSIONADAS).forEach(([viejo, nuevo]) => {
      const v = e.completadas?.[viejo];
      if (v?.v && !e.completadas[nuevo]?.v) e.completadas[nuevo] = { v: true, t: v.t || 1 };
    });
    return e;
  }
  // Repaso espaciado: una pregunta fallada vuelve a los 2, 7 y 21 días
  const INTERVALOS = [2, 7, 21];
  const ES_TARJETA = /^[efghru]:/;
  const enDias = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  let estado = cargar();
  let nube = null;          // { get(), set(datos) } cuando hay sesión
  let pendiente = null;
  const oyentes = new Set();

  function cargar() {
    try {
      const e = JSON.parse(localStorage.getItem(K));
      if (e && e.v === 2) return migrar({ ...vacio(), ...e });
      // Migración del formato anterior del campus (solo en este navegador)
      const viejo = JSON.parse(localStorage.getItem('campus-progreso'));
      const n = vacio();
      if (viejo) {
        (viejo.completadas || []).forEach((id) => (n.completadas[id] = { v: true, t: 1 }));
        Object.entries(viejo.practica || {}).forEach(([id, l]) => l.forEach((i) => (n.practica[`${id}:${i}`] = { v: true, t: 1 })));
        n.pruebas = { ...(viejo.pruebas || {}) };
      }
      return n;
    } catch { return vacio(); }
  }
  function persistir(subir = true) {
    try { localStorage.setItem(K, JSON.stringify(estado)); } catch {}
    oyentes.forEach((f) => f());
    if (subir && nube) {
      clearTimeout(pendiente);
      pendiente = setTimeout(() => nube.set(estado).catch((e) => console.warn('No se pudo guardar en la nube:', e)), 800);
    }
  }

  // ---------- Fusión ----------
  const masNuevo = (a = {}, b = {}) => { const r = { ...a }; for (const [k, v] of Object.entries(b)) if (!r[k] || (v.t || 0) > (r[k].t || 0)) r[k] = v; return r; };
  function unir(a, b) {
    const ids = new Set(); const actividad = [];
    [...(a.actividad || []), ...(b.actividad || [])].forEach((x) => { if (!ids.has(x.id)) { ids.add(x.id); actividad.push(x); } });
    const pruebas = { ...(a.pruebas || {}) };
    Object.entries(b.pruebas || {}).forEach(([k, v]) => (pruebas[k] = Math.max(v, pruebas[k] || 0)));
    return {
      v: 2, completadas: masNuevo(a.completadas, b.completadas), practica: masNuevo(a.practica, b.practica), pruebas, actividad,
      objetivos: masNuevo(a.objetivos, b.objetivos), metas: (b.metas?.t || 0) > (a.metas?.t || 0) ? b.metas : a.metas,
      plan: (b.plan?.t || 0) > (a.plan?.t || 0) ? b.plan : (a.plan || vacio().plan),
      repaso: masNuevo(a.repaso, b.repaso), hitos: masNuevo(a.hitos, b.hitos),
      roles: (b.roles?.t || 0) > (a.roles?.t || 0) ? b.roles : (a.roles || vacio().roles),
      familia: (b.familia?.t || 0) > (a.familia?.t || 0) ? b.familia : (a.familia || vacio().familia),
      diagnostico: (b.diagnostico?.t || 0) > (a.diagnostico?.t || 0) ? b.diagnostico : (a.diagnostico || vacio().diagnostico),
      entregables: masNuevo(a.entregables, b.entregables), sesiones: masNuevo(a.sesiones, b.sesiones),
    };
  }

  // ---------- Conectar con la cuenta ----------
  async function conectar(usuarioId, cliente) {
    const anterior = localStorage.getItem(K_USUARIO);
    if (anterior && anterior !== usuarioId) estado = vacio();     // otra persona en este navegador: no mezclar
    localStorage.setItem(K_USUARIO, usuarioId);
    const tabla = () => cliente.from('campus_progreso');
    nube = {
      get: async () => { const { data, error } = await tabla().select('datos').eq('user_id', usuarioId).maybeSingle(); if (error) throw error; return data ? data.datos : null; },
      set: async (d) => { const { error } = await tabla().upsert({ user_id: usuarioId, datos: d }); if (error) throw error; },
    };
    const remoto = await nube.get();
    if (remoto) estado = migrar(unir(estado, remoto));
    persistir(false);
    await nube.set(estado);
  }
  function olvidar() { try { localStorage.removeItem(K); localStorage.removeItem(K_USUARIO); localStorage.removeItem('campus-progreso'); } catch {} estado = vacio(); nube = null; }

  // ---------- Actividad (alimenta el calendario y el ritmo) ----------
  function registrar(tipo, ref, min) { estado.actividad.push({ id: nuevoId(), fecha: hoy(), tipo, ref, min }); }

  // ---------- API usada por las vistas ----------
  const api = {
    hoy, unir,
    get datos() { return estado; },
    alCambiar: (f) => { oyentes.add(f); return () => oyentes.delete(f); },
    conectar, olvidar,
    // Lecciones
    hecha: (id) => !!estado.completadas[id]?.v && !api.porRevisar(id),
    porRevisar: (id) => { const c = estado.completadas[id]; const r = (window.LECCIONES_V5 || {})[id]?.revisado; return !!(c?.v && r && c.t < Date.parse(r)); },
    alternarLeccion(id, minutos) {
      const si = !api.hecha(id);
      estado.completadas[id] = { v: si, t: Date.now() };
      if (si) registrar('leccion', id, minutos);
      persistir();
    },
    // Sesiones de una lección v7 (clave 'LID:etapa'): la lección se puede dejar a medias y retomar
    sesionHecha: (lid, s) => !!(estado.sesiones || {})[`${lid}:${s}`]?.v,
    marcarSesion(lid, s, minutos) {
      if (api.sesionHecha(lid, s)) return;
      estado.sesiones = estado.sesiones || {};
      estado.sesiones[`${lid}:${s}`] = { v: true, t: Date.now() };
      registrar('sesion', `${lid}:${s}`, minutos || 0);
      persistir();
    },
    // Ejercicios de práctica
    practicaHecha: (id, i) => !!estado.practica[`${id}:${i}`]?.v,
    marcarPractica(id, i, si, minutos) {
      estado.practica[`${id}:${i}`] = { v: si, t: Date.now() };
      if (si) registrar('practica', `${id}:${i}`, minutos);
      persistir();
    },
    // Pruebas
    prueba: (mid) => estado.pruebas[mid],
    guardarPrueba(mid, nota) { estado.pruebas[mid] = Math.max(nota, estado.pruebas[mid] || 0); registrar('prueba', mid, 15); persistir(); },
    // Tiempo de estudio fuera de la web (manual en PDF, práctica en el trabajo…)
    registrarEstudio(min, nota) { estado.actividad.push({ id: nuevoId(), fecha: hoy(), tipo: 'estudio', ref: nota || 'Estudio', min }); persistir(); },
    // Objetivos diarios y semanales
    objetivos: () => Object.entries(estado.objetivos).map(([id, o]) => ({ id, ...o })).filter((o) => !o.borrado),
    crearObjetivo(texto, tipo, fecha) { estado.objetivos[nuevoId()] = { texto, tipo, fecha, hecho: false, t: Date.now() }; persistir(); },
    alternarObjetivo(id) { const o = estado.objetivos[id]; if (o) { estado.objetivos[id] = { ...o, hecho: !o.hecho, t: Date.now() }; persistir(); } },
    borrarObjetivo(id) { const o = estado.objetivos[id]; if (o) { estado.objetivos[id] = { ...o, borrado: true, t: Date.now() }; persistir(); } },
    // Metas semanales
    fijarMetas(leccionesSemana, minutosSemana) { estado.metas = { leccionesSemana, minutosSemana, t: Date.now() }; persistir(); },
    // Mi plan: fecha objetivo y horas por semana
    plan: () => estado.plan || vacio().plan,
    fijarPlan(objetivo, horas) { estado.plan = { objetivo, horas, t: Date.now() }; persistir(); },
    // Repaso espaciado (clave 'módulo:pregunta')
    // Las claves de tarjeta empiezan por g (glosario), r (repaso), e (error frecuente), f (frase clave), u (hábito base) o h (piloto anterior, ya no se muestra)
    repasoPendiente: () => Object.entries(estado.repaso || {}).filter(([k, r]) => !ES_TARJETA.test(k) && !r.hecho && r.prox <= hoy()).map(([k, r]) => ({ k, ...r })),
    tarjetasPendientes: () => Object.entries(estado.repaso || {}).filter(([k, r]) => ES_TARJETA.test(k) && !k.startsWith('h:') && !r.hecho && r.prox <= hoy()).map(([k]) => k),
    repasoTotal: () => Object.entries(estado.repaso || {}).filter(([k, r]) => !ES_TARJETA.test(k) && !r.hecho).length,
    // Tras corregir una prueba: las falladas entran (o vuelven) al repaso
    registrarFallos(mid, fallos) {
      fallos.forEach((i) => (estado.repaso[`${mid}:${i}`] = { nivel: 0, prox: enDias(INTERVALOS[0]), hecho: false, t: Date.now() }));
      if (fallos.length) persistir();
    },
    responderRepaso(k, ok) {
      const r = estado.repaso[k]; if (!r) return;
      const nivel = ok ? r.nivel + 1 : 0;
      estado.repaso[k] = nivel >= INTERVALOS.length ? { ...r, nivel, hecho: true, t: Date.now() } : { nivel, prox: enDias(INTERVALOS[nivel]), hecho: false, t: Date.now() };
      registrar('repaso', k, 2); persistir();
    },
    // Tarjetas de repaso (claves 'g:LID:i' glosario, 'r:LID:i' repaso): mismo ciclo 2/7/21 días
    tarjeta: (k) => estado.repaso[k],
    calificarTarjeta(k, ok) {
      if (estado.repaso[k]) return api.responderRepaso(k, ok);
      estado.repaso[k] = { nivel: ok ? 1 : 0, prox: enDias(INTERVALOS[ok ? 1 : 0]), hecho: false, t: Date.now() };
      registrar('repaso', k, 1); persistir();
    },
    // Hitos de carrera
    hito: (id) => !!estado.hitos?.[id]?.v,
    alternarHito(id) { estado.hitos[id] = { v: !api.hito(id), t: Date.now() }; persistir(); },
    // Entregables con rúbrica: autoevaluación por criterio (clave = id de lección)
    NIVELES,
    entregable: (lid) => (estado.entregables || {})[lid]?.niveles || {},
    fijarNivel(lid, i, n) {
      const niveles = { ...api.entregable(lid), [i]: n };
      estado.entregables = estado.entregables || {};
      estado.entregables[lid] = { niveles, t: Date.now() };
      persistir();
    },
    // Un entregable es «competente» cuando todos sus criterios están en competente o experto
    entregableCompetente: (lid, criterios) => criterios > 0 && Array.from({ length: criterios }, (_, i) => api.entregable(lid)[i]).every((n) => n >= 1),
    // Mi rol objetivo: roles elegidos (ids de js/datos/competencias.js)
    roles: () => (estado.roles || vacio().roles).ids,
    alternarRol(id) {
      const ids = api.roles(); const nuevos = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
      estado.roles = { ids: nuevos, t: Date.now() }; persistir();
    },
    // Familia de puesto elegida para los casos (A-F de js/datos/competencias.js); null = la del primer rol objetivo
    familia: () => (estado.familia || vacio().familia).f,
    fijarFamilia(f) { estado.familia = { f, t: Date.now() }; persistir(); },
    // Prueba de diagnóstico: último resultado { f: familia, r: { id: acierto } }
    diagnostico: () => (estado.diagnostico || vacio().diagnostico),
    guardarDiagnostico(f, r) { estado.diagnostico = { f, r, t: Date.now() }; persistir(); },
  };
  return api;
})();
