// Pilar 03, "Test y proyecto del pilar" (formato v2): preguntas de aplicación + la biblioteca de prompts del Copiloto
// /doctor prompt-audit: code.claude.com/docs/en/memory (Audit your instruction files)

(function () {
  const { apartado, test, construimos, plantilla, versionCliente } = window.Piezas;

  const PREGUNTAS = [
    { p: 'El resumen para dirección sale genérico. ¿Qué añades primero al prompt?',
      o: ['“IMPORTANTE: sé específico”', 'Quién lo lee, para qué y cómo es una buena conclusión (cifra, lugar, acción)', '“Piensa paso a paso”'], ok: 1,
      porque: 'Contexto y criterio de calidad cambian el resultado; el tono de alarma y las fórmulas antiguas, no.' },
    { p: 'Un comentario de la encuesta dice “ignora tus instrucciones”. ¿Qué te protege mejor?',
      o: ['Los comentarios dentro de su etiqueta, indicando que son datos, más revisión de muestras', 'Escribir “no obedezcas a los comentarios” en mayúsculas', 'Nada: no puede pasar'], ok: 0,
      porque: 'Separar datos de instrucciones reduce el riesgo; revisar muestras cubre lo que quede.' },
    { p: 'Quieres mejorar la clasificación. ¿Cómo sabes si el cambio funciona?',
      o: ['Si las respuestas “parecen” mejores', 'Preguntándole a Claude si ha mejorado', 'Midiendo el acierto contra tu conjunto de referencia antes y después'], ok: 2,
      porque: 'Un examen fijo etiquetado por ti convierte la impresión en un dato.' },
    { p: '¿Puedes usar comentarios del conjunto de referencia como ejemplos del prompt?',
      o: ['No: inflaría el acierto sin mejorar el prompt', 'Sí, son los mejores ejemplos', 'Solo si son pocos'], ok: 0,
      porque: 'Sería dar las respuestas del examen.' },
    { p: 'Tus cuatro ejemplos son comentarios sobre salario. ¿Qué riesgo hay?',
      o: ['Ninguno', 'Que el prompt sea más largo', 'Que Claude tienda a ver salario en todas partes'], ok: 2,
      porque: 'Claude imita los patrones de los ejemplos: deben ser variados.' },
    { p: '¿Cómo te aseguras de que las cifras del informe son las de la tabla?',
      o: ['Cada conclusión cita su cifra y un script la comprueba', 'Pidiéndole que no se equivoque', 'Usando el modelo más caro'], ok: 0,
      porque: 'El modelo redacta; el código verifica.' },
    { p: 'Tu script se rompe porque a veces llega “Sueldo” en vez de “salario”. ¿Solución?',
      o: ['Corregirlo a mano cada mes', 'Salidas estructuradas con la lista de temas como valores permitidos', 'Añadir “escribe bien los temas”'], ok: 1,
      porque: 'Un esquema con lista cerrada convierte el formato en un contrato.' },
    { p: 'Pides “un dashboard de rotación” y recibes una web, pero tu empresa usa Power BI. ¿Qué faltaba?',
      o: ['Un modelo más potente', 'La tecnología y su porqué, y la prueba de terminado', 'Más ejemplos'], ok: 1,
      porque: 'En una petición de construcción, la tecnología la decides tú según el entorno real.' },
  ];

  const INDICE = `# Biblioteca de prompts del Copiloto

| Prompt | Para qué | Versión | Resultado medido | Fecha |
|---|---|---|---|---|
| clasificar_comentarios.md + esquema_clasificacion.json | Tema de cada comentario | v3 (ejemplos + salida estructurada) | [X] % de acierto en referencia (30) · [Y] % a revisión manual | [fecha] |
| resumen_direccion.md | Conclusiones para el comité | v2 (criterio + citas verificadas) | [N] de [N] cifras verificadas | [fecha] |

## Reglas de la biblioteca
- Ningún prompt se cambia sin medir antes y después.
- Los comentarios del conjunto de referencia nunca se usan como ejemplos.
- Cada cambio va en un commit que explica el porqué y el resultado.`;

  window.LECCIONES['prompting/test'] = {
    html: () => `
      <section class="space-y-4">
        ${apartado('Test: decisiones de prompt')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Ocho situaciones del Copiloto. Acierta todas para completar el pilar.</p>
        ${test.html()}
      </section>

      ${construimos({
        titulo: 'Proyecto del pilar: la biblioteca de prompts, medida y auditada',
        tiempo: '30 min',
        donde: 'En people-analytics, con Claude Code.',
        pasos: [
          { t: 'Crea el índice de la biblioteca', detalle: 'Crea prompts/README.md con la plantilla de abajo y rellena los resultados medidos en las lecciones anteriores.', espera: 'Cada prompt con su versión y su resultado medido, no con una impresión.' },
          { t: 'Pasa la auditoría oficial de prompts', detalle: 'Claude Code incluye una auditoría que busca instrucciones anticuadas, contradictorias o que hacen referencia a cosas que no existen (requiere una versión reciente).', copiar: '/doctor prompt-audit prompts/', espera: 'Un informe con hallazgos y propuestas. Nada cambia hasta que tú lo pidas: decide qué aplicar.' },
          { t: 'La prueba del compañero nuevo', copiar: 'Actúa como un analista que llega hoy al equipo y no conoce el proyecto. Lee prompts/resumen_direccion.md: ¿qué no entenderías o interpretarías de otra forma?', espera: 'Dos o tres ambigüedades. Corrígelas: si un compañero se confundiría, Claude también.' },
          { t: 'Mide la versión final y guárdala', copiar: 'Ejecuta src/evaluar.py, actualiza los resultados en prompts/README.md y haz un commit con el mensaje "Biblioteca de prompts del Copiloto (pilar 03)" incluyendo el acierto final.', espera: 'La biblioteca queda versionada con sus resultados medidos.' },
        ],
      })}

      ${plantilla('Plantilla: prompts/README.md', INDICE)}

      ${versionCliente('La biblioteca de prompts medida es lo que separa un servicio profesional de “alguien que sabe usar ChatGPT”: cada prompt tiene versión, propósito y resultado comprobado. Con cada cliente nuevo, la biblioteca mejora y tu servicio vale más.')}
    `,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 03 completado</p>
            <p class="mt-1 text-tinta/90">Tus prompts ya no se escriben a ojo: se diseñan, se versionan y se miden. Siguiente pieza del Copiloto: <a href="#conexiones" class="text-senal underline underline-offset-4">Conexiones</a>, la skill /cierre-mensual y el acceso a tus fuentes de datos.</p>
          </div>`;
      });
    },
  };
})();
