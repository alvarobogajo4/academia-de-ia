// Contenido protegido del campus. Las lecciones NO se publican como archivos públicos:
// cada módulo se empaqueta en un archivo (mNN.js) y se guarda en el almacén privado "campus" de Supabase,
// que solo entrega archivos a usuarios con sesión (reglas en supabase/esquema.sql, sección 6).
// Solo los administradores (tabla admins) pueden publicar. Modo desarrollo: localhost con ?local → archivos locales.
window.Contenido = (function () {
  const ALMACEN = 'campus';
  const modulos = () => window.TEMARIO.filter((M) => (M.archivos || []).length);
  // Paquete personal (guía de CV con el perfil real): solo lo descargan los administradores (regla en supabase/privado.sql).
  const PERSONAL = { id: 'personal', titulo: 'Tu guía personal de CV (solo administradores)', archivos: ['personal/cv-roles.js'], ruta: 'privado/personal.js' };
  const ruta = (M) => M.ruta || `m${M.id}.js`;
  const local = () => /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).has('local');

  function cargarScript(src) {
    return new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = () => mal(new Error(`No se pudo cargar ${src}`));
      document.head.appendChild(s);
    });
  }

  // Descarga y ejecuta el contenido de cada módulo. Devuelve los módulos que no se pudieron cargar.
  async function cargar(cliente) {
    const fallos = [];
    for (const M of modulos()) {
      try {
        if (local()) { for (const f of M.archivos) await cargarScript(`lecciones/${f}`); continue; }
        // ?v= evita la caché de Supabase (guarda cada archivo 1 h): así se ve siempre lo último publicado.
        const { data, error } = await cliente.storage.from(ALMACEN).download(`m${M.id}.js?v=${Date.now()}`);
        if (error) throw error;
        const url = URL.createObjectURL(new Blob([await data.text()], { type: 'text/javascript' }));
        await cargarScript(url);
        URL.revokeObjectURL(url);
      } catch (e) {
        console.warn(`Contenido del módulo ${M.id}:`, e);
        fallos.push(M.id);
      }
    }
    window.VistaLeccionV10?.normalizar();   // los temas v10 generan su «Lo esencial» a partir de sus datos
    return fallos;
  }

  // Solo para administradores (acceso.js lo llama tras comprobarlo). Si falla, el campus sigue sin la guía personal.
  async function cargarPersonal(cliente) {
    try {
      if (local()) { for (const f of PERSONAL.archivos) await cargarScript(`lecciones/${f}`); return true; }
      const { data, error } = await cliente.storage.from(ALMACEN).download(`${PERSONAL.ruta}?v=${Date.now()}`);
      if (error) throw error;
      const url = URL.createObjectURL(new Blob([await data.text()], { type: 'text/javascript' }));
      await cargarScript(url); URL.revokeObjectURL(url);
      return true;
    } catch (e) { console.warn('Guía personal:', e); return false; }
  }

  // Une los archivos locales de un módulo en uno solo (solo funciona en tu ordenador, donde están los archivos)
  async function empaquetar(M) {
    let js = `// Contenido del módulo ${M.id} · empaquetado ${new Date().toISOString()}\n`;
    for (const f of M.archivos) {
      const r = await fetch(`lecciones/${f}`, { cache: 'no-store' });
      const texto = r.ok ? await r.text() : '';
      // En la web publicada, una ruta inexistente puede devolver una página HTML: se rechaza para no estropear el almacén
      if (!r.ok || !/window\.(LECCIONES_V5|PRUEBAS_V5|ENTREVISTA|CV_ROLES|GUIAS_MODULO|CASOS|DIAGNOSTICO|CAPTURAS)/.test(texto) || /^\s*<(!doctype|html)/i.test(texto))
        throw new Error(`No encuentro lecciones/${f}. Publica desde tu ordenador (localhost), con el proyecto abierto.`);
      js += `\n// ---- ${f}\n${texto}`;
    }
    return js;
  }
  async function publicar(cliente, M) {
    const js = await empaquetar(M);
    const { error } = await cliente.storage.from(ALMACEN).upload(ruta(M), new Blob([js], { type: 'text/javascript' }), { upsert: true, contentType: 'text/javascript' });
    if (error) throw error;
    return js.length;
  }
  async function esAdmin(cliente, uid) {
    try { const { data } = await cliente.from('admins').select('user_id').eq('user_id', uid).maybeSingle(); return !!data; }
    catch { return false; }
  }

  return { cargar, cargarPersonal, publicar, esAdmin, local, modulos, ruta, personal: PERSONAL };
})();
