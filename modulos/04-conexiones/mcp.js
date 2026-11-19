// Pilar 04, lección "MCP: Claude consulta tus datos sin ver a las personas" (formato v3)
// Fuentes: code.claude.com/docs/en/mcp y SDK oficial de MCP para Python v2 (py.sdk.modelcontextprotocol.io). Ver docs/fuentes.md.
// Caso: un servidor MCP propio, hr-kpi, que solo devuelve agregados con un mínimo de 5 personas por grupo.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const AMBITOS_INSTALACION = [
    { id: 'local', donde: 'Local (por defecto)', ruta: '~/.claude.json', quien: 'Solo tú, solo en este proyecto.', cuando: 'Para probar un servidor antes de compartirlo.' },
    { id: 'project', donde: 'Proyecto', ruta: '.mcp.json en la raíz', quien: 'Todo el que clone el repositorio. Claude Code pide aprobación antes de usarlo.', cuando: 'El servidor del Copiloto: viaja con git, como el comando.' },
    { id: 'user', donde: 'Usuario', ruta: '~/.claude.json', quien: 'Solo tú, en todos tus proyectos.', cuando: 'Herramientas tuyas que no dependen de un proyecto.' },
  ];

  const A_FONDO = [
    { t: 'Qué es MCP', d: 'Model Context Protocol: un estándar para darle a Claude herramientas que consultan o hacen cosas en otros sistemas. Un servidor MCP es un programa que ofrece esas herramientas; Claude Code se conecta a él y las usa como las suyas.' },
    { t: 'Cómo se conecta', d: `Un servidor local se arranca como un proceso y habla por la entrada y salida estándar (stdio). Uno remoto se conecta por HTTP. Se registran con ${codigo('claude mcp add')}; el ${codigo('--')} separa las opciones de Claude del comando que arranca el servidor.` },
    { t: 'Coste en contexto', d: 'Con la búsqueda de herramientas (activada por defecto), al arrancar solo se cargan los nombres; la definición entra cuando Claude la necesita. Lo que sí entra entero es el resultado: aviso a partir de 10.000 tokens, máximo 25.000 por defecto.' },
    { t: 'Permisos con nombre propio', d: `Cada herramienta se llama ${codigo('mcp__servidor__herramienta')}, por ejemplo ${codigo('mcp__hr-kpi__kpi_mes')}. Se permite, se pregunta o se prohíbe en settings.json como cualquier otra.` },
    { t: 'Confianza e inyección', d: 'La guía oficial pide verificar cada servidor antes de conectarlo. Los que traen contenido externo (webs, correos, documentos) pueden colar instrucciones escondidas: inyección de prompt. Los del proyecto (.mcp.json) piden aprobación al abrirse.' },
    { t: 'El servidor solo es una barrera si es el único camino', d: 'Si Claude puede leer también la carpeta de datos, la rodeará. El servidor decide qué sale; los permisos (pilar 06) cierran los otros caminos.' },
  ];

  const SERVIDOR = `"""Servidor MCP del Copiloto: da a Claude KPI agregados, nunca filas de personas.
SDK oficial de MCP para Python, versión 2 (requiere Python 3.11 o superior).
"""
from pathlib import Path

from mcp.server import MCPServer

RAIZ = Path(__file__).resolve().parent.parent          # la raíz de people-analytics
DATOS = RAIZ / "datos" / "ficticios" / "plantilla.csv"  # forma de People Connect; mientras desarrollamos, solo ficticios
MINIMO_GRUPO = 5                                        # ningún grupo con menos personas sale del servidor

mcp = MCPServer("hr-kpi")


@mcp.tool()
def kpi_mes(mes: str) -> dict:
    """KPI de plantilla de un mes (formato AAAA-MM): plantilla media, altas,
    bajas voluntarias e involuntarias y rotación voluntaria. Solo totales."""
    ...  # reutiliza las funciones de src/kpis.py: aquí no se calcula nada nuevo


@mcp.tool()
def kpi_por_grupo(mes: str, grupo: str) -> list[dict]:
    """Los mismos KPI agrupados por 'departamento' o 'pais'. Los grupos de menos
    de 5 personas se devuelven juntos como 'Otros'."""
    ...


if __name__ == "__main__":
    mcp.run()   # sin argumentos: habla con Claude Code por stdio`;

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Cuatro formas de dar datos a Claude',
    cols: ['Qué ve Claude', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Pegar en el chat', celdas: ['Lo que pegas, entero.', 'Pocos datos ya agregados o públicos.', 'Hay datos de personas, o lo repites cada mes.'] },
      { nombre: 'Archivo del proyecto', celdas: ['Todo el archivo, si lo lee.', 'Datos ficticios o sin información personal.', 'Es la exportación real de People Connect con nombres y salarios.'] },
      { nombre: 'Servidor MCP propio', celdas: ['Solo lo que tus herramientas devuelven.', 'Datos sensibles de los que Claude solo necesita totales.', 'Necesitas que Claude explore libremente: entonces no es el caso para MCP.'] },
      { nombre: 'Servidor MCP de terceros', celdas: ['Lo que ese servidor decida devolver.', 'Sistemas externos con servidor oficial y auditado (pilar 04, auditar).', 'No sabes qué devuelve ni adónde envía lo que le pides.'] },
    ],
    nota: 'Principio de minimización: dale a Claude lo mínimo que necesita para la tarea. Para el informe del cierre, eso son totales, no personas.',
  };

  const ARBOL = {
    id: 'mcp-arbol',
    titulo: '¿Cómo le doy estos datos a Claude?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Los datos son ficticios, públicos o ya agregados sin nadie identificable?', si: 'archivo', no: 'q2' },
      q2: { p: '¿Claude necesita ver filas de personas para hacer la tarea?', ayuda: 'Para redactar el informe del cierre, no. Para corregir errores de una exportación, quizá sí.', si: 'humano', no: 'q3' },
      q3: { p: '¿Existe un servidor oficial del sistema, auditado y aprobado por tu empresa?', si: 'terceros', no: 'propio' },
    },
    resultados: {
      archivo: { t: 'Un archivo del proyecto basta', porque: 'Sin datos personales, no hace falta una capa más.', ojo: 'Comprueba que de verdad no hay nadie identificable: un grupo de 2 personas lo es.' },
      humano: { t: 'Hazlo tú, o con datos seudonimizados', porque: 'Si la tarea exige ver personas, la IA no debería verlas con nombre y salario.', ojo: 'Quita identificadores antes (pilar 06) o haz esa parte sin IA.' },
      terceros: { t: 'Servidor oficial, auditado', porque: 'No reinventas la conexión y la empresa ya lo ha revisado.', ojo: 'Limita con permisos qué herramientas puede usar Claude y prueba qué devuelve.' },
      propio: { t: 'Tu propio servidor MCP, solo con agregados', porque: 'Tú decides qué preguntas se pueden hacer y qué sale: totales, con supresión de grupos pequeños.', ojo: 'Demuéstralo con tests, y cierra con permisos el acceso directo a los archivos.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'En la conversación aparecen nombres de empleados aunque uso el servidor.', causa: 'Claude leyó el archivo directamente, o una herramienta devuelve filas.', arreglo: 'Revisa qué devuelve cada herramienta y prohíbe con permisos leer datos/crudos/.' },
    { sintoma: '/mcp dice que hr-kpi no conecta.', causa: 'Ruta o versión de Python, o el paquete mcp no instalado en ese Python.', arreglo: 'Ejecuta el mismo comando del .mcp.json a mano en la terminal y lee el error.' },
    { sintoma: 'Claude no usa el servidor y prefiere leer el CSV.', causa: 'Puede leer el CSV y las herramientas no dicen para qué sirven.', arreglo: 'Docstrings claros en cada herramienta y permisos que cierren el acceso al CSV.' },
    { sintoma: 'Aviso de que la salida de una herramienta es enorme.', causa: 'La herramienta devuelve demasiadas filas.', arreglo: 'Devuelve totales o paginado; si devuelve filas, probablemente no debería existir.' },
    { sintoma: 'Una tabla por departamento permite saber quién se fue de un equipo de 3.', causa: 'Falta supresión de grupos pequeños.', arreglo: 'El servidor agrupa en “Otros” todo grupo de menos de 5 personas, con un test que lo comprueba.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { si: 'La expongo', ask: 'Sí, pero con permiso “ask”', no: 'No la expongo' };
  const CASOS_1 = [
    { s: 'kpi_mes("2026-10"): plantilla media, altas, bajas y rotación del mes. Solo totales.', ok: 'si', por: 'Agregados, sin personas y sin cambiar nada.' },
    { s: 'kpi_por_grupo("2026-10", "departamento"), con los grupos de menos de 5 personas juntos en “Otros”.', ok: 'si', por: 'Agregado con supresión de grupos pequeños: nadie es identificable por descarte.' },
    { s: 'empleados_baja("2026-10"): nombre, DNI, salario y motivo de cada baja.', ok: 'no', por: 'Filas de personas. Lo que no se expone no se puede filtrar.' },
    { s: 'consulta_sql(texto): ejecuta la consulta que Claude escriba contra la base de datos de People Connect.', ok: 'no', por: 'Una puerta abierta: el servidor debe decidir qué se puede preguntar, no Claude.' },
    { s: 'guardar_informe(mes, texto): escribe el informe en la carpeta compartida de RR. HH.', ok: 'ask', por: 'Cambia algo fuera del proyecto y lo verá más gente: que Claude Code te pregunte cada vez.' },
  ];

  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> precio_cierre(ticker, fecha): el cierre de un día.', ok: 'si', por: 'Dato público y de solo lectura.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> enviar_orden(ticker, cantidad): compra o vende en tu cuenta real.', ok: 'no', por: 'Mueve dinero real. En un proyecto de estudio, ni con “ask”.' },
    { s: '<span class="text-tenue">Vivienda ·</span> serie_eurostat(codigo, pais): descarga una serie estadística.', ok: 'si', por: 'Pública y de solo lectura.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> brecha_por_grupo(grupo): brecha media por grupo profesional, sin grupos de menos de 5.', ok: 'si', por: 'Agregado con supresión: lo que necesita el informe.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> salario(id_empleado): salario de una persona.', ok: 'no', por: 'Dato individual y sensible: no debe existir esa herramienta.' },
    { s: '<span class="text-tenue">Operaciones ·</span> crear_incidencia(texto): abre una incidencia en el sistema del turno.', ok: 'ask', por: 'Escribe en un sistema que otros ven: con confirmación.' },
  ];

  const OPCIONES_3 = { bien: 'Está bien', fuga: 'Sigue habiendo un camino a los datos', grande: 'Devuelve demasiado', confianza: 'Servidor sin verificar' };
  const CASOS_3 = [
    { s: '“Tenemos hr-kpi, pero Claude también puede leer datos/crudos/ sin restricciones.”', ok: 'fuga', por: 'El servidor solo protege si es el único camino: deny en permisos.' },
    { s: '“La herramienta plantilla_mes devuelve las 12.000 filas para que Claude calcule.”', ok: 'grande', por: 'Filas de personas y una salida enorme: calcula en el servidor y devuelve totales.' },
    { s: '“Conectamos un servidor MCP que encontramos en GitHub para leer el correo de RR. HH.”', ok: 'confianza', por: 'Correos con datos personales y posibles instrucciones escondidas: auditarlo antes (lección anterior).' },
    { s: '“Herramientas de solo lectura, totales con supresión de grupos, tests y deny sobre datos/crudos/.”', ok: 'bien', por: 'Diseño, prueba y barrera: completo.' },
  ];

  const RETO_SOLUCION = `Servidor MCP "clima-kpi" · herramientas

1. participacion(trimestre, grupo)        → % de respuesta por grupo; grupos < 5 respuestas en "Otros"
2. indicadores(trimestre, grupo)          → eNPS y favorabilidad por bloque; misma supresión
3. temas(trimestre, grupo)                → recuento de comentarios por tema (ya clasificados); sin texto

NO expongo:
- comentarios(trimestre): el texto libre puede identificar a la persona ("soy la única de noche en Logística")
  y puede contener instrucciones escondidas. Si hace falta leerlos, se hace en el pipeline del pilar 03,
  no a través de una herramienta abierta.

Tests:
- ninguna salida con grupos < 5
- ninguna salida contiene texto de comentarios
- los totales coinciden con src/clima.py`;

  // ---------- Etapa 4 · Aplicar ----------
  const COMENTADO = {
    titulo: 'Pedir a Claude el servidor MCP (con las reglas de privacidad por delante)',
    encargo: 'Que Claude calcule el informe sin ver a ningún empleado.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Poder decirle a la delegada de protección de datos que la IA solo ve totales, y demostrarlo.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Qué funciones de cálculo ya tengo (src/kpis.py) y la regla de los cinco. Se lo digo.',
      '<span class="text-white">¿Cómo se verifica?</span> Con tests que buscan identificadores y grupos pequeños en la salida, no con una revisión a ojo.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que añada una herramienta “útil” que devuelva filas, o que lea los datos reales. Lo prohíbo por escrito.',
    ],
    partes: [
      { etiqueta: 'Contexto', texto: 'Voy a crear un servidor MCP para el Copiloto que da a Claude KPI de plantilla agregados. Los cálculos ya existen en src/kpis.py. Los datos tienen la forma de una exportación de People Connect; usa solo datos/ficticios/plantilla.csv.', por: 'Reutilizar src/kpis.py evita dos cálculos distintos de la misma cifra.' },
      { etiqueta: 'La tarea', texto: 'Crea src/mcp_kpi.py con el SDK oficial de MCP para Python, versión 2 (from mcp.server import MCPServer), con dos herramientas: kpi_mes(mes) y kpi_por_grupo(mes, grupo), siguiendo esta plantilla: [pega la plantilla].', por: 'Nombrar la versión del SDK evita que use la API antigua (FastMCP), que cambió en la versión 2.' },
      { etiqueta: 'Las reglas de privacidad', texto: 'Reglas que no se negocian: ninguna herramienta devuelve filas de personas ni columnas como id_empleado o salario; los grupos de menos de 5 personas se juntan en "Otros"; no añadas ninguna herramienta que no te haya pedido.', por: 'Las reglas van antes del código y explícitas: lo “útil” que añadiría Claude por iniciativa es justo el riesgo.' },
      { etiqueta: 'Verificación', texto: 'Escribe tests/test_mcp_kpi.py que compruebe esas reglas sobre la salida real (ningún identificador, ningún grupo menor de 5, totales iguales a src/kpis.py) y ejecútalo. Enséñame el resultado.', por: 'La privacidad se demuestra con un test que puedes enseñar, no con una promesa.' },
    ],
    descartado: '“Conecta Claude a nuestros datos de RR. HH. con MCP.” Probablemente acabaría en una herramienta que lee el archivo entero o ejecuta consultas libres: lo contrario de lo que buscas.',
    cierre: 'El mismo patrón sirve para cualquier dato sensible: herramientas cerradas, agregados, supresión y tests.',
  };

  const AMBITOS = {
    intro: 'Un servidor MCP propio es siempre lo mismo: tú decides qué preguntas se pueden hacer. Cambia qué es sensible.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Servidor de precios para el TFM.', cambia: 'Herramientas de solo lectura con fecha obligatoria: precio_cierre(ticker, fecha), nunca “todos los precios”.', riesgo: 'Una herramienta que devuelve datos futuros a la fecha de la señal crea fuga de información.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Servidor que envuelve la API de Eurostat.', cambia: 'Datos públicos: el servidor sirve para fijar versiones y unidades, no para proteger personas.', riesgo: 'Respuestas enormes: devuelve la serie filtrada, no la tabla entera.' },
      { ambito: 'Brecha salarial', caso: 'Servidor de retribuciones.', cambia: 'Supresión aún más estricta: grupo profesional × género puede dejar grupos de 1.', riesgo: 'Combinar dos herramientas agregadas puede permitir deducir un salario: piensa también en cruces.' },
    ],
  };

  window.LECCIONES['conexiones/mcp'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "servidor-mcp"
    html: () => `
      ${encargo({
        cita: 'Para el informe solo necesitas totales. ¿Por qué Claude tiene que ver la exportación con nombres y salarios?',
        quien: 'La delegada de protección de datos, cuando le explicas el Copiloto.',
        texto: 'Tiene razón. Hasta ahora, para que Claude calcule, le das el CSV de People Connect entero: ve a cada persona. Un servidor MCP cambia la pregunta. En lugar de darle el archivo, le das herramientas (“dame los KPI de octubre”), y el servidor, que es código tuyo, decide qué sale: totales, nunca filas, y ningún grupo de menos de cinco personas.',
      })}

      ${etapa(1, 'Entender', 'Qué es MCP, cómo se conecta, cuánto cuesta y por qué un servidor propio es una herramienta de privacidad.')}

      <section class="space-y-4">
        ${apartado('Darle manos a Claude, sin darle los datos')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Hay servidores ya hechos (Google Drive, bases de datos, GitHub…) y puedes escribir el tuyo en pocas líneas. Para un analista de RR. HH., el propio es la pieza clave: <span class="text-white">tú decides qué datos existen para Claude</span>.</p>
        ${caja('Dos formas de dar datos a Claude', `
          <div class="grid gap-3 sm:grid-cols-2">
            <div class="rounded-md border border-[#B91C1C]/40 p-3">
              <p class="font-medium text-[#B91C1C]">Le das el archivo</p>
              <p class="mt-1 text-sm">Claude lee la exportación: ve nombres, salarios y bajas de cada persona, y todo entra en su contexto.</p>
            </div>
            <div class="rounded-md border border-ok/50 p-3">
              <p class="font-medium text-ok">Le das una herramienta</p>
              <p class="mt-1 text-sm">Claude pide kpi_mes("2026-10") y recibe seis números. El archivo no sale de tu código.</p>
            </div>
          </div>
        `)}
      </section>

      ${esquema({
        titulo: 'una consulta a través de hr-kpi',
        nodos: [
          { quien: 'Tú', t: '“Rotación por departamento”', d: 'En el chat o dentro de /cierre-mensual.' },
          { quien: 'Claude', t: 'Llama a kpi_por_grupo', d: 'No lee ningún archivo de datos.' },
          { quien: 'Código', t: 'El servidor calcula', d: 'Con src/kpis.py, sobre la exportación.' },
          { quien: 'Código', t: 'Agrega y suprime', d: 'Grupos de menos de 5, en “Otros”.' },
          { quien: 'Claude', t: 'Recibe totales', d: 'Redacta sin haber visto a nadie.' },
        ],
        nota: 'Todo lo que tiene datos personales ocurre en la zona de código. Claude solo ve la última caja.',
      })}

      ${aFondo('Cómo funciona MCP por dentro', A_FONDO)}

      ${dondeVa(AMBITOS_INSTALACION, 'project', `Se registra con ${codigo('claude mcp add --scope project hr-kpi -- python src/mcp_kpi.py')}. Después, ${codigo('/mcp')} muestra si está conectado.`)}

      ${etapa(2, 'Decidir', 'Cómo dar cada dato a Claude, y qué herramientas debe ofrecer tu servidor.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de un servidor MCP mal planteado', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Diseñar un servidor es decidir qué preguntas se pueden hacer. Tres niveles y un reto.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Las herramientas de hr-kpi')}
        ${decide({ id: 'mcp-1', titulo: 'Cinco herramientas candidatas', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Servidores de otros proyectos')}
        ${decide({ id: 'mcp-2', titulo: 'Seis herramientas de cuatro proyectos', opciones: OPCIONES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica montajes ajenos')}
        ${decide({ id: 'mcp-3', titulo: 'Cuatro montajes con MCP', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Las herramientas de un servidor para la encuesta de clima',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Diseña las herramientas de un servidor clima-kpi: qué expones, qué devuelve cada una, qué no expones nunca y qué tests lo demostrarían.',
        pistas: [
          '¿Un comentario abierto puede identificar a alguien aunque no lleve nombre?',
          '¿Qué riesgo, además de la privacidad, tiene dar texto libre de terceros a Claude?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'No exponer el texto libre protege de dos riesgos a la vez: identificación e inyección de prompt.',
          'Los tests prueban la salida, no el código: es lo que puedes enseñar a protección de datos.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Tu servidor hr-kpi, con la prueba de que no sale ninguna persona.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: el servidor con la privacidad por delante')}
        ${promptComentado(COMENTADO)}
      </section>

      ${plantilla('src/mcp_kpi.py', SERVIDOR, 'Es un esqueleto: los puntos suspensivos los rellenas con tus funciones de src/kpis.py. El servidor no calcula nada nuevo, solo decide qué sale.')}

      ${construimos({
        titulo: 'El servidor MCP hr-kpi',
        tiempo: '40 min',
        donde: 'En people-analytics, con Claude Code. Solo datos ficticios.',
        pasos: [
          { t: 'Instala el SDK oficial', copiar: 'pip install "mcp[cli]"', espera: 'El paquete mcp instalado. Necesita Python 3.11 o superior: compruébalo con python --version.' },
          { t: 'Escribe el servidor y sus tests', detalle: 'Usa el prompt comentado de arriba con la plantilla.', espera: 'src/mcp_kpi.py corto, que importa tus funciones, y tests/test_mcp_kpi.py en verde.' },
          { t: 'Regístralo para el proyecto', copiar: 'claude mcp add --scope project hr-kpi -- python src/mcp_kpi.py', espera: 'Aparece .mcp.json en la raíz. Al abrir Claude Code te pide aprobar el servidor: apruébalo, y /mcp lo muestra conectado.' },
          { t: 'Úsalo desde Claude', detalle: 'En una sesión nueva:', copiar: 'Usando solo las herramientas de hr-kpi, dime la rotación voluntaria de octubre de 2026 por departamento y compárala con septiembre. No leas ningún archivo de datos/.', espera: 'Claude llama a mcp__hr-kpi__kpi_por_grupo y responde con totales. En la conversación no aparece ninguna persona.' },
          { t: 'Guárdalo', detalle: 'Haz un commit con src/mcp_kpi.py, los tests y .mcp.json: "Servidor MCP hr-kpi: solo agregados (pilar 04)". En el pilar 06 cerrarás el acceso directo a datos/crudos/.', espera: 'Marta tendrá el servidor al hacer git pull.' },
        ],
      })}

      ${hazloAhora({
        minutos: 15,
        texto: 'Revisa la última vez que pasaste datos de RR. HH. a una IA. ¿Necesitaba las filas, o le habría bastado una tabla agregada? La próxima vez, agrega tú en Excel o Power BI y pásale solo el resumen, sin grupos de menos de 5.',
        entregable: 'el principio de minimización de datos aplicado a tu forma de trabajar desde hoy.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('servidor-mcp', 'Dar datos a Claude con MCP', 'Cuatro formas de darle datos, las preguntas para decidir y los síntomas de un servidor mal planteado.')}

      ${versionCliente('Esta es la frase que abre la puerta en RR. HH.: “la IA nunca ve a ningún empleado, solo totales, y ningún grupo de menos de cinco personas”. Con un servidor propio puedes demostrarlo con tests. Para la delegada de protección de datos del cliente, eso vale más que cualquier demo.')}

      ${piezaInsignia('El Copiloto tiene su servidor MCP hr-kpi: Claude consulta los KPI agregados con herramientas, los grupos pequeños se agrupan en “Otros” y un test demuestra que no sale ninguna persona.')}

      ${repaso([
        { p: '¿Qué diferencia hay entre darle a Claude el archivo y darle una herramienta MCP?', r: 'Con el archivo ve a cada persona; con la herramienta recibe solo lo que tu servidor decide devolver.' },
        { p: '¿Por qué no se expone una herramienta “consulta_sql” libre?', r: 'Porque Claude podría pedir cualquier fila: el servidor debe decidir qué preguntas se pueden hacer.' },
        { p: '¿Qué ámbito usas para que el servidor llegue al equipo, y dónde se guarda?', r: 'Proyecto: .mcp.json en la raíz, viaja con git y Claude Code pide aprobarlo.' },
        { p: '¿Cuándo deja de ser una barrera el servidor?', r: 'Cuando Claude puede leer los datos por otro camino. Se cierra con permisos (pilar 06).' },
        { p: '¿Qué parte de MCP sí ocupa contexto entero?', r: 'El resultado de cada herramienta. Por eso conviene devolver totales.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “Connect Claude Code to tools via MCP” (code.claude.com/docs/en/mcp), y SDK oficial de MCP para Python v2 (py.sdk.modelcontextprotocol.io), consultados en noviembre de 2026.')}
    `,
  };
})();
