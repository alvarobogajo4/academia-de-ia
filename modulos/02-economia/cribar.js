// Pilar 02, lección "Cribar con código, IA solo donde aporta" (formato v2)
// Precios: js/datos/modelos.js · Batch API −50 % (referencia oficial de la API). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const EMBUDO = [
    { id: 'vacios', donde: '1 · Quitar vacíos', ruta: 'Python: comentario vacío o solo espacios', quien: 'Gratis y exacto.', cuando: 'En las encuestas reales suele haber muchos.' },
    { id: 'dup', donde: '2 · Agrupar repetidos', ruta: 'Python: “nada”, “todo bien”, “sin comentarios”', quien: 'Se cuentan una vez, no se analizan 200 veces.', cuando: 'Se informa la cifra, no hace falta IA.' },
    { id: 'cortos', donde: '3 · Separar los muy cortos', ruta: 'Python: menos de 4 palabras', quien: 'Pocas veces aportan un tema claro.', cuando: 'Revisa una muestra antes de descartarlos: verificar el filtro es parte del trabajo.' },
    { id: 'alerta', donde: '4 · Alertas a una persona', ruta: 'Python: palabras como “acoso” o “discriminación”', quien: 'No van a la IA: van a quien corresponda según el protocolo de la empresa.', cuando: 'Lo sensible lo decide una persona, no un modelo.' },
    { id: 'ia', donde: '5 · IA para el resto', ruta: 'Haiku, en lotes, con salida estructurada', quien: 'Solo lo que necesita comprensión: temas, matices, ironía.', cuando: 'Aquí la IA aporta lo que Python no puede.' },
  ];

  window.LECCIONES['economia/cribar'] = {
    html: () => `
      ${encargo({
        cita: 'Mándale los 3.000 comentarios a Claude y que nos diga qué pasa.',
        quien: 'La petición más habitual, y la más cara.',
        texto: 'Un tercio de los comentarios de una encuesta suelen estar vacíos, repetidos o ser demasiado cortos para decir nada. Y contarlos, agruparlos o calcular porcentajes es trabajo de Python: exacto y gratis. La arquitectura correcta es un embudo: el código hace todo lo que puede, y la IA solo lo que necesita comprensión.',
      })}

      <section class="space-y-4">
        ${apartado('El embudo del análisis de comentarios')}
        ${dondeVa(EMBUDO, ['alerta', 'ia'], '<span class="text-white">Regla de oro del analista:</span> las cifras (conteos, porcentajes, KPI) siempre con código. La IA puede redactar sobre las cifras, nunca calcularlas: el código es exacto y repetible; un modelo, no.')}
      </section>

      <section class="space-y-4">
        ${apartado('Calcula lo que ahorra el embudo')}
        <div class="grid rounded-lg border border-borde bg-panel lg:grid-cols-[19rem_minmax(0,1fr)]">
          <div class="min-w-0 space-y-3 p-5 text-sm">
            ${[
              ['n', 'Comentarios totales', 3000, 1],
              ['vac', '% vacíos', 20, 1],
              ['dup', '% repetidos (“nada”, “todo bien”…)', 10, 1],
              ['cor', '% muy cortos', 8, 1],
            ].map(([id, t, v]) => `<label class="block"><span class="text-tenue">${t}</span>
              <input id="cb-${id}" type="number" value="${v}" min="0" max="${id === 'n' ? 100000 : 100}" class="mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-1.5 tabular-nums text-white outline-none focus:border-senal"></label>`).join('')}
            <label class="block"><span class="text-tenue">Modelo para el análisis</span>
              <select id="cb-modelo" class="mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-1.5 text-white outline-none focus:border-senal">${MODELOS.map(m => `<option value="${m.id}" ${m.id === 'opus' ? 'selected' : ''}>${m.nombre}</option>`).join('')}</select></label>
            <label class="flex items-center gap-2"><input id="cb-batch" type="checkbox" class="accent-[#C2410C]"> <span>Batch API (−50 %)</span></label>
          </div>
          <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
            <ul id="cb-embudo" class="space-y-2"></ul>
            <div id="cb-res" class="mt-5 grid grid-cols-2 gap-4 border-t border-borde pt-4 text-sm"></div>
          </div>
        </div>
        <p class="text-xs text-tenue">Supuestos: 55 tokens por comentario, 60 de respuesta, lotes de 50 con 600 tokens de instrucciones. Precios oficiales a ${MODELOS_FECHA}. Cambia el modelo y activa Batch: el ahorro se multiplica.</p>
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿Python o IA?')}
        ${decide({
          id: 'cribar',
          titulo: 'Siete tareas del análisis de la encuesta',
          opciones: { python: 'Python', ia: 'IA', persona: 'Una persona' },
          casos: [
            { s: 'Contar cuántos comentarios hay por departamento.', ok: 'python', por: 'Un conteo: exacto, instantáneo y gratis con código.' },
            { s: 'Detectar los comentarios repetidos.', ok: 'python', por: 'Comparar textos normalizados es trabajo de código.' },
            { s: 'Decir qué preocupa en los comentarios de Logística.', ok: 'ia', por: 'Requiere comprender lenguaje y agrupar ideas: aquí la IA aporta.' },
            { s: 'Calcular el porcentaje de comentarios por tema, tras clasificarlos.', ok: 'python', por: 'La IA clasifica; el porcentaje lo calcula el código sobre esa clasificación.' },
            { s: 'Entender un comentario irónico: “genial, otra reorganización más”.', ok: 'ia', por: 'La ironía es justo lo que una búsqueda de palabras no capta.' },
            { s: 'Decidir qué hacer con un comentario que menciona acoso.', ok: 'persona', por: 'Python lo detecta y lo aparta; la decisión sigue el protocolo de la empresa y la toma una persona.' },
            { s: 'Redactar las tres conclusiones para el comité a partir de la tabla de temas.', ok: 'ia', por: 'Redactar sobre cifras ya calculadas es buen uso de la IA. Revisa siempre el texto antes de enviarlo.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Construimos el embudo del Copiloto',
        tiempo: '35 min',
        donde: 'En people-analytics, con Claude Code. Datos ficticios.',
        pasos: [
          { t: 'Escribe el script del embudo', copiar: 'Escribe src/cribar_comentarios.py que lea datos/ficticios/comentarios_clima.csv y separe: vacíos, repetidos (normalizando mayúsculas, tildes y espacios), muy cortos (menos de 4 palabras) y alertas (que contengan palabras como acoso o discriminación). Guarda los que pasan a la IA en datos/procesados/comentarios_para_ia.csv, las alertas en datos/procesados/alertas.csv, y enséñame cuántos hay en cada grupo. No leas el CSV en el chat.', espera: 'Cinco cifras: vacíos, repetidos, cortos, alertas y los que pasan a la IA.' },
          { t: 'Verifica el filtro antes de fiarte', copiar: 'Enséñame 10 comentarios al azar de los descartados por cortos y 10 de los que pasan a la IA.', espera: 'Revisa tú: ¿algún corto decía algo importante (“me voy”)? Si es así, ajusta la regla. Un filtro sin revisar es un riesgo.' },
          { t: 'Prepara la clasificación por API (aunque aún no la ejecutes)', detalle: 'Esta es la pieza que el Copiloto ejecutará cada mes. Si no tienes clave de API, la dejas escrita y la pruebas cuando la tengas.', copiar: 'Escribe src/clasificar.py que use el SDK oficial de Anthropic para Python con el modelo claude-haiku-5-5, envíe los comentarios de datos/procesados/comentarios_para_ia.csv en lotes de 50 y pida, con salida estructurada en JSON, el tema de cada uno (salario, carga de trabajo, teletrabajo, liderazgo, formación, carrera, otro). Que guarde salidas/temas.csv con id_respuesta y tema. Añade una opción para procesar solo los primeros 100, para probar.', espera: 'Un script listo. Si tienes clave: ejecútalo con la opción de 100 y revisa el resultado.' },
          { t: 'Calcula los porcentajes con código, no con IA', copiar: 'Escribe en src/informe.py una función que, a partir de salidas/temas.csv, calcule el porcentaje de comentarios por tema y por departamento, ocultando los grupos de menos de 5 respuestas.', espera: 'Una tabla de porcentajes calculada por código y que respeta tu regla de privacidad.' },
          { t: 'Anota el ahorro en el presupuesto', copiar: 'Añade a docs/presupuesto.md una sección “Cribado” con: comentarios totales, los que pasan a la IA, el porcentaje ahorrado y el coste con y sin embudo que te dicto: [pega las cifras de la calculadora].', espera: 'El presupuesto muestra cuánto ahorra la arquitectura. Es el dato que más convence a dirección.' },
        ],
      })}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Batch API:</span> el análisis mensual no corre prisa. Enviado por lotes asíncronos, cuesta un 50 % menos, y el descuento se suma al de la caché.</p>
        <p><span class="text-white">Caché de instrucciones:</span> si las instrucciones fijas son largas y se repiten en cada lote, la caché de prompts abarata su relectura. Lo verás al automatizar con la API.</p>
        <p><span class="text-white">Auditoría:</span> como las cifras salen del código, el mismo análisis repetido da el mismo resultado. Con datos de personas, eso no es opcional.</p>
      `)}

      ${hazloAhora({
        minutos: 15,
        texto: 'Coge la exportación de comentarios de tu última encuesta real (sin pasársela a nadie) y, en Excel, cuenta tú los vacíos y los repetidos más típicos. ¿Qué porcentaje del total son? Ese es el ahorro real del embudo en tu empresa.',
        entregable: 'tu porcentaje real de cribado: el argumento más potente del presupuesto.',
      })}

      ${versionCliente('El embudo es lo que hace rentable el servicio: el coste en IA de analizar una encuesta queda en céntimos o pocos euros, y lo que cobras es el método, la fiabilidad y la privacidad. Además, puedes prometer cifras exactas y repetibles.')}

      ${piezaInsignia('El Copiloto tiene su embudo: cribado con Python, alertas a una persona, clasificación por API preparada y porcentajes calculados por código.')}

      ${repaso([
        { p: '¿Por qué los porcentajes por tema se calculan con código y no los pide a la IA?', r: 'Porque el código es exacto y repetible; un modelo puede equivocarse en un conteo y dar cifras distintas cada vez.' },
        { p: '¿Qué se hace con un comentario que menciona acoso?', r: 'Python lo detecta y lo aparta; no se analiza con IA. Lo gestiona una persona según el protocolo de la empresa.' },
        { p: '¿Por qué hay que revisar una muestra de lo descartado?', r: 'Porque un filtro puede tirar información valiosa (un “me voy” muy corto). Verificar el filtro es parte del trabajo.' },
        { p: '¿Cuánto descuenta la Batch API y cuándo usarla?', r: 'Un 50 %, para trabajos que no necesitan respuesta inmediata, como el análisis mensual.' },
      ])}

      ${fuente(`precios y Batch API: referencia oficial de la API de Claude (${MODELOS_FECHA}). Ver docs/fuentes.md.`)}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const v = (id) => Math.max(0, parseFloat($('#cb-' + id).value) || 0);
      const usd = (n) => '$' + n.toFixed(2).replace('.', ',');
      const costeDe = (n, m, f) => {
        const peticiones = Math.ceil(n / 50);
        return ((n * 55 + peticiones * 600) / 1e6 * m.entrada + n * 60 / 1e6 * m.salida) * f;
      };
      const calcular = () => {
        const n = Math.round(v('n'));
        const quitar = (p, base) => Math.round(base * Math.min(100, p) / 100);
        const vac = quitar(v('vac'), n), dup = quitar(v('dup'), n), cor = quitar(v('cor'), n);
        const ia = Math.max(0, n - vac - dup - cor);
        const m = MODELOS.find(x => x.id === $('#cb-modelo').value);
        const f = $('#cb-batch').checked ? DESCUENTO_BATCH : 1;
        const filas = [['Comentarios', n], ['− vacíos', vac], ['− repetidos', dup], ['− muy cortos', cor], ['= a la IA', ia]];
        $('#cb-embudo').innerHTML = filas.map(([t, x], i) => `<li class="grid grid-cols-[7rem_minmax(0,1fr)_4rem] items-center gap-3 text-sm">
          <span class="${i === 4 ? 'font-medium text-senal' : 'text-tinta'}">${t}</span>
          <span class="h-2.5 bg-borde"><span class="block h-2.5 ${i === 4 ? 'bg-senal' : i === 0 ? 'bg-tenue' : 'bg-tenue/40'}" style="width:${n ? x / n * 100 : 0}%"></span></span>
          <span class="text-right tabular-nums text-white">${x.toLocaleString('es-ES')}</span></li>`).join('');
        const sin = costeDe(n, m, 1), con = costeDe(ia, m, f);
        $('#cb-res').innerHTML = [
          ['Todo con IA, sin embudo', usd(sin), 'text-white'],
          [`Con embudo${f < 1 ? ' + Batch' : ''}`, usd(con), 'text-senal'],
          ['Ahorro por análisis', usd(sin - con), 'text-ok'],
          ['Ahorro', sin ? Math.round((1 - con / sin) * 100) + ' %' : '0 %', 'text-ok'],
        ].map(([t, x, c]) => `<div><p class="text-tenue">${t}</p><p class="mt-0.5 font-display text-2xl font-semibold tabular-nums ${c}">${x}</p></div>`).join('');
      };
      raiz.querySelectorAll('[id^="cb-"]').forEach(el => (el.oninput = calcular));
      calcular();
    },
  };
})();
