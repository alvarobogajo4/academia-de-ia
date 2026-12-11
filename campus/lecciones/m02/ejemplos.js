// VERIFICADO 2026-12-11 (web): guía de prompting (3-5 ejemplos relevantes, variados, en <example>; pedir a Claude que los evalúe o genere; rol de una frase;
// instrucción general mejor que guion rígido con razonamiento); extended thinking es ya «legacy»: los modelos actuales usan pensamiento adaptativo + esfuerzo (texto ajustado);
// investigación «Reasoning models don't always say what they think» (abr-2025) existe. Minuto 13:07 de Prompting 101 sin ver.
// Tema 4.2 (módulo 02, id 02-03) · Ejemplos y razonamiento: enseñar con casos y pensar antes de responder — FORMATO 10, rehecho el 2026-12-11 sobre la v7 del 2026-11-27 («Ejemplos, rol y razonamiento»).
// Cuatro lecciones: (l1) enseñar con ejemplos: qué fijan y cómo se escriben (HÁBITO «ejemplos» nace aquí, en l1; el vídeo Prompting 101 va al final de l1),
// (l2) cuántos, cuán variados, ejemplos que se copian de más y el rol, (l3) pensar antes de responder: razonamiento paso a paso y pensamiento extendido, cuándo compensa,
// (l4) ¿y con un agente?: ejemplos y criterios en el encargo o en una skill, razonamiento del agente y cómo revisarlo.
// Casos (datos ficticios): clasificar comentarios libres de una encuesta de clima (l1, l2) y codificar motivos de baja de entrevistas de salida (l3, l4).
// Analogía única (continúa la de 4.1): el compañero recién llegado al que, además del encargo, le dejas dos o tres casos ya resueltos y le pides que piense antes de contestar.
// Usa lo explicado antes: instrucción y sus piezas, etiquetas, criterios de calidad, límites (4.1); agentes y skills (Bloque 3); comprobar cifras (3.4).
// Vídeos (docs/videos-bloque4.md, ID comprobados con oEmbed el 2026-12-11): ysPbXH0LpIE «Prompting 101» (Anthropic) como pantalla video al final de l1, desde 13:07 (787 s);
//   T9aRN5JkmL8 «AI prompt engineering: A deep dive» (Anthropic, 2024-09, ~77 min) solo en «Para profundizar», marcado como lectura de criterio opcional y antiguo. Sin otros vídeos.
// Redactado SIN acceso a internet. Fuentes oficiales (URLs):
// - Anthropic · Prompting best practices: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
// - Anthropic · Extended thinking: https://platform.claude.com/docs/en/build-with-claude/extended-thinking
// - Anthropic · Prompt engineering overview: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
// - Anthropic · Reasoning models don't always say what they think: https://www.anthropic.com/research/reasoning-models-dont-say-think
// - Anthropic · Building effective agents: https://www.anthropic.com/engineering/building-effective-agents
// POR CONFIRMAR antes de publicar (afirmaciones concretas de producto o citas de Anthropic; no he podido abrir las URLs):
//  1. La guía de prompting recomienda ejemplos relevantes, variados y delimitados con etiquetas, y cifra «de 3 a 5» (heredado de la v7: confirmar número y redacción actuales).
//  2. La guía sugiere pedir a Claude que evalúe si los ejemplos son relevantes y variados, o que genere más a partir de los tuyos (heredado de la v7).
//  3. La guía recomienda dar un rol, incluso de una frase, y que los ejemplos son una señal fuerte que Claude sigue con mucho detalle (parafraseado; confirmar).
//  4. Extended thinking: Claude puede razonar antes de responder; existe un ajuste para activarlo/regularlo según la aplicación y el modelo; consume más tiempo y uso. El tema NO nombra el ajuste exacto ni sus valores: confirmar cómo se llama hoy en Claude.ai y en la API.
//  5. La guía indica que con razonamiento activado suele funcionar mejor una instrucción general («piensa a fondo») que un guion rígido de pasos (heredado de la v7: confirmar).
//  6. Anthropic (investigación sobre razonamiento): el razonamiento escrito por un modelo no siempre refleja todo lo que influyó en su respuesta; el tema lo usa para decir que el razonamiento ayuda a revisar pero no sustituye a comprobar (confirmar el enfoque y la URL).
//  7. «Building effective agents»: flujos con pasos y comprobaciones frente a agentes que deciden solos (usado solo como idea general en «Para profundizar»).
//  8. Que una skill (Bloque 3) puede llevar ejemplos y criterios en sus archivos y que un agente los lee al ejecutar (heredado de 3.x; confirmar redacción de ese tema).
//  9. Que los agentes consumen más uso que un chat corto (heredado de 3.10 y 4.1; confirmar).
// 10. El método del libro de criterios, el muestreo de 20 casos y el acuerdo con la revisión humana son criterio de trabajo del máster, no una norma de Anthropic.
// 11. Vídeo Prompting 101: la parte de ejemplos empieza en 13:07 según docs/videos-bloque4.md (leído de capítulos publicados, no visto); sigue vigente con los modelos actuales sin verificar (charla de mayo de 2025).
window.LECCIONES_V5['02-03'] = {
  id: '02-03',
  modulo: '02',
  orden: 2,
  formato: 10,
  etiqueta: '4.2',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Ejemplos y razonamiento: enseñar con casos y pensar antes de responder',
  subtitulo: 'Cómo fijar el formato y el criterio con casos resueltos, cuántos poner, cuándo hacer que Claude piense antes de contestar y cómo mantenerlo igual cada mes con un agente',
  minutos: 58,
  dominios: ['D3'],
  portada: {
    podras: [
      'Enseñar a Claude un formato y un criterio con dos o tres casos resueltos, en lugar de describirlos con adjetivos.',
      'Elegir cuántos ejemplos poner y cuán distintos deben ser, y evitar que Claude los copie de más.',
      'Decidir cuándo compensa pedirle que piense antes de responder y cómo pedirlo sin ensuciar el resultado.',
      'Dejar a un agente unos criterios por escrito con ejemplos para que clasifique igual cada mes, y revisar su razonamiento.'
    ],
    porque: 'Clasificar comentarios de encuestas o codificar motivos de baja es un trabajo que se repite y que debe dar el mismo resultado hoy y dentro de seis meses. Los ejemplos y el razonamiento son lo que lo hace estable y defendible ante una dirección que pregunta «¿por qué este comentario está en esta categoría?».',
    requisitos: [
      'Haber estudiado la anatomía de una instrucción (tema 4.1).',
      'Saber qué son una skill y un agente (Bloque 3).'
    ],
    proyecto: 'Dejas en tu biblioteca un banco de ejemplos y unos criterios por escrito para clasificar comentarios y motivos de baja: la pieza que hará que el Copiloto de People Analytics clasifique igual cada mes.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Enseñar con ejemplos',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cuatrocientos comentarios y seis temas',
          texto: [
            'La encuesta de clima (ficticia) trae 412 comentarios libres. Dirección quiere saber de qué se habla: carga de trabajo, liderazgo, salario, desarrollo, ambiente o «otros». Le describes los seis temas a Claude y funciona bien con los comentarios claros.',
            'Falla en los que están entre dos temas: «Mi jefe reparte mal el trabajo» ¿es liderazgo o carga? Esa frontera es tu criterio, y con palabras cuesta explicarla.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Claude clasifica distinto los comentarios que caen entre dos temas. ¿Qué es lo más útil?',
            o: [
              ['Enseñarle dos o tres comentarios fronterizos ya clasificados, con el motivo', true, 'Un caso resuelto muestra dónde pones tú la frontera; describirla con adjetivos no.'],
              ['Pedirle que sea más preciso y riguroso', false, '«Preciso» no dice dónde está tu frontera: Claude seguirá suponiéndola.'],
              ['Añadir más temas a la lista para que haya menos dudas', false, 'Más categorías multiplican las fronteras; el criterio sigue sin explicarse.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Un caso resuelto vale más que un párrafo',
          texto: [
            'Al compañero recién llegado le dejas, además del encargo, dos o tres casos ya hechos: «así lo resolvemos aquí». Con Claude pasa igual. Eso se llama enseñar con <strong>pocos ejemplos</strong> (en inglés, <em>few-shot</em>, «pocos disparos»): el comentario, la respuesta correcta y el porqué.',
            'Hábito: <strong>la instrucción dice qué quieres; los ejemplos, cómo lo quieres</strong>. Si no sabes describir el cómo, enséñalo.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Qué fijan los ejemplos',
          texto: [
            'Un ejemplo bien elegido fija tres cosas que las palabras definen mal. Las dos primeras son las que más rinden en People Analytics.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['El formato', 'La forma exacta de la respuesta: columnas, etiquetas, longitud. Claude la repite igual en los 412 casos.'],
              ['El criterio', 'Dónde pones la frontera entre dos temas y qué haces con lo dudoso («otros», «varios»).'],
              ['El tono', 'Cómo suena el texto. Se aprende mejor viéndolo que leyendo «cálido y cercano».']
            ]
          }
        },
        {
          tipo: 'desglose',
          titulo: 'La instrucción con sus ejemplos',
          intro: 'Así queda el encargo de clasificar. Al unir los trozos sale el texto completo.',
          partes: [
            ['Clasifica cada comentario de la encuesta de clima adjunta en uno de estos temas: carga, liderazgo, salario, desarrollo, ambiente, otros. Es para el informe de dirección.\n\n', 'Tarea y para qué', 'Lo que ya sabes de 4.1: verbo, entregable y quién lo usa.'],
            ['Así lo hacemos aquí. Imita el formato y el criterio de estos casos, no sus palabras:\n', 'Qué imitar', 'Dice a Claude qué copiar y qué no.'],
            ['<ejemplo>\nComentario: «Mi jefe reparte mal el trabajo».\nTema: liderazgo. Motivo: el problema es cómo reparte, no cuánto hay.\n</ejemplo>\n', 'Ejemplo 1', 'Fija el formato y una frontera: reparto = liderazgo.'],
            ['<ejemplo>\nComentario: «No llego a todo y hago horas extra cada semana».\nTema: carga. Motivo: habla de cantidad de trabajo.\n</ejemplo>\n', 'Ejemplo 2', 'El otro lado de la frontera: cantidad = carga.'],
            ['<ejemplo>\nComentario: «Me gusta venir».\nTema: otros. Motivo: no concreta ningún tema.\n</ejemplo>', 'Ejemplo 3', 'Dice qué hacer con lo vago, para que no lo fuerce a un tema.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Esto es lo que enseña cada línea de los ejemplos. ¿Qué fija cada una?',
            cajas: ['El formato', 'El criterio', 'El tono'],
            items: [
              ['«Tema: liderazgo. Motivo: ...» siempre en dos frases', 0, 'Es la forma de la respuesta.'],
              ['«Reparto = liderazgo; cantidad = carga»', 1, 'Es dónde está la frontera entre dos temas.'],
              ['Un comentario vago va a «otros» y no se fuerza', 1, 'Es una regla de decisión ante lo dudoso.'],
              ['Frases breves, sin adjetivos, como los informes de la casa', 2, 'Es cómo suena el texto.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: ejemplos relevantes, variados y separados',
          texto: [
            'La guía de Anthropic recomienda los ejemplos como una de las formas más fiables de orientar el formato, el tono y la estructura. Pide que sean relevantes (del mismo tipo de texto), variados (distintos entre sí) y que estén dentro de etiquetas, para separarlos de la instrucción.',
            'También sugiere un atajo: pedir a Claude que evalúe si tus ejemplos son relevantes y variados, o que proponga más a partir de los tuyos.'
          ],
          fuente: { nombre: 'Anthropic · Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', oficial: true },
          aprende: [
            'Los ejemplos van en etiquetas, separados de las reglas.',
            'Relevantes y variados: del mismo tipo de texto, pero distintos entre sí.',
            'Puedes pedir a Claude que los revise, pero tú decides cuáles valen.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'Uno de estos tres ejemplos contradice el criterio «reparto = liderazgo». ¿Cuál?',
            lineas: [
              '«Mi jefe reparte mal el trabajo» → liderazgo.',
              '«No llego a todo y hago horas extra» → carga.',
              '«El jefe asigna las tareas sin avisar» → carga.',
              '«Me gusta venir» → otros.'
            ],
            fallo: 2,
            porque: 'Asignar tareas sin avisar es cómo se reparte, igual que el primer ejemplo: debería ser liderazgo. Un ejemplo contradictorio enseña una frontera que no tienes.',
            arreglo: '«El jefe asigna las tareas sin avisar» → liderazgo.'
          }
        },
        {
          tipo: 'video',
          youtube: 'ysPbXH0LpIE',
          titulo: 'Prompting 101',
          canal: 'Anthropic',
          idioma: 'en',
          oficial: true,
          desde: 787,
          porque: 'Empieza en el minuto 13:07, la parte de ejemplos: cómo añaden casos a un prompt real, qué ejemplo eligen y por qué. Es el mejor para ver esta lección en acción; el resto de la charla repasa las piezas de 4.1. Está en inglés y es de mayo de 2025: fíjate en la idea, no en cada detalle.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Quieres que Claude dé siempre una tabla con las mismas tres columnas. ¿Qué es más fiable?',
            o: [
              ['Describir las columnas en una frase y confiar en que repita la forma', false, 'Puede funcionar, pero cada vez interpreta la frase a su manera.'],
              ['Escribir «sé consistente» al final de la instrucción', false, '«Consistente» no dice con qué forma: no fija nada.'],
              ['Poner un ejemplo con las tres columnas rellenas y decir que imite esa forma', true, 'Un caso resuelto fija la forma exacta; la descripción deja margen.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Cuántos ejemplos, cuán distintos y cuándo se copian de más',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Cuántos ejemplos',
          texto: [
            'No hay un número mágico. Para empezar, de tres a cinco suele bastar, según la guía de Anthropic. Con uno solo, Claude lo toma como plantilla y lo copia. Con veinte, el mensaje se alarga, cuesta más usarlo y los ejemplos importantes se diluyen.',
            'Regla práctica: empieza con tres, mira dónde falla y añade un ejemplo <strong>del fallo</strong>, no uno más cualquiera.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Cuántos', 'Qué pasa', 'Qué hacer'],
            filas: [
              ['Uno', 'Lo copia casi literal', 'Añade otros distintos'],
              ['De tres a cinco', 'Capta el patrón', 'Punto de partida'],
              ['Diez o más', 'Mensaje largo, ejemplos diluidos', 'Quita los repetidos'],
              ['Cinco casi iguales', 'Cuenta como uno', 'Cambia unos por casos distintos']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Con tres ejemplos, Claude acierta casi todo salvo los comentarios con dos temas a la vez. ¿Qué haces?',
            o: [
              ['Duplicar los tres ejemplos que ya tienes', false, 'Repetir lo mismo no enseña el caso que falla.'],
              ['Añadir un ejemplo de comentario con dos temas, con la regla de cuál se elige', true, 'El ejemplo nuevo ataca el fallo concreto que has visto.'],
              ['Pasar a veinte ejemplos para cubrirlo todo', false, 'Más ejemplos sin dirección alargan el mensaje y no resuelven esa frontera.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Variados: cubre los casos, no solo los fáciles',
          texto: [
            'Un conjunto de ejemplos <strong>variado</strong> (<em>diverse</em>) recorre los tipos de caso: uno claro de cada tema que más usas, uno fronterizo, uno vago que va a «otros» y uno con dos temas a la vez.',
            'Si todos los ejemplos son casos fáciles, Claude no aprende nada que no supiera. El valor está en los casos difíciles, que son los que tú sabes resolver y él no.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Cuatro ejemplos candidatos. ¿Qué tipo de caso cubre cada uno?',
            cajas: ['Caso claro', 'Frontera', 'Vago', 'Dos temas'],
            items: [
              ['«El sueldo no sube desde hace tres años»', 0, 'Habla solo de salario: no hay duda.'],
              ['«Mi jefe reparte mal el trabajo»', 1, 'Puede ser liderazgo o carga: ahí se enseña tu frontera.'],
              ['«Bien en general»', 2, 'No concreta ningún tema: va a «otros».'],
              ['«Cobro poco y no veo cómo crecer aquí»', 3, 'Mezcla salario y desarrollo: pide una regla.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Ejemplos que se copian de más',
          texto: [
            'Claude sigue los ejemplos con mucho detalle, y eso a veces juega en contra. Copia lo que los ejemplos tienen <strong>en común</strong>, también por casualidad: si cuatro de cinco son «carga», tenderá a decir «carga»; si todos son cortos, responderá corto; si todos empiezan igual, empezará igual.',
            'Tres remedios: repartir los ejemplos entre los temas, variar longitud y estilo, y decir qué se imita: «el formato y el criterio, no las palabras».'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Tras dar cinco ejemplos, Claude clasifica el 60 % de los 412 comentarios como «carga». En la encuesta real no llega al 25 %.',
            datos: [
              ['Ejemplos dados', '5'],
              ['Ejemplos de «carga»', '4'],
              ['Resultado de Claude', '60 % «carga»'],
              ['Esperado', 'Menos del 25 %']
            ],
            o: [
              ['Pedir a Claude que «no se sesgue»', false, 'No sabe de dónde viene el sesgo: está en tus ejemplos, no en su voluntad.'],
              ['Quitar todos los ejemplos y describir los temas', false, 'Pierdes el criterio que los ejemplos fijaban bien; arregla el desequilibrio, no los quites.'],
              ['Rehacer el conjunto con ejemplos repartidos entre los seis temas y comprobar de nuevo con 20 comentarios', true, 'La causa es el desequilibrio de los ejemplos; arreglarlo y medir de nuevo lo confirma.']
            ],
            experto: 'Si el resultado se parece más a tus ejemplos que a tus datos, el fallo está en los ejemplos. Reparte, varía y vuelve a medir.'
          }
        },
        {
          tipo: 'idea',
          titulo: 'El rol: una frase con puesto, público y criterio',
          texto: [
            'El <strong>rol</strong> (<em>role</em>) dice desde qué puesto responde Claude, para quién y con qué criterio. «Eres el mejor experto del mundo» no dice nada. «Eres analista de People Analytics, escribes para dirección y priorizas lo que puedan decidir» sí.',
            'Un rol es corto y estable. Si lo repites en todos tus análisis, su sitio son las instrucciones del proyecto, no cada mensaje.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Clasificar comentarios de una encuesta, con rol, ejemplos y criterios',
          donde: 'chat',
          situacion: 'Tienes la exportación ficticia de 412 comentarios libres de la encuesta de clima, sin nombres. Quieres clasificarlos por tema para dirección y poder repetirlo el próximo semestre con el mismo criterio.',
          piezas: [
            [
              'Eres analista de People Analytics y escribes para dirección: priorizas lo que se pueda decidir y no inventas lo que el comentario no dice.',
              'Rol en una frase: puesto, público y criterio.',
              'Responde como un resumen general que no ayuda a decidir.'
            ],
            [
              'Clasifica cada comentario del archivo adjunto en un solo tema: carga, liderazgo, salario, desarrollo, ambiente u otros.',
              'Tarea con un verbo, un entregable y la lista cerrada de temas.',
              'Inventa temas nuevos y no puedes contar cuántos hay de cada uno.'
            ],
            [
              'Criterio: si habla de cuánto trabajo hay, es carga; si habla de cómo se reparte o se dirige, es liderazgo. Si menciona dos temas, elige el principal y anota el otro en «secundario». Si no concreta, «otros».',
              'Es tu criterio escrito: la frontera, los casos de dos temas y lo vago.',
              'Claude decide a su manera las fronteras y cada mes lo hace distinto.'
            ],
            [
              'Imita el formato y el criterio de estos casos, no sus palabras:\n<ejemplos>\n<ejemplo>«Mi jefe reparte mal el trabajo» → tema: liderazgo; secundario: ninguno; motivo: habla de cómo reparte, no de cuánto hay.</ejemplo>\n<ejemplo>«Cobro poco y no veo cómo crecer aquí» → tema: salario; secundario: desarrollo; motivo: lo primero que dice es el sueldo.</ejemplo>\n<ejemplo>«Bien en general» → tema: otros; secundario: ninguno; motivo: no concreta.</ejemplo>\n</ejemplos>',
              'Tres casos variados: una frontera, dos temas y uno vago. Muestran formato y criterio.',
              'Copia el tono de los comentarios o se inventa el formato de salida.'
            ],
            [
              'Entrega una tabla con cuatro columnas: número del comentario, tema, secundario y motivo en una frase. Después, el recuento por tema.',
              'Formato que se revisa y se cuenta con Excel en minutos.',
              'Párrafos largos que no puedes filtrar ni contar.'
            ],
            [
              'Si un comentario puede ser de dos temas y no está claro, márcalo «revisar». Al terminar, dime cuántos has marcado y qué regla echas en falta.',
              'Convierte lo dudoso en una lista para ti, en vez de decidirlo en silencio.',
              'Fuerza una categoría y esconde los casos que importan.'
            ]
          ],
          descartado: [
            ['«Clasifica estos comentarios en temas»', 'Claude elige temas y fronteras por su cuenta: el resultado no es comparable con el semestre anterior.'],
            ['Pegar cincuenta ejemplos', 'Mensaje larguísimo, ejemplos repetidos y más coste de uso. Tres variados y bien elegidos enseñan más que cincuenta iguales.']
          ],
          verifica: [
            'Cuenta el recuento por tema: la suma debe ser 412.',
            'Revisa a mano 20 comentarios al azar y mira cuántos clasificarías igual (anota el acuerdo).',
            'Lee la lista de «revisar» y decide si añades un ejemplo con esa regla.',
            'Comprueba que no se parece demasiado a tus ejemplos: ¿hay un tema que sale mucho más que en la encuesta real?'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Banco de ejemplos para clasificar comentarios. Hay tres fallos.',
            lineas: [
              'Ejemplo 1: «Demasiado trabajo» → carga.',
              'Ejemplo 2: «Demasiado trabajo, siempre» → carga.',
              'Ejemplo 3: «Hay mucho trabajo» → carga.',
              'Ejemplo 4: «Mi jefe no me escucha» → liderazgo.',
              'Todos los ejemplos tienen menos de cinco palabras.',
              'Ninguno explica el motivo de la clasificación.'
            ],
            fallos: [
              [1, 'Tres ejemplos casi iguales cuentan como uno: no enseñan nada nuevo.', 'Sustituir dos por casos distintos: una frontera y uno de dos temas.'],
              [4, 'Todos cortos: Claude tenderá a ver como «claros» solo los comentarios cortos.', 'Incluir ejemplos largos y con detalle.'],
              [5, 'Sin motivo, Claude copia el resultado pero no el criterio.', 'Añadir una frase de motivo a cada ejemplo.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Reescribe esta petición para que Claude pueda repetirla igual dentro de seis meses. Inventa los datos que necesites, siempre ficticios.',
            original: 'Mira estos comentarios y dime de qué hablan.',
            modelo: 'Eres analista de People Analytics y escribes para dirección. Clasifica cada comentario del archivo adjunto en un solo tema: carga, liderazgo, salario, desarrollo, ambiente u otros.\nCriterio: cantidad de trabajo = carga; cómo se reparte o se dirige = liderazgo; si no concreta = otros.\nImita el formato y el criterio de estos casos, no sus palabras:\n<ejemplos>\n<ejemplo>«Mi jefe reparte mal el trabajo» → liderazgo; motivo: cómo reparte.</ejemplo>\n<ejemplo>«No llego a todo» → carga; motivo: cantidad.</ejemplo>\n<ejemplo>«Bien en general» → otros; motivo: no concreta.</ejemplo>\n</ejemplos>\nEntrega una tabla (comentario, tema, motivo) y el recuento por tema. Si dudas entre dos temas, márcalo «revisar».',
            mira: [
              'Tiene un rol corto con puesto, público y criterio.',
              'Fija una lista cerrada de temas y un criterio escrito.',
              'Los ejemplos son variados, con motivo y dicen qué imitar.',
              'Fija el formato de salida y qué hacer ante la duda.'
            ]
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Pensar antes de responder',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un motivo de baja con dos razones',
          texto: [
            'Ahora toca codificar los motivos de baja de las entrevistas de salida (ficticias). La <strong>codificación</strong> (<em>coding</em>) es asignar a cada texto un código de una lista cerrada: «salario», «jefe», «desarrollo», «conciliación»…',
            'Un comentario dice: «Me fui porque cobraba menos que en el mercado, pero sobre todo porque mi jefe nunca contaba conmigo». Si Claude contesta de golpe, elegirá un código sin que veas por qué. Conviene que primero piense.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: '¿En qué tipo de comentario es más probable que un código elegido «de golpe» falle?',
            o: [
              ['En «Me voy por el sueldo»', false, 'Un solo motivo y claro: no hace falta pensar mucho.'],
              ['En uno con varias razones donde hay que decidir cuál pesa más', true, 'Ahí hay que comparar y decidir: contestar de golpe suele quedarse con la primera razón que aparece.'],
              ['En uno que ya trae el código escrito', false, 'No hay nada que decidir: solo copiar.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Razonamiento paso a paso',
          texto: [
            'Pedir <strong>razonamiento paso a paso</strong> (en inglés, <em>chain of thought</em>, «cadena de pensamiento») es pedir a Claude que escriba su análisis antes de dar la respuesta. Un modelo escribe de izquierda a derecha: si concluye primero, el resto tiende a justificarlo; si razona primero, la conclusión se apoya en lo escrito.',
            'Por eso va primero lo que dice el texto, después la valoración y al final el código elegido.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Pensamiento extendido: dejar que piense más',
          texto: [
            'Además de pedirlo en el texto, Claude puede dedicar tiempo a razonar antes de responder. Esa función se llama <strong>pensamiento extendido</strong> (<em>extended thinking</em>). En los modelos actuales Claude decide cuánto razonar según la tarea, y la aplicación o la API ofrecen un ajuste para pedirle más o menos esfuerzo.',
            'Piensa más, pero tarda más y gasta más uso. Por eso se usa donde hace falta, no en todo.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cuándo compensa y cuándo no',
          texto: [
            'Compensa cuando la tarea tiene varias razones que comparar, reglas que se pisan o cálculos con varios pasos. No compensa en tareas sencillas, como dar formato a una lista o clasificar un comentario con un solo tema evidente.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Tarea', '¿Razonar?', 'Por qué'],
            filas: [
              ['Motivo de baja con dos razones', 'Sí', 'Hay que decidir cuál pesa más'],
              ['Comparar dos propuestas de proveedor', 'Sí', 'Varios criterios que equilibrar'],
              ['Pasar nombres a mayúsculas', 'No', 'Es mecánico: solo añade tiempo'],
              ['Comentario con un solo tema claro', 'No', 'No hay nada que decidir']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Qué tareas piden razonar antes de responder y cuáles no?',
            cajas: ['Pide razonar', 'No hace falta'],
            items: [
              ['Decidir cuál de tres motivos de baja pesó más en una entrevista larga', 0, 'Hay que comparar razones y decidir.'],
              ['Reformular un aviso de cambio de horario', 1, 'Es una tarea de forma: razonar solo la retrasa.'],
              ['Cuadrar los totales de bajas por área con la exportación', 0, 'Son varios pasos de cálculo donde un salto da un error.'],
              ['Ordenar una lista de nombres alfabéticamente', 1, 'Es mecánico y no hay nada que decidir.']
            ]
          }
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: una instrucción general y razonamiento separado',
          texto: [
            'La guía de prompting de Anthropic lo dice así: con un modelo que ya razona, suele funcionar mejor una instrucción general («piensa a fondo antes de decidir») que un guion rígido de pasos que tú inventas.',
            'Y recomiendan separar el razonamiento de la respuesta final, por ejemplo con etiquetas, para quedarte solo con la respuesta cuando haga falta.'
          ],
          fuente: { nombre: 'Anthropic · Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', oficial: true },
          aprende: [
            'Pide «piensa a fondo» y el resultado que quieres, no un guion que desconoces.',
            'Separa razonamiento y respuesta con etiquetas.',
            'Úsalo solo cuando la tarea lo merezca: cuesta tiempo y uso.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Codificar motivos de baja: razonar primero, codificar después',
          donde: 'chat',
          situacion: 'Tienes 60 entrevistas de salida ficticias, sin nombres, con un texto libre cada una. Quieres un código principal por entrevista, con un razonamiento que puedas revisar y una lista de lo que no está claro.',
          piezas: [
            [
              'Eres analista de People Analytics y preparas el informe de rotación para dirección. Tu trabajo es asignar a cada entrevista de salida un código principal y uno secundario de esta lista: salario, jefe, desarrollo, conciliación, ambiente, otro.',
              'Rol, para qué y lista cerrada de códigos.',
              'Inventa códigos nuevos y el recuento no se puede comparar con otros meses.'
            ],
            [
              'Criterio: el código principal es la razón que la persona señala como decisiva («sobre todo», «lo que pesó»); si no señala ninguna, la que más veces o con más detalle cuenta.',
              'Una regla de desempate escrita: evita que Claude se quede con la primera razón que lee.',
              'Elige según el orden del texto, no por peso.'
            ],
            [
              'Antes de codificar cada entrevista, piensa a fondo y escribe dentro de &lt;razonamiento&gt; qué razones aparecen, cuál es decisiva y por qué. Después, escribe el resultado dentro de &lt;resultado&gt;.',
              'Pide razonar primero y separa razonamiento y resultado para poder filtrar solo el resultado.',
              'Responde de golpe o mezcla el razonamiento con la tabla final.'
            ],
            [
              'Dentro de &lt;resultado&gt; una línea por entrevista: número, código principal, secundario, cita literal de menos de 15 palabras que lo justifica.',
              'La cita permite comprobar cada fila en segundos.',
              'Códigos sin evidencia, imposibles de verificar.'
            ],
            [
              'Si una entrevista no permite decidir con seguridad, pon «revisar» en el código principal. No deduzcas lo que no dice el texto. Al terminar, dime cuántas has marcado.',
              'Convierte la duda en una lista para ti y evita deducciones.',
              'Rellena el hueco con una suposición y no te enteras.'
            ]
          ],
          descartado: [
            ['«Codifica los motivos de baja de estas entrevistas»', 'Sin lista cerrada ni regla de desempate, cada entrevista se codifica con un criterio distinto y no hay cita que verificar.'],
            ['Activar el pensamiento extendido para todo y no pedir ni razonamiento ni cita', 'Gastas más y sigues sin poder comprobar nada: el razonamiento ayuda a revisar solo si queda a la vista.']
          ],
          verifica: [
            'Abre cinco entrevistas al azar y comprueba que la cita literal existe en el texto.',
            'Revisa que el código principal coincide con la razón que la persona señala como decisiva.',
            'Mira cuántas ha marcado «revisar» y lee dos: ¿tienes que añadir una regla?',
            'Cuenta los códigos: la suma debe ser el número de entrevistas.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'En este encargo de codificar bajas, ¿qué línea hace que Claude responda sin razonar?',
            lineas: [
              'Asigna un código principal y uno secundario de la lista cerrada.',
              'El principal es la razón que la persona señala como decisiva.',
              'Responde solo con el código, sin explicaciones.',
              'Si no se puede decidir, escribe «revisar».'
            ],
            fallo: 2,
            porque: 'Pedir «solo el código» corta el razonamiento justo en el caso con varias razones, que es donde más hace falta.',
            arreglo: '«Piensa primero en &lt;razonamiento&gt; y escribe después el código en &lt;resultado&gt;.»'
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Un analista activa el máximo razonamiento para dar formato de fecha a 5.000 filas de una exportación (ficticia). Tarda cuatro veces más.',
            datos: [
              ['Tarea', 'Cambiar el formato de fecha'],
              ['Filas', '5.000'],
              ['Razonamiento', 'Máximo'],
              ['Resultado', 'Igual que sin razonar']
            ],
            o: [
              ['Quitarlo para esta tarea y reservarlo para las que comparan razones o tienen varios pasos', true, 'Se ajusta el esfuerzo a la dificultad: aquí no aporta nada.'],
              ['Dejarlo siempre al máximo: así se asegura la calidad', false, 'Más razonamiento no mejora una tarea mecánica y sí cuesta tiempo y uso.'],
              ['Pedir a Claude que escriba más pasos intermedios', false, 'Es más razonamiento para una tarea que no lo necesita.']
            ],
            experto: 'El razonamiento es un recurso con coste: se gasta donde hay decisiones que comparar, no donde solo hay que transformar.'
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Con un agente: clasificar igual cada mes',
      minutos: 15,
      pantallas: [
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Cada mes llegan comentarios nuevos y debe clasificarlos un agente que trabaja solo. El riesgo es que clasifique distinto en marzo que en enero: tú no estás para aclarar la frontera. Y un agente no recuerda lo que decidió el mes pasado si no se lo dejas escrito.',
            'La solución son los ejemplos y los criterios dentro del encargo o de una skill, en un <strong>libro de criterios</strong> (<em>codebook</em>) que el agente lee cada vez, igual que el compañero nuevo lee el manual.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Un libro de criterios, un agente, un informe revisable',
          encargo: 'Encargo mensual: clasificar los comentarios nuevos con el libro de criterios y dejar un informe revisable',
          jefe: { nombre: 'el agente', hace: 'lee el libro de criterios, clasifica y deja el razonamiento resumido de cada caso dudoso' },
          equipo: [
            ['Revisor', 'vuelve a clasificar una muestra sin ver el resultado del primero y compara']
          ],
          carpeta: ['criterios/libro.md', 'datos/', 'informes/'],
          pasos: [
            ['encargo', 'Tú dejas el encargo con el libro de criterios', 'El libro lleva definiciones, ejemplos y reglas de desempate con fecha.'],
            ['trabajan', 'El agente clasifica y razona los casos dudosos', 'Razonar solo en lo dudoso ahorra uso y deja a la vista lo que importa.'],
            ['informes', 'El revisor clasifica una muestra por su cuenta y compara', 'Si dos pasadas independientes discrepan, la regla no está clara.'],
            ['entrega', 'Tú lees los casos dudosos y el porcentaje de acuerdo', 'Revisas lo que importa, no los 400 casos.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'En enero, un agente clasifica bien. En marzo, con el mismo encargo corto, clasifica distinto. ¿Cuál es la causa más probable?',
            o: [
              ['El encargo no fija ejemplos ni criterios: cada vez los decide el agente', true, 'Sin libro de criterios, cada ejecución vuelve a suponer las fronteras.'],
              ['El agente se ha cansado', false, 'Un agente no se cansa: lo que cambia es lo que le das en cada ejecución.'],
              ['Los comentarios de marzo son más largos', false, 'La longitud no cambia la frontera entre temas; la falta de criterio escrito sí.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'El libro de criterios: la pieza que hace estable el trabajo',
          texto: [
            'El libro de criterios es un documento corto con cuatro cosas: la definición de cada código, de dos a tres ejemplos por código (con los casos fronterizos), las reglas de desempate y la fecha de la versión.',
            'Si un mes añades una regla, cambias la versión y lo anotas. Así sabes si una variación entre meses viene de los datos o de tu criterio. Este libro puede ir en el encargo o guardarse en una skill, para que lo use el agente cada vez.'
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Encargo mensual a un agente con libro de criterios',
          donde: 'agente',
          situacion: 'Cada mes llega una exportación ficticia con comentarios nuevos. El libro de criterios está en criterios/libro.md. Un agente (por ejemplo, en Cowork) clasifica y deja un informe. Nadie envía nada: lo revisa una persona.',
          piezas: [
            [
              'OBJETIVO: clasificar los comentarios de datos/comentarios-[mes].xlsx con el libro criterios/libro.md (versión indicada en su primera línea) para el informe mensual de People Analytics.',
              'Una frase con fuente, libro y para qué.',
              'Usa su propio criterio y cada mes sale distinto.'
            ],
            [
              'CÓMO TRABAJAR: lee primero el libro completo. Para cada comentario, aplica las definiciones, los ejemplos y las reglas de desempate. Si no puedes decidir con el libro, marca «revisar»; no inventes un código ni una regla.',
              'Obliga a usar el libro y define qué hacer ante el hueco.',
              'Rellena los huecos con suposiciones que nadie ve.'
            ],
            [
              'RAZONAMIENTO: en los casos que marques «revisar» o que tengan dos temas, escribe en dos frases qué razones has visto y qué regla del libro has aplicado. En los claros, no hace falta.',
              'Razona donde hay decisión y deja el razonamiento a la vista; ahorra uso.',
              'Razona todo (más coste) o nada (no puedes revisar).'
            ],
            [
              'TERMINADO CUANDO: cada comentario tiene un código, la suma por código coincide con el total de comentarios y has reclasificado por separado una muestra de 20 sin mirar el primer resultado.',
              'Criterio verificable y una segunda pasada independiente como prueba.',
              'El agente dice «ya está» y no sabes si es consistente.'
            ],
            [
              'NO HAGAS: no modifiques datos/ ni criterios/libro.md, porque el libro lo aprueba People Analytics. No envíes nada a nadie. Si algo bloquea o no se puede deshacer, para y pregunta.',
              'Límites con motivo y regla de parada.',
              'Cambia el libro por su cuenta y rompe la comparación entre meses.'
            ],
            [
              'AL TERMINAR: dime cuántos comentarios has clasificado, cuántos «revisar», el acuerdo entre las dos pasadas (porcentaje) y qué regla del libro echas en falta.',
              'Tu ventana: dónde mirar y qué mejorar del libro.',
              'Solo recibes «hecho» y no sabes qué revisar.'
            ]
          ],
          descartado: [
            ['«Clasifica los comentarios de este mes como siempre»', 'El agente no sabe cuál es «siempre»: no recuerda otros meses ni tu criterio.'],
            ['Dejar que el agente modifique el libro cuando vea un caso nuevo', 'Cambiaría tu criterio sin avisarte y los meses dejarían de ser comparables. El libro lo cambia una persona.']
          ],
          verifica: [
            'Comprueba que el libro no ha cambiado (versión y fecha).',
            'Lee los casos «revisar» y decide si añades un ejemplo al libro.',
            'Mira el acuerdo entre las dos pasadas: si baja mes a mes, la regla está floja.',
            'Revisa tú 10 comentarios claros al azar y comprueba que el código es el que pondrías.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'detectar',
            p: 'En este encargo mensual al agente, ¿qué línea rompe la estabilidad entre meses?',
            lineas: [
              'Aplica las definiciones y los ejemplos del libro de criterios.',
              'Si un comentario no encaja en ningún código, crea el código que mejor lo describa.',
              'Si no puedes decidir con el libro, marca «revisar».',
              'No modifiques el libro de criterios.'
            ],
            fallo: 1,
            porque: 'Si el agente crea códigos cada mes, los recuentos de un mes no se pueden comparar con los de otro.',
            arreglo: '«Si no encaja en ningún código, usa «otros» y márcalo «revisar».»'
          }
        },
        {
          tipo: 'idea',
          titulo: 'Revisar el razonamiento del agente',
          texto: [
            'El razonamiento que escribe el agente ayuda a revisar, pero no es una prueba. Anthropic ha publicado investigación en la que el razonamiento escrito no siempre refleja todo lo que influyó en la respuesta. Por eso no basta leerlo con buena fe.',
            'Tres formas de revisarlo: leer los casos dudosos, comprobar una muestra con tu propia clasificación y comparar dos pasadas independientes. Si el acuerdo cae, la regla del libro es floja.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Ordena la revisión mensual del informe del agente, de lo más barato a lo más caro.',
            pasos: [
              ['Comprobar que la suma por código coincide con el total', 'Es un cálculo de un minuto y detecta pérdidas de filas.'],
              ['Leer el porcentaje de acuerdo entre las dos pasadas', 'Un número que dice si el libro es estable.'],
              ['Leer los casos «revisar» y su razonamiento', 'Es la parte donde tu criterio aporta más.'],
              ['Reclasificar tú a mano una muestra de 20 al azar', 'Es lo más lento, pero es la única comprobación que no depende del agente.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cuánto cuesta y cuándo compensa',
          texto: [
            'Un agente que clasifica y razona gasta más uso que un chat corto y exige tu supervisión. Compensa cuando el trabajo se repite y el criterio ya está escrito. Si todavía ajustas el criterio, haz las primeras pasadas en el chat, afina los ejemplos y solo entonces pásalo al agente.',
            'Regla práctica: si no puedes explicar en una frase la regla de desempate, aún no tienes libro de criterios.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Un equipo quiere un agente que clasifique cada mes 3.000 comentarios y envíe el resultado directamente a los mandos.',
            datos: [
              ['Frecuencia', 'Mensual'],
              ['Libro de criterios', 'Sin escribir'],
              ['Revisión humana', 'Ninguna'],
              ['Acción final', 'Envío a los mandos']
            ],
            o: [
              ['Lanzarlo ya: al ser mensual, se corrige el mes siguiente', false, 'Un envío a los mandos no se recoge y sin libro de criterios cada mes clasificará distinto.'],
              ['Descartar el agente: 3.000 comentarios se hacen mejor a mano', false, 'Un trabajo repetido y delimitado es donde más compensa un agente, con libro y revisión.'],
              ['Escribir primero el libro con ejemplos, probarlo en el chat con una muestra y que el agente deje un borrador que una persona revise y envíe', true, 'Primero el criterio y la comprobación; lo que sale hacia fuera lo decide una persona.']
            ],
            experto: 'Primero el criterio escrito, después la automatización, y lo que sale hacia fuera lo aprueba una persona.'
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Libro de criterios del agente. Hay tres fallos.',
            lineas: [
              'Versión 2, fecha 2026-12-01.',
              'Carga: cuando el comentario habla de trabajo.',
              'Liderazgo: cuando habla del jefe.',
              'Sin ejemplos: el agente ya sabe lo que es cada tema.',
              'Si dudas, elige el que te parezca mejor.',
              'Los cambios los hace el agente cuando lo vea necesario.'
            ],
            fallos: [
              [1, 'Las definiciones son tan amplias que «mi jefe reparte mal el trabajo» cabe en las dos.', 'Definir la frontera: cantidad = carga; cómo se reparte o se dirige = liderazgo.'],
              [3, 'Sin ejemplos, el libro no fija los casos fronterizos y cada mes puede ser distinto.', 'Añadir dos o tres ejemplos por código, con el motivo.'],
              [4, 'Dejar el desempate al criterio del agente rompe la estabilidad.', 'Escribir una regla de desempate y «revisar» si no basta.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: 'Quieres que Claude escriba siempre las respuestas con la misma estructura de cuatro campos. ¿Qué haces?',
      o: [
        ['Pedir que sea «consistente» y «ordenado»', false, 'Son adjetivos: no fijan ninguna estructura concreta.'],
        ['Dar dos o tres ejemplos con los cuatro campos rellenos y decir que imite la forma', true, 'Un caso resuelto fija la estructura exacta; la descripción deja margen.'],
        ['Subir el nivel de razonamiento al máximo', false, 'El razonamiento ordena la lógica; la forma de salida se fija con ejemplos.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué fija cada una de estas líneas en un conjunto de ejemplos?',
      cajas: ['El formato', 'El criterio', 'El tono'],
      items: [
        ['Siempre «Tema», «Secundario» y «Motivo», en ese orden', 0, 'Es la forma de la respuesta.'],
        ['Lo vago va a «otros» y no se fuerza', 1, 'Es una regla de decisión ante la duda.'],
        ['Frases cortas, sin adjetivos, como el informe de dirección', 2, 'Es cómo suena el texto.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'Un conjunto de ejemplos sesga el resultado. ¿Qué línea es el problema?',
      lineas: [
        'Cuatro ejemplos de seis son del tema «carga».',
        'Cada ejemplo lleva su motivo en una frase.',
        'Hay un ejemplo fronterizo y uno vago.',
        'Se dice qué imitar: el formato y el criterio, no las palabras.'
      ],
      fallo: 0,
      porque: 'Claude copia lo que los ejemplos tienen en común: con mayoría de «carga», tenderá a decir «carga».',
      arreglo: 'Repartir los ejemplos entre los temas, con uno de cada tipo de caso.'
    },
    {
      tipo: 'elegir',
      p: 'Con tres ejemplos acierta casi todo, pero falla los comentarios con dos temas. ¿Qué haces primero?',
      o: [
        ['Añadir diez ejemplos más de cualquier tipo', false, 'Sin dirección, alargan el mensaje y no atacan el fallo.'],
        ['Quitar los ejemplos y describir las reglas', false, 'Pierdes lo que ya funcionaba.'],
        ['Añadir un ejemplo de dos temas con la regla de cuál se elige', true, 'Se ataca el fallo concreto con un caso del tipo que falla.']
      ]
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Claude clasifica el 55 % de los comentarios como «ambiente». En tus datos reales ronda el 20 %.',
      datos: [
        ['Ejemplos dados', '5'],
        ['De «ambiente»', '4'],
        ['Resultado', '55 % «ambiente»'],
        ['Esperado', 'Cerca del 20 %']
      ],
      o: [
        ['Repartir los ejemplos entre los temas, variar su longitud y volver a medir con una muestra', true, 'La causa probable está en los ejemplos; se corrige y se mide de nuevo.'],
        ['Es normal: la IA tiende a exagerar el ambiente', false, 'No hay evidencia de eso; el patrón coincide con el desequilibrio de tus ejemplos.'],
        ['Pedir que «sea objetivo»', false, '«Objetivo» no dice nada sobre un desequilibrio que está en los ejemplos.']
      ],
      experto: 'Si el resultado se parece a tus ejemplos más que a tus datos, el fallo está en los ejemplos: reparte, varía y mide.'
    },
    {
      tipo: 'elegir',
      p: '¿Qué rol es más útil para analizar la rotación de un área?',
      o: [
        ['«Eres el mejor analista de datos del mundo»', false, 'Un superlativo no da información.'],
        ['«Eres una IA muy inteligente y detallista»', false, 'Adjetivos que no dicen para quién ni con qué criterio.'],
        ['«Eres analista de People Analytics, escribes para dirección y priorizas lo que se pueda decidir»', true, 'Puesto, público y criterio en una frase.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena la respuesta de Claude cuando razonas un motivo de baja con dos razones.',
      pasos: [
        ['Qué razones aparecen en el texto, con cita', 'Primero lo que dice el texto, para que lo demás se apoye en ello.'],
        ['Cuál es la decisiva y por qué', 'La valoración, con la regla de desempate.'],
        ['El código principal y el secundario', 'La conclusión viene al final, apoyada en lo anterior.'],
        ['Los casos que quedan en «revisar»', 'Al final, lo que no se pudo decidir.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué tareas piden razonar antes de responder?',
      cajas: ['Pide razonar', 'No hace falta'],
      items: [
        ['Decidir cuál de tres razones pesó más en una baja', 0, 'Hay que comparar y decidir.'],
        ['Pasar fechas de un formato a otro', 1, 'Es mecánico.'],
        ['Cuadrar totales por área con varios pasos de cálculo', 0, 'Un salto en un paso arrastra el error.'],
        ['Dar formato de tabla a una lista', 1, 'Es una tarea de forma.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'En una petición, ¿qué línea impide que Claude razone un caso con varias razones?',
      lineas: [
        'Elige un código principal y uno secundario.',
        'El principal es la razón que la persona señala como decisiva.',
        'Responde solo con el código, sin ninguna explicación.',
        'Si no puedes decidir, escribe «revisar».'
      ],
      fallo: 2,
      porque: 'Sin explicación, Claude no razona y no puedes revisar el porqué de cada código.',
      arreglo: '«Escribe primero en &lt;razonamiento&gt; qué razones ves y después el código en &lt;resultado&gt;.»'
    },
    {
      tipo: 'elegir',
      p: 'Un agente clasifica distinto cada mes con el mismo encargo corto. ¿Cuál es la solución más estable?',
      o: [
        ['Un libro de criterios con definiciones, ejemplos y reglas de desempate, con versión', true, 'El agente aplica cada mes el mismo criterio escrito y sabes qué versión usó.'],
        ['Repetir el encargo hasta que salga igual', false, 'Sigue sin existir un criterio escrito: el parecido sería casualidad.'],
        ['Pedirle que recuerde lo que hizo el mes pasado', false, 'No conserva memoria de otras ejecuciones si no se lo dejas escrito.']
      ]
    },
    {
      tipo: 'ordenar',
      p: 'Ordena la revisión del informe del agente de lo más barato a lo más caro.',
      pasos: [
        ['Comprobar que la suma por código coincide con el total', 'Un cálculo de un minuto que detecta filas perdidas.'],
        ['Mirar el porcentaje de acuerdo entre dos pasadas', 'Un número que dice si el libro es estable.'],
        ['Leer los casos «revisar» con su razonamiento', 'Aquí tu criterio aporta más.'],
        ['Reclasificar tú una muestra de 20 al azar', 'Lo más lento, pero la única comprobación independiente del agente.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Encargo mensual a un agente para clasificar comentarios. Hay tres fallos.',
      lineas: [
        'Clasifica los comentarios de este mes como siempre.',
        'Usa el libro de criterios versión 3.',
        'Si algo no encaja, crea una categoría nueva.',
        'Razona todos los casos al máximo.',
        'Terminado cuando la suma por código coincide con el total.',
        'No envíes nada a nadie.'
      ],
      fallos: [
        [0, '«Como siempre» no existe para un agente que no recuerda otros meses.', 'Nombrar el archivo del mes y el libro de criterios.'],
        [2, 'Las categorías nuevas hacen que los meses no se puedan comparar.', 'Usar «otros» y marcar «revisar».'],
        [3, 'Razonar todo al máximo gasta mucho para casos claros.', 'Razonar solo los casos dudosos o con dos temas.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Tu banco de ejemplos y libro de criterios',
    minutos: 45,
    enunciado: 'Elige un trabajo de clasificación que repitas (comentarios de encuesta, motivos de baja, tipos de consulta de empleados). Con 20 textos ficticios o seudonimizados, escribe un libro de criterios corto (definiciones, tres a cinco ejemplos variados con motivo, una regla de desempate y la regla de «revisar»). Clasifica 20 textos con Claude en el chat, revisa tú los resultados y pega después todo en el prompt para que Claude revise tu libro con la rúbrica, sin reescribirlo.',
    prompt: 'Actúa como un compañero recién llegado que va a aplicar mi libro de criterios sin poder preguntarme nada. Evalúalo con esta rúbrica y no lo reescribas: señala.\n\nRÚBRICA: 1) Definiciones: ¿cada código se distingue de los demás? 2) Ejemplos: ¿son variados (claro, frontera, vago, dos temas) y llevan motivo? 3) Desempate: ¿hay una regla escrita para dos temas y para lo dudoso? 4) Sesgo: ¿algún código domina los ejemplos? 5) Razonamiento: ¿dice cuándo razonar y cómo dejarlo a la vista? 6) Revisión: ¿se puede comprobar con una muestra y un porcentaje de acuerdo?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi libro y una mejora concreta. Después, una lista de los casos en los que tendría que suponer algo.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo.\n\nMI LIBRO Y MIS RESULTADOS: [pega aquí el libro, los 20 textos clasificados y tus correcciones]',
    donde: 'chat',
    debeSalir: [
      'Un libro de criterios con definiciones, entre tres y cinco ejemplos variados con motivo, una regla de desempate y la regla de «revisar».',
      'La clasificación de 20 textos con tu corrección y el porcentaje de acuerdo.',
      'La lista de casos en los que Claude tendría que suponer algo y lo que añadiste tras leerla.',
      'Una frase sobre cuándo pedirías razonamiento y cuándo no en este trabajo.'
    ],
    rubrica: [
      [
        'Definiciones y desempate',
        'Definiciones amplias que se solapan y sin regla para dos temas.',
        'Cada código se distingue y hay una regla para dos temas.',
        'Y la regla de desempate resuelve los casos de tu muestra sin dudas.'
      ],
      [
        'Ejemplos',
        'Uno solo, o varios casi iguales.',
        'De tres a cinco, variados (claro, frontera, vago) y con motivo.',
        'Y repartidos entre códigos, para que ninguno domine.'
      ],
      [
        'Qué se imita',
        'No dice qué copiar; Claude copia las palabras.',
        'Dice «el formato y el criterio, no las palabras».',
        'Y has comprobado que no copia el tono ni el tamaño de los ejemplos.'
      ],
      [
        'Razonamiento',
        'Pide «solo el código» o razona todo siempre.',
        'Pide razonar los casos dudosos y separa razonamiento y resultado.',
        'Y razona solo donde compensa, con la cita que lo justifica.'
      ],
      [
        'Revisión',
        'Fías en lo que dice Claude.',
        'Compruebas la suma y revisas 20 casos a mano.',
        'Y mides el acuerdo entre dos pasadas y lo comparas mes a mes.'
      ],
      [
        'Visión de agente',
        'El libro no está pensado para dejarlo escrito.',
        'Podría ir en el encargo o en una skill, con versión y fecha.',
        'Y define qué no puede cambiar el agente sin que lo apruebe una persona.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Anthropic · Prompting best practices',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
      oficial: true,
      minutos: 25,
      busca: 'Las secciones sobre ejemplos (relevantes, variados, entre etiquetas), roles y razonamiento antes de responder.'
    },
    {
      titulo: 'Anthropic · Extended thinking',
      url: 'https://platform.claude.com/docs/en/build-with-claude/extended-thinking',
      oficial: true,
      minutos: 20,
      busca: 'Cómo se activa el pensamiento extendido hoy, qué cuesta y en qué tareas compensa.'
    },
    {
      titulo: 'Anthropic · Prompt engineering overview',
      url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
      oficial: true,
      minutos: 10,
      busca: 'El mapa de técnicas y cuándo conviene mejorar la instrucción antes de probar otras soluciones.'
    },
    {
      titulo: 'Anthropic · Reasoning models don\'t always say what they think',
      url: 'https://www.anthropic.com/research/reasoning-models-dont-say-think',
      oficial: true,
      minutos: 15,
      busca: 'Por qué el razonamiento escrito de un modelo ayuda a revisar pero no sustituye a comprobar el resultado.'
    },
    {
      titulo: 'Prompting 101 | Code w/ Claude (Anthropic)',
      youtube: 'ysPbXH0LpIE',
      desde: 787,
      oficial: true,
      minutos: 12,
      busca: 'Para la técnica práctica: cómo se añaden ejemplos a un prompt real (desde 13:07) y los recordatorios finales (15:55). Es el que ya has visto en la lección 1; vuelve aquí para la parte práctica.'
    },
    {
      titulo: 'AI prompt engineering: A deep dive (Anthropic, mesa redonda de 2024)',
      youtube: 'T9aRN5JkmL8',
      oficial: true,
      minutos: 77,
      busca: 'Para el criterio y el porqué: expertos de Anthropic hablan de qué hace bueno a un prompt, de si el razonamiento paso a paso es «real» y de cuánto importan los detalles. Es de septiembre de 2024 y largo: lectura de criterio opcional, no pieza principal, y algunas funciones han cambiado desde entonces.'
    }
  ],
  glosario: [
    ['Ejemplos (few-shot)', 'Casos resueltos que se incluyen en la instrucción para fijar el formato y el criterio: el comentario, la respuesta correcta y el porqué.'],
    ['Formato', 'La forma exacta de la respuesta: columnas, etiquetas, longitud. Un ejemplo la fija mejor que una descripción.'],
    ['Criterio', 'Dónde pones la frontera entre dos opciones y qué haces con lo dudoso.'],
    ['Variados (diverse)', 'Ejemplos distintos entre sí: un caso claro, una frontera, uno vago y uno con dos temas.'],
    ['Rol (role)', 'Una frase que dice desde qué puesto, para quién y con qué criterio responde Claude.'],
    ['Codificar (coding)', 'Asignar a cada texto un código de una lista cerrada, por ejemplo el motivo principal de una baja.'],
    ['Razonamiento paso a paso (chain of thought)', 'Pedir a Claude que escriba su análisis antes de responder, para que la conclusión se apoye en lo escrito.'],
    ['Pensamiento extendido (extended thinking)', 'Función que permite que Claude dedique más tiempo a razonar antes de responder. Cuesta más tiempo y uso.'],
    ['Libro de criterios (codebook)', 'Documento corto con definiciones, ejemplos, reglas de desempate y versión, para clasificar igual cada vez.'],
    ['Acuerdo entre pasadas', 'Porcentaje de casos en los que dos clasificaciones independientes dan el mismo código: mide si el criterio es estable.']
  ],
  repaso: [
    ['¿Qué dice el hábito «Enseña con ejemplos»?', 'La instrucción dice qué quieres; los ejemplos, cómo lo quieres: de tres a cinco, variados, diciendo qué imitar.'],
    ['¿Qué fija un ejemplo mejor que una descripción?', 'El formato de la respuesta y el criterio ante los casos fronterizos (y el tono).'],
    ['¿Por qué un solo ejemplo se copia?', 'Claude copia lo que los ejemplos tienen en común; con uno solo, todo es común, incluso las palabras.'],
    ['¿Qué haces si Claude falla un tipo de caso?', 'Añades un ejemplo de ese caso con la regla; no más ejemplos sin dirección.'],
    ['¿Qué pasa si cuatro de cinco ejemplos son del mismo tema?', 'Claude tiende a clasificar todo en ese tema: reparte los ejemplos.'],
    ['¿Qué tres datos tiene un buen rol?', 'Puesto, público y criterio, sin superlativos.'],
    ['¿Cuándo compensa pedir razonamiento?', 'Cuando hay varias razones que comparar, reglas que se pisan o varios pasos de cálculo; no en tareas mecánicas.'],
    ['¿Qué pones en un encargo mensual para que el agente clasifique igual?', 'Un libro de criterios con definiciones, ejemplos, reglas de desempate y versión, y una segunda pasada para comprobarlo.']
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Extended thinking', 'https://platform.claude.com/docs/en/build-with-claude/extended-thinking'],
    ['Anthropic · Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'],
    ['Anthropic · Reasoning models don\'t always say what they think', 'https://www.anthropic.com/research/reasoning-models-dont-say-think'],
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents']
  ]
};
