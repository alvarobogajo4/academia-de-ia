// VERIFICADO 2026-12-11 (web): flujos frente a agentes, empezar por lo simple, latencia y coste por rendimiento, problemas abiertos, errores que se acumulan, pruebas en entornos aislados, atención al cliente y programación (building-effective-agents); 4× y 15× tokens (multi-agent-research-system).
// Tema 12.2 (módulo 06, id 06-01) · ¿Hace falta un agente? Complejidad, valor, viabilidad y coste del error — FORMATO 10, reescrito el 2026-12-11 sobre la lección v7 «Flujo fijo o agente».
// Cuatro lecciones: la escalera (llamada única, flujo fijo, agente, varios agentes), la lista de cuatro preguntas con el coste y la latencia, casos de RR. HH. para decidir y el primer encargo a un agente con límites.
// Caso conductor: una analista de People Analytics (ficticia) a la que piden «un agente» para correos de bienvenida, comprobaciones de nómina, informes mensuales y cribado de candidaturas (datos inventados como ejemplo).
// Analogía única: la escalera. Cada peldaño da más libertad al sistema y cuesta más; se sube solo cuando el peldaño de abajo no basta.
// Usa lo explicado antes: agente, bucle, herramientas y condición de parada (12.1); tokens, contexto y CLAUDE.md (3.x y 4.4); subagentes (2.7). Los términos nuevos se explican aquí.
// HÁBITOS: el hábito existente «escalon» («El nivel más pequeño que funciona», habitos.js, origen 01-04:s1) se practica en la lección l1 (la escalera) y se refuerza en l2. No nace ninguno nuevo.
// Acoplamiento: campus/js/selector.js apunta a esta lección ('06-01') con el esquema de prompt «Encargo a un agente con límites» (pantalla prompt de la lección l4: no cambiar ese título).
// Vídeo: sin pantalla de vídeo (los vídeos los añade el responsable después).
// Captura: ninguna.
//
// POR CONFIRMAR (redactado sin conexión el 2026-12-11; todo lo que sigue es una afirmación sobre Anthropic que hay que contrastar con su fuente antes de publicar):
//  1. Anthropic distingue «flujos de trabajo» (workflows: el modelo y las herramientas siguen rutas de código predefinidas) de «agentes» (el modelo dirige su propio proceso y el uso de herramientas).  → https://www.anthropic.com/engineering/building-effective-agents
//  2. Anthropic recomienda empezar con la solución más simple y añadir complejidad solo cuando mejora el resultado de forma medible; muchas veces basta una llamada bien preparada.  → misma URL
//  3. Los sistemas agénticos cambian latencia y coste por un mejor rendimiento en la tarea; hay que valorar si ese intercambio compensa.  → misma URL
//  4. Los agentes encajan en problemas abiertos donde no se puede predecir el número de pasos ni fijar una ruta; su autonomía implica más coste y la posibilidad de que los errores se acumulen; conviene probarlos en entornos aislados y con barreras.  → misma URL
//  5. Los usos con más valor (atención al cliente y programación) comparten criterios de éxito claros, retroalimentación que comprueba el avance y supervisión humana.  → misma URL
//  6. Un agente consume del orden de 4 veces los tokens de un chat y un sistema de varios agentes del orden de 15 veces; los sistemas de varios agentes solo compensan en tareas de mucho valor.  → https://www.anthropic.com/engineering/multi-agent-research-system
// Práctica propia (no oficial): la lista de cuatro preguntas (complejidad, valor, viabilidad, coste del error), la tabla de coste del error y los casos de RR. HH. (datos ficticios).
// La frase sobre el riesgo de decidir sobre personas es criterio del máster, no una cita legal; consultar con jurídico y protección de datos en un caso real.
window.LECCIONES_V5['06-01'] = {
  id: '06-01',
  modulo: '06',
  orden: 2,
  formato: 10,
  etiqueta: '12.2',
  revisado: '2026-12-11T00:00:00Z',
  titulo: '¿Hace falta un agente? Complejidad, valor, viabilidad y coste del error',
  subtitulo: 'La escalera de la autonomía, una lista de cuatro preguntas para decidir y cómo dar un primer encargo con límites',
  minutos: 60,
  dominios: ['D1'],
  portada: {
    podras: [
      'Situar cualquier petición en la escalera de la autonomía, de la solución más simple a la más libre.',
      'Decidir con cuatro preguntas (complejidad, valor, viabilidad y coste del error) si un agente compensa.',
      'Estimar el coste y la espera de subir un peldaño, y defender con eso la opción más simple.',
      'Dar a un agente un primer encargo pequeño con objetivo, límites, cuándo parar y evidencia.'
    ],
    porque: 'Cuando alguien dice «queremos un agente», casi nunca ha decidido si lo necesita. En una empresa, elegir mal el peldaño cuesta dinero (cada paso gasta tokens), tiempo y confianza, y en RR. HH. puede afectar a personas. Un arquitecto de IA se distingue por proponer el sistema más sencillo que resuelve el problema y por saber explicar por qué no hace falta más.',
    requisitos: [
      'Haber visto el tema 12.1 (el bucle del agente, las herramientas y la condición de parada).',
      'Conocer los tokens y el contexto (tema 4.4) y la idea de subagente (tema 2.7).'
    ],
    proyecto: 'Dejas la ficha de decisión del Copiloto de People Analytics: qué partes se resuelven con la opción más simple y cuáles, si alguna, merecen un agente con límites.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'La escalera: cuatro peldaños de autonomía',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Tres peticiones y la misma palabra',
          texto: [
            'Una analista de People Analytics recibe tres encargos. Que los correos de bienvenida a los nuevos salgan solos. Que se compruebe la nómina cada mes. Que se busque por qué subió la rotación en un área. En los tres, su responsable dice: «hazme un agente».',
            'Ya sabes lo que es un agente (tema 12.1). La pregunta ahora es otra: ¿hace falta en cada caso? Para responder, primero necesitas ver todas las opciones, de la más simple a la más libre.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuatro peldaños',
          texto: [
            'Imagina una escalera. En el primer peldaño haces una sola petición y recibes una respuesta: una <strong>llamada única</strong> (<em>single call</em>). En el segundo, tú escribes los pasos de antemano y el modelo ejecuta algunos: un <strong>flujo fijo</strong> (<em>fixed workflow</em>).',
            'En el tercero, el modelo decide los pasos en el bucle que ya conoces: es el agente. En el cuarto, <strong>varios agentes</strong> (<em>multi-agent</em>) se reparten el trabajo con un coordinador. Cada peldaño da más libertad y cuesta más.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Peldaño', 'Quién decide los pasos', 'Ejemplo de RR. HH.'],
            filas: [
              ['Llamada única', 'Nadie: una petición, una respuesta', 'Resumir un acta de comité'],
              ['Flujo fijo', 'Tú, al diseñarlo', 'Informe mensual: datos, cálculo, comentario'],
              ['Agente', 'El modelo, en cada vuelta del bucle', 'Investigar por qué sube la rotación'],
              ['Varios agentes', 'Un coordinador reparte el trabajo', 'Auditar a la vez diez exportaciones grandes']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿En qué peldaño está cada sistema?',
            cajas: ['Llamada única', 'Flujo fijo', 'Agente'],
            items: [
              ['Pegar un correo largo y pedir un resumen de tres líneas', 0, 'Una petición y una respuesta, sin pasos intermedios.'],
              ['Cada lunes: leer las altas, rellenar una plantilla de bienvenida y dejarla como borrador', 1, 'Los pasos son siempre los mismos y los fija quien lo diseña, aunque el modelo redacte el texto.'],
              ['Averiguar por qué sube el absentismo cruzando archivos que dependen de lo que se vaya encontrando', 2, 'El camino no se puede escribir antes: cada paso depende del resultado del anterior.'],
              ['Clasificar cada solicitud de vacaciones y enviarla a su bandeja según el tipo', 1, 'Un clasificador con rutas ya escritas es un flujo fijo: el camino está diseñado.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'Qué ganas y qué pagas al subir',
          nodos: [
            ['Llamada única', 'Una petición'],
            ['Flujo fijo', 'Pasos escritos'],
            ['Agente', 'Pasos decididos'],
            ['Varios agentes', 'Trabajo repartido']
          ],
          pasos: [
            [0, 1, 'Sube a flujo fijo', 'Ganas orden y repetición: cada ejecución sigue el mismo camino. Pagas escribir y mantener los pasos.'],
            [1, 2, 'Sube a agente', 'Ganas flexibilidad ante lo imprevisto. Pagas más tokens, más espera y un resultado que puede cambiar cada vez.'],
            [2, 3, 'Sube a varios agentes', 'Ganas trabajo en paralelo con una mesa limpia para cada uno. Pagas aún más tokens y más coordinación que supervisar.']
          ]
        },
        {
          tipo: 'idea',
          titulo: 'La regla: el peldaño más bajo que funcione',
          texto: [
            'Este es el hábito <strong>el nivel más pequeño que funciona</strong> (<em>smallest level that works</em>). Anthropic recomienda empezar por la solución más simple y añadir complejidad solo cuando mejora el resultado de forma medible.',
            'Subir de peldaño no es un ascenso: es un gasto. Primero prueba el peldaño de abajo con ejemplos reales. Si resuelve la tarea, te quedas. Si falla de una forma que el peldaño siguiente arregla, subes y lo justificas.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Tu responsable quiere «un agente» que prepare cada mes el borrador del informe de plantilla, siempre con los mismos cinco pasos. ¿Qué propones?',
            o: [
              ['Un agente, porque es lo más avanzado y se adapta a cualquier cambio', false, 'Los pasos son siempre los mismos: la flexibilidad no resuelve ningún fallo y añade coste y variación.'],
              ['Un flujo fijo de cinco pasos, con una revisión final de una persona', true, 'El camino se puede escribir de antemano: es el peldaño más bajo que funciona y es repetible.'],
              ['Varios agentes, uno por paso, para que vaya más rápido', false, 'Repartir cinco pasos en cadena no acelera nada y multiplica el coste.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: empezar simple',
          texto: [
            'En su guía «Building effective agents», Anthropic distingue los flujos, donde el código fija la ruta, de los agentes, donde el modelo dirige su propio proceso. Y recomienda empezar con lo más simple, añadiendo complejidad solo cuando mejora el resultado.',
            'La lógica es la de cualquier proyecto serio: no se contrata a un equipo de diez para una tarea que hace una persona en un rato.'
          ],
          fuente: { nombre: 'Anthropic Engineering · Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', oficial: true },
          aprende: [
            'Un flujo fijo y un agente no son lo mismo: cambia quién decide los pasos.',
            'Se sube de peldaño solo si una prueba demuestra que el de abajo no basta.',
            'La simplicidad es una ventaja de diseño, no una falta de ambición.'
          ]
        },
        {
          tipo: 'video',
          youtube: 'D7_ipDqhtwk',
          titulo: 'How We Build Effective Agents: Barry Zhang, Anthropic',
          canal: 'AI Engineer',
          idioma: 'en',
          oficial: false,
          porque: 'Un ingeniero de Anthropic explica cuándo NO construir un agente y por qué conviene empezar por lo simple: el mismo criterio de esta lección contado por quien lo escribió. Está en inglés (no encontramos uno en castellano que trate esta decisión con la misma autoridad); activa los subtítulos.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Un compañero defiende su propuesta ante un cliente. ¿Qué frase es una mala práctica?',
            lineas: [
              'Probamos primero con una llamada bien preparada y medimos cuántos casos acierta.',
              'Si falla en casos con pasos imprevisibles, subimos a un agente solo para esa parte.',
              'Vamos directamente a un agente: es lo más moderno y así nos olvidamos de pensar en los pasos.',
              'Documentamos por qué elegimos cada peldaño y cuándo lo revisaríamos.'
            ],
            fallo: 2,
            porque: 'Elegir por moda y evitar pensar los pasos es justo lo contrario del criterio: el agente no sustituye al diseño, lo hace más difícil de comprobar.',
            arreglo: 'Empezar por el peldaño más bajo, medir y subir solo con un motivo.'
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Cuatro preguntas para decidir, y lo que cuesta subir',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'La lista de cuatro preguntas',
          texto: [
            'Antes de subir a un agente, pasa la tarea por cuatro preguntas. Si una falla, te quedas en el peldaño de abajo o acotas el agente más. Es una lista de práctica del máster, no una regla oficial.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Complejidad', '¿Los pasos dependen de lo que se va encontrando, o se pueden escribir antes?'],
              ['Valor', '¿Lo que se gana compensa lo que cuesta montarlo, ejecutarlo y vigilarlo?'],
              ['Viabilidad', '¿Puede el agente llegar a las herramientas y los datos que necesita, con permisos?'],
              ['Coste del error', 'Si se equivoca, ¿se detecta y se puede deshacer, y qué cuesta?']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Complejidad y valor',
          texto: [
            'Complejidad: si puedes escribir los pasos antes de empezar, es un flujo fijo. Un agente encaja cuando el camino es <strong>abierto</strong> (<em>open-ended</em>): cada paso depende de lo que apareció en el anterior, y no sabes cuántos habrá.',
            'Valor: un agente cuesta más que un flujo. Si la tarea ahorra horas cada semana o evita errores caros, puede compensar. Si ahorra diez minutos al mes, el coste de montarlo y vigilarlo no se paga nunca.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿El camino de cada tarea es fijo o abierto?',
            cajas: ['Camino fijo', 'Camino abierto'],
            items: [
              ['Rellenar la plantilla de bienvenida con los datos de cada alta', 0, 'Mismos pasos cada vez; solo cambian los datos.'],
              ['Explicar por qué un equipo tiene el doble de bajas que los demás', 1, 'Lo que se mire después depende de lo que se encuentre antes.'],
              ['Comprobar que cada nómina tiene los conceptos obligatorios', 0, 'Una lista de reglas conocida: se escribe antes.'],
              ['Descubrir qué datos de la exportación explican una cifra que no cuadra', 1, 'No sabes de antemano qué archivo ni qué cruce hará falta.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Viabilidad y coste del error',
          texto: [
            'Viabilidad: un agente trabaja con herramientas. Si no puede leer los datos que necesita, porque falta permiso o el sistema no los exporta, improvisará con lo que tenga. Comprueba el acceso antes de diseñar nada.',
            'El coste del error mide qué pasa si el agente se equivoca. Pregúntate dos cosas: si el fallo se detecta a tiempo y si se puede deshacer. Un borrador se corrige; un correo enviado a toda la plantilla, no.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Si se equivoca…', '¿Se detecta?', '¿Se deshace?', 'Autonomía razonable'],
            filas: [
              ['Un borrador de correo', 'Sí, al leerlo', 'Sí', 'Alta, con revisión'],
              ['Una cifra de un informe', 'Sí, con un cuadre', 'Sí, antes de publicar', 'Media, con comprobación'],
              ['Un cambio en nómina', 'A veces tarde', 'No siempre', 'Baja: aprueba una persona'],
              ['Una decisión sobre una candidatura', 'Difícil', 'Afecta a una persona', 'Mínima: decide una persona']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Alguien propone que un agente corrija solo las discrepancias de una exportación de nómina de un mes (datos ficticios).',
            datos: [
              ['Complejidad', 'Hay que investigar de dónde viene cada discrepancia'],
              ['Valor', 'Ahorra unas horas al mes al equipo de nómina'],
              ['Viabilidad', 'El agente podría tener permiso de escritura en el sistema'],
              ['Coste del error', 'Un cambio erróneo afecta a pagos reales y no siempre se detecta a tiempo']
            ],
            o: [
              ['Dar permiso de escritura al agente, porque ahorra horas', false, 'El valor es real, pero un error en pagos reales no se deshace bien: no se compensa con horas ahorradas.'],
              ['Un flujo fijo que compare con reglas escritas y avise, sin tocar nada', false, 'Es una opción segura, pero la parte de investigar el origen de cada discrepancia es abierta: un flujo no la cubre bien.'],
              ['Un agente de solo lectura que investigue y proponga la corrección; una persona la revisa y la aplica', true, 'Aprovecha el camino abierto sin dar permiso de escritura: el coste del error queda en manos de una persona.']
            ],
            experto: 'Si el error cuesta mucho, no renuncio al agente: le quito el permiso de actuar y dejo la decisión final en una persona.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuánto cuesta subir: tokens y espera',
          texto: [
            'Cada paso de un agente añade a su mesa lo que leyó y lo que hizo, y esa mesa se relee en la vuelta siguiente. Gasta más tokens, que ya conoces, y tarda más: la <strong>latencia</strong> (<em>latency</em>) es el tiempo hasta tener el resultado.',
            'Según Anthropic, un agente consume del orden de cuatro veces los tokens de un chat, y varios agentes del orden de quince veces. Son cifras de su propia investigación, no una tarifa: sirven para ordenar el coste, no para calcular tu factura.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Peldaño', 'Tokens', 'Espera', 'Resultado'],
            filas: [
              ['Llamada única', 'Pocos', 'Segundos', 'Muy parecido cada vez'],
              ['Flujo fijo', 'Previsibles', 'Conocida', 'Mismo camino'],
              ['Agente', 'Del orden de 4 veces un chat', 'De segundos a minutos', 'Puede variar'],
              ['Varios agentes', 'Del orden de 15 veces un chat', 'Más variable', 'Más difícil de revisar']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los peldaños de menos a más coste y espera habituales.',
            pasos: [
              ['Llamada única', 'Una petición y una respuesta: el menor gasto.'],
              ['Flujo fijo', 'Varias llamadas, pero en número conocido y con un coste previsible.'],
              ['Agente', 'El número de vueltas del bucle no se conoce y cada una suma a la mesa.'],
              ['Varios agentes', 'Varias mesas trabajando a la vez más la del coordinador: el mayor gasto.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Esta ficha justifica un agente para responder las dudas de los empleados sobre vacaciones. Hay tres fallos.',
            lineas: [
              'Tarea: responder dudas sobre el calendario y la política de vacaciones.',
              'Complejidad: las dudas son de seis tipos conocidos y la respuesta está en un documento de 12 páginas.',
              'Valor: no se ha estimado cuántas consultas hay al mes ni cuánto cuesta cada una.',
              'Viabilidad: se supone que el agente podrá leer el saldo de vacaciones de cada persona; no se ha comprobado.',
              'Coste del error: no se ha pensado; el agente podrá aprobar solicitudes.'
            ],
            fallos: [
              [1, 'Con seis tipos de duda y un documento corto, los pasos se pueden escribir: no hay camino abierto que justifique un agente.', 'Una llamada con el documento en contexto y cita literal; lo que no esté, a una persona.'],
              [3, 'Suponer el acceso a datos sin comprobarlo es el fallo de viabilidad más común: el agente improvisará.', 'Verificar el permiso y la forma de la exportación antes de diseñar.'],
              [4, 'Aprobar solicitudes es una acción con efectos que se deja sin analizar, y sin una persona en medio.', 'El sistema solo responde; aprobar o rechazar lo hace una persona.']
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Casos de RR. HH.: decidir con la lista',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cómo se usa la lista en un caso',
          texto: [
            'Con cada caso, haz el mismo gesto: pasa las cuatro preguntas y escribe una decisión en tres frases. El peldaño elegido, el motivo y quién controla el resultado.',
            'No hay una respuesta única. A menudo el mejor diseño mezcla peldaños: un flujo fijo para lo repetido, un agente solo para la parte abierta y una persona donde el error cuesta mucho. Estos cuatro casos usan datos inventados.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Onboarding. Un director pide «un agente» que envíe a cada persona nueva un correo de bienvenida con sus datos.',
            datos: [
              ['Pasos', 'Siempre los mismos: leer el alta, rellenar la plantilla, dejar el correo'],
              ['Valor', 'Unas 30 altas al mes; ahorra unas horas'],
              ['Viabilidad', 'La exportación de altas ya existe'],
              ['Coste del error', 'Un nombre mal escrito es molesto, pero se corrige si hay un borrador']
            ],
            o: [
              ['Un flujo fijo que prepare un borrador con la plantilla; el modelo ajusta el tono y una persona lo envía', true, 'Pasos fijos, error corregible en el borrador y envío en manos de una persona: el peldaño más bajo que funciona.'],
              ['Un agente que decida qué escribir a cada persona y lo envíe solo', false, 'Los pasos son fijos y el envío automático convierte un fallo menor en un correo ya enviado.'],
              ['Varios agentes, uno por departamento', false, 'Repartir un trabajo pequeño solo multiplica el coste sin acelerar nada.']
            ],
            experto: 'Los correos de bienvenida son el ejemplo clásico de un flujo fijo: la parte difícil no es el modelo, es dejar claro quién pulsa «enviar».'
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Nómina. Tu responsable quiere comprobar cada mes que las nóminas son coherentes con los contratos (datos ficticios).',
            datos: [
              ['Parte exacta', 'El 90 % se verifica con reglas: concepto, importe y rango'],
              ['Parte abierta', 'El 10 % son discrepancias raras que hay que investigar'],
              ['Valor', 'Alto: evita errores de pago'],
              ['Coste del error', 'Alto: afecta a pagos y a personas']
            ],
            o: [
              ['Un agente con permiso para corregir las nóminas que no cuadren', false, 'Corregir pagos es una acción con efectos que no siempre se deshace: el agente no debe poder hacerlo.'],
              ['Un flujo fijo con reglas para todo, sin ninguna parte de IA', false, 'Funciona para el 90 %, pero el 10 % abierto se quedaría sin ayuda para investigarlo.'],
              ['Reglas en código para lo exacto; un agente de solo lectura que investigue las discrepancias raras; una persona decide', true, 'Cada parte en su peldaño: reglas para lo exacto, agente para lo abierto y persona donde el error cuesta.']
            ],
            experto: 'Divido el problema: casi nunca la respuesta es un único peldaño. Reglas donde la respuesta es exacta, agente donde hay que investigar y persona donde se paga.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuando el riesgo lo decide todo: personas',
          texto: [
            'Hay casos en los que el valor y la complejidad dan igual: manda el coste del error. Una decisión sobre una persona, como contratar, despedir o ascender, no se automatiza. Un error aquí no se deshace con un clic y afecta a alguien.',
            'Es un criterio de este máster, no una cita legal: en un caso real, consulta antes con jurídico y protección de datos. La IA puede ayudar a resumir o ordenar, pero la decisión la toma una persona que puede explicarla.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Selección. Un responsable pide un agente que lea 400 candidaturas (ficticias) y descarte automáticamente a las «poco adecuadas».',
            datos: [
              ['Complejidad', 'Cada candidatura se lee igual: no hay camino abierto'],
              ['Valor', 'Ahorra mucho tiempo a selección'],
              ['Viabilidad', 'Las candidaturas llegan en PDF y formularios'],
              ['Coste del error', 'Muy alto: un descarte injusto afecta a una persona y es difícil de detectar']
            ],
            o: [
              ['Un agente que descarte solo, con un umbral de puntuación que ajustaremos', false, 'Descartar sin una persona es una decisión automatizada sobre personas, con un error que casi nunca se detecta.'],
              ['Un flujo que resuma cada candidatura frente a criterios escritos, con quien decide siendo siempre una persona', true, 'La IA acelera la lectura; los criterios están escritos y la decisión, que afecta a una persona, es humana.'],
              ['Una llamada que ordene las 400 candidaturas de mejor a peor', false, 'Un ranking opaco sesga la lectura de quien decide y no se puede explicar ni auditar.']
            ],
            experto: 'Aquí no sube la autonomía por mucho valor que haya: manda el coste del error. La IA lee y resume con criterios escritos; la decisión y su explicación son de una persona.'
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Para cada tarea de RR. HH., ¿qué diseño propones?',
            cajas: ['Llamada única', 'Flujo fijo', 'Agente de solo lectura con persona'],
            items: [
              ['Resumir las respuestas abiertas de una encuesta, una sola vez', 0, 'Una petición con los textos en contexto: no hace falta más.'],
              ['Informe mensual de absentismo: datos, cálculo, cuadre y comentario', 1, 'Pasos fijos que se repiten y deben salir iguales cada mes.'],
              ['Buscar por qué una cifra de plantilla no cuadra entre dos exportaciones', 2, 'Camino abierto y sin efectos: investiga en solo lectura y una persona revisa.'],
              ['Enviar cada lunes un resumen de altas a los responsables de equipo', 1, 'Repetido, con pasos escritos y un borrador que una persona confirma.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Una consultora resume sus decisiones ante un cliente de RR. HH. ¿Qué frase falla?',
            lineas: [
              'Para los correos de bienvenida: flujo fijo con borrador y envío por una persona.',
              'Para la comprobación de nómina: reglas para lo exacto y agente de solo lectura para lo raro.',
              'Para los informes mensuales: flujo fijo con cuadre automático y revisión final.',
              'Para el cribado de candidaturas: agente autónomo que descarta, porque ahorra tiempo.'
            ],
            fallo: 3,
            porque: 'Es el caso de más riesgo: decide sobre personas y el error no se detecta ni se deshace. Un ahorro de tiempo no lo justifica.',
            arreglo: 'La IA resume con criterios escritos y una persona decide y puede explicar la decisión.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Tu primer encargo con límites',
      minutos: 16,
      pantallas: [
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Un caso donde un agente sí compensa: «¿por qué sube la rotación en el área comercial?» (datos ficticios). Un chat te daría ideas generales. Un agente puede leer la exportación, probar una hipótesis, descartarla y seguir con otra: el camino lo decide lo que va encontrando.',
            'Pero tiene un precio. Cada vuelta suma tokens a su mesa, lo que lee ocupa contexto y tú debes supervisar. Si te basta una respuesta rápida, un chat sale más barato; si los pasos son fijos, un flujo. El agente es para lo abierto y valioso.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuatro piezas de un encargo pequeño',
          texto: [
            'Cuando decides que sí, el primer encargo debe ser pequeño y seguro. Cuatro piezas bastan: el objetivo (qué quieres saber), los límites (qué no puede tocar y qué herramientas usa), cuándo parar (el criterio de fin del bucle y un tope) y la evidencia (cómo comprobarás lo que dice).',
            'Es la condición de parada del tema 12.1 llevada a un encargo real. Empieza con permiso de solo lectura: si el agente no puede escribir, el peor error posible es una conclusión equivocada, y eso lo detectas tú.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿A qué pieza del encargo pertenece cada línea?',
            cajas: ['Objetivo', 'Límites', 'Cuándo parar', 'Evidencia'],
            items: [
              ['Explicar por qué subió la rotación del área comercial en el segundo trimestre', 0, 'Dice qué se quiere saber, con periodo y área.'],
              ['Solo lectura: no modifiques archivos fuera de salidas/', 1, 'Fija qué no puede tocar.'],
              ['Máximo 30 pasos; termina cuando tengas hasta tres causas con su cifra', 2, 'Un criterio de fin comprobable y un tope.'],
              ['Cada cifra con la consulta que la calculó, guardada en salidas/', 3, 'Permite comprobar lo que afirma.']
            ]
          }
        },
        {
          tipo: 'prompt',
          titulo: 'Encargo a un agente con límites',
          donde: 'agente',
          situacion: 'Tu primer encargo a un agente, pequeño y sin riesgo: revisar una exportación ficticia de altas de plantilla, sin nombres, y listar las filas con datos incoherentes. Es de solo lectura y deja el resultado en una carpeta.',
          piezas: [
            [
              'OBJETIVO: revisar datos/altas.csv (datos ficticios) y listar las filas con datos incoherentes: fecha de alta posterior a la de baja, departamento vacío o fecha de alta futura.',
              'Dice qué se busca y qué cuenta como incoherente: el agente no tiene que adivinarlo.',
              'Devuelve una lista de «cosas raras» que no son las que te importan.'
            ],
            [
              'LÍMITES: solo lectura. No modifiques ningún archivo; escribe solo en salidas/. Si necesitas leer otro archivo, pregúntame antes.',
              'Quita la capacidad de dañar datos y de salirse de la tarea.',
              'Corrige o borra filas «para ayudar» y no sabes qué cambió.'
            ],
            [
              'CUÁNDO PARAR: termina cuando hayas revisado todas las filas, o a los 25 pasos. Si a los 25 pasos no has terminado, para y dime qué falta.',
              'Un final comprobable y un tope: sin él puede dar vueltas o parar antes de tiempo.',
              'El agente decide por su cuenta cuándo «tiene suficiente».'
            ],
            [
              'EVIDENCIA: para cada fila dudosa, indica el número de fila y el motivo; guarda la comprobación que usaste en salidas/consultas/. Separa lo que has comprobado de lo que sospechas.',
              'Te permite repetir la comprobación y distinguir hechos de hipótesis.',
              'Recibes afirmaciones que no puedes verificar.'
            ],
            [
              'SI TE BLOQUEAS: para y cuéntame qué falta; no inventes datos. Resultado en salidas/revision.md.',
              'Cuando no puede preguntar, necesita una salida segura y un sitio donde dejar el resultado.',
              'Rellena los huecos con suposiciones y no te enteras.'
            ]
          ],
          descartado: [
            ['«Revisa el archivo y arregla lo que veas mal»', 'No dice qué es «mal», le da permiso para modificar datos y no define cuándo termina.'],
            ['Pegar las filas enteras dentro del encargo', 'Llena la mesa desde el primer paso: mejor decir dónde está el archivo y que lo lea él.']
          ],
          verifica: [
            'Eliges tres filas de la lista y compruebas a mano que de verdad son incoherentes.',
            'Buscas alguna fila incoherente que el agente no haya listado.',
            'No hay archivos modificados fuera de salidas/.',
            'Cuentas los pasos que usó y miras si paró por el criterio o por el tope.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Este es el encargo de otra persona a un agente. ¿Qué línea es un riesgo?',
            lineas: [
              'OBJETIVO: explicar la subida de bajas del área de logística en el tercer trimestre.',
              'LÍMITES: tienes acceso completo a la base de datos de RR. HH. por si te hace falta.',
              'CUÁNDO PARAR: hasta tres causas con su cifra, o 30 pasos como máximo.',
              'EVIDENCIA: cada cifra con su consulta guardada en salidas/.'
            ],
            fallo: 1,
            porque: 'Un acceso completo «por si acaso» deja al agente leer y tocar mucho más de lo que necesita: no hay límite real.',
            arreglo: 'Solo lectura sobre una copia con las columnas necesarias, y escribir solo en salidas/.'
          }
        },
        {
          tipo: 'oficina',
          titulo: 'Cuando un equipo es excesivo: el informe mensual',
          encargo: 'Encargo: preparar el informe mensual de absentismo (3 tablas)',
          jefe: { nombre: 'el agente coordinador', hace: 'reparte las tres tablas, recoge resúmenes y redacta el informe' },
          equipo: [
            ['Subagente de tabla 1', 'calcula el absentismo por departamento'],
            ['Subagente de tabla 2', 'calcula el absentismo por mes'],
            ['Subagente de tabla 3', 'calcula el absentismo por tipo de ausencia']
          ],
          carpeta: ['datos/', 'informes/', 'informes/absentismo.md'],
          pasos: [
            ['encargo', 'Das un encargo con pasos que ya conoces', 'Si puedes escribir los pasos y se repiten cada mes, ya sabes que esto es un flujo fijo. El equipo es un exceso desde el principio.'],
            ['reparte', 'El coordinador reparte tres tablas pequeñas', 'Cada subagente arranca con una mesa vacía: tres lecturas del mismo archivo en lugar de una sola.'],
            ['trabajan', 'Cada subagente hace un cálculo que el código hace en un segundo', 'Gastan tokens en lo que un script resuelve exacto y barato.'],
            ['informes', 'Devuelven tres resúmenes que hay que revisar', 'Más cosas que supervisar y más sitios donde una cifra puede salir distinta.'],
            ['entrega', 'El coordinador entrega un informe que podría variar cada mes', 'Pagas más y tardas más por un resultado menos repetible. Un flujo fijo con un cuadre final lo habría hecho mejor.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: '¿Cuándo sí compensaría un equipo de subagentes en RR. HH.?',
            o: [
              ['Para auditar diez exportaciones grandes e independientes de un mismo año y juntar un resumen de cada una', true, 'Son partes largas e independientes: cada subagente trabaja en su mesa y devuelve un resumen. Aun así, solo si el valor justifica el coste.'],
              ['Para rellenar la plantilla de bienvenida de cada alta nueva', false, 'Es una tarea corta con pasos fijos: un flujo fijo basta y es más barato.'],
              ['Para decidir quién pasa a la fase siguiente de un proceso de selección', false, 'Es una decisión sobre personas: no se reparte entre agentes, la toma una persona.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena los pasos de una decisión bien hecha ante un encargo de «un agente».',
            pasos: [
              ['Traducir la petición a resultados: qué quieren conseguir y cómo lo medirán', 'Se decide sobre el resultado, no sobre la palabra «agente».'],
              ['Probar el peldaño más bajo con ejemplos reales', 'Se mide antes de subir.'],
              ['Pasar las cuatro preguntas: complejidad, valor, viabilidad y coste del error', 'Se justifica cada subida con motivos.'],
              ['Si hay un agente, darle un encargo con objetivo, límites, cuándo parar y evidencia', 'Se entrega con control y se revisa el resultado.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'clasificar',
      p: '¿En qué peldaño está cada sistema?',
      cajas: ['Llamada única', 'Flujo fijo', 'Agente', 'Varios agentes'],
      items: [
        ['Pedir el resumen de un acta', 0, 'Una petición y una respuesta.'],
        ['Cada mes: datos, cálculo, cuadre y comentario, siempre igual', 1, 'Los pasos los fija quien lo diseña.'],
        ['Investigar por qué sube la rotación decidiendo qué mirar según lo que aparece', 2, 'El modelo decide los pasos en un bucle.'],
        ['Un coordinador reparte la auditoría de diez exportaciones entre varios subagentes', 3, 'Varios agentes con un coordinador.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Alguien te pide «un agente» para una tarea con pasos fijos. ¿Qué haces primero?',
      o: [
        ['Montar el agente y ajustar después', false, 'Subes de peldaño sin haber probado el de abajo: coste y variación sin motivo.'],
        ['Probar un flujo fijo o una llamada con ejemplos reales y subir solo si falla de una forma que el agente arregle', true, 'Es el hábito del peldaño más bajo que funciona: se mide antes de subir.'],
        ['Rechazar la petición sin explicarle nada', false, 'Se traduce la petición a resultados y se propone una alternativa con su motivo.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena los peldaños de menos a más libertad del sistema.',
      pasos: [
        ['Llamada única', 'Una petición, una respuesta.'],
        ['Flujo fijo', 'Pasos escritos por ti.'],
        ['Agente', 'El modelo decide los pasos.'],
        ['Varios agentes', 'Se reparten el trabajo con un coordinador.']
      ]
    },
    {
      tipo: 'detectar',
      p: '¿Qué frase sobre el coste de un agente es falsa?',
      lineas: [
        'Cada vuelta del bucle suma contenido a su mesa.',
        'Un agente suele gastar más tokens que un chat para la misma tarea.',
        'Un agente tarda siempre lo mismo que un flujo fijo.',
        'Varios agentes pueden gastar aún más que uno.'
      ],
      fallo: 2,
      porque: 'El número de vueltas no se conoce de antemano: la espera de un agente varía y suele ser mayor.',
      arreglo: 'Un flujo fijo tiene una espera conocida; un agente, de segundos a minutos según lo que encuentre.'
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Quieres que un agente prepare cada semana un borrador de resumen de altas para los responsables (datos ficticios).',
      datos: [
        ['Pasos', 'Siempre los mismos'],
        ['Valor', 'Ahorra una hora a la semana'],
        ['Viabilidad', 'La exportación existe'],
        ['Coste del error', 'Bajo, con un borrador que una persona revisa']
      ],
      o: [
        ['Un flujo fijo con un paso de revisión humana antes de enviar', true, 'Pasos fijos y error corregible: el peldaño más bajo que funciona.'],
        ['Un agente autónomo que lo envíe solo', false, 'Los pasos son fijos y el envío automático quita la revisión sin necesidad.'],
        ['Varios agentes, uno por responsable', false, 'Multiplica el coste de una tarea corta.']
      ],
      experto: 'Si los pasos son fijos, es un flujo. El envío lo hace una persona.'
    },
    {
      tipo: 'elegir',
      p: 'Un agente podría ahorrar horas, pero un error suyo afectaría a pagos reales. ¿Qué haces?',
      o: [
        ['Darle permiso de escritura y vigilar los resultados al final del mes', false, 'Cuando se detecta, el pago ya está hecho: el error no se deshace bien.'],
        ['Descartar el agente: con riesgo alto nunca compensa', false, 'Puede compensar si se le quita la capacidad de actuar y decide una persona.'],
        ['Un agente de solo lectura que proponga; una persona revisa y aplica', true, 'Aprovechas el camino abierto y dejas el coste del error en manos humanas.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Una ficha de decisión para un agente de selección. Hay tres fallos.',
      lineas: [
        'Tarea: leer 400 candidaturas y proponer quién pasa a entrevista.',
        'Camino: cada candidatura se lee igual, con los mismos criterios escritos.',
        'Permisos: el agente decide solo y avisa a quien descarta.',
        'Prueba: se lanzará con las candidaturas reales de la próxima oferta.',
        'Control: una persona lee los resúmenes y toma la decisión final.'
      ],
      fallos: [
        [1, 'Si cada candidatura se lee igual y los criterios están escritos, el camino es fijo: no hace falta un agente.', 'Un flujo fijo que resuma cada candidatura contra los criterios.'],
        [2, 'Descartar solo es una decisión automatizada sobre personas: el coste del error es el más alto.', 'La IA resume y ordena la lectura; decide una persona.'],
        [3, 'Probar con personas reales convierte a las candidaturas en banco de pruebas.', 'Probar antes con candidaturas ficticias, con alguna trampa.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué pregunta de la lista pone en duda cada afirmación?',
      cajas: ['Complejidad', 'Valor', 'Viabilidad', 'Coste del error'],
      items: [
        ['«Los pasos son siempre los mismos»', 0, 'Si se pueden escribir antes, el camino no es abierto.'],
        ['«Ahorra diez minutos al mes»', 1, 'El beneficio no paga el montaje ni la supervisión.'],
        ['«Todavía no sabemos si podrá leer esa exportación»', 2, 'Sin acceso a los datos, el agente improvisa.'],
        ['«Si falla, el pago ya está hecho»', 3, 'Un error que no se deshace pide una persona en medio.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un director pide que un agente decida qué empleados reciben una oferta de retención (datos ficticios).',
      datos: [
        ['Datos', 'Evaluaciones, antigüedad y encuestas'],
        ['Acción pedida', 'Enviar ofertas a personas concretas'],
        ['Riesgo', 'Es una decisión sobre personas'],
        ['Uso real', 'Priorizar las conversaciones de los responsables']
      ],
      o: [
        ['El agente que decide y envía las ofertas solo', false, 'Decisión sobre personas sin una persona en medio: el coste del error es el más alto.'],
        ['Un análisis que ordene factores de rotación y una lista de prioridades; los responsables deciden y hablan', true, 'Se baja la autonomía hasta donde decide una persona, y se consulta a protección de datos.'],
        ['Una llamada que ordene a los empleados de más a menos propensos a irse', false, 'Un ranking individual opaco sigue siendo una decisión sobre personas, sin explicación.']
      ],
      experto: 'Cuando decide el coste del error, bajo la autonomía hasta que decide una persona y llevo la propuesta a protección de datos.'
    },
    {
      tipo: 'mejorar',
      p: 'Mejora este encargo a un agente: le falta casi todo.',
      original: 'Mira el archivo de bajas y averigua por qué suben. Tienes acceso a todo. Avísame cuando lo tengas.',
      modelo: 'OBJETIVO: explicar la subida de bajas voluntarias del área comercial en el segundo trimestre frente al primero, usando datos/bajas.csv (datos ficticios). LÍMITES: solo lectura; escribe solo en salidas/; si necesitas otro archivo, pregúntame antes. CUÁNDO PARAR: hasta tres causas con su cifra, o 30 pasos como máximo; si no llegas, para y dime qué falta. EVIDENCIA: cada cifra con su consulta guardada en salidas/consultas/; separa lo comprobado de lo que sospechas. Resultado en salidas/bajas.md.',
      mira: [
        'Un objetivo con periodo, área y comparación.',
        'Solo lectura y una carpeta de salida.',
        'Un criterio de parada comprobable con un tope de pasos.',
        'Evidencia: cada cifra con su consulta y separación entre hechos y sospechas.'
      ]
    }
  ],
  hazlo: {
    titulo: 'La ficha de decisión del Copiloto de People Analytics',
    minutos: 45,
    enunciado: 'Primero, elige cinco procesos de tu trabajo o de un proyecto personal (con datos que sepas ficticios o agregados) en los que alguien podría pedirte «un agente». Segundo, pasa cada uno por la lista: complejidad, valor, viabilidad y coste del error, y decide su peldaño (llamada única, flujo fijo, agente o varios agentes) con una frase de motivo. Tercero, para el que más lo merezca de verdad, escribe el encargo a un agente con objetivo, límites, cuándo parar y evidencia. Cuarto, apunta qué parte debe decidir una persona y por qué. Pega todo en el prompt para que Claude lo evalúe.',
    prompt: 'Actúa como arquitecto de IA que revisa una decisión de «flujo fijo o agente». Voy a pegarte mi ficha. Evalúala con esta rúbrica y no la reescribas: señala.\n\nRÚBRICA: 1) Peldaño: ¿sitúa cada proceso en un peldaño con un motivo? 2) Las cuatro preguntas: ¿aplica complejidad, valor, viabilidad y coste del error con datos de cada caso? 3) Coste y espera: ¿valora el coste de subir un peldaño? 4) Encargo: ¿incluye objetivo, límites, cuándo parar y evidencia? 5) Riesgo y personas: ¿deja decidir a una persona donde el error cuesta mucho o afecta a personas?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto que lo justifica y una mejora concreta. Después, dime qué proceso he subido de peldaño sin motivo.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No supongas que mi empresa permite datos reales.\n\nMI FICHA: [pega aquí tus cinco procesos con su peldaño, tu encargo a un agente y tu nota de qué decide una persona]',
    donde: 'chat',
    debeSalir: [
      'Una tabla con los cinco criterios, el nivel de cada uno y una cita de tu texto.',
      'Una mejora concreta por criterio, sin reescribir tu ficha por ti.',
      'Una indicación de qué proceso has subido de peldaño sin motivo.',
      'Una pregunta sobre lo que tu empresa permite, si faltaba ese dato.'
    ],
    rubrica: [
      [
        'Peldaño',
        'Llama «agente» a todo lo que usa IA.',
        'Sitúa cada proceso en un peldaño con un motivo.',
        'Y separa dentro de un mismo proceso las partes que van en peldaños distintos.'
      ],
      [
        'Las cuatro preguntas',
        'Elige por moda o por intuición.',
        'Aplica complejidad, valor, viabilidad y coste del error con datos de cada caso.',
        'Y cuantifica el valor y comprueba el acceso a los datos antes de decidir.'
      ],
      [
        'Coste y espera',
        'No menciona lo que cuesta subir.',
        'Compara el coste y la espera de dos peldaños.',
        'Y propone una prueba con ejemplos reales antes de subir.'
      ],
      [
        'Encargo a un agente',
        'Una frase vaga sin límites ni final.',
        'Objetivo, límites, cuándo parar y evidencia.',
        'Y qué hacer si se bloquea, con solo lectura y una carpeta de salida.'
      ],
      [
        'Riesgo y personas',
        'Deja que decida el agente sobre personas o pagos.',
        'Reserva a una persona las decisiones que no se deshacen.',
        'Y deja anotado qué consultar con jurídico y protección de datos.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'How Anthropic Builds Multi-Agent Systems: Patterns and Pitfalls (Databricks Events, en inglés)',
      youtube: 'IPu3HwtQb18',
      oficial: false,
      busca: 'Desde el minuto 3:38, un arquitecto de Anthropic repasa cuándo compensa pasar de un agente a varios y qué errores ve en empresas. Complementa al de Barry Zhang: aquel decide si hace falta un agente; este, si hace falta un equipo.'
    },
    {
      titulo: 'Anthropic Engineering · Building effective agents',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      oficial: true,
      minutos: 25,
      busca: 'La diferencia entre flujos y agentes, cuándo usar cada uno y la recomendación de empezar por lo más simple. POR CONFIRMAR al leerla.'
    },
    {
      titulo: 'Anthropic Engineering · How we built our multi-agent research system',
      url: 'https://www.anthropic.com/engineering/multi-agent-research-system',
      oficial: true,
      minutos: 20,
      busca: 'Cuánto más gasta un sistema de varios agentes que un chat y para qué tareas compensa. POR CONFIRMAR las cifras al leerla.'
    }
  ],
  glosario: [
    ['Llamada única (single call)', 'Una petición al modelo y una respuesta, sin pasos intermedios.'],
    ['Flujo fijo (fixed workflow)', 'Sistema en el que quien lo diseña escribe los pasos; el modelo ejecuta algunos de ellos.'],
    ['Varios agentes (multi-agent)', 'Un coordinador reparte el trabajo entre varios agentes, cada uno con su propia mesa.'],
    ['El nivel más pequeño que funciona (smallest level that works)', 'Elegir el peldaño más bajo que resuelve bien la tarea y subir solo con un motivo medido.'],
    ['Camino abierto (open-ended)', 'Tarea cuyos pasos dependen de lo que se va encontrando y no se pueden escribir antes.'],
    ['Coste del error (cost of error)', 'Lo que cuesta que el agente se equivoque, según se detecte a tiempo y se pueda deshacer.'],
    ['Latencia (latency)', 'Tiempo que pasa hasta tener el resultado.']
  ],
  repaso: [
    ['¿Cuáles son los cuatro peldaños de la escalera?', 'Llamada única, flujo fijo, agente y varios agentes: de menos a más libertad y coste.'],
    ['¿Cuándo se sube de peldaño?', 'Solo cuando una prueba con ejemplos reales muestra que el de abajo no basta; es el hábito del nivel más pequeño que funciona.'],
    ['¿Qué cuatro preguntas decide un agente?', 'Complejidad (camino abierto), valor, viabilidad (herramientas y datos) y coste del error (si se detecta y se deshace).'],
    ['¿Qué cuesta subir de peldaño?', 'Más tokens, más espera y menos repetibilidad; en varios agentes, también más coordinación y supervisión.'],
    ['¿Por qué no se automatiza el cribado de candidaturas?', 'Decide sobre personas y el error no se detecta ni se deshace: la IA ayuda a leer y una persona decide.'],
    ['¿Qué lleva un primer encargo a un agente?', 'Objetivo, límites (solo lectura), cuándo parar con un tope de pasos, evidencia y qué hacer si se bloquea.']
  ],
  fuentes: [
    ['Anthropic Engineering · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Anthropic Engineering · How we built our multi-agent research system', 'https://www.anthropic.com/engineering/multi-agent-research-system']
  ]
};
