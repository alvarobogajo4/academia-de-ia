// Pilar 03, lección "Razonamiento: cuándo hacer pensar al modelo y cómo anclarlo a las cifras" (formato v2)
// Fuentes: referencia oficial de la API (pensamiento adaptativo y effort), guía oficial de costes y "Prompting best practices" (citas). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const LUGARES = [
    { id: 'effort', donde: 'Cuánto piensa', ruta: 'parámetro effort: low · medium · high · xhigh · max', quien: 'Lo decides en la configuración, no en el texto del prompt.', cuando: 'Los modelos actuales piensan por sí mismos (pensamiento adaptativo). En Opus 5.5 el valor por defecto es medium.' },
    { id: 'citas', donde: 'En qué se apoya', ruta: '“cita la cifra exacta de la tabla”', quien: 'Lo pides en el prompt.', cuando: 'Anclar cada afirmación a un dato concreto reduce las conclusiones inventadas y las hace comprobables.' },
    { id: 'codigo', donde: 'Quién comprueba', ruta: 'src/verificar_cifras.py', quien: 'Un script, no otra pregunta al modelo.', cuando: 'El modelo razona y redacta; el código verifica que cada cifra existe.' },
  ];

  const ADENDA = `Al final de cada conclusión, escribe entre corchetes la cifra que la respalda, copiada
exactamente de la tabla, con este formato: [departamento · tema · porcentaje].
Ejemplo: [Logística · carga de trabajo · 34 %].
Si una conclusión no se apoya en una cifra concreta de la tabla, no la incluyas.`;

  window.LECCIONES['prompting/razonamiento'] = {
    html: () => `
      ${encargo({
        cita: 'El informe decía que el 41 % de Logística se quejaba de la carga de trabajo. En la tabla ponía 34 %. Nadie lo vio hasta la reunión.',
        quien: 'La situación que no puede pasarte delante del comité.',
        texto: 'Los modelos razonan muy bien, pero un informe para dirección no puede depender de que “suela acertar”. La arquitectura correcta separa papeles: el modelo interpreta y redacta, cada afirmación se ancla a una cifra concreta, y un script comprueba que esas cifras existen. Y cuánto piensa el modelo se decide en la configuración, no escribiendo “piensa paso a paso”.',
      })}

      <section class="space-y-4">
        ${apartado('Tres decisiones sobre el razonamiento')}
        ${dondeVa(LUGARES, ['citas', 'codigo'])}
        ${caja('Lo que ha cambiado con los modelos actuales', `
          <p><span class="text-white">Ya no se escribe “piensa paso a paso”.</span> Los modelos actuales deciden cuánto razonar (pensamiento adaptativo) y la profundidad se ajusta con ${codigo('effort')}. La guía oficial considera esa frase redundante en el mejor caso.</p>
          <p><span class="text-white">Tampoco se pide “muestra tu razonamiento” dentro de la respuesta</span> para obtener calidad: el razonamiento ocurre igualmente. Si necesitas una justificación para el lector, pide una explicación breve y concreta, como las citas de cifras.</p>
          <p><span class="text-white">Más esfuerzo no siempre es mejor:</span> según la guía oficial de costes, en tareas de conversación o clasificación un esfuerzo bajo suele bastar; el alto rinde en código y tareas largas. Se mide, como todo.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿cuánto esfuerzo pide cada tarea?')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Orientativo: el punto de partida razonable antes de medir.</p>
        ${decide({
          id: 'effort',
          titulo: 'Cinco tareas del Copiloto',
          opciones: { low: 'low', medium: 'medium', high: 'high', max: 'max' },
          casos: [
            { s: 'Clasificar comentarios en siete temas, por lotes.', ok: 'low', por: 'Tarea acotada y de volumen: un esfuerzo bajo suele mantener la calidad con mucho menos coste. Compruébalo con tu conjunto de referencia.' },
            { s: 'Responder dudas del equipo sobre cómo se calcula un KPI.', ok: 'low', por: 'Consulta sencilla sobre un documento corto: no necesita deliberar.' },
            { s: 'Redactar las conclusiones para el comité a partir de la tabla.', ok: 'medium', por: 'Requiere criterio, pero sobre datos ya calculados. Es el valor por defecto de Opus 5.5.' },
            { s: 'Encontrar por qué el script del cierre da una plantilla distinta a la del HRIS.', ok: 'high', por: 'Depurar código con varias causas posibles: aquí pensar más rinde.' },
            { s: 'Auditar la metodología de brecha salarial antes de una inspección.', ok: 'max', por: 'Raro, difícil y con un error muy caro: se justifica el máximo, sabiendo que cuesta más y tarda más.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Conclusiones con cifra citada y un verificador automático',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code. Sobre el prompt del resumen de la lección 1.',
        pasos: [
          { t: 'Añade la regla de citas al prompt', detalle: 'Pega el bloque de abajo al final de prompts/resumen_direccion.md.', espera: 'El prompt exige una cifra entre corchetes en cada conclusión.' },
          { t: 'Genera la versión 2 del resumen', copiar: 'Sigue las instrucciones de prompts/resumen_direccion.md usando como datos salidas/temas_por_departamento.csv. Guarda el resultado en salidas/resumen_v2.md.', espera: 'Conclusiones que terminan con [departamento · tema · porcentaje].' },
          { t: 'Escribe el verificador', copiar: 'Escribe src/verificar_cifras.py que lea un resumen, extraiga cada cita entre corchetes con el formato [departamento · tema · porcentaje] y compruebe con pandas que ese porcentaje coincide con salidas/temas_por_departamento.csv. Que muestre cada cita con OK o NO COINCIDE y termine con error si alguna falla.', espera: 'Un script que revisa todas las cifras del resumen en un segundo.' },
          { t: 'Ponlo a prueba con un error a propósito', detalle: 'Abre salidas/resumen_v2.md y cambia a mano una cifra (por ejemplo, 34 % por 41 %). Después:', copiar: 'Ejecuta src/verificar_cifras.py sobre salidas/resumen_v2.md.', espera: 'El verificador marca la cifra cambiada como NO COINCIDE. Vuelve a dejarla bien y comprueba que todo sale OK.' },
          { t: 'Añádelo al pipeline', copiar: 'Añade a src/cierre.py una etapa final que ejecute la verificación de cifras sobre el resumen y detenga el cierre si alguna cifra no coincide.', espera: 'El Copiloto ya no puede entregar un resumen con una cifra que no está en los datos.' },
        ],
      })}

      ${plantilla('Plantilla: regla de citas para prompts de informe', ADENDA)}

      ${hazloAhora({
        minutos: 10,
        texto: 'La próxima vez que pidas un análisis en Claude.ai sobre un archivo del trabajo, añade: “cita entre corchetes la cifra o fila del archivo en la que se apoya cada afirmación”. Después comprueba tú tres citas al azar contra el archivo.',
        entregable: 'el hábito de verificar por muestreo: lo que distingue a un analista que usa IA de uno que se fía de ella.',
      })}

      ${versionCliente('“Cada cifra del informe se comprueba automáticamente contra los datos antes de entregarse” es una garantía que puedes ofrecer por escrito. En informes de RR. HH. que llegan a dirección o a representación sindical, esa garantía vale tanto como el análisis.')}

      ${piezaInsignia('El Copiloto ya no puede entregar cifras inventadas: cada conclusión cita su dato y una etapa de verificación detiene el cierre si alguna no coincide.')}

      ${repaso([
        { p: '¿Cómo se controla hoy cuánto razona el modelo?', r: 'Con el parámetro effort en la configuración (y el pensamiento adaptativo), no con frases como “piensa paso a paso”.' },
        { p: '¿Por qué pedir que cada conclusión cite su cifra?', r: 'Porque ancla la afirmación a un dato concreto y la hace comprobable por código.' },
        { p: '¿Quién verifica las cifras del informe: otro modelo o un script?', r: 'Un script: es exacto, rápido y da siempre el mismo resultado.' },
      ])}

      ${fuente('referencia oficial de la API de Claude (pensamiento adaptativo, effort y su valor por defecto en Opus 5.5), guía oficial de optimización de costes y guía “Prompting best practices” (anclar respuestas en citas), consultadas en noviembre de 2026.')}
    `,
  };
})();
