// VERIFICADO 2026-12-11 (web): cinco patrones con puertas, secciones y votación, subtareas imprevisibles y criterios claros (building-effective-agents); subagentes en .claude/agents/ con cabecera YAML y description que decide la delegación (sub-agents); 15× tokens y trabajo duplicado por encargos vagos (multi-agent-research-system).
// Tema 12.3 (módulo 06, id 06-02) · La mini oficina: los patrones de trabajo entre agentes — FORMATO 10, reescritura del v7/v8 «Patrones de orquestación» (2026-12-11).
// Cuatro lecciones: la oficina y las dos primeras formas (cadena y enrutador), varios a la vez y reparto sobre la marcha, uno escribe y otro revisa
// (con la vida real) y cuándo la oficina es demasiado. Analogía única y visible: una mini oficina con una jefa (el agente que coordina) y mesas (subagentes).
// Supone lo explicado en 12.1 (el bucle del agente) y 12.2 (cuándo compensa un agente). Datos de los casos: todos ficticios.
// Hábito de este tema (lección l4): «el patrón más simple que funcione» (id 'escalon' en js/datos/habitos.js); se sube de escalón solo por un fallo concreto.
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; todo sigue lo conocido de la documentación y debe comprobarse antes de publicar):
// A) https://www.anthropic.com/engineering/building-effective-agents
//   1. Anthropic distingue flujos (el código fija el orden) de agentes (el modelo decide) y aconseja empezar por lo más simple.
//   2. Describe cinco patrones: encadenar (prompt chaining), enrutar (routing), paralelizar (parallelization, con dos variantes: secciones y votación),
//      orquestador-trabajadores (orchestrator-workers) y evaluador-optimizador (evaluator-optimizer).
//   3. Encadenar: cada paso procesa la salida del anterior; se pueden añadir comprobaciones programáticas («gates») entre pasos.
//   4. Enrutar: clasifica la entrada y la dirige a una tarea especializada; sirve con categorías distintas que se pueden clasificar con precisión.
//   5. Paralelizar: secciones (subtareas independientes a la vez) y votación (la misma tarea varias veces para ganar confianza).
//   6. Orquestador-trabajadores: un modelo central divide la tarea en subtareas que no se conocen de antemano, las delega y sintetiza; encaja cuando no se pueden prever las subtareas.
//   7. Evaluador-optimizador: un modelo genera y otro evalúa en un bucle; funciona con criterios claros y cuando la iteración aporta una mejora medible.
// B) https://code.claude.com/docs/en/sub-agents
//   8. Un subagente es un archivo Markdown con cabecera YAML en .claude/agents/ (del proyecto) o en la carpeta del usuario (personal).
//   9. Cada subagente tiene su propio contexto, sus instrucciones y las herramientas que se le permitan; Claude decide cuándo delegar leyendo su description.
//  10. El subagente trabaja aparte y devuelve a la conversación principal un resultado (un resumen), no todo lo que leyó.
// C) https://www.anthropic.com/engineering/multi-agent-research-system (NO está en la lista del encargo; verificada el 2026-12-08 en la lección anterior y sin volver a comprobar)
//  11. Un agente gasta del orden de 4 veces los tokens de un chat y un sistema de varios agentes, del orden de 15 veces; los encargos vagos a los trabajadores producen trabajo duplicado.
// D) Sin fuente (no comprobable aquí):
//  12. «En vídeos y comunidades es habitual ver oficinas de subagentes montadas en Claude Code»: observación del encargo, sin cifra ni canal concreto. Los vídeos los añade quien encarga el tema.
//  Hecho del propio repositorio (comprobado): esta academia tiene un subagente redactor de temas en .claude/agents/redactor-tema.md.
// Vídeo: ninguno (lo añade quien encarga el tema).
window.LECCIONES_V5['06-02'] = {
  id: '06-02',
  modulo: '06',
  orden: 3,
  formato: 10,
  etiqueta: '12.3',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'La mini oficina: los patrones de trabajo entre agentes',
  subtitulo: 'Cinco formas de repartir un trabajo entre una jefa y sus ayudantes, cómo reconocerlas, cuándo sobra la oficina y cómo elegir la más sencilla que funcione',
  minutos: 55,
  dominios: ['D1', 'D2'],
  portada: {
    podras: [
      'Imaginar un agente y sus ayudantes como una oficina pequeña: una jefa que reparte y mesas que trabajan.',
      'Reconocer las cinco formas habituales de repartir un trabajo y qué fallo resuelve cada una.',
      'Escribir una nota de encargo que un ayudante pueda cumplir sin haber oído tu conversación.',
      'Decidir cuándo una oficina sobra y elegir la forma más sencilla que resuelve una tarea de RR. HH.'
    ],
    porque: 'Cuando un cliente pide «un agente que lo haga todo», casi nunca necesita un equipo de agentes: necesita la forma de trabajo adecuada para su tarea. Quien distingue las cinco formas ahorra coste, evita errores que nadie ve y puede explicarle a un comité por qué elige una solución sencilla.',
    requisitos: [
      'Haber visto 12.1 (cómo trabaja un agente en bucle) y 12.2 (cuándo compensa un agente).',
      'Saber qué es un prompt y un archivo de texto con instrucciones.'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics el plano de su oficina: qué parte del informe mensual va en fila, cuál a su especialista, cuál en paralelo y dónde decide una persona.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'La oficina, uno detrás de otro y cada uno a su mesa',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Una oficina para tu agente',
          texto: [
            'Imagina una oficina pequeña. La jefa recibe el encargo, lo reparte y revisa lo que le traen. En Claude Code, esa jefa es tu agente principal, que en los vídeos y en la documentación llaman <strong>orquestador</strong> (<em>orchestrator</em>): el que coordina el trabajo.',
            'Cada persona de la oficina es un <strong>subagente</strong> (<em>subagent</em>): un ayudante con una sola tarea, su propia mesa y su propia memoria de trabajo. No ha oído tu conversación: solo sabe lo que dice la nota que le da la jefa.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['La jefa', 'Recibe el encargo, reparte notas, revisa y entrega.'],
              ['Las mesas', 'Cada ayudante trabaja en la suya, con sus instrucciones.'],
              ['La nota', 'Lo único que un ayudante sabe del encargo.'],
              ['El informe', 'Lo único que la jefa recibe de vuelta.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cinco formas de repartir el trabajo',
          texto: [
            'En una oficina hay pocas formas de repartir un trabajo, y se repiten en casi todos los proyectos. Cada una se llama <strong>patrón</strong> (<em>pattern</em>): una solución que se ha probado muchas veces para un problema que vuelve a aparecer. Anthropic, la empresa que crea Claude, describe cinco en su guía sobre agentes eficaces.',
            'Las verás una a una, con su oficina. Ahora solo la imagen general: lo importante de cada una es quién decide el orden y cuántas mesas trabajan a la vez.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Uno detrás de otro', 'Cada mesa usa lo que entregó la anterior.'],
              ['Cada petición a su mesa', 'La jefa elige a la especialista que corresponde.'],
              ['Varios a la vez', 'Las partes se reparten o se repite la misma tarea.'],
              ['Reparto sobre la marcha', 'La jefa decide cuántas mesas hacen falta al leer el encargo.'],
              ['Uno escribe y otro revisa', 'Un ayudante redacta y otro lo comprueba con criterios.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'La jefa reparte un trabajo a un subagente. ¿Qué debe llevar la nota para que pueda cumplirla?',
            o: [
              ['Solo «haz la parte de bajas»: ya se espabilará', false, 'Sin objetivo, material ni formato, el ayudante adivina: devolverá algo que no puedes juntar con el resto.'],
              ['Toda la conversación que has tenido con la jefa, por si acaso', false, 'Llena su memoria de ruido, cuesta más y puede arrastrar datos que no necesita.'],
              ['Qué debe lograr, con qué material, en qué formato entregarlo y qué no es suyo', true, 'Es lo único que sabe del encargo: si falta algo de esto, falta en su trabajo.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Uno detrás de otro: la cadena',
          texto: [
            'La forma más simple es la <strong>cadena</strong> (<em>prompt chaining</em>): el trabajo se divide en pasos y cada subagente usa lo que entregó el anterior. Como en una línea de montaje: uno saca las cifras, otro calcula las tasas y otro escribe el resumen.',
            'Entre un paso y el siguiente puedes poner una <strong>puerta</strong> (<em>gate</em>): una comprobación que decide si el trabajo pasa. Si las cifras no cuadran, no avanza. Así un error se frena donde nace, antes de contagiar al resto.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Cadena: el informe mensual de bajas, paso a paso',
          encargo: 'Informe mensual de bajas voluntarias',
          jefe: { nombre: 'la jefa', hace: 'pasa cada informe al siguiente y comprueba' },
          equipo: [['Extractor', 'saca las cifras de la exportación'], ['Analista', 'calcula las tasas'], ['Redactor', 'escribe el resumen']],
          carpeta: ['1-cifras.md', '2-tasas.md', '3-resumen.md'],
          pasos: [
            ['encargo', 'Pides el informe de bajas del mes', 'Das el objetivo y los datos ficticios de la exportación. La jefa sabe que el trabajo va en tres pasos y en este orden, porque el segundo necesita lo que entrega el primero.'],
            ['reparte', 'Solo el extractor recibe la exportación', 'Los demás esperan. Cada mesa recibe únicamente lo que necesita: así no hay material de sobra ni confusiones.'],
            ['trabajan', 'El extractor saca las cifras', 'Lee la exportación y deja sus cifras en 1-cifras.md. Si falta un dato, dice que falta en vez de inventarlo.'],
            ['informes', 'La jefa pasa la puerta', 'Comprueba que el total de bajas por área coincide con el total de la exportación. Si no cuadra, devuelve el trabajo al extractor con el motivo; si cuadra, avanza.'],
            ['reparte', 'Las cifras pasan al analista', 'La salida del paso 1 es la entrada del paso 2. Esa dependencia es lo que hace que sea una cadena y no un reparto a la vez.'],
            ['trabajan', 'El analista calcula las tasas', 'Divide las bajas entre la plantilla media de cada área y lo guarda en 2-tasas.md. Una cuenta tiene respuesta exacta: si puede hacerla una fórmula, mejor que a ojo.'],
            ['reparte', 'Las tasas pasan al redactor', 'Recibe solo 2-tasas.md, no la exportación entera. Menos material, menos ruido y menos coste.'],
            ['trabajan', 'El redactor escribe el resumen', 'Convierte las tasas en un texto de media página para dirección y lo guarda en 3-resumen.md.'],
            ['entrega', 'La jefa entrega y tú revisas', 'El resumen sale al final de la fila. Tú compruebas las cifras contra la exportación antes de enviarlo: la responsabilidad no se delega.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'En la oficina del informe de bajas, el extractor entrega una tasa de rotación del 140 %. ¿Qué hace la puerta?',
            o: [
              ['Deja pasar el dato: el analista ya lo corregirá', false, 'Un error que pasa se contagia: el analista y el redactor trabajarían con un dato absurdo.'],
              ['Frena el trabajo y lo devuelve al extractor con el motivo', true, 'Una comprobación exacta detecta lo imposible donde nace y dice por qué falla.'],
              ['Pide al redactor que lo explique con una nota al pie', false, 'Explicar un dato imposible no lo arregla; solo lo hace parecer razonable.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cada petición a su mesa: el enrutador',
          texto: [
            'A veces llegan peticiones de tipos distintos y no sabes cuál será la siguiente. El <strong>enrutador</strong> (<em>router</em>) es quien las recibe, decide de qué tipo es cada una y la manda a la mesa que sabe de eso. Cada mesa tiene instrucciones de especialista y las demás no gastan nada.',
            'Un buen enrutador también dice con qué seguridad clasifica. Si duda, no fuerza la petición hacia la mesa más parecida: la manda a una persona. Funciona bien cuando los tipos son claramente distintos y se pueden reconocer con precisión.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Enrutador: cada consulta, a su especialista',
          encargo: 'Consulta de una persona de la plantilla: «¿Cuántos días de vacaciones me quedan?»',
          jefe: { nombre: 'el recepcionista', hace: 'lee la consulta y elige mesa' },
          equipo: [['Nóminas', 'dudas de nómina y retenciones'], ['Vacaciones', 'días y permisos'], ['Formación', 'cursos y plazas']],
          carpeta: ['consultas/', 'respuestas/'],
          pasos: [
            ['encargo', 'Llega una consulta', 'Entra una consulta con datos ficticios. No sabes de antemano cuál será: mañana puede ser de nómina o de un curso.'],
            ['reparte', 'El recepcionista elige una sola mesa', 'Lee la consulta, la clasifica como «vacaciones» y dice con qué seguridad lo hace (alta, media o baja). Solo una mesa recibe el encargo.'],
            ['trabajan', 'Vacaciones responde con sus instrucciones', 'La mesa de Vacaciones solo sabe de vacaciones y por eso responde mejor que una mesa que supiera de todo. Las otras dos no gastan nada.'],
            ['informes', 'Vuelve la respuesta con su fuente', 'La respuesta trae el dato de dónde ha sacado los días, para poder comprobarla.'],
            ['reparte', 'Si duda, no elige', 'Si otra consulta mezcla nómina y vacaciones y la seguridad es baja, el recepcionista no la fuerza hacia la mesa más parecida: la manda a una persona.'],
            ['entrega', 'Sale la respuesta', 'Una persona revisa las respuestas de temas delicados, como la nómina, antes de que lleguen a quien preguntó.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Cadena o enrutador?',
            cajas: ['Cadena', 'Enrutador'],
            items: [
              ['Extraer cifras, calcular tasas y redactar, en ese orden', 0, 'Cada paso necesita lo que entregó el anterior: es una fila.'],
              ['Mandar cada consulta de la plantilla a nóminas, vacaciones o formación', 1, 'Tipos de entrada distintos: se elige una sola mesa para cada uno.'],
              ['Comprobar que el total de bajas cuadra antes de pasar al cálculo', 0, 'Una puerta entre dos pasos es parte de la cadena.'],
              ['Mandar a una persona la consulta que no se sabe clasificar', 1, 'Saber cuándo no clasificar también es trabajo del enrutador.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Varios a la vez y reparto sobre la marcha',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Varios a la vez: paralelizar y votar',
          texto: [
            '<strong>Paralelizar</strong> (<em>parallelization</em>) es poner a varios subagentes a trabajar a la vez, cada uno con una parte que ya conocías antes de empezar: cuatro áreas, doce informes, treinta anuncios. La jefa solo junta al final. Tardas lo que el más lento, no la suma de todos.',
            'La segunda forma es la <strong>votación</strong> (<em>voting</em>): la misma tarea se da a varias mesas por separado y una regla decide cómo se combinan. Se reserva para la pregunta donde un error sale caro, porque cuesta tantas veces el trabajo como mesas votan.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Paralelizar: cuatro áreas a la vez',
          encargo: 'Resumen de la encuesta de clima de cuatro áreas',
          jefe: { nombre: 'la jefa', hace: 'reparte la misma plantilla y junta' },
          equipo: [['Logística', 'comentarios de su área'], ['Ventas', 'comentarios de su área'], ['Finanzas', 'comentarios de su área'], ['Atención al cliente', 'comentarios de su área']],
          carpeta: ['areas/', 'resumen.md'],
          pasos: [
            ['encargo', 'Pides el resumen de las cuatro áreas', 'Sabes de antemano cuáles son las partes: cuatro áreas, y cada una es independiente de las demás.'],
            ['reparte', 'La misma nota con material distinto', 'Cada subagente recibe la misma plantilla de ficha y solo los comentarios de su área. Con una plantilla idéntica, luego se pueden juntar y comparar.'],
            ['trabajan', 'Las cuatro mesas trabajan a la vez', 'Ninguna espera a otra. Cada una tiene la memoria limpia, sin los comentarios de las demás áreas, y por eso no se mezclan.'],
            ['informes', 'Llegan cuatro fichas del mismo formato', 'Cada ficha cuenta los temas principales de su área y las cifras de su tabla.'],
            ['entrega', 'La jefa las junta en una tabla', 'Une las cuatro fichas en resumen.md. Para una pregunta delicada, como «¿algún comentario permite saber quién lo escribió?», haría falta una votación: la misma pregunta a tres mesas y una persona si no coinciden.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Hay que resumir los comentarios de seis áreas y, además, decidir si uno de ellos revela quién lo escribió. ¿Qué haces?',
            o: [
              ['Repartir las seis áreas entre mesas a la vez, y someter a votación solo la pregunta sobre la identidad', true, 'Las áreas son partes independientes: paralelo. La pregunta delicada es donde un error sale caro: votación solo ahí.'],
              ['Votar todo el resumen con tres mesas por área', false, 'Triplicas el coste de todo para proteger lo que solo es delicado en un punto.'],
              ['Una sola mesa para las seis áreas, para ahorrar', false, 'Mezcla las áreas en una sola memoria y tarda más; el reparto de partes conocidas es barato y limpio.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La jefa decide el reparto sobre la marcha',
          texto: [
            'En el <strong>orquestador-trabajadores</strong> (<em>orchestrator-workers</em>) la jefa lee el encargo y decide ella cuántas mesas abre y qué hace cada una. Se usa cuando no puedes saber las partes de antemano: dependen de lo que ponga en la entrada. Con otro diagnóstico habría abierto otras mesas.',
            'Parece paralelizar, pero hay una diferencia que mueve el dinero. Si conoces las partes, reparte tú y es más barato y predecible. Si las descubre la jefa al leer, ella gasta trabajo en decidir, y conviene ponerle un máximo de mesas.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['', 'Paralelizar', 'Orquestador-trabajadores'],
            filas: [
              ['¿Quién decide las partes?', 'Tú, antes de empezar', 'La jefa, al leer el encargo'],
              ['¿Cuándo se saben?', 'De antemano', 'Cuando llega la entrada'],
              ['Ejemplo', 'Resumir las cuatro áreas conocidas', 'Plan de formación según un diagnóstico'],
              ['Riesgo', 'Partes que no son independientes', 'Demasiadas mesas o mesas que repiten']
            ]
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Orquestador-trabajadores: la jefa decide el reparto',
          encargo: 'Plan de formación para un cliente, a partir de su diagnóstico',
          jefe: { nombre: 'la jefa', hace: 'lee el diagnóstico y decide qué mesas hacen falta' },
          equipo: [['Mesa 1', 'Excel para cierres'], ['Mesa 2', 'gestión de incidencias'], ['Mesa 3', 'comunicación con clientes']],
          carpeta: ['diagnostico.md', 'fichas/', 'plan.md'],
          pasos: [
            ['encargo', 'Pides el plan y das el diagnóstico', 'No sabes qué necesidades saldrán: depende de lo que haya escrito cada departamento. Por eso no puedes fijar las partes antes de empezar.'],
            ['reparte', 'La jefa lee y decide cuántas mesas abre', 'Encuentra tres necesidades distintas y abre tres mesas. Con otro diagnóstico habría abierto dos o cinco: el reparto sale de la entrada. Tú le has puesto un máximo de cuatro.'],
            ['reparte', 'Escribe una nota a cada mesa', 'Cada nota lleva el objetivo, las citas del diagnóstico que le tocan, el formato de la ficha y lo que no es suyo, para que dos mesas no hagan lo mismo.'],
            ['trabajan', 'Cada mesa prepara su ficha de módulo', 'Cada una trabaja con su parte, sin ver las otras. Si se sale de sus límites y toca lo de otra mesa, aparecerá un solape.'],
            ['informes', 'Vuelven tres fichas', 'La jefa solo ve las fichas, no todo lo que leyó cada mesa. Por eso la nota pedía un formato común.'],
            ['entrega', 'La jefa revisa solapes y huecos', 'Si dos fichas repiten un tema, las fusiona; si falta algo, lo añade. Guarda el resultado en plan.md y una persona lo revisa antes de enviarlo.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tienes 40 respuestas de una encuesta y 3 entrevistas con distintos departamentos. Hay que proponer acciones, pero no se sabe qué temas saldrán.',
            datos: [
              ['Partes', 'Desconocidas: dependen de lo que digan los departamentos'],
              ['Volumen', 'Mucho texto, de tres fuentes distintas'],
              ['Riesgo', 'Medio: lo revisa una persona antes de decidir'],
              ['Presupuesto', 'Limitado']
            ],
            o: [
              ['Paralelizar por departamento con una plantilla fija', false, 'Exige conocer las partes antes de empezar, y aquí salen de lo que digan; podrías perder un tema que cruza departamentos.'],
              ['Orquestador-trabajadores con un máximo de tres mesas y notas con límites', true, 'Las partes salen de la entrada. El máximo y los límites evitan mesas de sobra y trabajo repetido.'],
              ['Votación con cinco mesas sobre todo el material', false, 'Cinco veces el coste sin repartir nada: la votación sirve para una decisión delicada, no para descubrir las partes.']
            ],
            experto: 'La pregunta clave es quién conoce las partes. Si las conoces, repartes tú; si las descubre la lectura de la entrada, la jefa decide y tú le pones un máximo.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué lleva una buena nota de encargo',
          texto: [
            'Da igual la forma de la oficina: el trabajo de una mesa vale lo que vale su nota. Una buena nota lleva cuatro cosas, y si falta una, la mesa la inventa. Escríbela como si el ayudante acabara de llegar y no supiera nada del proyecto.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Objetivo', 'Qué debe lograr, con un resultado que puedas comprobar.'],
              ['Material', 'Solo la parte que le toca, no todo el expediente.'],
              ['Formato', 'Cómo entregar, igual para todas las mesas para poder juntarlo.'],
              ['Límites', 'Qué no es suyo y qué no puede hacer, para no duplicar ni tocar de más.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta nota que la jefa entrega a una mesa.',
            original: 'Haz la parte de Operaciones.',
            modelo: 'Objetivo: una ficha de módulo de formación que reduzca el tiempo de respuesta a incidencias en Operaciones. Material: solo las citas 7, 12 y 15 del diagnóstico ficticio. Formato: la ficha con módulo, objetivo medible, horas y evidencia. Límites: no trates herramientas de ofimática ni trato con clientes, que son de otras mesas, y no añadas datos que no estén en las citas. Si te falta información, dilo en lugar de inventarla.',
            mira: [
              'Un objetivo que se puede comprobar al terminar.',
              'Solo el material que necesita esa mesa.',
              'Un formato que permite juntar las fichas después.',
              'Límites que evitan trabajo repetido y datos inventados.'
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Uno escribe, otro revisa, y cómo se ve en la vida real',
      minutos: 12,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Uno escribe y otro revisa',
          texto: [
            'En el <strong>evaluador-optimizador</strong> (<em>evaluator-optimizer</em>) un subagente escribe un borrador y otro lo revisa con criterios escritos. Si no cumple, devuelve una lista de cambios y el primero lo corrige. Se repite hasta aprobar. Cada pasada se llama <em>vuelta</em>.',
            'Compensa cuando los criterios son claros y se pueden comprobar: «cada cifra está en la tabla» sirve; «que quede mejor» no. Y necesita un freno: un máximo de vueltas y, si no aprueba, una persona. Sin freno, el bucle puede no terminar nunca y seguir gastando.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Evaluador-optimizador: uno escribe, otro revisa',
          encargo: 'Comentario de absentismo para el comité de dirección',
          jefe: { nombre: 'la jefa', hace: 'cuenta las vueltas y decide cuándo parar' },
          equipo: [['Redactor', 'escribe el borrador'], ['Revisor', 'lo evalúa con criterios, sin reescribir']],
          carpeta: ['borrador.md', 'revision.md'],
          pasos: [
            ['encargo', 'Pides el comentario y escribes los criterios', 'Cada cifra está en la tabla, las causas se presentan como hipótesis y nadie queda identificado. Sin criterios escritos, el revisor no tiene con qué comparar.'],
            ['trabajan', 'El redactor escribe el primer borrador', 'Redacta con la tabla ficticia de absentismo y lo guarda en borrador.md.'],
            ['reparte', 'La jefa pasa el borrador y los criterios al revisor', 'El revisor es otra mesa, con su propia memoria: revisar el texto en la misma mesa que lo escribió tiende a darlo por bueno.'],
            ['trabajan', 'El revisor evalúa criterio a criterio', 'Dos de cuatro no se cumplen: una causa dicha como hecho y una frase demasiado larga. Lo anota en revision.md con la cita de cada fallo.'],
            ['informes', 'Vuelve una lista de cambios concretos', 'Un cambio por criterio que falla. No reescribe el texto: si lo hiciera, no sabrías qué ha cambiado.'],
            ['reparte', 'Segunda vuelta: la lista vuelve al redactor', 'Corrige solo lo señalado, sin tocar lo que ya estaba bien.'],
            ['informes', 'El revisor aprueba', 'Con los cuatro criterios cumplidos, el borrador queda aprobado en dos vueltas.'],
            ['entrega', 'La jefa entrega; el máximo eran tres vueltas', 'Si no hubiera aprobado en la tercera, el borrador habría ido a una persona con la lista de fallos. Aun aprobado, una persona lo lee antes del comité.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el diseño de una revisión automática del comentario de absentismo. Una línea es un riesgo de coste y de bloqueo. ¿Cuál?',
            lineas: [
              'Criterios escritos: cada cifra en la tabla, causas como hipótesis, nadie identificable.',
              'El revisor devuelve cumple o no cumple por criterio, citando el fragmento.',
              'El redactor y el revisor son dos mesas con su propia memoria.',
              'Se repite el ciclo hasta que el revisor apruebe, sin límite de vueltas.'
            ],
            fallo: 3,
            porque: 'Sin máximo de vueltas, un borrador que nunca cumple se revisa para siempre y el gasto no se detiene.',
            arreglo: 'Máximo de tres vueltas y, si no aprueba, entrega a una persona con la lista de fallos.'
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: empezar por lo simple',
          texto: [
            'En su guía sobre agentes, Anthropic recomienda empezar por la solución más sencilla y añadir complejidad solo cuando el resultado mejora de forma medible. Distingue los flujos, donde el código fija el orden de los pasos, de los agentes, donde decide el modelo.',
            'Por eso los cinco patrones de esta lección no son una escalera para subir por subir: cada uno resuelve un fallo concreto. Se añade una pieza porque un error real lo pide, y se mide si lo arregla.'
          ],
          fuente: { nombre: 'Anthropic · Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', oficial: true },
          aprende: [
            'La solución más simple que funcione es la buena, no la más impresionante.',
            'Cada patrón se justifica por un fallo concreto que arregla.',
            'Si no puedes medir que mejora, probablemente no compensa.'
          ]
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: la oficina de esta academia',
          texto: [
            'Esta academia tiene su propia oficina pequeña. Hay un subagente que redacta los temas siguiendo una guía de redacción, y un validador que comprueba sus reglas antes de dar nada por bueno. La jefa pide, la mesa redacta, una comprobación revisa y una persona decide.',
            'Es lo que se ve cada vez más en vídeos y comunidades de Claude Code: oficinas de subagentes, cada uno en un archivo de texto con su descripción, sus herramientas y sus instrucciones, versionados con el resto del proyecto.'
          ],
          fuente: { nombre: 'Claude Code · Subagents', url: 'https://code.claude.com/docs/en/sub-agents', oficial: true },
          aprende: [
            'Un subagente es un archivo: se puede leer, versionar y mejorar.',
            'Cada ayudante tiene una tarea y las herramientas mínimas que necesita.',
            'La comprobación final es de una persona: la oficina no sustituye al criterio.'
          ]
        },
        {
          tipo: 'video',
          youtube: '0hsbPBLgMKQ',
          desde: 3772,
          titulo: 'Crea tu propio equipo de Agentes de IA con Claude Code, OpenCode y Codex',
          canal: 'MoureDev by Brais Moure',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 1:02:52: Brais Moure monta en directo su mini oficina, con un agente jefe que reparte el trabajo y subagentes que revisan, programan y prueban. Es la imagen de este tema hecha realidad, en castellano. Es un directo largo: quédate con ese tramo.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena lo que ocurre en la mini oficina, de principio a fin.',
            pasos: [
              ['Tú das el encargo al agente principal', 'Todo empieza con un objetivo claro y qué significa «hecho».'],
              ['La jefa reparte notas a las mesas', 'Cada nota debe bastar por sí sola, porque la mesa no ha oído tu conversación.'],
              ['Cada mesa trabaja en su espacio', 'Con sus instrucciones y sus herramientas, sin llenar la memoria de la jefa.'],
              ['Vuelve un informe corto de cada mesa', 'La jefa solo ve el resumen, no todo lo que hicieron.'],
              ['La jefa junta, entrega y tú revisas', 'Al final la responsabilidad sigue siendo tuya.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Cuándo la oficina es demasiado',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Una oficina cuesta',
          texto: [
            'Cada mesa abierta lee su propio material y escribe su propio informe, y la jefa además escribe notas, lee informes y los junta. Todo eso consume <em>tokens</em>, las piezas de texto que cobra el modelo. Anthropic midió que un sistema de varios agentes gasta del orden de quince veces lo que un chat.',
            'Por eso una oficina solo compensa si la tarea vale lo que cuesta y las partes se pueden separar. Cuando las mesas necesitan saber lo mismo o dependen unas de otras, abrir más mesas empeora el resultado.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Lo que se pierde entre mesas',
          encargo: 'Revisar un contrato de diez cláusulas contra la política de la empresa',
          jefe: { nombre: 'la jefa', hace: 'reparte las cláusulas' },
          equipo: [['Mesa 1', 'cláusulas 1 a 5'], ['Mesa 2', 'cláusulas 6 a 10']],
          carpeta: ['contrato.md', 'informes/'],
          pasos: [
            ['encargo', 'Pides revisar el contrato', 'Las cláusulas se remiten unas a otras: la 7 dice «los plazos de la cláusula 2». Eso es una dependencia entre partes.'],
            ['reparte', 'La jefa divide el contrato por la mitad', 'Parece lógico y rápido, pero cada mesa recibe solo su mitad. La Mesa 2 no sabe qué dice la cláusula 2.'],
            ['trabajan', 'Las dos mesas trabajan a la vez', 'La Mesa 2 lee «los plazos de la cláusula 2» y no puede comprobarlos. Hace una de dos cosas: lo deja sin revisar o se lo imagina.'],
            ['informes', 'Los informes llegan sin la conexión', 'Cada informe es correcto por separado, pero el problema estaba entre las dos mitades, y eso no aparece en ningún informe.'],
            ['entrega', 'La jefa entrega algo que parece completo', 'Nadie avisó del hueco. Para este trabajo bastaba una sola mesa con el contrato entero: menos coste y sin pérdida de contexto.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Hay que revisar un convenio de 15 páginas contra la política interna de permisos. Varias cláusulas remiten a otras (plazos, sanciones, excepciones).',
            datos: [
              ['Tarea', 'Comparar cada cláusula con 12 reglas internas'],
              ['Dependencias', 'Muchas remisiones entre cláusulas'],
              ['Volumen', 'Cuatro convenios al año'],
              ['Riesgo', 'Medio: lo firma una persona después']
            ],
            o: [
              ['Una mesa por cláusula, todas a la vez', false, 'Las remisiones se pierden entre mesas: justo lo que hay que revisar queda sin mirar.'],
              ['Votación con cinco mesas sobre el convenio entero', false, 'Cinco veces el coste y el mismo problema de fondo: no es una decisión dudosa, es una tarea con dependencias.'],
              ['Una sola mesa con el convenio y la política enteros, salida cláusula a cláusula con cita, y revisión de una persona', true, 'Quince páginas caben, el contexto compartido importa y hay una persona al final: la forma más simple que funciona.']
            ],
            experto: 'Antes de repartir pregunto si las partes son independientes. Aquí no lo son: repartir rompería lo que hay que revisar. Cuatro convenios al año no justifican una oficina.'
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Con el chat haces el trabajo tú, paso a paso, y ves cada respuesta. Con un agente y su oficina, das el encargo y la jefa reparte: ganas tiempo y cada mesa trabaja sin ensuciar la memoria de las demás, pero ves menos de lo que ocurre.',
            'Compensa cuando la tarea se repite, las partes son independientes y un error se detecta con una comprobación. Cuesta más tokens, más supervisión y más mantenimiento de las notas y los archivos de cada mesa. Para una tarea suelta o muy dependiente, basta el chat o un solo agente.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta es la oficina que un compañero propone para el informe mensual de absentismo. Hay tres fallos.',
            lineas: [
              'La jefa recibe el encargo y lo reparte en tres partes: cifras, causas y redacción.',
              'Cada nota lleva objetivo, material, formato de entrega y límites.',
              'Las causas dependen de las cifras, pero se reparten a dos mesas que no se ven entre sí.',
              'La mesa de cifras calcula las tasas con el modelo, a ojo, sin comprobar el resultado.',
              'El informe sale hacia dirección en cuanto la jefa lo junta.',
              'Se fija un máximo de tres mesas para todo el trabajo.'
            ],
            fallos: [
              [2, 'Si una parte depende de otra, repartirlas a mesas aisladas pierde justo la relación entre ellas.', 'Hacer cifras y causas en la misma mesa, o pasar las cifras a la mesa de causas como una cadena.'],
              [3, 'Una tasa es una cuenta con respuesta exacta: un modelo puede equivocarse sin avisar.', 'Calcularla con una fórmula o código y pasar una puerta que compruebe que cuadra.'],
              [4, 'Nada que lea dirección sale sin que una persona lo revise: la responsabilidad no se delega a la oficina.', 'Una persona revisa cifras y causas antes de enviar el informe.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Sube de escalón solo si un fallo lo pide',
          texto: [
            'La regla de este tema cabe en una frase: usa la forma más simple que funcione y añade una pieza solo cuando un fallo concreto la pida. Empiezas con un chat o un solo agente. Si hay errores de cuentas, pones puertas. Si llegan peticiones distintas, un enrutador.',
            'Cada pieza que añades cuesta y se puede romper. Antes de subir, mide si el fallo se arregla de verdad; si no, quítala.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['El fallo que ves', 'La pieza que lo arregla'],
            filas: [
              ['Salen errores en cuentas o formatos', 'Cadena con puertas'],
              ['Llegan peticiones de tipos distintos', 'Enrutador con seguridad'],
              ['Va lento y las partes son independientes', 'Paralelizar'],
              ['Sale flojo y hay criterios que comprobar', 'Evaluador-optimizador con máximo de vueltas']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Decide la forma de trabajo de cada tarea de RR. HH. (datos ficticios).',
            cajas: ['Cadena', 'Enrutador', 'Paralelizar', 'Orquestador-trabajadores', 'Evaluador-optimizador', 'Ninguna: una sola llamada'],
            items: [
              ['Recibir la exportación de bajas, limpiarla, calcular tasas y redactar el resumen', 0, 'Pasos conocidos y en orden, cada uno con la salida del anterior: cadena con puertas.'],
              ['Mandar 300 consultas al mes a nóminas, vacaciones o formación', 1, 'Entradas de tipos distintos y conocidos: cada una a su especialista.'],
              ['Resumir los comentarios de la encuesta de clima de seis áreas', 2, 'Partes independientes y conocidas de antemano, con la misma plantilla.'],
              ['Preparar un plan de formación cuando nadie sabe qué necesidades saldrán del diagnóstico', 3, 'Las partes salen de la entrada: la jefa decide el reparto, con un máximo de mesas.'],
              ['Mejorar el comentario de absentismo hasta que cumpla cuatro criterios escritos', 4, 'Hay criterios que se pueden comprobar y la revisión mejora el resultado: con máximo de vueltas.'],
              ['Traducir al inglés un correo de tres párrafos', 5, 'Es una tarea corta: cualquier oficina solo añadiría coste.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu responsable quiere «una oficina de seis subagentes» para el informe mensual de bajas, que siempre tiene los mismos cuatro pasos.',
            datos: [
              ['Pasos', 'Siempre los mismos, en el mismo orden'],
              ['Frecuencia', 'Una vez al mes'],
              ['Dependencias', 'Cada paso usa el resultado del anterior'],
              ['Riesgo', 'Los números llegan a dirección']
            ],
            o: [
              ['Seis subagentes que trabajan a la vez y la jefa junta lo que llegue', false, 'Los pasos dependen unos de otros: no pueden ir a la vez, y seis mesas son coste sin beneficio.'],
              ['Una cadena de cuatro pasos con puertas que comprueben las cifras, y una persona que revisa el resultado', true, 'Pasos conocidos y en orden: la forma más simple que funciona, predecible y barata, con control donde importa.'],
              ['Una jefa que decida cada mes cuántas mesas necesita', false, 'Los pasos no cambian: pagar a la jefa por decidir algo que ya sabes es coste sin motivo.']
            ],
            experto: 'Los pasos conocidos y dependientes son la firma de la cadena. La oficina grande se justifica por un fallo medido, no por ambición.'
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: 'Cada paso usa lo que entregó el anterior y entre pasos hay una comprobación. ¿Qué forma de trabajo es?',
      o: [
        ['Enrutador: cada petición va a su especialista', false, 'El enrutador elige una sola mesa para cada petición; aquí hay una fila de pasos.'],
        ['Cadena con puertas', true, 'Pasos en orden, salida de uno como entrada del siguiente y una comprobación entre ellos.'],
        ['Paralelizar: todas las mesas a la vez', false, 'En paralelo las partes no dependen entre sí; aquí cada paso necesita el anterior.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué imagen de la oficina corresponde a cada forma de trabajo?',
      cajas: ['Cadena', 'Enrutador', 'Paralelizar', 'Orquestador-trabajadores', 'Evaluador-optimizador'],
      items: [
        ['Una línea de montaje: cada mesa recibe lo que entregó la anterior', 0, 'Orden fijo y dependencia entre pasos.'],
        ['Un recepcionista que decide a qué mesa va cada petición', 1, 'Elige una sola mesa según el tipo.'],
        ['Cuatro mesas que trabajan a la vez con la misma plantilla', 2, 'Partes conocidas e independientes.'],
        ['Una jefa que lee el encargo y decide cuántas mesas abre', 3, 'El reparto sale de la entrada.'],
        ['Un redactor y un revisor que se pasan el borrador hasta que cumple', 4, 'Bucle con criterios y máximo de vueltas.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Llegan cada día consultas de la plantilla de tipos distintos: nómina, vacaciones, formación y teletrabajo. Cada tipo tiene sus propias reglas.',
      datos: [
        ['Tipos', 'Cuatro, claramente distintos'],
        ['Volumen', 'Unas 60 consultas al día'],
        ['Riesgo', 'Una respuesta de nómina equivocada tiene consecuencias'],
        ['Equipo', 'Una persona revisa lo delicado']
      ],
      o: [
        ['Una sola mesa con las reglas de los cuatro tipos mezcladas', false, 'Mezclar cuatro tratamientos en unas instrucciones baja la calidad de todos.'],
        ['Una jefa que decida cada día cuántas mesas abrir', false, 'Los tipos ya se conocen: pagar a la jefa por decidir lo que sabes es coste sin motivo.'],
        ['Enrutador con seguridad: cada tipo a su mesa y lo dudoso a una persona', true, 'Tipos distintos y conocidos son la firma del enrutador, y la seguridad protege del error de clasificación.']
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Cuándo compensa una votación entre varias mesas?',
      o: [
        ['Cuando una decisión concreta, si se equivoca, sale cara y no se detecta fácilmente', true, 'Se paga tres veces el trabajo de esa pregunta y, si no coinciden, decide una persona.'],
        ['Siempre, porque más mesas dan más calidad', false, 'La votación multiplica el coste y solo compensa en la decisión delicada.'],
        ['Cuando hay que repartir partes distintas entre mesas', false, 'Eso es paralelizar por partes; la votación repite la misma tarea.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Esta es una nota de la jefa a una mesa. Una línea provocará trabajo repetido. ¿Cuál?',
      lineas: [
        'Objetivo: ficha del módulo de Operaciones.',
        'Material: citas 7, 12 y 15 del diagnóstico.',
        'Formato: ficha con módulo, objetivo medible y horas.',
        'Investiga todo lo que consideres útil.'
      ],
      fallo: 3,
      porque: 'Sin límites, la mesa invade lo que es de otras mesas y varias acaban haciendo lo mismo.',
      arreglo: 'Añadir límites: «no trates ofimática ni trato con clientes, que son de otras mesas».'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena una vuelta del evaluador-optimizador.',
      pasos: [
        ['El redactor escribe el borrador', 'Sin borrador no hay nada que evaluar.'],
        ['El revisor lo evalúa criterio a criterio', 'Compara con criterios escritos y cita el fragmento de cada fallo.'],
        ['El revisor devuelve una lista de cambios concretos', 'Un cambio por criterio que falla, sin reescribir el texto.'],
        ['El redactor corrige solo lo señalado', 'No toca lo que estaba bien.'],
        ['Tras el máximo de vueltas, si no aprueba, va a una persona', 'El freno que impide que el ciclo gaste para siempre.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora esta nota a un subagente que debe revisar una exportación.',
      original: 'Revisa las bajas.',
      modelo: 'Objetivo: revisar la exportación ficticia de bajas del mes y listar columnas que falten, fechas imposibles y duplicados. Material: solo el archivo bajas-ejemplo.csv. Formato: una tabla con hallazgo, fila y gravedad (alta, media o baja). Límites: no modifiques ningún dato, no inventes filas y si algo no puedes comprobarlo escríbelo en una lista aparte llamada «No comprobado».',
      mira: [
        'Un objetivo que se puede comprobar al terminar.',
        'El material exacto, no «las bajas» en general.',
        'Un formato que permite revisar de un vistazo.',
        'Límites: no modificar y separar lo comprobado de lo supuesto.'
      ]
    },
    {
      tipo: 'elegir',
      p: '¿Por qué una oficina de varios subagentes cuesta más que un chat?',
      o: [
        ['Porque los subagentes usan modelos más caros por defecto', false, 'El coste no viene del precio de un modelo concreto, sino de cuántas veces se lee y se escribe.'],
        ['Porque cada mesa lee su material y escribe su informe, y la jefa además escribe notas, lee informes y los junta', true, 'Cada texto extra son tokens extra: el coste crece con el número de mesas y de pasos de coordinación.'],
        ['Porque los subagentes no pueden trabajar a la vez', false, 'Pueden trabajar a la vez; eso ahorra tiempo, no tokens.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Hay que revisar un convenio de 15 páginas contra la política interna. Las cláusulas se remiten unas a otras.',
      datos: [
        ['Tarea', 'Comparar cada cláusula con 12 reglas'],
        ['Dependencias', 'Muchas remisiones entre cláusulas'],
        ['Volumen', 'Cuatro convenios al año'],
        ['Riesgo', 'Medio: lo firma una persona después']
      ],
      o: [
        ['Una sola mesa con todo, salida cláusula a cláusula con cita y revisión de una persona', true, 'Cabe en una llamada, el contexto compartido importa y hay una persona al final.'],
        ['Una mesa por cláusula, para ir más rápido', false, 'Las remisiones se pierden entre mesas: se rompe justo lo que hay que revisar.'],
        ['Cinco votaciones sobre el convenio completo', false, 'Cinco veces el coste y el problema de fondo (las dependencias) sigue igual.']
      ],
      experto: 'Antes de repartir pregunto si las partes son independientes. Aquí no lo son: repartir empeoraría el resultado y costaría más.'
    },
    {
      tipo: 'elegir',
      p: '¿Qué diferencia paralelizar de orquestador-trabajadores?',
      o: [
        ['Paralelizar usa subagentes y el otro no', false, 'Los dos reparten el trabajo entre subagentes.'],
        ['En paralelizar las mesas no se ven; en el otro se ven todas entre sí', false, 'En ninguno de los dos se ven: cada mesa trabaja en su memoria.'],
        ['En paralelizar tú decides las partes antes de empezar; en el otro las decide la jefa al leer la entrada', true, 'Esa diferencia es la que cambia el coste: decidir las partes sobre la marcha cuesta más y exige límites.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Diseño de un enrutador de consultas. Una línea convierte un fallo de clasificación en un error silencioso. ¿Cuál?',
      lineas: [
        'Categorías cerradas: nómina, vacaciones, formación, teletrabajo y otra.',
        'Cada consulta se clasifica con una seguridad alta, media o baja.',
        'Si duda entre dos categorías, elige siempre la que más se parece.',
        'Las respuestas de nómina las revisa una persona antes de salir.'
      ],
      fallo: 2,
      porque: 'Forzar la categoría cuando hay duda manda la consulta a la mesa equivocada sin que nadie lo note.',
      arreglo: 'Si duda, categoría «otra» con seguridad baja y revisión de una persona.'
    }
  ],
  hazlo: {
    titulo: 'Dibuja la oficina de un proceso de tu trabajo',
    minutos: 25,
    enunciado: 'Elige un proceso de RR. HH. de tu trabajo o de un proyecto personal (con datos ficticios) y pídele a Claude, en el chat, que lo convierta en una oficina: qué forma de trabajo lleva cada parte, qué mesas hacen falta, qué lleva la nota de cada una y dónde decide una persona. Después contrasta lo que propone con lo que sabes del proceso y quita todo lo que sobre.',
    prompt: 'Eres un arquitecto de sistemas de IA que prefiere siempre la solución más simple que funcione. Voy a describirte un proceso de RR. HH. con datos ficticios y quiero que me propongas cómo repartirlo entre una jefa (un agente que coordina) y sus mesas (subagentes), usando solo estas formas de trabajo: cadena con puertas, enrutador, paralelizar, orquestador-trabajadores, evaluador-optimizador o ninguna (una sola llamada).\n\nPara cada parte del proceso dime: 1) qué forma de trabajo usarías y por qué; 2) la forma más simple que descartaste y por qué no basta; 3) qué lleva la nota de cada mesa (objetivo, material, formato y límites); 4) dónde hay una comprobación en código y dónde decide una persona.\n\nFORMATO: una tabla con una fila por parte, y debajo un párrafo con la estimación de cuántas llamadas al modelo hay por ejecución.\nLÍMITES: no inventes herramientas ni datos; si algo no sabes, escribe «no consta». Si una parte se resuelve con una sola llamada, dilo y no montes una oficina.\n\nPROCESO: [descríbelo aquí, con datos ficticios]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con la forma de trabajo de cada parte y el porqué.',
      'Para cada parte, la forma más simple que se descartó.',
      'Las notas de cada mesa con objetivo, material, formato y límites.',
      'Las comprobaciones en código y el punto donde decide una persona.'
    ],
    rubrica: [
      ['Elección de la forma de trabajo', 'Una oficina grande para todo, sin justificar.', 'Cada parte con la forma más simple que la resuelve.', 'Y explica qué forma más cara descartó y qué fallo concreto la haría necesaria.'],
      ['Notas de encargo', 'Frases vagas del tipo «haz esta parte».', 'Objetivo, material, formato y límites en cada nota.', 'Y comprueba que dos mesas no pueden hacer lo mismo.'],
      ['Control y personas', 'Todo automático, sin comprobaciones.', 'Puertas en código para lo exacto y una persona en lo que sale fuera.', 'Y lo que decide sobre personas o dinero queda fuera de la autonomía, con su motivo.'],
      ['Coste', 'No se estima.', 'Número de llamadas por ejecución y dónde se concentran.', 'Y una decisión para abaratar: votar solo donde duele, quitar una mesa o usar una sola llamada.']
    ]
  },
  profundizar: [
    {
      titulo: 'Building more effective AI agents (Anthropic, en inglés)',
      youtube: 'uhJJgc-0iTQ',
      oficial: true,
      busca: 'Ingenieros de Anthropic hablan de cómo diseñan sus agentes y de por qué empiezan por lo simple. Es la fuente oficial detrás de los patrones; el de MoureDev de la lección es mejor para verlos montados.'
    },
    {
      titulo: 'Agentes de IA: curso completo 2026 (Agustín Medina, en castellano)',
      youtube: '6m2EUkj2Is0',
      oficial: false,
      busca: 'Desde el minuto 56:08 repasa los patrones de trabajo entre agentes con ejemplos. Útil como segunda explicación en castellano; tiene tono comercial, quédate con el tramo de patrones.'
    },
    {
      titulo: 'Anthropic · Building effective agents',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      oficial: true,
      minutos: 25,
      busca: 'La diferencia entre flujos y agentes, los cinco patrones con su ejemplo y el consejo de empezar por lo simple.'
    },
    {
      titulo: 'Claude Code · Subagents',
      url: 'https://code.claude.com/docs/en/sub-agents',
      oficial: true,
      minutos: 15,
      busca: 'La cabecera de un subagente (name, description, tools, model), dónde se guarda y cómo decide Claude cuándo delegar.'
    },
    {
      titulo: 'Anthropic · How we built our multi-agent research system',
      url: 'https://www.anthropic.com/engineering/multi-agent-research-system',
      oficial: true,
      minutos: 20,
      busca: 'Cómo delega un sistema real con varios agentes, qué fallos tuvo (trabajo repetido, mesas de sobra) y cuánto cuesta frente a un chat.'
    }
  ],
  glosario: [
    ['Orquestador (orchestrator)', 'El agente principal que recibe el encargo, reparte notas a los subagentes, revisa lo que le traen y entrega: la jefa de la oficina.'],
    ['Subagente (subagent)', 'Ayudante con una sola tarea, sus propias instrucciones y su propia memoria de trabajo: una mesa de la oficina.'],
    ['Patrón (pattern)', 'Forma de repartir el trabajo que se ha probado muchas veces para un problema que se repite.'],
    ['Cadena (prompt chaining)', 'Pasos en fila: cada subagente usa lo que entregó el anterior.'],
    ['Puerta (gate)', 'Comprobación entre dos pasos que decide si el trabajo avanza, vuelve o va a una persona.'],
    ['Enrutador (router)', 'Quien clasifica cada petición y la manda a la mesa especialista, con su seguridad; si duda, a una persona.'],
    ['Paralelizar (parallelization)', 'Repartir partes conocidas e independientes entre varias mesas que trabajan a la vez.'],
    ['Votación (voting)', 'Dar la misma tarea a varias mesas y combinar sus respuestas con una regla; solo para decisiones delicadas.'],
    ['Orquestador-trabajadores (orchestrator-workers)', 'La jefa decide al leer la entrada cuántas mesas abre y qué hace cada una.'],
    ['Evaluador-optimizador (evaluator-optimizer)', 'Un subagente escribe, otro revisa con criterios y se repite hasta aprobar o agotar un máximo de vueltas.']
  ],
  repaso: [
    ['¿Qué papel tiene cada pieza de la mini oficina?', 'La jefa (orquestador) recibe, reparte, revisa y entrega; cada mesa (subagente) hace una tarea con su propia memoria y devuelve un informe corto.'],
    ['¿Cuáles son las cinco formas de repartir el trabajo?', 'Cadena, enrutador, paralelizar (por partes o por votación), orquestador-trabajadores y evaluador-optimizador.'],
    ['¿Qué diferencia paralelizar de orquestador-trabajadores?', 'En paralelizar tú decides las partes antes de empezar; en orquestador-trabajadores las decide la jefa al leer la entrada.'],
    ['¿Qué cuatro cosas lleva una buena nota de encargo?', 'Objetivo, material, formato de entrega y límites (qué no es suyo).'],
    ['¿Cuándo sobra la oficina?', 'Cuando las partes dependen unas de otras o necesitan el mismo contexto, cuando la tarea es pequeña o única y cuando no compensa su coste: entonces, una sola llamada o un solo agente.']
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
    ['Anthropic · How we built our multi-agent research system', 'https://www.anthropic.com/engineering/multi-agent-research-system']
  ]
};
