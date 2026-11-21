// Fichas de consulta: resúmenes de una o dos páginas para guardar en PDF y tener a mano.
// Cada ficha: { id, titulo, resumen, pilar, leccion, actualizada, cuerpo() }.
// cuerpo() devuelve HTML y se llama al pintar, cuando window.Piezas ya existe (puede usar esquema, plantilla…).

// Ficha de decisión estándar (formato v3): comparativa + preguntas del árbol en orden + síntomas,
// leídos de los datos de la lección (window.LECCIONES[clave].datos). Una sola fuente de verdad.
function fichaDecision(clave, tituloSintomas) {
  const { comparativa, sintomas } = window.Piezas;
  const { COMPARATIVA, ARBOL, SINTOMAS } = window.LECCIONES[clave].datos;
  // El árbol sigue la rama del "no" hasta el final; cada pregunta indica adónde lleva el "sí"
  const preguntas = [];
  for (let id = ARBOL.inicio; ARBOL.preguntas[id] && preguntas.length < 20; id = ARBOL.preguntas[id].no) preguntas.push(ARBOL.preguntas[id]);
  const destino = (id) => (ARBOL.resultados[id] ? ARBOL.resultados[id].t : (ARBOL.preguntas[id] ? `ver: “${ARBOL.preguntas[id].p}”` : id));
  const ultima = preguntas[preguntas.length - 1];
  return `
    ${comparativa(COMPARATIVA)}
    <section class="space-y-2">
      <h2 class="font-display text-xl font-semibold text-white">Pregúntate en este orden</h2>
      <ol class="list-decimal space-y-1 pl-5 text-sm leading-relaxed text-tinta/90">
        ${preguntas.map(q => `<li>${q.p} <span class="text-white">Sí → ${destino(q.si)}.</span></li>`).join('')}
        <li class="-ml-5 list-none text-tenue">Si a todo has respondido que no: <span class="text-white">${destino(ultima.no)}</span>.</li>
      </ol>
    </section>
    ${sintomas(tituloSintomas || 'Síntomas de una mala elección', SINTOMAS)}`;
}

