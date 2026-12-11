// Piezas interactivas del formato v7: elegir, clasificar, ordenar, detectar y mejorar.
// Los datos viven en la lección; aquí se pintan y se corrigen. imprimir = true → versión resuelta para el PDF.
// Esquemas:
//   elegir    { tipo, p, o: [[texto, correcta, porqué]], diferida? }  (diferida: la explicación se ve en el cierre)
//   clasificar{ tipo, p, cajas: [..], items: [[texto, índiceCaja, porqué]] }
//   ordenar   { tipo, p, pasos: [[texto, porqué]] }   (en el orden correcto; se muestran barajados)
//   detectar  { tipo, p, lineas: [..], fallo: índice, porque, arreglo }
//   mejorar   { tipo, p, original, modelo, mira: [..] }
// Formato v8 (piloto 2026-12-08, lección 06.3):
//   escenario { tipo, p, datos: [[variable, valor]], o: [[texto, correcta, porqué]], experto }  (decisión con varias variables)
//   auditar   { tipo, p, lineas: [..], fallos: [[índice, porqué, arreglo]] }  (varios fallos escondidos en un prompt o diseño)
window.Interactivos = (function () {
  const { esc } = window.C;
  const registro = {};                       // clave → datos de la pieza (para corregir al pulsar)
  const ROJO = 'text-[#B91C1C]';
  const ETIQUETA = { elegir: 'Elige', clasificar: 'Clasifica', ordenar: 'Ordena', detectar: 'Encuentra el fallo', mejorar: 'Mejóralo tú', escenario: 'Decide como un experto', auditar: 'Audita' };
  const guardado = {
    leer: (k) => { try { return localStorage.getItem(`campus-pieza-${k}`); } catch (e) { return null; } },
    escribir: (k, v) => { try { localStorage.setItem(`campus-pieza-${k}`, v); } catch (e) {} },
  };
  // Barajado fijo (siempre igual para la misma pieza) y que nunca deja el orden correcto
  // Rotación de media lista: ningún paso queda en su sitio y no es simplemente el orden inverso
  const barajar = (n) => [...Array(n).keys()].map((i) => (i + Math.ceil(n / 2)) % n);

  const marco = (k, P, cuerpo) => `<div class="sin-corte rounded-xl border border-linea bg-white p-5" data-pieza="${k}">
    <p class="text-[13px] font-semibold text-accion">${ETIQUETA[P.tipo]}</p>
    <p class="mt-1 text-[16px] font-medium leading-relaxed text-navy">${P.p}</p>${cuerpo}
    <div class="respuesta mt-4 hidden space-y-2 text-[15px] leading-relaxed" aria-live="polite"></div></div>`;
  const boton = (txt, attr) => `<button ${attr} class="mt-4 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy2 disabled:opacity-40">${txt}</button>`;

  // ---------- Pintar ----------
  function pintar(P, k, imprimir = false) {
    registro[k] = P;
    if (imprimir) return resuelta(P);
    if (P.tipo === 'elegir') {
      const previa = P.diferida ? guardado.leer(k) : null;
      return marco(k, P, `<div class="mt-3 space-y-2">${P.o.map(([t], j) => `<button data-op="${j}" class="opcion block w-full rounded-lg border ${previa === String(j) ? 'border-2 border-navy' : 'border-linea'} px-4 py-2.5 text-left text-[15px] hover:border-navy">${t}</button>`).join('')}</div>
        ${previa != null ? '<p class="mt-3 text-sm text-tenue">Ya respondiste: tu elección está marcada. La comentamos en el cierre de la lección.</p>' : ''}`);
    }
    if (P.tipo === 'clasificar') return marco(k, P, `<p class="mt-1 text-sm text-tenue">Elige una opción en cada fila y después comprueba.</p>
      <ol class="mt-3 space-y-3">${P.items.map(([t], i) => `<li class="item rounded-lg border border-linea p-3" data-item="${i}">
        <p class="text-[15px] text-tinta">${t}</p>
        <div class="mt-2 flex flex-wrap gap-1.5">${P.cajas.map((c, j) => `<button data-caja="${j}" aria-pressed="false" class="rounded-full border border-linea px-3 py-1 text-[13px] text-tenue hover:border-navy hover:text-navy">${c}</button>`).join('')}</div>
        <p class="porque mt-2 hidden text-sm leading-relaxed"></p></li>`).join('')}</ol>
      ${boton('Comprobar', 'data-comprobar disabled')}`);
    if (P.tipo === 'ordenar') {
      const orden = barajar(P.pasos.length);
      return marco(k, P, `<ol class="lista mt-3 space-y-2">${orden.map((i) => filaOrden(P.pasos[i][0], i)).join('')}</ol>${boton('Comprobar el orden', 'data-comprobar')}`);
    }
    if (P.tipo === 'detectar') return marco(k, P, `<p class="mt-1 text-sm text-tenue">Pulsa la línea que falla.</p>
      <div class="mt-3 overflow-hidden rounded-lg border border-linea bg-suave">${P.lineas.map((l, i) => `<button data-linea="${i}" class="linea block w-full border-b border-linea px-4 py-2 text-left font-mono text-[13px] leading-relaxed text-tinta last:border-b-0 hover:bg-white">${esc(l) || '&nbsp;'}</button>`).join('')}</div>`);
    if (P.tipo === 'escenario') return marco(k, P, `${datosEsc(P)}<p class="mt-4 text-sm font-semibold text-navy">¿Qué decides?</p>
      <div class="mt-2 space-y-2">${P.o.map(([t], j) => `<button data-op="${j}" class="opcion block w-full rounded-lg border border-linea px-4 py-2.5 text-left text-[15px] hover:border-navy">${t}</button>`).join('')}</div>`);
    if (P.tipo === 'auditar') return marco(k, P, `<p class="mt-1 text-sm text-tenue">Hay ${P.fallos.length} fallos. Marca las líneas que cambiarías y después comprueba.</p>
      <div class="mt-3 overflow-hidden rounded-lg border border-linea bg-suave">${P.lineas.map((l, i) => `<button data-marca="${i}" aria-pressed="false" class="linea block w-full border-b border-linea px-4 py-2 text-left font-mono text-[13px] leading-relaxed text-tinta last:border-b-0 hover:bg-white">${esc(l) || '&nbsp;'}</button>`).join('')}</div>
      ${boton('Comprobar', 'data-comprobar')}`);
    if (P.tipo === 'mejorar') {
      const borrador = guardado.leer(k) || '';
      return marco(k, P, `<div class="mt-3 rounded-lg bg-suave px-4 py-3"><p class="text-xs font-semibold text-tenue">El original</p><p class="copiable mt-1 font-mono text-[13px] text-tinta">${esc(P.original)}</p></div>
        <label class="mt-3 block text-sm font-semibold text-navy" for="t-${k}">Tu versión</label>
        <textarea id="t-${k}" data-borrador rows="6" class="mt-1 w-full rounded-lg border border-linea bg-white p-3 font-mono text-[13px] leading-relaxed text-tinta focus:border-navy" placeholder="Escríbela antes de mirar la del experto. Se guarda en este navegador.">${esc(borrador)}</textarea>
        ${boton('Comparar con la versión del experto', 'data-revelar')}`);
    }
    return '';
  }
  // Ficha de datos de un escenario: las variables que pesan en la decisión
  const datosEsc = (P) => `<dl class="mt-3 grid gap-x-6 gap-y-2 rounded-lg bg-suave px-4 py-3 text-[14.5px] sm:grid-cols-[11rem_1fr]">${P.datos.map(([k, v]) => `<dt class="font-semibold text-navy">${k}</dt><dd class="text-tinta">${v}</dd>`).join('')}</dl>`;
  const explicaFallos = (P) => `<ol class="list-decimal space-y-2 pl-5">${P.fallos.map(([i, por, arr]) => `<li><span class="font-mono text-[13px] text-navy">${esc(P.lineas[i])}</span><br><span class="text-tinta">${por}</span> <span class="font-semibold text-ok">Arreglo:</span> ${arr}</li>`).join('')}</ol>`;
  const filaOrden = (t, i) => `<li class="fila flex items-center gap-3 rounded-lg border border-linea bg-white px-3 py-2" data-paso="${i}">
    <span class="flex flex-col"><button data-mover="-1" class="px-1 text-tenue hover:text-navy" aria-label="Subir">▲</button><button data-mover="1" class="px-1 text-tenue hover:text-navy" aria-label="Bajar">▼</button></span>
    <span class="flex-1 text-[15px]">${t}</span><span class="marca text-sm font-semibold"></span></li>`;

  // Versión para el PDF: la pregunta con su solución explicada
  function resuelta(P) {
    const cab = `<p class="text-[13px] font-semibold text-accion">${ETIQUETA[P.tipo]}</p><p class="mt-1 font-medium text-navy">${P.p}</p>`;
    let c = '';
    if (P.tipo === 'elegir') c = `<ul class="mt-2 space-y-1.5 text-[15px]">${P.o.map(([t, ok, por]) => `<li><span class="font-semibold ${ok ? 'text-ok' : 'text-tenue'}">${ok ? '✓' : '·'}</span> ${t}${por ? ` <span class="text-tenue">— ${por}</span>` : ''}</li>`).join('')}</ul>`;
    if (P.tipo === 'clasificar') c = `<ul class="mt-2 space-y-1.5 text-[15px]">${P.items.map(([t, j, por]) => `<li>${t} → <span class="font-semibold text-navy">${P.cajas[j]}</span>${por ? ` <span class="text-tenue">· ${por}</span>` : ''}</li>`).join('')}</ul>`;
    if (P.tipo === 'ordenar') c = `<ol class="mt-2 list-decimal space-y-1.5 pl-5 text-[15px]">${P.pasos.map(([t, por]) => `<li>${t}${por ? ` <span class="text-tenue">— ${por}</span>` : ''}</li>`).join('')}</ol>`;
    if (P.tipo === 'detectar') c = `<pre class="copiable mt-2 rounded-lg bg-suave px-4 py-3 font-mono text-[13px]">${P.lineas.map((l, i) => i === P.fallo ? `<span class="font-semibold ${ROJO}">${esc(l)}   ← falla</span>` : esc(l)).join('\n')}</pre><p class="mt-2 text-[15px]">${P.porque} <span class="font-semibold text-ok">Arreglo:</span> ${P.arreglo}</p>`;
    if (P.tipo === 'escenario') c = `${datosEsc(P)}<ul class="mt-2 space-y-1.5 text-[15px]">${P.o.map(([t, ok, por]) => `<li><span class="font-semibold ${ok ? 'text-ok' : 'text-tenue'}">${ok ? '✓' : '·'}</span> ${t}${por ? ` <span class="text-tenue">— ${por}</span>` : ''}</li>`).join('')}</ul>${P.experto ? `<p class="mt-2 text-[15px]"><span class="font-semibold text-navy">Cómo lo razona un experto:</span> ${P.experto}</p>` : ''}`;
    if (P.tipo === 'auditar') c = `<pre class="copiable mt-2 whitespace-pre-wrap rounded-lg bg-suave px-4 py-3 font-mono text-[13px]">${P.lineas.map((l, i) => P.fallos.some(([j]) => j === i) ? `<span class="font-semibold ${ROJO}">${esc(l)}   ← falla</span>` : esc(l)).join('\n')}</pre><div class="mt-2 text-[15px]">${explicaFallos(P)}</div>`;
    if (P.tipo === 'mejorar') c = `<p class="copiable mt-2 font-mono text-[13px] text-tenue">${esc(P.original)}</p><p class="mt-2 text-sm font-semibold text-ok">Versión del experto</p><pre class="copiable mt-1 rounded-lg bg-suave px-4 py-3 font-mono text-[13px]">${esc(P.modelo)}</pre><ul class="mt-2 list-disc space-y-1 pl-5 text-[15px] text-tenue">${P.mira.map((m) => `<li>${m}</li>`).join('')}</ul>`;
    return `<div class="sin-corte rounded-lg border border-linea p-4">${cab}${c}</div>`;
  }

  // ---------- Corregir (delegación de eventos sobre la raíz de la lección) ----------
  function activar(raiz) {
    if (raiz._interactivos) return; raiz._interactivos = true;   // la raíz se reutiliza: escuchar una sola vez
    raiz.addEventListener('input', (e) => { const t = e.target.closest('[data-borrador]'); if (t) guardado.escribir(t.closest('[data-pieza]').dataset.pieza, t.value); });
    raiz.addEventListener('click', (e) => {
      const caja = e.target.closest('[data-pieza]'); if (!caja) return;
      const k = caja.dataset.pieza; const P = registro[k]; if (!P) return;
      const res = caja.querySelector('.respuesta');
      const mostrar = (html) => { res.innerHTML = html; res.classList.remove('hidden'); };
      const avisar = (ok) => caja.dispatchEvent(new CustomEvent('pieza-corregida', { bubbles: true, detail: { k, ok } }));

      // Elegir: se marca la elegida y se explica CADA opción (también por qué las otras no)
      const op = e.target.closest('[data-op]');
      if (op && (P.tipo === 'elegir' || P.tipo === 'escenario')) {
        const j = +op.dataset.op;
        caja.querySelectorAll('[data-op]').forEach((b) => { b.classList.remove('border-2', 'border-navy'); b.classList.add('border-linea'); });
        op.classList.remove('border-linea'); op.classList.add('border-2', 'border-navy');
        if (P.diferida) { guardado.escribir(k, String(j)); mostrar('<p class="text-tenue">Anotado. No hay nota: al final de la lección volverás a esta pregunta para ver si cambiarías tu respuesta.</p>'); return; }
        caja.querySelectorAll('[data-op]').forEach((b) => (b.disabled = true));
        P.o.forEach(([, ok], i) => { if (ok) caja.querySelector(`[data-op="${i}"]`).classList.add('border-2', 'border-ok'); });
        const bien = P.o[j][1]; avisar(bien);
        mostrar(`<p class="font-semibold ${bien ? 'text-ok' : ROJO}">${bien ? 'Correcto.' : 'No es la mejor opción.'}</p>
          <ul class="space-y-1.5">${P.o.map(([t, ok, por]) => `<li class="flex gap-2"><span class="shrink-0 font-semibold ${ok ? 'text-ok' : 'text-tenue'}">${ok ? '✓' : '✗'}</span><span><span class="font-medium text-navy">${t}.</span> <span class="text-tenue">${por || ''}</span></span></li>`).join('')}</ul>
          ${P.experto ? `<p class="rounded-lg bg-suave px-4 py-3"><span class="font-semibold text-navy">Cómo lo razona un experto:</span> ${P.experto}</p>` : ''}`);
        return;
      }
      // Clasificar: elegir caja por encargo y comprobar todos a la vez
      const cj = e.target.closest('[data-caja]');
      if (cj) {
        const li = cj.closest('[data-item]');
        li.querySelectorAll('[data-caja]').forEach((b) => { const si = b === cj; b.setAttribute('aria-pressed', si); b.classList.toggle('bg-navy', si); b.classList.toggle('text-white', si); b.classList.toggle('border-navy', si); b.classList.toggle('text-tenue', !si); });
        caja.querySelector('[data-comprobar]').disabled = [...caja.querySelectorAll('[data-item]')].some((x) => !x.querySelector('[aria-pressed="true"]'));
        return;
      }
      // Auditar: marcar o desmarcar una línea sospechosa
      const mc = e.target.closest('[data-marca]');
      if (mc && P.tipo === 'auditar' && !mc.disabled) {
        const si = mc.getAttribute('aria-pressed') !== 'true'; mc.setAttribute('aria-pressed', si);
        mc.classList.toggle('bg-white', si); mc.classList.toggle('border-l-4', si); mc.classList.toggle('border-l-navy', si); mc.classList.toggle('font-semibold', si);
        return;
      }
      // Ordenar: subir o bajar un paso
      const mv = e.target.closest('[data-mover]');
      if (mv) {
        const fila = mv.closest('.fila'); const otra = +mv.dataset.mover < 0 ? fila.previousElementSibling : fila.nextElementSibling;
        if (otra) { if (+mv.dataset.mover < 0) otra.before(fila); else otra.after(fila); mv.focus(); }
        caja.querySelectorAll('.marca').forEach((m) => (m.textContent = '')); res.classList.add('hidden');
        return;
      }
      if (e.target.closest('[data-comprobar]')) {
        if (P.tipo === 'clasificar') {
          let bien = 0;
          caja.querySelectorAll('[data-item]').forEach((li) => {
            const i = +li.dataset.item; const elegida = +li.querySelector('[aria-pressed="true"]').dataset.caja; const [, j, por] = P.items[i]; const ok = elegida === j;
            if (ok) bien++;
            li.classList.remove('border-linea'); li.classList.add('border-2', ok ? 'border-ok' : 'border-[#B91C1C]');
            const p = li.querySelector('.porque'); p.classList.remove('hidden');
            p.innerHTML = `<span class="font-semibold ${ok ? 'text-ok' : ROJO}">${ok ? 'Bien.' : `Mejor: ${P.cajas[j]}.`}</span> <span class="text-tenue">${por || ''}</span>`;
          });
          mostrar(`<p class="font-semibold ${bien === P.items.length ? 'text-ok' : 'text-navy'}">${bien} de ${P.items.length} bien clasificados.</p>`); avisar(bien === P.items.length);
        }
        if (P.tipo === 'auditar') {
          const malas = new Set(P.fallos.map(([i]) => i)); let vistos = 0; let falsos = 0;
          caja.querySelectorAll('[data-marca]').forEach((b) => {
            const i = +b.dataset.marca; const marcada = b.getAttribute('aria-pressed') === 'true'; b.disabled = true;
            b.classList.remove('border-l-navy');
            if (malas.has(i)) { if (marcada) vistos++; b.classList.add('border-l-4', marcada ? 'border-l-[#1E7A4C]' : 'border-l-[#B91C1C]', 'bg-white'); }
            else if (marcada) { falsos++; b.classList.add('line-through'); }
          });
          caja.querySelector('[data-comprobar]').disabled = true; avisar(vistos === malas.size && !falsos);
          mostrar(`<p class="font-semibold ${vistos === malas.size && !falsos ? 'text-ok' : 'text-navy'}">Has encontrado ${vistos} de ${malas.size} fallos${falsos ? ` y marcado ${falsos} ${falsos === 1 ? 'línea que estaba bien' : 'líneas que estaban bien'}` : ''}.</p>
            <p class="text-tenue">Borde verde: encontrado. Borde rojo: se te escapó. Tachado: estaba bien.</p>${explicaFallos(P)}`);
        }
        if (P.tipo === 'ordenar') {
          const filas = [...caja.querySelectorAll('.fila')]; let bien = 0; setTimeout(() => avisar(bien === filas.length));
          filas.forEach((f, pos) => { const ok = +f.dataset.paso === pos; if (ok) bien++; const m = f.querySelector('.marca'); m.textContent = ok ? '✓' : '✗'; m.className = `marca text-sm font-semibold ${ok ? 'text-ok' : ROJO}`; });
          mostrar(bien === filas.length
            ? `<p class="font-semibold text-ok">Orden correcto.</p><ol class="list-decimal space-y-1 pl-5 text-tenue">${P.pasos.map(([t, por]) => `<li><span class="font-medium text-navy">${t}:</span> ${por || ''}</li>`).join('')}</ol>`
            : `<p class="font-semibold ${ROJO}">${bien} de ${filas.length} en su sitio.</p><p class="text-tenue">Pista: ¿qué necesita saber cada paso que solo puede darle el anterior?</p>`);
        }
        return;
      }
      // Detectar: pulsar la línea que falla
      const ln = e.target.closest('[data-linea]');
      if (ln && P.tipo === 'detectar') {
        const i = +ln.dataset.linea; const ok = i === P.fallo; avisar(ok);
        caja.querySelectorAll('[data-linea]').forEach((b) => (b.disabled = true));
        caja.querySelector(`[data-linea="${P.fallo}"]`).classList.add('bg-white', 'font-semibold', 'border-l-4', 'border-l-[#B91C1C]');
        if (!ok) ln.classList.add('line-through');
        mostrar(`<p class="font-semibold ${ok ? 'text-ok' : ROJO}">${ok ? 'Esa es.' : 'No es esa: la que falla está marcada.'}</p><p>${P.porque}</p><p><span class="font-semibold text-ok">Arreglo:</span> ${P.arreglo}</p>`);
        return;
      }
      // Mejorar: comparar el borrador propio con la versión del experto
      if (e.target.closest('[data-revelar]')) {
        avisar(true); // «Mejorar» es de autoevaluación: comparar con el experto cuenta como respondida (desbloquea «Continuar»)
        mostrar(`<p class="text-sm font-semibold text-ok">Versión del experto</p><pre class="copiable rounded-lg bg-suave px-4 py-3 font-mono text-[13px] leading-relaxed text-tinta">${esc(P.modelo)}</pre>
          <p class="pt-1 font-semibold text-navy">Comprueba si tu versión…</p><ul class="space-y-1.5">${P.mira.map((m, i) => `<li><label class="flex cursor-pointer gap-3"><input type="checkbox" class="mt-1 h-4 w-4 shrink-0 accent-[#1E7A4C]" aria-label="Criterio ${i + 1}"><span>${m}</span></label></li>`).join('')}</ul>`);
      }
    });
  }

  // Respuesta diferida guardada (para el cierre de la lección)
  const previa = (k) => guardado.leer(k);
  return { pintar, activar, previa };
})();
