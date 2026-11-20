// Pilar 01, "Test y proyecto del pilar": casos de las cinco lecciones (carpetas, compartir, CLAUDE.md, scaffolding)
// y cómo se le pide cada cosa a Claude Code. El proyecto: el repositorio auditado, listo para compartir en la empresa.

(function () {
  const { apartado, test, construimos, plantilla, versionCliente, caja } = window.Piezas;

  const PREGUNTAS = [
    {
      p: 'Empiezas un proyecto nuevo. ¿Qué le escribes primero a Claude Code?',
      o: ['“Créame la estructura de un proyecto de datos.”', 'Qué datos son (personales), qué no se negocia y “propón la estructura como un árbol; no crees nada todavía”.', '“Haz el proyecto completo y luego lo revisamos.”'],
      ok: 1,
      porque: 'El contexto que cambia el diseño y “propón antes de crear”: revisas cuando cambiar es gratis. Sin contexto, sale una plantilla genérica ya creada.',
    },
    {
      p: 'Te llega la exportación de noviembre de People Connect. ¿Dónde vive?',
      o: ['En SharePoint, con sus permisos; el proyecto la lee desde RUTA_DATOS en .env', 'Copiada en datos/procesados/ para trabajar con ella', 'Copiada en la raíz del proyecto para encontrarla rápido'],
      ok: 0,
      porque: 'Apuntar, no copiar: una sola copia de los datos personales, con los permisos de la empresa. El proyecto se puede compartir sin riesgo.',
    },
    {
      p: 'IT dice que nada de la empresa en GitHub personal. ¿Puedes seguir usando git?',
      o: ['No: git y GitHub son lo mismo', 'Solo si el repositorio es privado', 'Sí: git guarda el historial en tu ordenador, sin subir nada; GitHub es solo un sitio donde subirlo'],
      ok: 2,
      porque: 'git funciona en local. Para compartir: versiones publicadas en SharePoint o, si varias personas cambian el código, un repositorio de empresa pedido a IT.',
    },
    {
      p: 'Tu proyecto con git está en una carpeta de OneDrive que sincronizas en dos ordenadores. ¿Riesgo?',
      o: ['Ninguno: OneDrive es una copia de seguridad', 'Que el sincronizador y git toquen a la vez .git y el repositorio quede dañado', 'Solo que ocupa más espacio'],
      ok: 1,
      porque: 'Proyecto en una carpeta local; lo compartido, publicado aparte (una versión en SharePoint).',
    },
    {
      p: 'Pides a Claude “escríbeme un CLAUDE.md para este proyecto”. ¿Qué es lo más probable?',
      o: ['Que invente definiciones razonables que no son las vuestras', 'Que lo haga perfecto: conoce los KPI de RR. HH.', 'Que se niegue'],
      ok: 0,
      porque: 'Tus reglas están en tu cabeza. Por eso se le pide que te entreviste antes de escribir nada.',
    },
    {
      p: 'Escribes el CLAUDE.md y, en la misma sesión, Claude responde bien a tu fórmula. ¿Está comprobado?',
      o: ['Sí, ya responde bien', 'Solo si /init lo confirma', 'No: hay que hacer /clear (o abrir una sesión nueva) y preguntar otra vez'],
      ok: 2,
      porque: 'En esa sesión lo sabe por la conversación. Solo con la conversación vacía se demuestra que las reglas se cargan desde el archivo.',
    },
    {
      p: '“Este mes excluye a los becarios.” ¿Dónde va?',
      o: ['En CLAUDE.md, para que no se olvide', 'En el mensaje de hoy', 'En el prompt del agente redactor'],
      ok: 1,
      porque: 'Es puntual. Guardado en CLAUDE.md, los excluiría también el mes que viene.',
    },
    {
      p: 'Tu CLAUDE.md dice “no modifiques datos/crudos/”. ¿Eso lo impide técnicamente?',
      o: ['No: es una instrucción; lo que no puede fallar necesita una barrera técnica (permiso o hook, pilar 06)', 'Sí, Claude no puede saltárselo', 'Solo si está en mayúsculas'],
      ok: 0,
      porque: 'Una instrucción casi siempre se sigue; una barrera, siempre.',
    },
    {
      p: 'Claude te propone un script de 400 líneas para todo el cierre. ¿Qué le pides?',
      o: ['Que lo ejecute y ver qué sale', 'Que añada más comentarios', 'El esqueleto por etapas con su contrato, el plan en una tabla, y rellenar una etapa cada vez'],
      ok: 2,
      porque: 'Revisas el diseño en dos minutos, cada etapa se prueba por separado y un fallo dice dónde está.',
    },
    {
      p: 'Vas a pasar el notebook que calcula la rotación a un script. ¿Cómo sabes que no has cambiado nada?',
      o: ['Porque el código se parece', 'Con una prueba de paridad: mismos datos ficticios, misma cifra antes y después', 'Preguntándole a Claude si es igual'],
      ok: 1,
      porque: 'Reorganizar no puede cambiar resultados. La cifra de antes es la referencia; si cambia, se detiene y se explica.',
    },
  ];

  const CHECKLIST = `# Arranque del proyecto: checklist (docs/arranque.md)

Proyecto: [nombre] · Revisado el: [AAAA-MM-DD]

## Estructura
- [ ] Cada carpeta tiene una regla distinta y un README de una línea
- [ ] datos/ficticios/ con la forma de la exportación real, sin nadie real

## Datos y compartir
- [ ] Los datos reales viven fuera del proyecto (SharePoint) y se leen por RUTA_DATOS
- [ ] Ninguna ruta personal ni clave dentro de src/ (todo en .env; .env.ejemplo sin valores)
- [ ] El proyecto está en una carpeta local, no sincronizada
- [ ] git en local; ningún remoto personal
- [ ] Preguntas a IT hechas y respuestas en docs/decisiones.md

## Reglas
- [ ] CLAUDE.md corto, con reglas comprobables, probado tras /clear
- [ ] Lo crítico, marcado para barrera técnica (pilar 06)

## Esqueleto
- [ ] Una etapa por responsabilidad, orquestador sin cálculos
- [ ] Cada frontera dice qué comprueba; hay una cifra de control

## Historial
- [ ] Ningún dato, .env ni .venv en ningún commit`;

  window.LECCIONES['dia-cero/test'] = {
    html: () => `
      <section class="space-y-4">
        ${apartado('Test: casos, no definiciones')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Diez situaciones de las cinco lecciones del pilar: qué decides y cómo se lo dices a Claude Code. Acierta todas para completar el pilar; cada respuesta explica el porqué.</p>
        ${test.html()}
      </section>

      ${caja('Antes del proyecto: escribe tú un prompt', `
        <p>Sin mirar la <a href="#recamara" class="text-senal underline underline-offset-4">Recámara</a>, escribe el prompt con el que empezarías un proyecto nuevo de tu trabajo (por ejemplo, el informe trimestral de absentismo). Después compáralo con “Diseñar la estructura de un proyecto nuevo” y marca qué te faltó: ¿el contexto de los datos?, ¿las restricciones no negociables?, ¿“propón antes de crear”?</p>
        <p>Lo que te falte es lo que más vas a aprender. Repítelo dentro de una semana: el objetivo es que la recámara deje de hacerte falta.</p>
      `)}

      ${construimos({
        titulo: 'Proyecto del pilar: tu repositorio, auditado y listo para la empresa',
        tiempo: '25 min',
        donde: 'En people-analytics, con Claude Code. Si alguna comprobación falla, arréglala antes de seguir al pilar 02.',
        pasos: [
          { t: 'La estructura se explica sola', copiar: 'Sin abrir archivos de datos, explícame para qué sirve cada carpeta de este proyecto, cuáles no entran en el repositorio y por qué.', espera: 'Describe cada carpeta apoyándose en sus README, y nombra datos/crudos y datos/procesados como fuera del repositorio.' },
          { t: 'Las reglas viajan entre sesiones', detalle: 'Después de /clear:', copiar: '¿Qué definiciones de KPI usa este proyecto y qué reglas de datos personales hay? ¿Excluyes a los becarios?', espera: 'Repite tus definiciones y reglas sin que se las digas, y no excluye a los becarios.' },
          { t: 'El esqueleto tiene contratos', copiar: 'Resume el pipeline de src/cierre.py: etapas, qué entra y qué sale de cada una y qué se comprueba en cada frontera. ¿Hay algún cálculo dentro del orquestador?', espera: 'Etapas claras, cada frontera con su comprobación y ningún cálculo en cierre.py.' },
          { t: 'Listo para compartir en la empresa', copiar: 'Comprueba: ¿hay alguna ruta de mi ordenador o clave en src/? ¿Los datos se leen desde RUTA_DATOS? ¿El proyecto está dentro de una carpeta sincronizada? ¿Hay algún remoto de git configurado?', espera: 'Ninguna ruta personal ni clave, datos por RUTA_DATOS, carpeta local y ningún remoto personal.' },
          { t: 'Ningún dato real en el historial', copiar: 'Revisa el historial de git: ¿hay algún archivo de datos/crudos, datos/procesados, .env o .venv en algún commit?', espera: 'Ninguno. Si aparece alguno, es un incidente: se avisa, no solo se borra.' },
          { t: 'Deja la checklist firmada', copiar: 'Crea docs/arranque.md con la checklist que te pego, marca lo que hemos comprobado y deja sin marcar lo pendiente, con una nota de qué falta. Haz un commit: "Arranque del Copiloto auditado (pilar 01)".', espera: 'La checklist en el repositorio, con lo pendiente a la vista.' },
        ],
      })}

      ${plantilla('Plantilla: docs/arranque.md', CHECKLIST, 'Úsala al arrancar cualquier proyecto, no solo el Copiloto. Es la misma lista que pasarías con un cliente.')}

      ${versionCliente('Esta checklist es tu entrega de arranque: antes de dar un proyecto por empezado con un cliente, se pasa entera y queda firmada en el repositorio. Si entra otra persona, la repite y sabe que todo está en orden; si IT pregunta, la enseñas.')}
    `,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 01 completado</p>
            <p class="mt-1 text-tinta/90">Ya sabes arrancar un proyecto de IA como un arquitecto, también dentro de las reglas de tu empresa. Siguiente pieza del Copiloto: <a href="#economia" class="text-senal underline underline-offset-4">Economía de la IA</a>, cuánto cuesta analizar 3.000 comentarios y cómo reducirlo.</p>
          </div>`;
      });
    },
  };
})();