const FICHAS = [
  {
    id: 'claude-funciona',
    titulo: 'Cómo funciona Claude',
    resumen: 'Qué activar según la tarea (web, código, razonamiento), las preguntas para decidir y los síntomas de error con su causa.',
    pilar: 'claude', leccion: 'funciona', actualizada: '2026-11-21',
    cuerpo: () => fichaDecision('claude/funciona', 'Síntomas y su causa'),
  },
  {
    id: 'proyectos-claude',
    titulo: 'Proyectos en Claude',
    resumen: 'Proyecto frente a las otras piezas, las preguntas para decidir y los síntomas de un proyecto mal montado.',
    pilar: 'claude', leccion: 'proyectos', actualizada: '2026-11-21',
    cuerpo: () => fichaDecision('claude/proyectos', 'Síntomas de un proyecto mal montado'),
  },
  {
    id: 'conectores-claude',
    titulo: 'Conectores en Claude',
    resumen: 'Formas de darle información a Claude, las preguntas para decidir y los síntomas de un conector mal configurado.',
    pilar: 'claude', leccion: 'conectores', actualizada: '2026-11-21',
    cuerpo: () => fichaDecision('claude/conectores', 'Síntomas y su causa'),
  },
  {
    id: 'skills-claude',
    titulo: 'Skills en Claude',
    resumen: 'Skill frente a las otras piezas, las preguntas para decidir si crear una y los síntomas de una skill que falla.',
    pilar: 'claude', leccion: 'skills', actualizada: '2026-11-21',
    cuerpo: () => fichaDecision('claude/skills', 'Síntomas de una skill que falla'),
  },
  {
    id: 'documentos-claude',
    titulo: 'Documentos y presentaciones',
    resumen: 'Cinco formas de crear documentos con Claude, las preguntas para elegir camino y los síntomas de un documento genérico.',
    pilar: 'claude', leccion: 'documentos', actualizada: '2026-11-21',
    cuerpo: () => fichaDecision('claude/documentos', 'Síntomas y su causa'),
  },
  {
    id: 'datos-personas',
    titulo: 'Datos de personas y uso responsable',
    resumen: 'Niveles de dato, las preguntas antes de usar Claude y los síntomas de un mal uso.',
    pilar: 'claude', leccion: 'datos', actualizada: '2026-11-21',
    cuerpo: () => fichaDecision('claude/datos', 'Síntomas y su causa'),
  },
  {
    id: 'instrucciones-memoria',
    titulo: 'Instrucciones y memoria',
    resumen: 'Dónde vive lo que Claude sabe de ti, las preguntas para decidir dónde guardar algo y los síntomas de una configuración desordenada.',
    pilar: 'claude', leccion: 'instrucciones', actualizada: '2026-11-21',
    cuerpo: () => fichaDecision('claude/instrucciones', 'Síntomas de instrucciones o memoria desordenadas'),
  },
  {
    id: 'prompt-a-fondo',
    titulo: 'El prompt a fondo',
    resumen: 'Cinco formas de empezar una conversación, las preguntas para decidir cómo y los síntomas de un prompt que falla, con su causa.',
    pilar: 'claude', leccion: 'prompt', actualizada: '2026-11-21',
    cuerpo: () => fichaDecision('claude/prompt', 'Síntomas de un prompt que falla, y su causa'),
  },
  {
    id: 'memoria-capas',
    titulo: 'Las capas de memoria',
    resumen: 'Conversación, CLAUDE.md, reglas por carpeta, archivo personal y memoria automática: qué va en cada una y los síntomas de una memoria desordenada.',
    pilar: 'infraestructura', leccion: 'memoria', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('infraestructura/memoria', 'Síntomas de una memoria desordenada'),
  },
  {
    id: 'permisos-listas',
    titulo: 'Permisos: allow, ask y deny',
    resumen: 'Las tres listas, cómo se evalúan, sus límites y los síntomas de unos permisos mal puestos.',
    pilar: 'infraestructura', leccion: 'permisos', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('infraestructura/permisos', 'Síntomas de unos permisos mal puestos'),
  },
  {
    id: 'hooks-regla',
    titulo: 'Instrucción, permiso o hook',
    resumen: 'Qué tipo de regla necesitas, los eventos y códigos de un hook y los síntomas de uno mal montado.',
    pilar: 'infraestructura', leccion: 'hooks', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('infraestructura/hooks', 'Síntomas de un hook mal montado'),
  },
  {
    id: 'capas-proteccion',
    titulo: 'Capas de protección de datos',
    resumen: 'Minimizar, permisos, hooks, sandbox y entorno aislado: qué cubre cada capa y cuál necesita tu proyecto.',
    pilar: 'infraestructura', leccion: 'sandbox', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('infraestructura/sandbox', 'Síntomas de una protección mal planteada'),
  },
  {
    id: 'chat-agente-script',
    titulo: 'Chat, agente o script',
    resumen: 'Qué usar en cada caso, las preguntas para decidir y los síntomas de un agente mal encargado.',
    pilar: 'orquestacion', leccion: 'agente', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('orquestacion/agente', 'Síntomas de un agente mal encargado'),
  },
  {
    id: 'subagentes',
    titulo: 'Subagentes: cuándo delegar',
    resumen: 'Tu conversación, un subagente puntual, uno del proyecto o varios en paralelo: cuándo usar cada uno y los síntomas de delegar mal.',
    pilar: 'orquestacion', leccion: 'subagentes', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('orquestacion/subagentes', 'Síntomas de delegar mal (o no delegar)'),
  },
  {
    id: 'que-pieza',
    titulo: '¿Qué pieza necesito?',
    resumen: 'CLAUDE.md, skill, comando, subagente, MCP, hook o nada: frente a frente, el orden de las preguntas y los síntomas de una pieza en el sitio equivocado.',
    pilar: 'orquestacion', leccion: 'decidir', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('orquestacion/decidir', 'Síntomas de una pieza en el sitio equivocado'),
  },
  {
    id: 'skills-agentes',
    titulo: 'Equipar agentes con skills',
    resumen: 'Precargar, bajo demanda, sin skills o solo tú: cuándo usar cada uno y los síntomas de un agente mal equipado.',
    pilar: 'orquestacion', leccion: 'skills-agentes', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('orquestacion/skills-agentes', 'Síntomas de un agente mal equipado'),
  },
  {
    id: 'aislar-trabajos',
    titulo: 'Aislar trabajos: commit, rama o worktree',
    resumen: 'Cuándo basta un commit, cuándo una rama y cuándo un worktree, las preguntas para decidir y los síntomas de un worktree mal montado.',
    pilar: 'orquestacion', leccion: 'worktrees', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('orquestacion/worktrees', 'Síntomas de un worktree mal montado'),
  },
  {
    id: 'patrones-agentes',
    titulo: 'Patrones de agentes: cuál elegir',
    resumen: 'Una petición, en cadena, enrutar, en paralelo, orquestador o con revisor: cuándo usar cada uno, las preguntas para decidir y los síntomas de un patrón mal elegido.',
    pilar: 'orquestacion', leccion: 'patrones', actualizada: '2026-11-20',
    cuerpo: () => fichaDecision('orquestacion/patrones', 'Síntomas de un patrón mal elegido'),
  },
  {
    id: 'anatomia-prompt',
    titulo: 'Anatomía de un prompt profesional',
    resumen: 'Las cuatro preguntas antes de escribir, las seis piezas, el esqueleto copiable y lo que ya no se hace.',
    pilar: 'prompting', leccion: 'anatomia', actualizada: '2026-11-19',
    cuerpo() {
      const { esquema, copiable } = window.Piezas;
      const fila = (a, b, c) => `<tr class="border-t border-borde align-top"><td class="py-2 pr-4 font-medium text-white">${a}</td><td class="py-2 pr-4 text-tinta/90">${b}</td><td class="py-2 text-tinta/90">${c}</td></tr>`;
      return `
        <section class="space-y-2">
          <h2 class="font-display text-xl font-semibold text-white">1. Antes de escribir: cuatro preguntas</h2>
          <ol class="list-decimal space-y-1 pl-5 leading-relaxed text-tinta/90">
            <li><span class="text-white">¿Qué decisión apoya?</span> Quién lo lee y qué hará con ello: fija tono y extensión.</li>
            <li><span class="text-white">¿Qué no sabe Claude?</span> Tu sistema (People Connect), tus columnas, tus definiciones de KPI.</li>
            <li><span class="text-white">¿Cómo comprobaré que está bien?</span> Cada cifra debe poder rehacerse.</li>
            <li><span class="text-white">¿Qué riesgo hay?</span> Datos personales, decisiones sobre personas, instrucciones escondidas en los datos.</li>
          </ol>
        </section>

        <section class="space-y-2">
          <h2 class="font-display text-xl font-semibold text-white">2. Las seis piezas</h2>
          <table class="w-full text-left text-sm">
            <thead><tr class="text-tenue"><th class="pb-1 pr-4 font-medium">Pieza</th><th class="pb-1 pr-4 font-medium">Qué responde</th><th class="pb-1 font-medium">Ejemplo de RR. HH.</th></tr></thead>
            <tbody>
              ${fila('Contexto', 'Quién eres, de dónde salen los datos, quién lo lee y para qué.', '“Exportación de bajas de People Connect; lo lee el comité en 5 minutos.”')}
              ${fila('Datos', 'La información, separada de las órdenes.', '&lt;datos&gt; … &lt;/datos&gt;, arriba si son largos.')}
              ${fila('Definiciones', 'Cómo se calcula aquí cada métrica.', '“Rotación voluntaria = bajas voluntarias / plantilla media × 100.”')}
              ${fila('Tarea', 'Qué debe entregar, no cómo pensar.', '“Rotación por centro y los tres que más se desvían.”')}
              ${fila('Criterio de calidad', 'Cómo distinguir una respuesta útil de una genérica.', '“Cada cifra con su cálculo; si falta un dato, dilo.”')}
              ${fila('Formato y porqués', 'Cómo llega la respuesta y la razón de cada regla.', '“Tabla + 5 frases. Sin grupos de menos de 5, porque identificaría a alguien.”')}
            </tbody>
          </table>
        </section>

        ${esquema({
          titulo: 'el viaje de un prompt en un proyecto real',
          nodos: [
            { quien: 'Datos', t: 'Exportación', d: 'People Connect u otra fuente.' },
            { quien: 'Código', t: 'Limpiar y anonimizar', d: 'Python: sin nombres ni ids.' },
            { quien: 'Tú', t: 'Prompt', d: 'Seis piezas, guardado en un archivo.' },
            { quien: 'Claude', t: 'Analiza y redacta', d: 'Cita la cifra de cada conclusión.' },
            { quien: 'Código', t: 'Verificar', d: 'Cada cifra existe en los datos.' },
            { quien: 'Tú', t: 'Revisar y entregar', d: 'Nada sale sin tu visto bueno.' },
          ],
        })}

        <section class="space-y-2">
          <h2 class="font-display text-xl font-semibold text-white">3. Esqueleto copiable</h2>
          ${copiable(`<contexto>
Quién soy, de dónde salen los datos y quién leerá el resultado (y para qué).
</contexto>

<datos>
{{DATOS}}
</datos>

<definiciones>
Cómo calculamos aquí cada métrica.
</definiciones>

<tarea>
Qué debes entregar, en una o dos frases.
</tarea>

<criterio>
Cómo es una buena respuesta. Si falta un dato, dilo en lugar de estimarlo.
</criterio>

<formato>
Estructura y extensión exactas, y el porqué de cada regla.
</formato>`)}
        </section>

        <section class="grid gap-6 sm:grid-cols-2">
          <div class="space-y-2">
            <h2 class="font-display text-xl font-semibold text-white">4. Lo que ya no se hace</h2>
            <ul class="list-disc space-y-1 pl-5 text-sm leading-relaxed text-tinta/90">
              <li>“Piensa paso a paso”: la profundidad se regula con <span class="font-mono">effort</span>.</li>
              <li>MAYÚSCULAS de alarma (“DEBES”, “SIEMPRE”).</li>
              <li>“Eres un experto…” como único contexto.</li>
              <li>“Responde solo en JSON”: se usan salidas estructuradas.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <h2 class="font-display text-xl font-semibold text-white">5. Antes de darlo por bueno</h2>
            <ul class="space-y-1 text-sm leading-relaxed text-tinta/90">
              <li>☐ Un compañero nuevo entendería la tarea.</li>
              <li>☐ Las métricas están definidas, no supuestas.</li>
              <li>☐ He comprobado tres cifras al azar.</li>
              <li>☐ No hay datos personales que no hagan falta.</li>
              <li>☐ Está guardado como archivo, con versión.</li>
            </ul>
          </div>
        </section>`;
    },
  },
  {
    id: 'donde-va-cada-cosa',
    titulo: 'Dónde va cada instrucción',
    resumen: 'Las ocho opciones para dar instrucciones a Claude, cuándo usar cada una y cuándo no, las preguntas para decidir y los síntomas de una mala elección.',
    pilar: 'dia-cero', leccion: 'claude-md', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('dia-cero/claude-md', 'Síntomas de una instrucción en el sitio equivocado'),
  },
  {
    id: 'estructura-proyecto',
    titulo: 'Estructura de un proyecto de datos',
    resumen: 'Qué va en cada carpeta, qué va a git y qué no, las preguntas para decidir dónde guardar cada archivo y los síntomas de una estructura que falla.',
    pilar: 'dia-cero', leccion: 'carpetas', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('dia-cero/carpetas', 'Síntomas de una estructura que falla'),
  },
  {
    id: 'compartir-empresa',
    titulo: 'Compartir un proyecto en la empresa',
    resumen: 'git en local, SharePoint, Teams o servidor de código: dónde vive cada cosa cuando el proyecto es de la empresa, las preguntas para decidir y los síntomas de un proyecto mal compartido.',
    pilar: 'dia-cero', leccion: 'compartir', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('dia-cero/compartir', 'Síntomas de un proyecto mal compartido'),
  },
  {
    id: 'esqueleto-pipeline',
    titulo: 'El esqueleto de un pipeline',
    resumen: 'Cuándo empezar por el esqueleto y cuándo por un prototipo, cómo dividir en etapas, las preguntas para decidir y los síntomas de un mal arranque.',
    pilar: 'dia-cero', leccion: 'scaffolding', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('dia-cero/scaffolding', 'Síntomas de un mal arranque'),
  },
  {
    id: 'coste-tokens',
    titulo: 'Cuánto cuesta un análisis con IA',
    resumen: 'Qué encarece de verdad un análisis, cuándo estimar antes de lanzar y los síntomas de un coste que se dispara.',
    pilar: 'economia', leccion: 'tokens', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('economia/tokens', 'Síntomas de un coste que se dispara'),
  },
  {
    id: 'ventana-contexto',
    titulo: 'Qué meter en el contexto',
    resumen: 'Archivo entero, resumen, muestra o lectura con herramientas: cuándo usar cada opción y los síntomas de un contexto mal llenado.',
    pilar: 'economia', leccion: 'contexto', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('economia/contexto', 'Síntomas de un contexto mal llenado'),
  },
  {
    id: 'elegir-modelo',
    titulo: 'Qué modelo para cada tarea',
    resumen: 'Cómo elegir modelo y esfuerzo por tarea, cuándo mezclar modelos por etapa y los síntomas de una mala elección.',
    pilar: 'economia', leccion: 'modelos', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('economia/modelos', 'Síntomas de un modelo mal elegido'),
  },
  {
    id: 'higiene-sesion',
    titulo: 'Higiene de sesión',
    resumen: 'Cuándo seguir, limpiar, compactar, abrir sesión nueva o delegar en un subagente, y los síntomas de una sesión cargada.',
    pilar: 'economia', leccion: 'limpiar-contexto', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('economia/limpiar-contexto', 'Síntomas de una sesión cargada'),
  },
  {
    id: 'codigo-o-ia',
    titulo: '¿Código o IA?',
    resumen: 'Qué hace mejor el código, qué hace mejor la IA, cuándo combinarlos y los síntomas de usar IA donde bastaba una regla.',
    pilar: 'economia', leccion: 'cribar', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('economia/cribar', 'Síntomas de usar la herramienta equivocada'),
  },
  {
    id: 'cuanto-prompt',
    titulo: '¿Cuánto prompt necesita esta tarea?',
    resumen: 'De una frase al prompt de producción: qué nivel elegir según la tarea, las preguntas para decidir y los síntomas de quedarse corto o pasarse.',
    pilar: 'prompting', leccion: 'anatomia', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('prompting/anatomia', 'Síntomas de un prompt mal dimensionado'),
  },
  {
    id: 'plantillas-prompt',
    titulo: 'Prompt suelto, plantilla o skill',
    resumen: 'Cuándo un prompt merece ser plantilla con variables y versión, cómo separar datos de instrucciones y los síntomas de un prompt sin control.',
    pilar: 'prompting', leccion: 'xml', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('prompting/xml', 'Síntomas de un prompt sin control'),
  },
  {
    id: 'ejemplos-referencia',
    titulo: 'Ejemplos y conjunto de referencia',
    resumen: 'Cuándo bastan las instrucciones, cuándo añadir ejemplos, cuándo medir con un conjunto de referencia y los síntomas de unos ejemplos que enseñan mal.',
    pilar: 'prompting', leccion: 'ejemplos', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('prompting/ejemplos', 'Síntomas de unos ejemplos que enseñan mal'),
  },
  {
    id: 'razonamiento-verificar',
    titulo: 'Pensar más o verificar mejor',
    resumen: 'Cuándo subir el esfuerzo, pedir citas, verificar con código o con una persona, y los síntomas de una conclusión sin ancla.',
    pilar: 'prompting', leccion: 'razonamiento', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('prompting/razonamiento', 'Síntomas de una conclusión sin ancla'),
  },
  {
    id: 'salidas-estructuradas',
    titulo: 'Qué formato de salida pedir',
    resumen: 'Texto, tabla, JSON con esquema o archivo según quién lea la salida; listas cerradas, confianza y revisión humana.',
    pilar: 'prompting', leccion: 'salidas', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('prompting/salidas', 'Síntomas de un formato mal elegido'),
  },
  {
    id: 'peticion-construccion',
    titulo: 'Qué tecnología pedir',
    resumen: 'Excel, Power BI, script, notebook, Streamlit o una aplicación: cómo elegir según quién la usa, y los síntomas de una petición mal planteada.',
    pilar: 'prompting', leccion: 'tecnologias-en-prompt', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('prompting/tecnologias-en-prompt', 'Síntomas de una petición mal planteada'),
  },
  {
    id: 'piezas-claude',
    titulo: 'Qué pieza de Claude Code usar',
    resumen: 'CLAUDE.md, comando, skill, MCP, subagente, hook o plugin: qué es cada uno, cuándo usarlo y cuándo no, las preguntas para decidir y los síntomas de una pieza mal elegida.',
    pilar: 'conexiones', leccion: 'mapa', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('conexiones/mapa', 'Síntomas de una pieza mal elegida'),
  },
  {
    id: 'comandos',
    titulo: 'Comandos personalizados',
    resumen: 'Cuándo convertir un trabajo en comando o en script, quién debe poder lanzarlo y los síntomas de un comando mal planteado.',
    pilar: 'conexiones', leccion: 'comandos', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('conexiones/comandos', 'Síntomas de un comando mal planteado'),
  },
  {
    id: 'skill-propia',
    titulo: 'Tu propia skill',
    resumen: 'Qué va en CLAUDE.md, en la skill, en un archivo de apoyo o en un script, y los síntomas de una skill mal construida.',
    pilar: 'conexiones', leccion: 'primera-skill', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('conexiones/primera-skill', 'Síntomas de una skill mal construida'),
  },
  {
    id: 'acotar-skill',
    titulo: 'Acotar y probar una skill',
    resumen: 'Cómo probar según quién usa la skill, qué tocar cuando se activa mal y los síntomas de una skill mal acotada.',
    pilar: 'conexiones', leccion: 'acotar', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('conexiones/acotar', 'Síntomas de una skill mal acotada'),
  },
  {
    id: 'skills-terceros',
    titulo: 'Skills y plugins de terceros',
    resumen: 'Instalar, adaptar, escribir la tuya o descartar: las preguntas en orden y los síntomas de una pieza de terceros mal elegida.',
    pilar: 'conexiones', leccion: 'auditar', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('conexiones/auditar', 'Síntomas de una pieza de terceros mal elegida'),
  },
  {
    id: 'servidor-mcp',
    titulo: 'Dar datos a Claude con MCP',
    resumen: 'Pegar, archivo, servidor propio o de terceros: qué ve Claude con cada opción, las preguntas para decidir y los síntomas de un servidor mal planteado.',
    pilar: 'conexiones', leccion: 'mcp', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('conexiones/mcp', 'Síntomas de un servidor MCP mal planteado'),
  },
  {
    id: 'plugin-equipo',
    titulo: 'Compartir tu método con un plugin',
    resumen: 'Repositorio, carpeta personal, carpeta del plugin o marketplace: cuándo usar cada uno y los síntomas de un plugin mal planteado.',
    pilar: 'conexiones', leccion: 'plugins', actualizada: '2026-11-19',
    cuerpo: () => fichaDecision('conexiones/plugins', 'Síntomas de un plugin mal planteado'),
  },
];
