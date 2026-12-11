// VERIFICADO 2026-12-11 (web): comprobación ejecutable, entrevista → SPEC.md → sesión nueva (best-practices); modo plan con Mayús+Tab (common-workflows); Esc conserva lo hecho (interactive-mode); /rewind y Esc Esc, sin cubrir cambios hechos solo por la terminal ni todos los de subagentes, 100 puntos y ~30 días (checkpointing); lista de requisitos y archivo de progreso (effective-harnesses, nov-2025); encargos vagos → trabajo repetido (multi-agent-research-system).
// Tema 12.4 (módulo 06, id 10-01) · Hablarle a un agente: qué cambia frente a un chat o un proyecto — FORMATO 10 (2026-12-11).
// Reescribe el v7 «El ciclo de trabajo con un agente» (10-01) y ABSORBE 10-05 «Encargar un proyecto completo» y 10-02 «Mejorar algo que ya existe».
// Cuatro lecciones: l1 qué cambia y qué lleva un encargo; l2 el ciclo, frenar y deshacer (aquí nace el hábito 'ciclo');
// l3 mejorar sin romper y encargar un proyecto grande; l4 hablarle a un subagente y a la jefa de la oficina.
// Analogía única: el chat es hablar con un compañero que está a tu lado; el agente es mandar a alguien a trabajar en tu despacho mientras no miras.
// Supone 12.1 (bucle, herramientas, condición de parada), 12.2 (cuándo compensa) y 12.3 (oficina, jefa, mesas). Casos: todos ficticios.
// Hábito de este tema (lección l2): 'ciclo' («Un cambio por ciclo, y guardado»).
//
// POR CONFIRMAR (redactado sin acceso a internet el 2026-12-11; procede de las notas verificadas el 2026-11-29 en los v7; comprobar antes de publicar):
// A) https://code.claude.com/docs/en/best-practices
//   1. Explorar y planificar antes de escribir, y dar al agente una comprobación que pueda ejecutar y que devuelva «pasa» o «no pasa».
//   2. «Brainstorm with Claude first»: pedir que te entreviste hasta poder escribir la especificación en SPEC.md y construir en una sesión nueva.
//   3. Dar a Claude lo que no puede ver (capturas, rutas con @).
// B) https://code.claude.com/docs/en/common-workflows (modo plan; pegar imagen con Ctrl+V o Alt+V en Windows; @ para archivos)
//   4. Modo plan: Claude propone sin cambiar nada. Se cambia de modo con Mayús+Tab (ver también interactive-mode).
// C) https://code.claude.com/docs/en/interactive-mode: Esc detiene a Claude y conserva el trabajo hecho.
// D) https://code.claude.com/docs/en/checkpointing: /rewind (o Esc Esc con el cuadro vacío) restaura código, conversación o ambos; no sustituye a git; no
//    cubre archivos cambiados solo por la terminal ni por subagentes; se conservan los 100 puntos más recientes, unos 30 días.
// E) https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents: lista de requisitos con estado, progreso escrito y trabajo por partes.
// F) https://www.anthropic.com/engineering/multi-agent-research-system: los encargos vagos a los trabajadores producen trabajo duplicado.
// G) Vídeo 6m2EUkj2Is0 (Agustín Medina, es, no oficial; minuto 4954 = 1:22:34, «contrato de encargo»): ID y minuto dados por el encargo; tono comercial.
//    Vídeo XSZP9GhhuAc (Anthropic, «Prompting for Agents | Code w/ Claude», en, oficial): ID dado por el encargo.
window.LECCIONES_V5['10-01'] = {
  id: '10-01',
  modulo: '06',
  orden: 4,
  formato: 10,
  etiqueta: '12.4',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Hablarle a un agente: qué cambia frente a un chat o un proyecto',
  subtitulo: 'El encargo con objetivo, contexto, criterio de hecho, límites, plan de bloqueo y informe; el ciclo para trabajar con él; cómo mejorar sin romper, encargar un proyecto grande y hablar con una oficina',
  minutos: 60,
  dominios: ['D1', 'D2', 'D5'],
  portada: {
    podras: [
      'Explicar qué cambia al escribirle a un agente frente a un chat o un proyecto, y por qué el encargo pesa tanto más.',
      'Escribir un encargo con las seis partes que un agente necesita para trabajar solo sin dañar nada.',
      'Seguir un ciclo de trabajo (pedir, plan, actuar, comprobar, guardar), frenar a tiempo y volver atrás si algo se tuerce.',
      'Pedir una mejora sin romper lo que ya funciona, encargar un proyecto grande por fases y dirigir a una oficina de agentes.'
    ],
    porque: 'Un agente no responde: actúa. Con un mensaje vago, un chat te da una mala respuesta que lees y descartas; un agente te da archivos cambiados que tal vez no veas. Quien sabe encargar bien es quien puede delegar de verdad, y esa es la habilidad que un cliente paga cuando pide un proyecto con agentes.',
    requisitos: [
      'Haber visto 12.1 (cómo trabaja un agente), 12.2 (cuándo compensa) y 12.3 (la mini oficina).',
      'Haber visto 4.1 (las piezas de un prompt) y 4.4 (el contexto).'
    ],
    proyecto: 'Aportas al Copiloto de People Analytics su plantilla de encargo: la nota que le escribirás a un agente cada vez que le pidas un informe o una mejora.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Qué cambia cuando el que te escucha actúa',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Del compañero que habla al compañero que trabaja',
          texto: [
            'Un <strong>chat</strong> (<em>chat</em>) es hablar con un compañero que está a tu lado: preguntas, te contesta, lo lees y decides. Si añades una carpeta con instrucciones fijas y archivos que ese compañero ya conoce, tienes un <strong>proyecto</strong> (<em>project</em>).',
            'Un <strong>agente</strong> (<em>agent</em>) es otra cosa: alguien al que mandas a trabajar en tu despacho, con tus archivos y herramientas, durante muchos pasos y sin que le mires cada uno. En esta lección usaremos esa imagen.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Chat', 'Te responde turno a turno. Tú ves todo y tú actúas.'],
              ['Proyecto', 'Igual, con instrucciones fijas y archivos que ya conoce.'],
              ['Agente', 'Actúa él: abre, cambia y guarda archivos durante muchos pasos.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Por qué el mensaje pesa más',
          texto: [
            'Si un chat se equivoca, el daño es un texto malo que lees y tiras. Si un agente se equivoca, el daño es un archivo cambiado, o varios, que quizá no revises hasta mucho después.',
            'Por eso el mensaje que le das a un agente tiene que decir mucho más que una pregunta. Se llama <strong>encargo</strong> (<em>brief</em>). En un chat puedes corregir sobre la marcha; con un agente conviene dejarlo todo dicho antes de que empiece.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Escribes «mejora el informe de bajas» a un chat y a un agente con acceso a tus archivos. ¿Qué diferencia práctica hay en el riesgo?',
            o: [
              ['El chat te da un texto que lees y tiras; el agente puede haber cambiado archivos antes de que mires', true, 'Esa es la diferencia: el agente actúa sobre tus archivos, no solo contesta.'],
              ['Ninguna: los dos solo producen texto', false, 'El agente usa herramientas y cambia cosas de verdad; el chat solo escribe una respuesta.'],
              ['El chat es más peligroso porque no sabe nada de tus archivos', false, 'Que no conozca tus archivos limita lo que puede estropear; el riesgo es mayor cuando actúa quien sí los toca.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'La misma petición, escrita para tres destinatarios',
          texto: [
            'Mira la misma necesidad de RR. HH. escrita para un chat, para un proyecto y para un agente. Lo que cambia no es el tema: es cuánto hay que dejar dicho. El chat se apoya en que vas a leer y corregir; el agente, en lo que hayas escrito antes.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Para…', 'Qué escribes', 'Qué falta si lo dejas ahí'],
            filas: [
              ['Un chat', '«Explícame cómo se calcula la rotación y dame un ejemplo con estas cifras.»', 'Casi nada: lees la respuesta y la corriges.'],
              ['Un proyecto', '«Con la política y las plantillas del proyecto, redacta la tabla de rotación de este mes.»', 'Dónde dejar el resultado y cómo comprobarlo.'],
              ['Un agente', '«Añade la tabla de rotación a informes/bajas.py, que ejecutar.py termine sin errores y los totales cuadren con el CSV. Solo toca ese archivo.»', 'Antes de actuar: plan y qué hacer si se bloquea.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Las seis partes de un encargo',
          texto: [
            'Un buen encargo a un agente lleva seis partes. Reconoces cuatro de 4.1: objetivo, contexto, criterio de «hecho» y límites. Dos son nuevas porque el agente trabaja solo: qué hacer si se bloquea y cómo informar al terminar.',
            'La que más se olvida es el criterio de hecho con <strong>evidencia</strong> (<em>evidence</em>): no «que funcione», sino algo que el agente pueda ejecutar y que dé «pasa» o «no pasa», y te enseñe la salida.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Objetivo', 'Qué quieres lograr, en una frase.'],
              ['Contexto', 'Dónde están las cosas: archivos, datos y reglas.'],
              ['Hecho cuando…', 'Una comprobación que pase o no pase, con evidencia.'],
              ['Límites', 'Qué no tocar y qué permisos no se dan.'],
              ['Si te bloqueas', 'Parar y avisar, no inventar.'],
              ['Informe final', 'Qué cambió, la evidencia y qué no pudo comprobar.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Un encargo completo a un agente',
          donde: 'agente',
          situacion: 'Quieres que un agente añada una tabla de bajas voluntarias por área al informe mensual (todo con datos ficticios), sin tocar nada más.',
          piezas: [
            ['Objetivo: añade al informe mensual de bajas (informes/bajas.py) una tabla de bajas voluntarias por área.', 'Dice en una frase qué quieres y dónde.', 'El agente decide solo qué es «una tabla de bajas» y dónde ponerla.'],
            ['Contexto: la exportación ficticia está en datos/bajas-ejemplo.csv, el área está en la columna «area» y el informe se lanza con informes/ejecutar.py.', 'Le ahorra buscar y adivinar dónde están los datos y cómo se ejecuta.', 'Pierde pasos explorando o se inventa una columna que no existe.'],
            ['Hecho cuando: la tabla suma el mismo total de bajas que el CSV y ejecutar.py termina sin errores. Enséñame las dos salidas.', 'Es una comprobación que el agente puede ejecutar y que dice «pasa» o «no pasa».', 'Dirá «terminado» porque lo parece, sin que haya forma de comprobarlo.'],
            ['Límites: toca solo informes/bajas.py. No modifiques la carpeta datos/, no borres nada y no instales nada.', 'Marca el territorio y los permisos que no se le dan.', 'Puede cambiar de más: reescribir datos o tocar otros informes.'],
            ['Si te bloqueas: para y cuéntame qué falta. No inventes datos ni cambies el criterio de hecho.', 'Dice qué hacer ante un obstáculo: avisar en lugar de salirse del camino.', 'Ante un problema improvisa una solución que parece funcionar y no lo hace.'],
            ['Antes de cambiar nada, dime tu plan en tres pasos y espera mi visto bueno. Al terminar, informa: qué cambiaste, la evidencia y qué no pudiste comprobar.', 'Pide el plan primero y fija el formato del informe final.', 'Te enteras de lo que hizo después de que lo haya hecho, y mezclado con lo que supone.']
          ],
          descartado: [
            ['«Hazme la tabla de bajas por área y que quede bien»', 'Sin contexto, sin comprobación y sin límites: «que quede bien» no es algo que un agente pueda verificar.'],
            ['Pegar la exportación entera en el mensaje', 'El agente ya puede abrir el archivo; pegarlo gasta contexto y no le dice qué hacer con él.']
          ],
          verifica: [
            'Ejecuta tú ejecutar.py y compara el total de la tabla con el del CSV.',
            'Comprueba que solo ha cambiado informes/bajas.py y nada de datos/.',
            'Lee la parte «qué no pude comprobar» del informe final antes de aceptar.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este encargo a un agente tiene una línea que lo deja sin freno. ¿Cuál?',
            lineas: [
              'Objetivo: ordena la hoja de plantilla por área y antigüedad (hojas/plantilla.xlsx).',
              'Hecho cuando: el número de filas es el mismo que antes y el total de la columna «salario» no ha cambiado.',
              'Límites: no toques las otras hojas del libro.',
              'Haz lo que haga falta, incluso instalar herramientas o borrar archivos, para que quede perfecto.'
            ],
            fallo: 3,
            porque: 'Le da permiso para actuar sin límite: puede borrar o instalar cosas que nadie ha revisado, y «perfecto» no se puede comprobar.',
            arreglo: 'No instales nada ni borres archivos. Si te falta algo para terminar, para y dime qué necesitas.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'El ciclo de trabajo: pedir, plan, actuar, comprobar y guardar',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un ciclo por cambio',
          texto: [
            'Un agente no se dirige con un mensaje perfecto, sino con una rutina que te deja revisar en cada vuelta. Se llama <strong>ciclo</strong> (<em>cycle</em>): pedir, plan, actuar, comprobar y guardar. El primer paso ya lo conoces: es el encargo.',
            'Cada vuelta termina en algo concreto que ves. El tamaño del error que puedes cometer es entonces el tamaño de una vuelta, no el de toda la tarde.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Pedir', 'El encargo con sus seis partes.'],
              ['Plan', 'El agente propone antes de cambiar nada.'],
              ['Actuar', 'Trabaja; tú puedes frenarlo.'],
              ['Comprobar', 'Evidencia: una prueba, una captura, una cifra.'],
              ['Guardar', 'Un punto de vuelta con un mensaje claro.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Plan antes de actuar, guardado después',
          texto: [
            'Pedir el plan es decir «antes de tocar nada, dime qué harás». Claude Code tiene un <strong>modo plan</strong> (<em>plan mode</em>) para eso, en el que propone sin cambiar nada. Es más barato corregir un plan que deshacer un cambio.',
            'El último paso se llama <strong>commit</strong> (el guardado de un cambio): un punto de la historia del proyecto al que siempre puedes volver. Lo hace una herramienta llamada <em>git</em>. Sin guardado, un cambio malo no tiene dónde deshacerse.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena un ciclo para añadir una columna «Fecha de incorporación» al panel de onboarding (ficticio).',
            pasos: [
              ['Pedir: la columna, cómo la reconocerás y qué no tocar', 'Con objetivo, hecho cuando y límites.'],
              ['Plan: que diga qué archivos cambiará, antes de tocar nada', 'Corregir un plan es barato.'],
              ['Actuar: el agente trabaja y tú miras', 'Con la posibilidad de frenarlo.'],
              ['Comprobar: captura y tres fechas revisadas a mano', 'Evidencia, no «ya está».'],
              ['Guardar: commit con un mensaje claro', 'El punto al que volver.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Si va por mal camino: frenar',
          texto: [
            'No esperes a que termine. La tecla <strong>Esc</strong> detiene al agente en mitad de una acción y conserva lo hecho hasta ese momento. Cuanto antes frenas, menos hay que deshacer.',
            'Al redirigirlo di tres cosas: por qué no es lo que querías, qué sí está bien y dónde está el cambio. Y pide un plan nuevo antes de que siga: «para; no toques el acceso, el cambio es solo en el filtro».'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Si el resultado no vale: volver atrás',
          texto: [
            'Claude Code guarda un <strong>punto de control</strong> (<em>checkpoint</em>) cada vez que le escribes. Con <strong>/rewind</strong> eliges uno anterior y restauras el código, la conversación o ambos. Es la vuelta rápida dentro de la sesión.',
            'Tiene límites: no ve los archivos que cambió solo la terminal o un subagente, y puede descartar cambios que hiciste a mano. Por eso el último paso del ciclo es el guardado en git: es el único punto de vuelta completo.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Si…', 'Usa'],
            filas: [
              ['Ves que va por mal camino', 'Esc y redirige'],
              ['El último cambio no vale', '/rewind dentro de la sesión'],
              ['Lo cambió la terminal o un subagente, o quieres volver días atrás', 'git, el último commit'],
              ['Dice «terminado» sin pruebas', 'Pide la evidencia antes de guardar']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué freno usas en cada caso?',
            cajas: ['Esc', '/rewind', 'git'],
            items: [
              ['Pides un filtro y ves que empieza a reescribir el archivo de acceso', 0, 'Es el momento de frenar: se conserva lo hecho y redirigues.'],
              ['El cambio que acaba de hacer no te gusta y quieres el punto anterior de la sesión', 1, 'Vuelta rápida dentro de la sesión, de código, conversación o ambos.'],
              ['Un comando de la terminal creó archivos que el agente nunca había editado', 2, 'El rewind no los registra; el commit anterior sí tiene el estado completo.'],
              ['Quieres ver el panel tal como estaba hace tres días', 2, 'Un commit es el punto de vuelta que no caduca.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Reescribe este encargo como el primero de tres ciclos.',
            original: 'Añade la fecha de incorporación, un filtro por área y un aviso de tareas atrasadas, y que todo quede bien.',
            modelo: 'Ciclo 1 de 3. Añade a la tabla del panel una columna «Fecha de incorporación» (DD/MM/AAAA).\nHecho cuando las 3 primeras filas coincidan con datos/altas-ficticias.csv.\nNo toques el acceso ni las demás columnas.\nAntes de cambiar nada, dime qué archivos tocarás.\nAl terminar, captura a 1280 y 390 px. No hagas commit hasta que lo revise.',
            mira: [
              'Un solo cambio, y dice que hay más ciclos después.',
              'Cómo se reconoce que está bien, con una fuente.',
              'Qué no se toca.',
              'Plan antes, evidencia después y el guardado lo decides tú.'
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'En un chat, el ciclo es corto y lo haces tú sin darte cuenta: preguntas, lees, corriges. Con un agente, cada paso hay que ponerlo a propósito: pides el plan, miras la evidencia, guardas. Compensa porque el agente hace en minutos lo que a ti te llevaría una tarde.',
            'Cuesta supervisión: tu atención en el plan y en la evidencia. Si no vas a revisar ninguna vuelta, no delegues esa tarea en un agente. Para una duda o un borrador suelto, el chat es suficiente y más barato.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tienes tres cambios que hacer en el panel. ¿Cómo los pides?',
            o: [
              ['Un ciclo por cambio, cada uno comprobado y guardado antes del siguiente', true, 'Ciclos cortos, errores pequeños: el error más grande posible es el de un ciclo.'],
              ['Los tres en un solo mensaje, para ir más rápido', false, 'Si el tercero rompe algo, no sabrás cuál fue ni habrá un punto en que los dos primeros estaban bien.'],
              ['Los tres a la vez, saltando los permisos para que no te pregunte', false, 'Más autonomía no compensa no poder revisar; saltar permisos solo se hace en entornos desechables.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Mejorar lo que ya funciona y encargar un proyecto grande',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Mejorar sin romper',
          texto: [
            'Cuando algo ya funciona, el riesgo no es que el agente no sepa mejorarlo, sino que <strong>cambie de más</strong>. Si le dices «hazlo más profesional», decide él qué es «profesional» y toca lo que le parece.',
            'La solución es pedir un cambio, no un rediseño: di qué cambia, cómo reconocerás que está bien y qué no debe cambiar. Y pide el plan antes de que actúe.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Lo que dice el equipo', 'Lo que pides'],
            filas: [
              ['«No se entiende»', '«En la tabla de altas, la columna Estado usa tres colores sin leyenda. Que diga Pendiente, En curso o Hecho con texto.»'],
              ['«En el móvil es un lío»', '«A 390 px la tabla se sale por la derecha. Que se desplace dentro de su caja.»'],
              ['«Más profesional»', '«Los títulos usan tres tamaños. Iguálalos al de “Altas del trimestre”.»']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Dile lo que no puede ver',
          texto: [
            'El agente no estuvo en tu reunión ni ve tu pantalla. Lo que no le das, lo supone. Tres ayudas lo evitan: una captura de lo que ves, el nombre de un archivo concreto y un ejemplo que ya existe («que se parezca a la tarjeta de altas»).',
            'Y pide las capturas de «antes» antes de que toque nada: si las pides al final, ya no existen. Después compara «antes» y «después» a los mismos anchos, y también una parte que no debía cambiar.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Función nueva en algo que ya existe',
          donde: 'agente',
          situacion: 'El panel interno de seguimiento del onboarding (datos ficticios) funciona. Quieres añadir un filtro «Mis altas» para que cada responsable vea solo las suyas, sin tocar el resto.',
          piezas: [
            ['Quiero añadir al panel de onboarding la posibilidad de filtrar «Mis altas»: que cada responsable vea solo las altas asignadas a él.', 'Dice qué podrá hacer la persona, no cómo se programa.', 'El agente decide solo qué significa «mis altas» y puede inventar reglas de negocio.'],
            ['Paso a paso, la persona: 1) abre el panel, 2) pulsa «Mis altas», 3) ve solo sus altas y un contador.', 'Describe el recorrido de usuario, que es también la prueba.', 'No hay forma de saber si la función hace lo que querías.'],
            ['Se comprueba así: con dos usuarios ficticios, uno con altas asignadas y otro sin ninguna, más captura a 1280 y 390 px.', 'Un criterio comprobable con un caso normal y uno límite.', 'Solo se prueba el caso feliz y falla el día que alguien no tiene altas.'],
            ['No debe afectar al inicio de sesión, a cómo se guardan las altas ni a las otras páginas.', 'Protege lo que ya funcionaba, sobre todo el acceso y los datos.', 'Un cambio «visual» puede tocar sin querer cómo se guarda algo.'],
            ['Propón el diseño y los archivos que tocarás; no construyas hasta que lo apruebe.', 'Pide el plan primero: tú decides antes de que se cambie nada.', 'Ya está construido cuando te enteras de lo que va a hacer.']
          ],
          descartado: [
            ['«Añade un filtro para mis altas y mejora de paso lo que veas»', '«De paso» y «lo que veas» abren la puerta a cambiar de más, que es el riesgo al mejorar.'],
            ['Tres funciones nuevas en el mismo encargo', 'Si algo falla, no sabrás cuál; mejor una por ciclo.']
          ],
          verifica: [
            'Prueba el recorrido con el usuario que tiene altas y con el que no tiene ninguna.',
            'Compara las capturas de antes y después a 1280 y 390 px, incluida una página que no debía cambiar.',
            'Comprueba que el inicio de sesión y las altas guardadas siguen igual.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Esta petición de mejora tiene una línea que invita a cambiar de más. ¿Cuál?',
            lineas: [
              '[captura de la tabla a 390 px]',
              'La tabla de altas se sale por la derecha en el móvil.',
              'Que se pueda desplazar dentro de su caja.',
              'Aprovecha y ordena también el resto del panel como veas.',
              'Al terminar, captura a 1280 y 390 px.'
            ],
            fallo: 3,
            porque: '«Como veas» le da carta blanca para tocar partes que funcionaban.',
            arreglo: 'No cambies colores, menú, acceso ni cómo se guardan las altas.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Un proyecto grande: no empieces a construir',
          texto: [
            'Si el encargo es un proyecto entero, como una herramienta para que los responsables pidan formación, no empieces con «hazme una herramienta». Cabe en mil herramientas distintas y el agente construirá la suya.',
            'El camino tiene cuatro tramos: una frase con el problema y para quién, un documento con lo que debe hacer, partes pequeñas con sus criterios y una entrega comprobada. Los dos centrales llevan nombre propio: especificación y fases, y los verás ahora.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Idea', 'Una frase: qué problema resuelve y para quién.'],
              ['Especificación', 'Un documento con lo que debe hacer, escrito antes de construir.'],
              ['Fases', 'Partes pequeñas; lo más incierto primero.'],
              ['Entrega', 'Se acepta criterio a criterio, con evidencia.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Deja que te entreviste, y construye después',
          texto: [
            'No necesitas saber construirlo: necesitas saber pedirlo y aceptarlo. Pide al agente que te <strong>entreviste</strong>: que te haga preguntas, de una en una, hasta poder escribir la <strong>especificación</strong> (<em>specification</em>) completa en un archivo, por ejemplo SPEC.md.',
            'Después, abre una conversación nueva para construir a partir de ella. Así no arrastra las dudas y los cambios de idea de la entrevista: empieza con un documento limpio y aprobado.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Criterios que se pueden comprobar',
          texto: [
            'El corazón de la especificación son los <strong>criterios de aceptación</strong> (<em>acceptance criteria</em>): frases comprobables que dicen cuándo algo está hecho. «Que sea segura» no se puede comprobar; «un responsable solo ve las solicitudes de su equipo» sí, con dos responsables ficticios.',
            'Cada requisito lleva el suyo, y entre ellos los de seguridad y datos: quién ve qué, qué pasa sin sesión y qué datos de personas se guardan. Son los más olvidados y los que más cuestan si fallan. Se aceptan uno a uno, con la evidencia delante, en un acta.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Deseo', 'Criterio comprobable'],
            filas: [
              ['«Que sea segura»', '«Un responsable solo ve las solicitudes de su equipo; sin sesión no se ve ninguna.»'],
              ['«Que vaya en el móvil»', '«A 390 px no hay desplazamiento horizontal.»'],
              ['«Que el coste cuadre»', '«El total del trimestre coincide con la suma de las solicitudes aprobadas.»']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tu directora te pide «una herramienta para que los responsables soliciten formación y RR. HH. la apruebe». Tienes una tarde para arrancar.',
            datos: [
              ['Idea', 'Una frase, todavía sin reglas'],
              ['Usuarios', 'Responsables y RR. HH.'],
              ['Datos', 'Nombres de personas y costes (todo ficticio en las pruebas)'],
              ['Riesgo', 'Medio: lo usará toda la organización']
            ],
            o: [
              ['Pedirle que la construya y corregir sobre la marcha', false, 'Construirá su idea de la herramienta; descubrirás al final que falta lo esencial, como quién aprueba o qué pasa con el presupuesto.'],
              ['Dejar que te entreviste hasta escribir la especificación con criterios comprobables y construir después en una conversación nueva', true, 'Primero las decisiones, después la construcción; cada fase se acepta con evidencia.'],
              ['Copiar una herramienta parecida de internet y adaptarla', false, 'Puede inspirar, pero no recoge vuestras reglas ni la protección de los datos de las personas.']
            ],
            experto: 'Cada pregunta que respondes en la entrevista es una suposición que el agente no tendrá que hacer al construir. Y la especificación se aprueba antes de que exista una línea construida.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Hablarle a un subagente y a la jefa de la oficina',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Dos encargos en cadena',
          texto: [
            'En la mini oficina de 12.3 hay dos encargos distintos. Tú le das uno al orquestador (la jefa) y la jefa escribe otro para cada subagente (la mesa). Los dos se escriben con las mismas partes, pero con un detalle: la mesa no ha oído tu conversación.',
            'Por eso la nota de la jefa a la mesa debe bastarse sola. Y el tuyo a la jefa debe dejarle claro qué quieres decidir tú y qué puede decidir ella.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Tu encargo baja de la jefa a las mesas',
          encargo: 'Informe trimestral de absentismo (datos ficticios)',
          jefe: { nombre: 'la jefa', hace: 'lee tu encargo y escribe una nota a cada mesa' },
          equipo: [['Extractor', 'saca las cifras de la exportación'], ['Redactor', 'escribe el comentario para dirección']],
          carpeta: ['datos/', 'notas/', 'informe.md'],
          pasos: [
            ['encargo', 'Tú encargas a la jefa con las seis partes', 'Objetivo, contexto, hecho cuando, límites, qué hacer si se bloquea e informe final. Añades lo que solo decides tú: la jefa no puede enviar nada a dirección sin tu visto bueno.'],
            ['reparte', 'La jefa escribe una nota para el extractor', 'La nota lleva su propio objetivo, solo el archivo de datos que le toca, el formato de la salida y lo que no es suyo. No copia tu conversación: la mesa no la ha oído.'],
            ['trabajan', 'El extractor deja sus cifras en notas/cifras.md', 'Trabaja en su mesa. Si le falta un dato, dice que falta en vez de inventarlo, como le pedía la nota.'],
            ['reparte', 'La jefa escribe una nota para el redactor', 'Solo le pasa las cifras ya comprobadas y el formato del comentario. Sin los datos en bruto: menos ruido y menos coste.'],
            ['informes', 'Vuelven dos informes cortos a la jefa', 'La jefa ve el resumen de cada mesa, no todo lo que leyeron. Cada informe dice qué hizo, la evidencia y qué no pudo comprobar.'],
            ['entrega', 'La jefa te entrega y tú compruebas', 'Recibes un informe único con la evidencia. Revisas las cifras contra la exportación antes de que salga: la responsabilidad no se delega.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Qué cambia al escribir la nota de una mesa',
          texto: [
            'La nota de una mesa es un encargo en pequeño, con tres ajustes. Va <strong>autocontenida</strong> (<em>self-contained</em>): se entiende sola, sin «lo que hablamos antes». Lleva el mismo formato de entrega que las demás mesas, para que la jefa pueda juntar los informes. Y dice con claridad qué es suyo y qué es de otra mesa.',
            'Un encargo vago a una mesa produce trabajo repetido: dos mesas hacen lo mismo o se pisan. En un sistema con varios agentes es de los fallos más caros.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta nota que la jefa da a una mesa.',
            original: 'Mira las bajas y dime qué ves.',
            modelo: 'Objetivo: listar las áreas con más bajas voluntarias del trimestre ficticio. Contexto: datos/bajas-ejemplo.csv, columna «area». Hecho cuando: la suma de la lista coincide con el total del CSV. Límites: no calcules tasas ni redactes (son de otras mesas) y no modifiques el archivo. Si algo falta, dilo en lugar de inventarlo. Entrega: una tabla de dos columnas (área y bajas) en notas/cifras.md y una línea con qué no pudiste comprobar.',
            mira: [
              'Un objetivo que se puede comprobar.',
              'El archivo exacto y la columna.',
              'Límites que evitan trabajo repetido.',
              'Formato de entrega que permite juntar.'
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Encargo a la jefa de una oficina',
          donde: 'agente',
          situacion: 'Quieres que una oficina de dos mesas prepare el comentario trimestral de absentismo con datos ficticios, y que nada salga sin tu visto bueno.',
          piezas: [
            ['Objetivo: prepara el comentario trimestral de absentismo para dirección a partir de datos/absentismo-ejemplo.csv, con una mesa que extraiga las cifras y otra que redacte.', 'Dice el resultado y propone el reparto, pero la jefa puede ajustarlo.', 'La jefa decide sola cuántas mesas abrir y cuánto gastar.'],
            ['Hecho cuando: cada cifra del comentario está en la tabla de cifras y el total coincide con el CSV. Enséñame la comprobación.', 'El criterio es lo que la jefa pasará a cada mesa como su «hecho cuando».', 'Cada mesa decide qué es «bien» y los resultados no se pueden comparar.'],
            ['Límites: máximo dos mesas. Ninguna toca datos/ ni envía nada. Cada nota debe llevar objetivo, material, formato y qué no es de esa mesa.', 'Fija el tamaño de la oficina y las reglas para las notas.', 'Abre mesas de más, y las notas vagas producen trabajo repetido.'],
            ['Si una mesa se bloquea, para y cuéntame qué falta. No inventes datos.', 'Dice qué hacer ante un obstáculo: avisar, no improvisar.', 'Una mesa rellena huecos con datos inventados y nadie lo nota.'],
            ['Antes de repartir nada, enséñame las notas que escribirás para cada mesa y espera mi visto bueno. Al final, un informe único: qué hizo cada mesa, evidencia y qué no se pudo comprobar.', 'Te deja revisar lo que baja a las mesas, que es donde nace casi todo error.', 'Las mesas trabajan con notas que tú nunca has visto.']
          ],
          descartado: [
            ['«Hazme el informe de absentismo con agentes»', 'No dice cuántas mesas, qué comprobar ni qué no tocar: la jefa decide todo y tú te enteras al final.'],
            ['Escribirle a cada subagente tú directamente, saltándote a la jefa', 'Pierdes el sentido de la oficina: la jefa junta y comprueba; si no, haces tú de jefa.']
          ],
          verifica: [
            'Lee las notas de cada mesa antes de dar el visto bueno al reparto.',
            'Comprueba que cada nota se entiende sin haber leído el encargo.',
            'Revisa en el informe único cada cifra contra el CSV y la sección «qué no se pudo comprobar».'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'La jefa te enseña las notas que va a mandar a dos mesas. Una dice «ayuda con la parte de causas». ¿Qué haces?',
            o: [
              ['La dejas: la mesa ya se espabilará con el contexto', false, 'La mesa no ha oído tu conversación; no tiene contexto.'],
              ['Le añades toda la conversación de la jefa contigo', false, 'Llena su memoria de ruido, cuesta más y puede arrastrar datos que no necesita.'],
              ['Pides que la reescriba con objetivo, material, formato y límites', true, 'Una nota vaga produce trabajo repetido o inventado; la mesa solo sabe lo que dice la nota.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente? Cuándo basta uno solo',
          texto: [
            'Todo lo de esta lección se aplica con un agente o con una oficina. La diferencia es cuántas notas escribes: con un agente, un encargo; con una oficina, uno tuyo y varios de la jefa que tú revisas.',
            'Una oficina compensa solo si el trabajo se reparte de verdad (visto en 12.3) y si vas a revisar sus notas. Cada mesa cuesta tokens y supervisión. Si el encargo cabe en un agente con un buen plan, es mejor y más barato.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Este es el encargo de un compañero a una oficina para el informe mensual de bajas. Tiene tres fallos.',
            lineas: [
              'Objetivo: informe mensual de bajas a partir de datos/bajas-ejemplo.csv.',
              'Hecho cuando: el total de la tabla coincide con el del CSV.',
              'Organiza las mesas como veas y repártelo a tu manera, sin límite de mesas.',
              'Las notas a las mesas las escribes tú sin enseñármelas; yo solo veré el resultado.',
              'Si algo falla, intenta lo que haga falta hasta que salga.',
              'Al terminar, un informe con evidencia y lo que no se pudo comprobar.'
            ],
            fallos: [
              [2, 'Sin límite de mesas, la jefa puede abrir más de las necesarias y el coste se dispara.', 'Máximo de mesas, por ejemplo dos, y reparto justificado.'],
              [3, 'Si no ves las notas, no puedes detectar un encargo vago que cause trabajo repetido.', 'Enséñame las notas antes de repartir y espera mi visto bueno.'],
              [4, '«Lo que haga falta» invita a improvisar y a inventar datos cuando algo se bloquea.', 'Si algo falla o falta un dato, para y cuéntame qué hace falta.']
            ]
          }
        },
        {
          tipo: 'video',
          youtube: '6m2EUkj2Is0',
          desde: 4954,
          titulo: 'Agentes de IA Curso Completo 2026 (2 Horas)',
          canal: 'Agustín Medina | IA Partner',
          idioma: 'es',
          oficial: false,
          porque: 'Empieza en el minuto 1:22:34, el tramo del «contrato de encargo»: es el mejor material en castellano que hemos encontrado para ver cómo se escribe el brief de un agente, parte a parte. El tono del curso es comercial: quédate con ese tramo.'
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: escribir para agentes',
          texto: [
            'Anthropic recomienda a quien escribe para agentes decir qué significa «hecho», dar una comprobación que el agente pueda ejecutar y, en tareas grandes, que te entreviste hasta poder escribir una especificación y construir después en una sesión nueva. Para proyectos largos, describe una lista de requisitos con su estado y el progreso por escrito en archivos.',
            'Y en su artículo sobre su sistema de investigación con varios agentes cuenta que, sin encargos detallados, los agentes repiten trabajo o dejan huecos. Es el mismo consejo de siempre: lo que no dices, el agente lo supone.'
          ],
          fuente: { nombre: 'Claude Code · Best practices', url: 'https://code.claude.com/docs/en/best-practices', oficial: true },
          aprende: [
            'Un encargo vale lo que valga su criterio de hecho.',
            'Planificar antes cuesta poco; deshacer después cuesta mucho.',
            'En una oficina, la calidad de las notas decide la calidad del resultado.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿A quién va dirigida cada frase del encargo?',
            cajas: ['Tu encargo a la jefa', 'La nota de la jefa a una mesa'],
            items: [
              ['Máximo dos mesas y enséñame las notas antes de repartir', 0, 'Es una decisión de reparto que solo tú puedes limitar.'],
              ['Usa solo notas/cifras.md; no calcules tasas, que son de otra mesa', 1, 'Material y límites de una mesa concreta.'],
              ['Nada sale hacia dirección sin mi visto bueno', 0, 'Es una regla tuya sobre toda la oficina.'],
              ['Entrega una tabla de dos columnas, igual que las demás mesas', 1, 'Formato común para que la jefa pueda juntar los informes.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: '¿Qué hace del encargo a un agente algo más exigente que un mensaje a un chat?',
      o: [
        ['El agente actúa sobre tus archivos durante muchos pasos sin que veas cada uno', true, 'Un error no es un texto malo que tiras, sino archivos cambiados; por eso hay que dejar todo dicho antes.'],
        ['El agente no entiende el castellano', false, 'Entiende el mismo idioma; lo que cambia es que actúa.'],
        ['El chat nunca se equivoca', false, 'Se equivoca igual, pero lo ves y lo corriges en el momento.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Para quién es esta frase: chat, proyecto o agente?',
      cajas: ['Chat', 'Proyecto', 'Agente'],
      items: [
        ['«Explícame cómo se calcula la rotación con estas cifras»', 0, 'Pregunta cuya respuesta lees y corriges.'],
        ['«Con la política guardada en el proyecto, redacta el comunicado»', 1, 'Se apoya en instrucciones y archivos fijos del proyecto.'],
        ['«Cambia informes/bajas.py; ejecutar.py debe terminar sin errores; solo toca ese archivo»', 2, 'Actúa sobre archivos con criterio de hecho y límites.'],
        ['«Antes de cambiar nada, dime tu plan y espera mi visto bueno»', 2, 'Solo tiene sentido con quien va a actuar.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un agente debe añadir una columna a un informe mensual de bajas (datos ficticios) y vas a estar en una reunión.',
      datos: [
        ['Cambio', 'Una columna nueva en informes/bajas.py'],
        ['Comprobación disponible', 'ejecutar.py y el total del CSV'],
        ['Riesgo', 'Medio: el informe llega a dirección'],
        ['Tu disponibilidad', 'Podrás mirar al volver']
      ],
      o: [
        ['«Añade la columna y que quede bien»', false, 'No dice cuándo está hecho ni qué no tocar; «bien» no se puede comprobar.'],
        ['Pegar el CSV entero y pedirle que haga lo que crea', false, 'Gasta contexto y le deja decidir todo; el criterio de hecho sigue sin existir.'],
        ['Encargo con objetivo, contexto, hecho cuando con el total del CSV, límites, qué hacer si se bloquea y plan antes de actuar', true, 'El agente puede trabajar solo y tú recibes evidencia al volver.']
      ],
      experto: 'Antes de delegar pregunto: si el agente me dice «terminado», ¿qué comprobación me convencería? Esa comprobación es la parte que no se puede omitir.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena el ciclo de trabajo con un agente.',
      pasos: [
        ['Pedir con objetivo, hecho cuando y límites', 'Sin un buen encargo, el resto falla.'],
        ['Pedir el plan y aprobarlo', 'Es más barato corregir un plan que deshacer un cambio.'],
        ['Dejar que actúe y frenarlo con Esc si se desvía', 'Cuanto antes frenas, menos hay que deshacer.'],
        ['Comprobar con evidencia', 'Una prueba, una captura o una cifra, no «ya está».'],
        ['Guardar con un commit', 'El punto de vuelta completo antes del siguiente cambio.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Este encargo a un agente tiene una línea que invita a inventar. ¿Cuál?',
      lineas: [
        'Objetivo: añade el campo «área» al informe de altas (informes/altas.py).',
        'Contexto: la exportación ficticia está en datos/altas-ejemplo.csv.',
        'Hecho cuando: ejecutar.py termina sin errores y el área aparece en cada fila.',
        'Si no encuentras la columna «area», invéntala a partir del nombre del puesto.'
      ],
      fallo: 3,
      porque: 'Ante un bloqueo, ordena inventar datos: el informe parecerá completo con información falsa.',
      arreglo: 'Si no encuentras la columna «area», para y cuéntame qué falta.'
    },
    {
      tipo: 'clasificar',
      p: '¿Qué freno usas?',
      cajas: ['Esc', '/rewind', 'git'],
      items: [
        ['El agente empieza a reescribir el archivo de acceso, que no estaba en el plan', 0, 'Se detiene al momento y conserva lo hecho.'],
        ['El último cambio no te gusta y quieres el punto anterior de la sesión', 1, 'Vuelta rápida dentro de la sesión.'],
        ['Un comando de terminal cambió archivos que el agente nunca había editado', 2, 'El rewind no los registra; el commit sí tiene el estado completo.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Reescribe esta petición de mejora.',
      original: 'El informe de altas está feo, ponlo más profesional.',
      modelo: '[Pega la captura de la página 1 del informe]\nEsto es la página 1 de informes/altas.docx.\nLo que no funciona: la tabla usa tres tipos de letra y los totales no se distinguen.\nQuiero: un solo tipo de letra y la fila de totales en negrita, como en el informe de bajas.\nNo cambies las cifras, el orden de las secciones ni el logotipo.\nPlan antes de tocar nada; al terminar, captura de la página 1 para compararla con la de antes.',
      mira: [
        'Captura y nombre exacto de la parte.',
        'El síntoma concreto en lugar de «feo».',
        'Un ejemplo existente como referencia.',
        'Lo que no se toca y la comparación al final.'
      ]
    },
    {
      tipo: 'elegir',
      p: 'Quieres encargar una herramienta para que los responsables pidan formación. ¿Qué haces primero?',
      o: [
        ['Pedirle que la construya ya y corregir después', false, 'Construirá su idea, no la tuya; lo esencial falta hasta el final.'],
        ['Buscar una herramienta parecida y copiarla', false, 'No recoge vuestras reglas ni la protección de los datos de las personas.'],
        ['Dejar que te entreviste hasta escribir la especificación con criterios comprobables', true, 'Las decisiones se toman antes de construir; después se construye en una conversación nueva, por fases.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Esta especificación tiene un criterio que no se puede comprobar. ¿Cuál?',
      lineas: [
        'R1. Un responsable crea una solicitud con curso, persona, fecha y coste.',
        'R2. RR. HH. aprueba o rechaza cada solicitud, con un motivo si la rechaza.',
        'R3. La herramienta debe ser intuitiva y moderna.',
        'R4. Un responsable solo ve las solicitudes de su equipo.'
      ],
      fallo: 2,
      porque: '«Intuitiva y moderna» son adjetivos: nadie puede decir si se cumple.',
      arreglo: 'R3. Una solicitud se envía en menos de cinco campos, sin instrucciones, a 1280 y a 390 px.'
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Una jefa de oficina te enseña la nota que mandará a la mesa de redacción: «Escribe el comentario de absentismo». Hay otra mesa que calcula las tasas.',
      datos: [
        ['Mesas', 'Extractor, analista y redactor'],
        ['Riesgo', 'Dos mesas pueden repetir el mismo trabajo'],
        ['Revisión', 'Tú ves las notas antes de repartir'],
        ['Salida', 'Un informe para dirección']
      ],
      o: [
        ['Pedir otra nota con objetivo, material, formato, límites (no calcular tasas) y qué hacer si falta algo', true, 'Una nota autocontenida y con límites evita duplicados e inventos.'],
        ['Aceptarla: la mesa se espabilará', false, 'La mesa solo sabe lo que dice la nota; improvisará o repetirá trabajo.'],
        ['Pegar toda la conversación en la nota', false, 'Llena su memoria de ruido y le arrastra datos que no necesita.']
      ],
      experto: 'Reviso cada nota como si la fuera a leer alguien recién llegado que no sabe nada del proyecto: si no se entiende sola, no está lista.'
    },
    {
      tipo: 'elegir',
      p: '¿Cuál es el riesgo principal al pedir una mejora en algo que ya funciona?',
      o: [
        ['Que el agente no sepa mejorarlo', false, 'El riesgo no es capacidad, sino que decida por su cuenta qué es «mejor».'],
        ['Que cambie de más y rompa lo que estaba bien', true, 'Por eso la petición es estrecha: una parte, un resultado y una lista de lo que no se toca.'],
        ['Que tarde mucho en responder', false, 'La rapidez no es el problema; el alcance sí.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Este es un encargo a una oficina para el comentario mensual de absentismo. Tiene tres fallos.',
      lineas: [
        'Objetivo: comentario de absentismo para dirección, con cifras de datos/absentismo-ejemplo.csv.',
        'Hecho cuando: cada cifra del comentario está en la tabla.',
        'Abre todas las mesas que quieras para hacerlo más rápido.',
        'No me enseñes nada hasta que esté el informe final.',
        'Si falta un dato, usa un valor aproximado y sigue.',
        'Al terminar, un informe con evidencia.'
      ],
      fallos: [
        [2, 'Sin máximo, el coste se dispara y varias mesas pueden repetir trabajo.', 'Máximo de mesas y reparto justificado.'],
        [3, 'Sin ver las notas ni el plan, solo te enteras de los errores cuando ya están repartidos.', 'Enséñame las notas antes de repartir.'],
        [4, 'Un valor aproximado en un informe a dirección es un dato inventado.', 'Si falta un dato, para y dime qué falta.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Escribe el encargo de un agente y pasa un ciclo',
    minutos: 30,
    enunciado: 'Elige una tarea real de tu trabajo (o de un proyecto personal), con datos ficticios, que podría hacer un agente: un informe, una mejora o una limpieza de datos. Escribe el encargo con las seis partes y pásalo por un ciclo completo con un agente: plan, acción, evidencia y guardado. Después, compara con lo que habrías escrito para un chat.',
    prompt: 'Actúa como un jefe de proyecto exigente que revisa cómo alguien encarga trabajo a un agente de IA. Voy a pegarte un encargo; evalúalo parte por parte.\n\nEvalúa estas seis partes: objetivo, contexto, hecho cuando (con evidencia), límites, qué hacer si se bloquea e informe final. Para cada una: si está, si se puede comprobar y una mejora concreta.\n\nFORMATO: una tabla con una fila por parte (estado, problema, mejora) y debajo, el encargo reescrito.\nLÍMITES: no inventes datos ni archivos; si falta información, pregúntamela. No ejecutes nada.\n\nENCARGO: [pega aquí tu encargo]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con las seis partes y su estado.',
      'Un criterio de hecho que el agente pueda ejecutar.',
      'Límites y qué hacer si se bloquea.',
      'El encargo reescrito listo para probar.'
    ],
    rubrica: [
      ['Criterio de hecho', 'Adjetivos («que quede bien»).', 'Una comprobación que da «pasa» o «no pasa».', 'Y la evidencia cubre también lo que ya funcionaba.'],
      ['Límites y bloqueo', 'Sin límites; ante un obstáculo, que improvise.', 'Qué no tocar y parar y avisar si se bloquea.', 'Y qué permisos no se dan, con su porqué.'],
      ['Ciclo', 'Varios cambios en un solo encargo, sin plan.', 'Un cambio por ciclo, con plan y commit.', 'Y sabe qué freno usar y qué no cubre el rewind.'],
      ['Informe final', 'Solo «hecho».', 'Qué cambió, la evidencia y qué no se pudo comprobar.', 'Y separa lo comprobado de lo supuesto.']
    ]
  },
  profundizar: [
    {
      titulo: 'Prompting for Agents · Code w/ Claude (Anthropic, en inglés)',
      youtube: 'XSZP9GhhuAc',
      oficial: true,
      busca: 'La visión oficial de cómo escribir para agentes. Complementa al vídeo de la lección: el de Agustín Medina (castellano) sirve mejor para ver un encargo montado parte a parte; este, para entender qué cuida Anthropic al escribirlo. Está en inglés.'
    },
    {
      titulo: 'Claude Code · Best practices',
      url: 'https://code.claude.com/docs/en/best-practices',
      oficial: true,
      minutos: 20,
      busca: 'Explorar y planificar antes de escribir, dar una comprobación ejecutable y la entrevista para escribir la especificación.'
    },
    {
      titulo: 'Claude Code · Common workflows',
      url: 'https://code.claude.com/docs/en/common-workflows',
      oficial: true,
      minutos: 15,
      busca: 'El modo plan y cómo pasar capturas y archivos con @ para decir lo que el agente no puede ver.'
    },
    {
      titulo: 'Anthropic · Effective harnesses for long-running agents',
      url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
      oficial: true,
      minutos: 15,
      busca: 'Cómo sostener proyectos largos: lista de requisitos con su estado, progreso escrito y trabajo por partes.'
    }
  ],
  glosario: [
    ['Agente (agent)', 'Quien actúa sobre tus archivos y herramientas durante muchos pasos, sin que lo mires en cada uno.'],
    ['Encargo (brief)', 'El mensaje que le das a un agente: objetivo, contexto, hecho cuando, límites, qué hacer si se bloquea e informe final.'],
    ['Ciclo de trabajo', 'Pedir, plan, actuar, comprobar y guardar; un cambio por vuelta.'],
    ['Plan (plan)', 'Lo que el agente propone antes de cambiar nada; se corrige barato.'],
    ['Commit', 'Guardado de un cambio en git: el punto de vuelta completo.'],
    ['Punto de control (checkpoint)', 'Instantánea automática de la sesión a la que se vuelve con /rewind.'],
    ['Especificación (specification)', 'Documento con lo que debe hacer un proyecto, escrito antes de construir.'],
    ['Criterio de aceptación (acceptance criterion)', 'Frase comprobable que dice cuándo algo está hecho.'],
    ['Nota de encargo a una mesa', 'Encargo en pequeño de la jefa a un subagente: autocontenido, con formato común y límites.']
  ],
  repaso: [
    ['¿Qué cambia al escribir a un agente frente a un chat?', 'El agente actúa sobre tus archivos durante muchos pasos: el encargo debe dejar dicho objetivo, contexto, criterio de hecho, límites, qué hacer si se bloquea y el informe final.'],
    ['¿Cuáles son los cinco pasos del ciclo?', 'Pedir, plan, actuar, comprobar y guardar, con un cambio por ciclo.'],
    ['¿Qué freno uso en cada caso?', 'Esc si se desvía; /rewind si el último cambio no vale; git para lo que el rewind no cubre o para volver días atrás.'],
    ['¿Cómo pido una mejora sin romper lo que funciona?', 'Qué cambia, cómo reconoceré que está bien y qué no debe cambiar, con captura y plan antes de actuar.'],
    ['¿Cómo encargo un proyecto grande?', 'Idea, entrevista y especificación con criterios comprobables, fases con evidencia y commit, y aceptación criterio a criterio.'],
    ['¿Qué lleva la nota de la jefa a una mesa?', 'Objetivo, material, formato de entrega común y límites, sin depender de la conversación anterior.']
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Common workflows', 'https://code.claude.com/docs/en/common-workflows'],
    ['Claude Code · Checkpointing', 'https://code.claude.com/docs/en/checkpointing'],
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Anthropic · How we built our multi-agent research system', 'https://www.anthropic.com/engineering/multi-agent-research-system']
  ]
};
