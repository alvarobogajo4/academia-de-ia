// Pilar 02, "Test y proyecto del pilar" (formato v2): preguntas de aplicación + el presupuesto del Copiloto

(function () {
  const { apartado, test, construimos, plantilla, versionCliente } = window.Piezas;

  const PREGUNTAS = [
    { p: 'Tu análisis manda 3.000 peticiones con 600 tokens de instrucciones cada una. ¿Qué cambio ahorra más?',
      o: ['Escribir las instrucciones en inglés', 'Agrupar 50 comentarios por petición', 'Pedir respuestas más largas'], ok: 1,
      porque: 'Con lotes, las instrucciones se envían 60 veces en lugar de 3.000.' },
    { p: 'Necesitas la rotación por departamento de una exportación de 12.000 filas. ¿Cómo lo pides?',
      o: ['Que Python la calcule y Claude vea solo la tabla resultante', 'Que Claude lea el CSV entero y la calcule', 'Pegar el Excel en el chat'], ok: 0,
      porque: 'Python calcula exacto fuera del contexto; Claude solo necesita el resultado.' },
    { p: '¿Qué cuesta más en los modelos actuales?',
      o: ['Un token de entrada', 'Igual', 'Un token de salida'], ok: 2,
      porque: 'La salida cuesta unas cinco veces más que la entrada.' },
    { p: 'Haiku coincide con Sonnet en 39 de 40 comentarios de tu muestra. ¿Qué haces?',
      o: ['Usar Haiku para clasificar y revisar de vez en cuando una muestra', 'Seguir con Sonnet por si acaso', 'Usar Fable para estar seguro'], ok: 0,
      porque: 'Has medido que mantiene la calidad en tu tarea: bajar de modelo es la decisión informada.' },
    { p: 'Terminas la limpieza de datos y vas a empezar el informe. ¿Qué haces con la sesión?',
      o: ['Seguir en la misma conversación', '/compact', 'Guardar lo decidido en un archivo y hacer /clear'], ok: 2,
      porque: 'Tarea nueva, mesa limpia; lo que debe durar, por escrito.' },
    { p: '¿Quién calcula el porcentaje de comentarios por tema?',
      o: ['El código, sobre la clasificación hecha por la IA', 'La IA, al clasificar', 'Da igual'], ok: 0,
      porque: 'Las cifras siempre con código: exactas y repetibles.' },
    { p: 'El análisis de la encuesta es mensual y nadie espera la respuesta al momento. ¿Qué palanca usas?',
      o: ['Fast mode', 'Batch API, con un 50 % de descuento', 'Un modelo más grande'], ok: 1,
      porque: 'Lo que no corre prisa, por lotes asíncronos a mitad de precio.' },
    { p: 'Un comentario dice “me siento discriminado por mi responsable”. ¿Qué hace el Copiloto?',
      o: ['Clasificarlo como “liderazgo”', 'Apartarlo como alerta para que lo gestione una persona según el protocolo', 'Descartarlo por sensible'], ok: 1,
      porque: 'Lo sensible no se resuelve con un modelo: se detecta y se deriva a una persona.' },
  ];

  const PLANTILLA_PRESUPUESTO = `# Presupuesto del Copiloto de People Analytics

## 1. Volumen
- Comentarios por encuesta: [N] · palabras medias: [X] · tokens por palabra medidos: [Y]
- Frecuencia: [mensual / trimestral]

## 2. Arquitectura y modelo por etapa
| Etapa | Quién la hace | Modelo |
|---|---|---|
| Carga, limpieza, KPI y porcentajes | Python | — (gratis) |
| Cribado de comentarios | Python | — |
| Clasificación por tema | IA | [modelo elegido en el experimento] |
| Redacción del resumen para dirección | IA | [modelo] |

## 3. Coste en IA
- Por análisis: [$] · al año: [$]
- Sin embudo ni lotes sería: [$] → ahorro: [%]

## 4. Retorno
- Horas que hoy dedico al cierre y a la encuesta (docs/proceso-actual.md): [H] al mes
- Horas con el Copiloto: [H'] al mes → [H - H'] horas al mes liberadas
- Valor de esas horas frente al coste en IA: [comparación]

## 5. Riesgos y controles
- Datos personales: Python procesa las filas; a la IA solo llegan textos sin nombres y resultados agregados.
- Alertas sensibles: derivadas a una persona, no analizadas por IA.
- Cifras: siempre calculadas por código.`;

  window.LECCIONES['economia/test'] = {
    html: () => `
      <section class="space-y-4">
        ${apartado('Test: decisiones de coste')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Ocho decisiones reales del Copiloto. Acierta todas para completar el pilar.</p>
        ${test.html()}
      </section>

      ${construimos({
        titulo: 'Proyecto del pilar: el presupuesto que presentarías a dirección',
        tiempo: '30 min',
        donde: 'En people-analytics. Reúne lo que has ido anotando en docs/presupuesto.md y docs/proceso-actual.md.',
        pasos: [
          { t: 'Ordena el presupuesto con la plantilla', copiar: 'Reorganiza docs/presupuesto.md siguiendo la estructura que te pego a continuación, usando las cifras que ya hay en el archivo. Donde falte un dato, deja el hueco marcado con [PENDIENTE] en lugar de inventarlo.\n\n[pega aquí la plantilla de abajo]', espera: 'Un presupuesto con cinco secciones y los huecos honestamente marcados.' },
          { t: 'Calcula el retorno con tus tiempos reales', copiar: 'Lee docs/proceso-actual.md y estima, paso a paso, cuántas horas al mes ahorraría el Copiloto. Explica qué pasos se automatizan del todo, cuáles en parte y cuáles siguen siendo manuales. Escríbelo en la sección 4.', espera: 'Una estimación de horas razonada paso a paso, no un número redondo inventado.' },
          { t: 'Pásale una revisión de escéptico', copiar: 'Actúa como el director financiero de mi empresa y revisa docs/presupuesto.md: ¿qué tres preguntas me harías y qué cifra te parece menos sólida?', espera: 'Tres preguntas incómodas. Responde a cada una en el documento: es tu ensayo para la reunión real.' },
          { t: 'Guarda la versión', copiar: 'Haz un commit con el mensaje "Presupuesto del Copiloto (pilar 02)".', espera: 'El presupuesto queda en el historial del proyecto.' },
        ],
      })}

      ${plantilla('Plantilla: presupuesto del Copiloto', PLANTILLA_PRESUPUESTO, 'Los corchetes son huecos que rellenas con tus cifras medidas.')}

      ${versionCliente('Esta misma plantilla es tu propuesta económica para un cliente: volumen, arquitectura, coste, retorno y controles. Un cliente que ve el retorno en horas y los riesgos controlados no discute el precio: discute cuándo empezar.')}
    `,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 02 completado</p>
            <p class="mt-1 text-tinta/90">Ya sabes cuánto cuesta lo que diseñas, y cómo abaratarlo sin perder calidad. Siguiente pieza del Copiloto: <a href="#prompting" class="text-senal underline underline-offset-4">Prompt Engineering</a>, los prompts del analista.</p>
          </div>`;
      });
    },
  };
})();
