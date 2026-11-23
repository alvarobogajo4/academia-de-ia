// Sincronización del progreso. Tres modos: cuenta propia de la academia (Supabase), cuenta de Claude
// (academia publicada en claude.ai) o un archivo del repositorio (progreso.json) que viaja con git
// entre ordenadores. Usa la API de acceso a archivos de Chrome y Edge, con permiso explícito del usuario.
// Regla: al reconciliar, gana la versión más reciente (marca de tiempo "actualizado").
// Sin esa API (otros navegadores): exportar e importar el archivo a mano.

window.Sync = (function () {
  const K_PROG = 'curso-claude-progreso';
  const K_PASOS = 'curso-claude-pasos';
  const K_MOD = 'curso-claude-modificado';   // cuándo cambió por última vez el progreso en este navegador
  const disponible = 'showSaveFilePicker' in window && 'showOpenFilePicker' in window && 'indexedDB' in window;

  let archivo = null;              // "handle" del archivo progreso.json elegido por el usuario
  let estado = disponible ? 'sin-conectar' : 'no-disponible';   // sin-conectar · reconectar · conectado · no-disponible · error

  const leer = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch { return def; } };
  const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const marcar = () => escribir(K_MOD, Date.now());
  const instantanea = () => {
    if (!leer(K_MOD, 0)) marcar();
    return { version: 1, actualizado: leer(K_MOD, 0), completadas: leer(K_PROG, []), pasos: leer(K_PASOS, {}) };
  };
  const aplicar = (d) => {
    escribir(K_PROG, Array.isArray(d.completadas) ? d.completadas : []);
    escribir(K_PASOS, d.pasos && typeof d.pasos === 'object' ? d.pasos : {});
    escribir(K_MOD, d.actualizado || Date.now());
  };
  const avisar = (cambio = false) => window.dispatchEvent(new CustomEvent('curso-sync', { detail: { estado, cambio } }));

  // Guardar el "handle" del archivo entre sesiones (IndexedDB admite este tipo de objeto)
  function almacen(modo, accion) {
    return new Promise((ok, mal) => {
      const r = indexedDB.open('curso-claude', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onerror = () => mal(r.error);
      r.onsuccess = () => {
        const tx = r.result.transaction('kv', modo);
        const peticion = accion(tx.objectStore('kv'));
        tx.oncomplete = () => ok(peticion && peticion.result);
        tx.onerror = () => mal(tx.error);
      };
    });
  }

  async function leerArchivo() {
    const texto = await (await archivo.getFile()).text();
    return texto.trim() ? JSON.parse(texto) : null;
  }
  async function escribirArchivo() {
    const w = await archivo.createWritable();
    await w.write(JSON.stringify(instantanea(), null, 2) + '\n');
    await w.close();
  }

  // Compara archivo y navegador: gana el más reciente
  async function reconciliar() {
    let cambio = false;
    try {
      const datos = await leerArchivo();
      const local = leer(K_MOD, 0);
      if (datos && (datos.actualizado || 0) > local) { aplicar(datos); cambio = true; }
      else if (!datos || local > (datos.actualizado || 0)) await escribirArchivo();
      estado = 'conectado';
    } catch (e) {
      console.warn('Sincronización:', e);
      estado = 'error';
    }
    avisar(cambio);
  }

  // ================= Modo nube: progreso en una cuenta =================
  // Dos almacenes con el mismo motor: la cuenta de Claude (academia publicada en claude.ai) o la cuenta
  // propia de la academia (Supabase, en la web normal). Copia local en localStorage para pintar al instante.
  // Reconciliación: si solo un lado cambió desde la última sincronización, gana ese lado (así un "reiniciar"
  // también viaja); si cambiaron los dos, se unen (no se pierde ninguna lección ni ningún paso marcado).
  const K_SYNC = 'curso-claude-sincronizado';   // marca "actualizado" de la última versión que ambos lados compartían
  const K_USUARIO = 'curso-claude-usuario';      // de quién es el progreso guardado en este navegador
  let nube = null;                               // almacén activo: { get(), set(datos) }
  let modo = null;                               // 'nube' (claude.ai) · 'cuenta' (cuenta propia)
  let pendiente = null;                          // agrupa escrituras seguidas en una sola

  const unir = (a, b) => {
    const pasos = { ...(a.pasos || {}) };
    for (const [k, v] of Object.entries(b.pasos || {})) {
      pasos[k] = Array.isArray(v) && Array.isArray(pasos[k]) ? [...new Set([...pasos[k], ...v])] : (pasos[k] ?? v);
    }
    return { version: 1, actualizado: Date.now(), completadas: [...new Set([...(a.completadas || []), ...(b.completadas || [])])], pasos };
  };

  // Lo común: leer la nube, comparar con este navegador y dejar los dos iguales
  async function reconciliarNube() {
    let cambio = false;
    try {
      const remoto = await nube.get();
      const local = instantanea();
      const base = leer(K_SYNC, 0);
      if (!remoto) {
        await nube.set(local);                                    // primera vez: sube lo que hubiera en este navegador
      } else {
        const remotoCambio = (remoto.actualizado || 0) > base;
        const localCambio = local.actualizado > base;
        if (remotoCambio && localCambio) {                        // los dos cambiaron: unir
          const unido = unir(local, remoto);
          aplicar(unido); await nube.set(unido); cambio = true;
        } else if (remotoCambio) {                                // solo cambió la nube: traerla
          aplicar(remoto); cambio = true;
        } else if (localCambio) {                                 // solo cambió este dispositivo: subirlo
          await nube.set(local);
        }
      }
      escribir(K_SYNC, leer(K_MOD, 0));
      estado = modo;
    } catch (e) {
      console.warn('Sincronización en la nube:', e);
      estado = modo + '-error';
    }
    avisar(cambio);
  }
  function guardarNube() {
    clearTimeout(pendiente);
    pendiente = setTimeout(async () => {
      try {
        const datos = instantanea();
        await nube.set(datos);
        escribir(K_SYNC, datos.actualizado);
        if (estado !== modo) { estado = modo; avisar(); }
      } catch (e) {
        console.warn('Sincronización en la nube:', e);
        estado = modo + '-error'; avisar();
      }
    }, 800);
  }

  // --- Almacén 1: cuenta de Claude (la academia publicada en claude.ai) ---
  const enClaude = () => !!(window.claude && typeof window.claude.use === 'function');
  async function iniciarClaude() {
    modo = 'nube'; estado = 'nube-conectando'; avisar();
    try {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      const id = user && await user.id();
      if (!db || !id) { estado = 'nube-sin-sesion'; return avisar(); }
      const doc = db.collection('data/users/' + id).doc('progreso');
      nube = { get: async () => { const s = await doc.get(); return s.exists ? s.data() : null; }, set: (d) => doc.set(d) };
    } catch (e) {
      console.warn('Sincronización en la nube:', e);
      estado = 'nube-error'; return avisar();
    }
    return reconciliarNube();
  }

  // --- Almacén 2: cuenta propia de la academia (Supabase; ver supabase/esquema.sql) ---
  // Se entra con un código de un solo uso que llega por correo (sin contraseñas que recordar).
  // La clave de js/config-nube.js es pública: lo que protege cada fila son las reglas RLS de la base de datos.
  let sb = null;                 // cliente de Supabase
  let usuario = null;            // { id, correo } de quien ha entrado
  let correoPendiente = '';      // correo al que se acaba de enviar un código
  const cuentaDisponible = () => !!(window.CONFIG_NUBE && window.supabase && window.supabase.createClient);
  function cliente() {
    if (!sb) sb = window.supabase.createClient(window.CONFIG_NUBE.url, window.CONFIG_NUBE.clavePublica, { auth: { flowType: 'pkce', persistSession: true } });
    return sb;
  }
  const olvidarLocal = () => [K_PROG, K_PASOS, K_MOD, K_SYNC, K_USUARIO].forEach((k) => { try { localStorage.removeItem(k); } catch {} });

  async function iniciarCuenta(u) {
    if (usuario && usuario.id === u.id && nube) return;          // ya estaba dentro
    // Otro usuario en este navegador: su progreso no se mezcla con el del anterior
    const anterior = leer(K_USUARIO, null);
    if (anterior && anterior !== u.id) olvidarLocal();
    escribir(K_USUARIO, u.id);
    usuario = { id: u.id, correo: u.email || '' };
    correoPendiente = '';
    modo = 'cuenta'; estado = 'cuenta-conectando'; avisar();
    const tabla = () => cliente().from('progreso');
    nube = {
      get: async () => {
        const { data, error } = await tabla().select('datos').eq('user_id', u.id).maybeSingle();
        if (error) throw error;
        return data ? data.datos : null;
      },
      set: async (d) => {
        const { error } = await tabla().upsert({ user_id: u.id, datos: d });
        if (error) throw error;
      },
    };
    return reconciliarNube();
  }

  // Paso 1: enviar el código (si el correo es nuevo, se crea la cuenta)
  async function enviarCodigo(correo) {
    correo = String(correo || '').trim().toLowerCase();
    if (!/^[^@\s<>"'`]+@[^@\s<>"'`]+\.[^@\s<>"'`]+$/.test(correo)) throw new Error('Escribe un correo válido.');
    const { error } = await cliente().auth.signInWithOtp({
      email: correo,
      options: { shouldCreateUser: true, emailRedirectTo: location.origin + location.pathname },
    });
    if (error) throw new Error(error.status === 429 ? 'Has pedido demasiados códigos seguidos. Espera unos minutos.' : 'No se pudo enviar el código: ' + error.message);
    correoPendiente = correo; avisar();
  }
  // Paso 2: comprobar el código
  async function verificarCodigo(codigo) {
    const token = String(codigo || '').replace(/\s/g, '');
    if (!/^\d{6,10}$/.test(token)) throw new Error('El código son solo números (los del correo).');
    const { data, error } = await cliente().auth.verifyOtp({ email: correoPendiente, token, type: 'email' });
    if (error) throw new Error('Código incorrecto o caducado. Pide uno nuevo.');
    await iniciarCuenta(data.user);
  }
  function cambiarCorreo() { correoPendiente = ''; avisar(); }
  // Salir: el progreso sigue en la cuenta; este navegador lo olvida (por si el dispositivo es compartido)
  async function salir() {
    try { await cliente().auth.signOut(); } catch (e) { console.warn('Salir:', e); }
    olvidarLocal();
    location.reload();
  }

  // Al arrancar: en claude.ai, la nube; en local, progreso.json si hay archivo elegido y permiso
  async function iniciar() {
    if (enClaude()) return iniciarClaude();
    if (cuentaDisponible()) {
      try {
        const sesion = (await cliente().auth.getSession()).data.session;   // también recoge el enlace del correo (?code=)
        if (/[?&]code=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
        cliente().auth.onAuthStateChange((evento, s) => { if (evento === 'SIGNED_IN' && s) setTimeout(() => iniciarCuenta(s.user), 0); });
        if (sesion) return iniciarCuenta(sesion.user);
      } catch (e) { console.warn('Cuenta:', e); }
    }
    if (!disponible) return avisar();
    try {
      archivo = await almacen('readonly', s => s.get('archivo'));
      if (!archivo) { estado = 'sin-conectar'; return avisar(); }
      const permiso = await archivo.queryPermission({ mode: 'readwrite' });
      if (permiso === 'granted') return reconciliar();
      estado = 'reconectar';
    } catch { estado = 'sin-conectar'; }
    avisar();
  }

  // Primera vez en este ordenador. nuevo = true crea progreso.json; false abre el que trajo git
  async function conectar(nuevo) {
    try {
      const opciones = { types: [{ description: 'Progreso de la academia', accept: { 'application/json': ['.json'] } }] };
      archivo = nuevo
        ? await window.showSaveFilePicker({ ...opciones, suggestedName: 'progreso.json' })
        : (await window.showOpenFilePicker(opciones))[0];
      if (await archivo.requestPermission({ mode: 'readwrite' }) !== 'granted') { estado = 'reconectar'; return avisar(); }
      await almacen('readwrite', s => s.put(archivo, 'archivo'));
      await reconciliar();
    } catch (e) {
      if (e && e.name === 'AbortError') return;   // el usuario cerró el selector
      console.warn('Sincronización:', e);
      estado = 'error'; avisar();
    }
  }

  // Sesión nueva del navegador: confirmar el permiso con un clic
  async function reconectar() {
    if (!archivo) return;
    if (await archivo.requestPermission({ mode: 'readwrite' }) === 'granted') reconciliar();
  }

  // Lo llaman app.js y piezas.js cada vez que cambia el progreso
  function alGuardar() {
    marcar();
    if (nube) return guardarNube();
    if (estado === 'conectado') escribirArchivo().catch(() => { estado = 'reconectar'; avisar(); });
  }

  // Alternativa manual (cualquier navegador)
  function exportar() {
    const blob = new Blob([JSON.stringify(instantanea(), null, 2) + '\n'], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'progreso.json' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  async function importar(fichero) {
    const datos = JSON.parse(await fichero.text());
    if (!Array.isArray(datos.completadas)) throw new Error('No parece un archivo de progreso de la academia.');
    // Importar une con lo que ya hay: sirve para traer a la nube el progreso de progreso.json
    aplicar(unir(instantanea(), datos));
    if (nube) await nube.set(instantanea());
    else if (estado === 'conectado') await escribirArchivo();
    avisar(true);
  }

  return {
    iniciar, conectar, reconectar, alGuardar, exportar, importar,
    enviarCodigo, verificarCodigo, cambiarCorreo, salir,
    get estado() { return estado; },
    get enNube() { return !!nube || enClaude(); },          // el progreso vive en una cuenta
    get enClaude() { return enClaude(); },                  // academia publicada en claude.ai (no se puede imprimir)
    get cuentaDisponible() { return !enClaude() && cuentaDisponible(); },
    get usuario() { return usuario; },
    get correoPendiente() { return correoPendiente; },
    disponible,
  };
})();
