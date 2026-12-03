// Acceso al campus: correo y contraseña (Supabase Auth). Solo por invitación: el registro libre está desactivado.
// Primera vez (o contraseña olvidada): se pide un enlace por correo y, al volver, se crea la contraseña.
// La clave de js/config-nube.js es pública; lo que protege los datos son las reglas RLS (supabase/esquema.sql).
window.Acceso = (function () {
  const { esc } = window.C;
  const raiz = document.getElementById('acceso');
  let sb = null;
  let usuario = null;

  const disponible = () => !!(window.CONFIG_NUBE && window.supabase && window.supabase.createClient);
  function cliente() {
    if (!sb) sb = window.supabase.createClient(window.CONFIG_NUBE.url, window.CONFIG_NUBE.clavePublica,
      { auth: { flowType: 'implicit', persistSession: true, detectSessionInUrl: true } });
    return sb;
  }
  const traducir = (m = '') => {
    if (/invalid login/i.test(m)) return 'Correo o contraseña incorrectos.';
    if (/rate limit|too many/i.test(m)) return 'Demasiados intentos seguidos. Espera unos minutos.';
    if (/signups? not allowed|not allowed for this instance/i.test(m)) return 'El acceso es solo por invitación. Pide que te den de alta.';
    if (/expired|invalid.*(link|token)/i.test(m)) return 'El enlace ha caducado. Pide uno nuevo.';
    if (/should be different/i.test(m)) return 'La contraseña nueva debe ser distinta de la anterior.';
    return m || 'Algo ha fallado. Inténtalo de nuevo.';
  };

  // ---------- Pantallas ----------
  const campo = (id, etiqueta, tipo, extra = '') => `<label class="block"><span class="text-sm font-medium text-navy">${etiqueta}</span>
    <input id="${id}" type="${tipo}" ${extra} required class="mt-1 w-full rounded-md border border-linea px-3 py-2.5 text-[15px] focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"></label>`;
  const boton = (t) => `<button class="btn-pri w-full rounded-xl px-4 py-3 font-extrabold disabled:opacity-60">${t}</button>`;

  function pantalla(cual, mensaje = '') {
    document.getElementById('app').classList.add('hidden');
    raiz.classList.remove('hidden');
    const cuerpo = {
      entrar: `<h1 class="font-serif text-3xl font-semibold text-navy">Entra en el campus</h1>
        <p class="mt-2 text-[15px] text-tenue">Con el correo y la contraseña de tu cuenta.</p>
        <form id="f" class="mt-8 space-y-4">${campo('correo', 'Correo', 'email', 'autocomplete="email"')}${campo('clave', 'Contraseña', 'password', 'autocomplete="current-password"')}${boton('Entrar')}</form>
        <button id="ir-recuperar" class="mt-5 text-sm font-medium text-accion hover:underline">¿Primera vez o has olvidado tu contraseña?</button>`,
      recuperar: `<h1 class="font-serif text-3xl font-semibold text-navy">Crea o recupera tu contraseña</h1>
        <p class="mt-2 text-[15px] text-tenue">Te enviamos un enlace al correo de tu cuenta. Ábrelo en este mismo navegador.</p>
        <form id="f" class="mt-8 space-y-4">${campo('correo', 'Correo', 'email', 'autocomplete="email"')}${boton('Enviarme el enlace')}</form>
        <button id="ir-entrar" class="mt-5 text-sm font-medium text-accion hover:underline">← Volver a entrar</button>`,
      enviado: `<h1 class="font-serif text-3xl font-semibold text-navy">Revisa tu correo</h1>
        <p class="mt-3 text-[15px] leading-relaxed text-tenue">Si el correo tiene acceso al campus, te llegará un enlace en unos minutos. Ábrelo en este navegador para crear tu contraseña. Mira también en correo no deseado.</p>
        <button id="ir-entrar" class="mt-8 text-sm font-medium text-accion hover:underline">← Volver a entrar</button>`,
      contrasena: `<h1 class="font-serif text-3xl font-semibold text-navy">Crea tu contraseña</h1>
        <p class="mt-2 text-[15px] text-tenue">Mínimo 10 caracteres. Mejor una frase que solo tú recuerdes.</p>
        <form id="f" class="mt-8 space-y-4">${campo('clave', 'Contraseña nueva', 'password', 'autocomplete="new-password" minlength="10"')}${campo('clave2', 'Repítela', 'password', 'autocomplete="new-password" minlength="10"')}${boton('Guardar y entrar')}</form>`,
      'sin-conexion': `<h1 class="font-serif text-3xl font-semibold text-navy">No se puede conectar</h1>
        <p class="mt-3 text-[15px] leading-relaxed text-tenue">El campus necesita conexión para comprobar tu acceso. Revisa tu conexión y recarga la página.</p>`,
    }[cual];
    raiz.innerHTML = `
      <div class="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
        <div class="banda degradado curva print-color relative flex flex-col justify-between overflow-hidden bg-navy p-8 text-white sm:p-12">
          <div class="flex items-center gap-3"><span aria-hidden="true" class="relative block h-7 w-7 rotate-45 border-[1.5px] border-white/90"><span class="absolute inset-[6px] border-[1.5px] border-white/90"></span></span><span class="text-lg font-medium">Academia de IA</span></div>
          <div class="my-12 lg:my-0">
            <p class="text-[15px] text-white/60">Máster en arquitectura de IA aplicada a la empresa</p>
            <p class="mt-4 max-w-md font-serif text-4xl font-semibold leading-tight sm:text-5xl">De usar Claude a diseñar sistemas con IA.</p>
            <p class="mt-4 max-w-md text-white/70">Doce módulos, práctica con tu propio trabajo y lo esencial a un clic.</p>
          </div>
          <p class="text-sm text-white/50">Acceso solo por invitación.</p>
        </div>
        <div class="flex items-center justify-center px-6 py-12 sm:px-12">
          <div class="w-full max-w-sm">${cuerpo}
            <p id="msg" class="mt-4 text-sm ${mensaje ? 'text-[#B91C1C]' : ''}">${esc(mensaje)}</p></div>
        </div>
      </div>`;
    const $ = (s) => raiz.querySelector(s);
    if ($('#ir-recuperar')) $('#ir-recuperar').onclick = () => pantalla('recuperar');
    if ($('#ir-entrar')) $('#ir-entrar').onclick = () => pantalla('entrar');
    const f = $('#f'); if (!f) return;
    $('input').focus();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const b = f.querySelector('button'); const msg = $('#msg');
      b.disabled = true; msg.className = 'mt-4 text-sm text-tenue'; msg.textContent = 'Un momento…';
      try {
        if (cual === 'entrar') {
          const { data, error } = await cliente().auth.signInWithPassword({ email: $('#correo').value.trim(), password: $('#clave').value });
          if (error) throw error;
          return entrar(data.session);
        }
        if (cual === 'recuperar') {
          const { error } = await cliente().auth.resetPasswordForEmail($('#correo').value.trim(), { redirectTo: location.origin + location.pathname });
          if (error) throw error;
          return pantalla('enviado');
        }
        if (cual === 'contrasena') {
          if ($('#clave').value !== $('#clave2').value) throw new Error('Las dos contraseñas no coinciden.');
          const { data, error } = await cliente().auth.updateUser({ password: $('#clave').value });
          if (error) throw error;
          return entrar((await cliente().auth.getSession()).data.session || { user: data.user });
        }
      } catch (err) {
        msg.className = 'mt-4 text-sm text-[#B91C1C]'; msg.textContent = traducir(err.message); b.disabled = false;
      }
    };
  }

  // ---------- Entrar en el campus ----------
  async function entrar(sesion) {
    usuario = { id: sesion.user.id, correo: sesion.user.email || '' };
    raiz.classList.add('hidden'); raiz.innerHTML = '';
    document.getElementById('app').classList.remove('hidden');
    document.getElementById('contenido').innerHTML = '<p class="py-20 text-center text-tenue">Cargando tu campus…</p>';
    // El contenido de las lecciones solo se descarga con sesión (almacén privado)
    const [admin, fallos] = await Promise.all([window.Contenido.esAdmin(cliente(), usuario.id), window.Contenido.cargar(cliente())]);
    usuario.admin = admin; usuario.fallos = fallos;
    // La guía personal de CV va en un paquete aparte que el almacén solo entrega a administradores
    if (admin || window.Contenido.local()) await window.Contenido.cargarPersonal(cliente());
    try { await window.Estado.conectar(usuario.id, cliente()); }
    catch (e) { console.warn('Progreso en la nube:', e); }
    window.App.iniciar();
  }

  async function salir() {
    try { await cliente().auth.signOut(); } catch (e) { console.warn('Salir:', e); }
    window.Estado.olvidar();
    location.replace(location.pathname);
  }

  // ---------- Arranque ----------
  async function iniciar() {
    if (!disponible()) return pantalla('sin-conexion');
    const vuelta = location.hash;   // el enlace del correo vuelve con #access_token=…&type=recovery|invite
    const tipo = (vuelta.match(/[#&]type=(\w+)/) || [])[1];
    const error = (vuelta.match(/error_description=([^&]+)/) || [])[1];
    let sesion = null;
    try { sesion = (await cliente().auth.getSession()).data.session; } catch (e) { console.warn('Sesión:', e); }
    if (/access_token|error_description/.test(vuelta)) history.replaceState(null, '', location.pathname + '#/');
    if (error) return pantalla('entrar', traducir(decodeURIComponent(error.replace(/\+/g, ' '))));
    if (sesion && (tipo === 'recovery' || tipo === 'invite')) return pantalla('contrasena');
    if (sesion) return entrar(sesion);
    pantalla('entrar');
  }

  return { iniciar, salir, cliente, get usuario() { return usuario; } };
})();
