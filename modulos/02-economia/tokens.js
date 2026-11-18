// Pilar 02, lección "Qué es un token y cuánto cuesta tu análisis" (formato v2)
// Caso: 3.000 comentarios de la encuesta de clima → pieza 2 del proyecto insignia (el presupuesto).
// Precios: js/datos/modelos.js · Conteo de tokens: endpoint oficial count_tokens (ver docs/fuentes.md)

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const DONDE = [
    { id: 'instr', donde: 'Entrada · instrucciones', ruta: 'CLAUDE.md, prompt del sistema, tu petición', quien: 'Se envían en cada petición.', cuando: 'Si repites 600 tokens de instrucciones en 3.000 peticiones, pagas 1,8 millones de tokens solo por decir lo mismo.' },
    { id: 'datos', donde: 'Entrada · los datos', ruta: 'los comentarios, el Excel, un PDF', quien: 'Lo que Claude tiene que leer.', cuando: 'Suele ser la parte más grande. La lección de cribar enseña a reducirla.' },
    { id: 'historial', donde: 'Entrada · el historial', ruta: 'la conversación hasta ahora', quien: 'Cada mensaje nuevo reenvía todo lo anterior.', cuando: 'Por eso una conversación larga encarece cada mensaje siguiente.' },
    { id: 'salida', donde: 'Salida · la respuesta', ruta: 'el texto que escribe Claude', quien: 'Lo que Claude genera, incluido su razonamiento.', cuando: 'Cada token de salida cuesta unas cinco veces más que uno de entrada.' },
  ];

  const CODIGO_COUNT = `from anthropic import Anthropic

client = Anthropic()  # usa la clave de API configurada en tu equipo
texto = open("datos/ficticios/comentarios_clima.csv", encoding="utf-8").read()
r = client.messages.count_tokens(
    model="claude-haiku-5-5",
    messages=[{"role": "user", "content": texto}],
)
print("Tokens:", r.input_tokens)`;

  window.LECCIONES['economia/tokens'] = {
    html: ({ pilar }) => `
      ${encargo(pilar.encargo)}

      <section class="space-y-4">
        ${apartado('Un token es la unidad con la que Claude lee, escribe y cobra')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Claude no lee palabras sino <span class="text-white">tokens</span>: trozos de texto. Una palabra corta puede ser un token; una larga, varios. En español suele haber más tokens que palabras, y la única cifra fiable es la que se mide (lo harás hoy). Se paga por millón de tokens, y <span class="text-white">la salida cuesta más que la entrada</span>.</p>
        ${dondeVa(DONDE, ['instr', 'salida'], '<span class="text-white">Si trabajas con Claude Code o Claude.ai en el plan de tu empresa,</span> no verás euros sino límites de uso, pero los tokens son los mismos: lo que aprendes aquí decide cuánto puedes hacer antes de llegar al límite. El coste en dinero aparece cuando automatizas con la API, como hará el Copiloto cada mes.')}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿qué encarece y qué no?')}
        ${decide({
          id: 'tokens',
          titulo: 'Seis cambios en tu análisis',
          opciones: { entrada: 'Sube la entrada', salida: 'Sube la salida', nada: 'No cambia el coste' },
          casos: [
            { s: 'Añades 20 líneas a tu CLAUDE.md.', ok: 'entrada', por: 'CLAUDE.md se envía en cada sesión y a cada agente: 20 líneas se pagan muchas veces.' },
            { s: 'Pides un informe de tres páginas en vez de una.', ok: 'salida', por: 'Más texto generado = más tokens de salida, los más caros.' },
            { s: 'Cambias el nombre de la carpeta salidas/ por informes/.', ok: 'nada', por: 'Los nombres de carpeta no se envían a Claude salvo que los lea.' },
            { s: 'Sigues en la misma conversación tras 40 mensajes.', ok: 'entrada', por: 'Cada mensaje nuevo reenvía el historial completo como entrada.' },
            { s: 'Le pegas el Excel completo de plantilla de cinco años.', ok: 'entrada', por: 'Todo lo que pegas o lee es entrada. La lección de contexto enseña la alternativa: que Python lo resuma.' },
            { s: 'Le pides que razone con más profundidad antes de responder.', ok: 'salida', por: 'El razonamiento también se genera y se paga, aunque no lo veas entero.' },
          ],
        })}
      </section>

      <section class="space-y-4">
        ${apartado('Calcula el coste de tu análisis')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Cifras de partida: las de la encuesta de 3.000 comentarios. Cuando midas tus datos ficticios (más abajo), cámbialas por las tuyas. Precios oficiales a ${MODELOS_FECHA}.</p>
        <div class="grid gap-0 rounded-lg border border-borde bg-panel lg:grid-cols-[19rem_minmax(0,1fr)]">
          <div class="min-w-0 space-y-3 p-5 text-sm">
            ${[
              ['n', 'Comentarios', 3000, 1, 100000],
              ['pal', 'Palabras por comentario (media)', 35, 1, 500],
              ['tpp', 'Tokens por palabra (supuesto; mídelo)', 1.5, 0.5, 4, 0.1],
              ['instr', 'Tokens de instrucciones por petición', 600, 0, 20000],
              ['lote', 'Comentarios por petición', 1, 1, 500],
              ['sal', 'Tokens de respuesta por comentario', 60, 1, 5000],
            ].map(([id, t, v, min, max, step = 1]) => `<label class="block"><span class="text-tenue">${t}</span>
              <input id="tk-${id}" type="number" value="${v}" min="${min}" max="${max}" step="${step}" class="mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-1.5 tabular-nums text-white outline-none focus:border-senal"></label>`).join('')}
            <label class="block"><span class="text-tenue">Modelo</span>
              <select id="tk-modelo" class="mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-1.5 text-white outline-none focus:border-senal">${MODELOS.map(m => `<option value="${m.id}" ${m.id === 'sonnet' ? 'selected' : ''}>${m.nombre} · $${m.entrada} / $${m.salida}</option>`).join('')}</select></label>
            <label class="flex items-center gap-2"><input id="tk-batch" type="checkbox" class="accent-[#C2410C]"> <span>Batch API (−50 %, sin prisa)</span></label>
          </div>
          <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
            <dl id="tk-res" class="grid grid-cols-2 gap-4 text-sm"></dl>
            <p id="tk-nota" class="mt-4 text-sm leading-relaxed text-tinta/90" aria-live="polite"></p>
          </div>
        </div>
        ${caja('Lo que suele sorprender', `
          <p><span class="text-white">Las instrucciones repetidas pesan.</span> Con 1 comentario por petición, las instrucciones se pagan 3.000 veces. Prueba a poner 50 comentarios por petición y mira cómo baja la entrada.</p>
          <p><span class="text-white">El modelo multiplica todo.</span> Cambia entre Haiku y Opus: el mismo trabajo puede costar 40 veces más. Elegir modelo es la decisión de coste más grande (lección 3).</p>
        `)}
      </section>

      ${construimos({
        titulo: 'Medimos tus datos y estimamos el coste real',
        tiempo: '25 min',
        donde: 'En tu proyecto people-analytics, con Claude Code. Comentarios ficticios.',
        pasos: [
          { t: 'Genera los comentarios ficticios de la encuesta', copiar: 'Crea datos/ficticios/comentarios_clima.csv con 3.000 respuestas inventadas de una encuesta de clima laboral: columnas id_respuesta, departamento y comentario. Que sea realista: comentarios largos y cortos, algunos vacíos, algunos repetidos (“nada”, “todo bien”), y temas variados: salario, carga de trabajo, teletrabajo, liderazgo, formación, carrera. Sin nombres de personas. Hazlo con un script de Python en src/, no escribiendo los comentarios en el chat.', espera: 'Un CSV de 3.000 filas generado por un script. Fíjate en la última frase del prompt: si Claude escribiera 3.000 comentarios en el chat, gastaría muchísima salida.' },
          { t: 'Mide el volumen con Python', copiar: 'Escribe src/medir_comentarios.py que cuente: comentarios totales, vacíos, palabras totales, media de palabras por comentario no vacío y el comentario más largo. Ejecútalo y enséñame los números.', espera: 'Cinco cifras. Apunta la media de palabras: es la que va en la calculadora.' },
          { t: 'Lleva tus cifras a la calculadora', detalle: 'Pon tus comentarios y tu media de palabras en la calculadora de arriba. Compara Haiku, Sonnet y Opus, con 1 y con 50 comentarios por petición.', espera: 'Sabes cuánto costaría el análisis con cada modelo y cuánto ahorra agrupar comentarios.' },
          { t: 'Opcional: mide los tokens exactos con la API', detalle: `Solo si tienes una clave de API configurada (${codigo('pip install anthropic')} en tu entorno). Es el método oficial: la cifra exacta para el modelo que vas a usar.`, copiar: CODIGO_COUNT, espera: 'Un número de tokens. Divídelo entre las palabras totales: ese es tu ratio real de tokens por palabra. Cámbialo en la calculadora.' },
          { t: 'Empieza el presupuesto del Copiloto', copiar: 'Crea docs/presupuesto.md con una primera sección “Volumen del análisis de comentarios” que recoja las cifras que hemos medido y la estimación de coste por modelo que te dicto: [pega aquí los costes de la calculadora].', espera: 'El presupuesto existe, con datos medidos y no inventados. Lo completarás en el resto del pilar.' },
        ],
      })}

      ${hazloAhora({
        minutos: 10,
        texto: 'Busca la última encuesta de clima real de tu empresa y apunta solo dos cifras: cuántos comentarios abiertos tuvo y una estimación de su longitud media (cuenta las palabras de diez comentarios al azar). No hace falta pasarle ningún comentario a Claude.',
        entregable: 'el volumen real de tu caso, para que el presupuesto del Copiloto hable de tu empresa y no de un ejemplo.',
      })}

      ${versionCliente('“¿Cuánto cuesta?” es la primera pregunta de todo cliente. Llegar con el cálculo hecho (volumen, modelo, coste por análisis) te diferencia de quien solo sabe decir “depende”. Y te permite poner precio a tu servicio con margen.')}

      ${piezaInsignia('El presupuesto del Copiloto ha empezado: volumen medido y primera estimación de coste por modelo, en docs/presupuesto.md.')}

      ${repaso([
        { p: '¿Por qué un CLAUDE.md largo encarece todo el proyecto?', r: 'Porque se envía como entrada en cada sesión y a cada agente: sus tokens se pagan una y otra vez.' },
        { p: '¿Qué cuesta más, un token de entrada o uno de salida?', r: 'Uno de salida: en los modelos actuales, unas cinco veces más.' },
        { p: '¿Cómo se sabe cuántos tokens tiene un texto?', r: 'Midiéndolo con el endpoint oficial count_tokens para el modelo que vas a usar. Las reglas de “tantos tokens por palabra” son solo estimaciones.' },
        { p: '¿Por qué agrupar 50 comentarios por petición abarata el análisis?', r: 'Porque las instrucciones se envían una vez por petición: con lotes, se pagan muchas menos veces.' },
      ])}

      ${fuente(`precios: referencia oficial de la API de Claude (${MODELOS_FECHA}); conteo: endpoint count_tokens de la API (platform.claude.com/docs). Ver docs/fuentes.md.`)}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const num = (id) => Math.max(0, parseFloat($('#tk-' + id).value) || 0);
      const fmt = (n) => Math.round(n).toLocaleString('es-ES');
      const usd = (n) => '$' + (n < 10 ? n.toFixed(2) : Math.round(n).toLocaleString('es-ES')).replace('.', ',');
      const calcular = () => {
        const n = num('n'), lote = Math.max(1, Math.round(num('lote')));
        const peticiones = Math.ceil(n / lote);
        const entInstr = peticiones * num('instr');
        const entDatos = n * num('pal') * num('tpp');
        const sal = n * num('sal');
        const m = MODELOS.find(x => x.id === $('#tk-modelo').value);
        const f = $('#tk-batch').checked ? DESCUENTO_BATCH : 1;
        const cEnt = (entInstr + entDatos) / 1e6 * m.entrada * f, cSal = sal / 1e6 * m.salida * f;
        $('#tk-res').innerHTML = [
          ['Peticiones', fmt(peticiones)],
          ['Tokens de entrada', fmt(entInstr + entDatos)],
          ['· de ellos, instrucciones', fmt(entInstr)],
          ['Tokens de salida', fmt(sal)],
          ['Coste de entrada', usd(cEnt)],
          ['Coste de salida', usd(cSal)],
        ].map(([t, v]) => `<div><dt class="text-tenue">${t}</dt><dd class="mt-0.5 font-display text-xl font-semibold tabular-nums text-white">${v}</dd></div>`).join('') +
          `<div class="col-span-2 border-t border-borde pt-3"><dt class="text-tenue">Coste total por análisis · ${m.nombre}</dt><dd class="mt-0.5 font-display text-3xl font-semibold tabular-nums text-senal">${usd(cEnt + cSal)}</dd></div>`;
        const pesoInstr = entInstr / Math.max(1, entInstr + entDatos);
        $('#tk-nota').textContent = pesoInstr > 0.5
          ? `Las instrucciones repetidas son el ${Math.round(pesoInstr * 100)} % de la entrada. Agrupa más comentarios por petición.`
          : m.nota ? m.nota : `Un análisis mensual así cuesta unos ${usd((cEnt + cSal) * 12)} al año con ${m.nombre}.`;
      };
      raiz.querySelectorAll('[id^="tk-"]').forEach(el => (el.oninput = calcular));
      calcular();
    },
  };
})();
