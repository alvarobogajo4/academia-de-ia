// Sincronización del progreso con un archivo del repositorio (progreso.json), para que viaje con git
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

  // Al arrancar: si ya hay archivo elegido y permiso, sincroniza sin preguntar
  async function iniciar() {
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
    aplicar({ ...datos, actualizado: Date.now() });
    if (estado === 'conectado') await escribirArchivo();
    avisar(true);
  }

  return { iniciar, conectar, reconectar, alGuardar, exportar, importar, get estado() { return estado; }, disponible };
})();
