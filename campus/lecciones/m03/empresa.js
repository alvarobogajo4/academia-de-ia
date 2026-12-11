// Tema 3.10 (módulo 03, id 03-11) · Claude en la empresa: planes, administración, datos, retención y uso responsable — FORMATO 10, rehecho el 2026-12-11 sobre la versión v8 del 2026-12-09.
// Cierra el Bloque 3. Cuatro lecciones: (l1) planes y administración, (l2) qué pasa con tus datos, (l3) uso responsable con datos de personas, (l4) límites, eficiencia, cómo proponer un caso de uso y «¿Y con un agente?».
// Caso conductor: tu empresa te ha dado Claude Enterprise y datos reales aprobados; tu responsable te pide una explicación clara, una ficha de uso responsable y una propuesta de caso de uso (datos ficticios, sin personas reales).
// Analogía única (continúa la del pase de 3.7): tu cuenta personal es un despacho alquilado a tu nombre; la cuenta de empresa es una planta de un edificio con recepción, llaves, cámaras y un administrador de la finca.
// No repite: conectores, skills y artefactos (qué decide el propietario, tema 3.7 y siguientes) ni los hábitos de límites de sesión (Bloque 4, uso eficiente); los enlaza.
// Usa lo explicado antes: contexto (3.2), comprobar cifras (3.4), conectores y permiso mínimo (3.7), agentes y subagentes (2.7), mini oficina de agentes.
// SIN VÍDEO: en docs/videos-recomendados.md no hay ninguno sobre administración, retención o gobernanza; no se inventa ninguno. Sin capturas: las pantallas de administración son de TI y no están en m03/capturas.js.
// Esta redacción se hizo SIN acceso a internet: los datos de producto salen del contenido anterior del archivo (verificado el 2026-12-09 en la ayuda oficial) y TODOS figuran en POR CONFIRMAR.
// Fuentes oficiales (URLs):
// - claude.com/pricing · support.claude.com 9267276 (roles y permisos) · 9797531 (plan Enterprise) · 14782391 (guía de consumo Enterprise) · 10440198 (retención a medida) · 9797557 (buenas prácticas de uso).
// POR CONFIRMAR antes de publicar (todas las afirmaciones de producto del tema; no hay precios en el texto):
//  1. Planes: Free, Pro y Max son individuales; Team y Enterprise son de organización (Team para equipos, Enterprise para organizaciones grandes), con facturación y administración central.
//  2. SSO (inicio de sesión único) disponible en Team y Enterprise.
//  3. Solo Enterprise: registros de auditoría (con identificadores y sin el contenido de los chats), SCIM, retención a medida, roles a medida y Compliance API.
//  4. Roles: Primary Owner (uno por organización), Owner, Admin y Member; Owner con facturación, asientos e integraciones; Admin invita y quita miembros y ve analítica de uso.
//  5. Entrenamiento: en Team y Enterprise Anthropic no entrena sus modelos con el contenido de la organización por defecto; en cuentas personales hay un ajuste que lo decide (el tema solo dice que se revise, sin plazos).
//  6. Retención: por defecto sin fecha de borrado en la organización; en Enterprise un Primary Owner u Owner puede fijarla (mínimo 30 días) y cubre chats, proyectos y artefactos.
//  7. Exportar y borrar: existe exportación de datos y borrado de conversaciones; quién puede exportar los datos de la organización depende del plan y del rol; el tema NO da plazos de borrado en los sistemas de Anthropic.
//  8. Límites en Enterprise: consumo compartido de la organización; límites de gasto por organización, grupo y persona; aviso al acercarse; al llegar se bloquean las peticiones nuevas hasta que un administrador sube el límite o se reinicia el mes; botón «Request more usage» para pedir más.
//  9. Claude Code, Cowork y Research consumen mucho más que un chat normal.
// 10. Los datos que se pueden usar los fija la política de tu empresa, no Anthropic (criterio del máster; no es afirmación de producto).
// 11. Un agente con conectores usa los permisos de la persona que lo lanza (heredado de 3.7) y la actividad aparece en los registros de auditoría de Enterprise: NO afirmado en detalle; el tema solo dice que se pregunte a TI qué queda registrado.
// VERIFICADO el 2026-12-11 (precios, roles, Enterprise, guía de consumo, retención y buenas prácticas de uso): individuales Free, Pro, Max y Ultra;
//   de organización Team y Enterprise; SSO en ambos; auditoría, SCIM, retención a medida, Compliance API y roles propios solo en Enterprise;
//   un único Primary Owner; Team/Enterprise sin entrenamiento por defecto, cuentas personales con opción de desactivarlo; retención indefinida
//   por defecto, mínimo 30 días en Enterprise (chats, proyectos, artefactos); Enterprise: el asiento no incluye el uso; límites de gasto por
//   organización, grupo y persona; bloqueo al llegar; «Request more usage»; Claude Code y Cowork consumen bastante más que un chat.
//   Sin confirmar en estas páginas: quién exporta los datos de la organización y cómo se borra una conversación (el tema remite a TI).
window.LECCIONES_V5['03-11'] = {
  id: '03-11',
  modulo: '03',
  orden: 10,
  formato: 10,
  etiqueta: '3.10',
  revisado: '2026-12-11T00:00:00Z',
  titulo: 'Claude en la empresa: planes, administración, datos, retención y uso responsable',
  subtitulo: 'Qué cambia cuando Claude lo usa una organización, qué pasa con tus datos y cómo usar datos de personas sin crear un problema',
  minutos: 55,
  dominios: ['D1', 'D4'],
  portada: {
    podras: [
      'Explicar qué cambia entre un Claude personal y uno de empresa, y quién administra el segundo.',
      'Saber qué pasa con lo que escribes: entrenamiento, retención, exportación y borrado.',
      'Usar datos de personas con criterio: para qué, cuánto, con qué permiso y quién decide.',
      'Pedir más uso y proponer un caso de uso a tu empresa con un documento que se pueda aprobar.'
    ],
    porque: 'Una empresa no compra una herramienta: compra una herramienta con reglas, registros y responsables. Quien sabe explicar qué hace Claude con los datos, qué decide la administración y cómo se pide un cambio es la persona a la que acude el equipo cuando surge la duda. Ese criterio es lo que un consultor vende, y lo que separa un piloto aprobado de uno que se detiene.',
    requisitos: [
      'Haber visto los temas 3.1 a 3.9, en especial los conectores y el permiso mínimo (3.7).',
      'Conocer qué es un agente y un subagente (tema 2.7).'
    ],
    proyecto: 'Dejas escritas dos piezas del Copiloto de People Analytics: la ficha de uso responsable (qué datos entran, para qué y quién decide) y la propuesta de caso de uso para tu empresa. Cierra el Bloque 3 y alimenta cualquier proyecto con un cliente.'
  },
  lecciones: [
    {
      id: 'l1',
      titulo: 'Planes y administración',
      minutos: 13,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Un despacho propio y una planta del edificio',
          texto: [
            'Tu Claude personal es como un despacho alquilado a tu nombre: tú pagas, tú decides, tú respondes. El Claude de empresa es una planta de un edificio con recepción, llaves y cámaras. La pantalla se parece, pero cambia quién gestiona y qué reglas hay.',
            'Cada tipo de contrato se llama <strong>plan</strong> (<em>plan</em>). Y el grupo de personas de una empresa dentro de Claude se llama <strong>organización</strong> (<em>organization</em>).'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Cinco planes en dos grupos',
          texto: [
            'Los planes se dividen en dos grupos. Los <strong>individuales</strong> los paga una persona. Los de <strong>organización</strong> los paga la empresa y los gestiona alguien por ella. Los precios y los límites cambian a menudo: consúltalos siempre en la página oficial el día que los necesites.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Plan', 'Grupo', 'Para quién'],
            filas: [
              ['Free', 'Individual', 'Probar Claude con uso limitado'],
              ['Pro, Max y Ultra', 'Individual', 'Una persona que necesita más uso'],
              ['Team', 'Organización', 'Equipos, gestionados por la empresa'],
              ['Enterprise', 'Organización', 'Empresas grandes, con más control']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿A qué grupo de planes pertenece cada situación?',
            cajas: ['Plan individual', 'Plan de organización'],
            items: [
              ['Una consultora autónoma que paga ella sola para trabajar con más uso', 0, 'La paga una persona: es individual.'],
              ['Un departamento de 300 personas con facturación central', 1, 'Lo paga y gestiona la empresa: es de organización.'],
              ['Probar Claude un fin de semana sin pagar', 0, 'Free es un plan individual.'],
              ['Una empresa que quiere decidir quién entra y quién sale de Claude', 1, 'Decidir accesos es gestión por la empresa: planes de organización.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Qué añade una organización',
          texto: [
            'La gran diferencia es la <strong>administración central</strong>: una persona de TI configura la organización desde un panel. Invita a gente, decide qué funciones se activan y revisa el uso.',
            'Se suma el <strong>inicio de sesión único</strong> (<em>SSO, single sign-on</em>): entras con la misma cuenta corporativa que usas en el resto de herramientas. Así la empresa puede quitar el acceso de golpe cuando alguien se va.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Qué añade Enterprise sobre Team',
          texto: [
            'Enterprise añade lo que pide un departamento de seguridad. Los <strong>registros de auditoría</strong> (<em>audit logs</em>) guardan quién hizo qué y cuándo, sin el contenido de las conversaciones. La <strong>retención</strong> (<em>retention</em>) a medida permite elegir cuánto tiempo se guardan los datos antes de eliminarlos.',
            'Suma también roles propios y la altas y bajas automáticas de usuarios desde el directorio de la empresa. Todo esto viene de la ayuda oficial: confirma tu plan con TI antes de contar con ello.'
          ],
          visual: {
            tipo: 'tabla',
            cab: ['Control', 'Team', 'Enterprise'],
            filas: [
              ['Administración y facturación central', 'Sí', 'Sí'],
              ['Inicio de sesión único', 'Sí', 'Sí'],
              ['Registros de auditoría', 'No', 'Sí'],
              ['Retención a medida y roles propios', 'No', 'Sí']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Seguridad pide poder demostrar a una auditoría quién usó Claude y cuándo. ¿Qué control lo cubre?',
            o: [
              ['El inicio de sesión único, que guarda el contenido de cada chat', false, 'El inicio de sesión único controla el acceso; no es el historial de actividad ni guarda chats.'],
              ['Los registros de auditoría, que guardan quién hizo qué y cuándo', true, 'Es el historial de actividad de la organización, sin el contenido de las conversaciones.'],
              ['El plan Free, que se puede revisar cuando se quiera', false, 'Free es individual y no ofrece administración central.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Los roles: quién puede qué en la organización',
          texto: [
            'Dentro de la organización, cada persona tiene un <strong>rol</strong> (<em>role</em>). Hay un solo <strong>propietario principal</strong> (<em>Primary Owner</em>), propietarios, administradores y miembros (en la ayuda, <em>users</em>). Los propietarios llevan facturación, plazas e integraciones; los administradores invitan o quitan personas y ven el uso; los miembros usan Claude.',
            'Tú, como analista, serás casi siempre miembro. Saber quién es quién importa porque cada petición (un conector, más uso, otra retención) va a una persona distinta.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Propietario principal', 'Uno por organización. El que más puede.'],
              ['Propietario', 'Facturación, plazas e integraciones.'],
              ['Administrador', 'Invita y quita personas, ve el uso.'],
              ['Miembro', 'Usa Claude dentro del marco.']
            ]
          }
        },
        {
          tipo: 'animacion',
          titulo: 'Entrar y salir sin tocar contraseñas',
          nodos: [
            ['Directorio de la empresa', 'La lista oficial de personas'],
            ['Inicio de sesión', 'La cuenta corporativa'],
            ['Claude', 'Tu organización'],
            ['Tú', 'Analista de People Analytics']
          ],
          pasos: [
            [0, 2, 'Se da de alta a una persona nueva en el directorio y aparece en Claude', 'En Enterprise el alta puede ser automática: TI no crea cuentas a mano una por una.'],
            [3, 1, 'Tú abres Claude con tu cuenta corporativa', 'No hay una contraseña más que recordar ni que se pueda perder.'],
            [1, 2, 'El inicio de sesión confirma que eres tú y Claude te deja entrar', 'La empresa decide el acceso en un único sitio.'],
            [0, 2, 'Si te vas de la empresa, te dan de baja en el directorio y pierdes el acceso a Claude', 'Un solo cambio corta todos los accesos a la vez: lo que no puede hacer una cuenta personal.']
          ]
        },
        {
          tipo: 'profesional',
          titulo: 'Así lo hacen los profesionales: roles con permisos separados',
          texto: [
            'La ayuda oficial de Claude describe los roles de la organización y deja claro que no todos pueden hacer lo mismo: facturación, invitar personas y tocar integraciones recaen en roles distintos. Es el principio de dar a cada persona solo lo que su trabajo necesita, el mismo que viste con el permiso mínimo en los conectores.',
            'Para ti, la lección es práctica: antes de pedir un cambio, averigua qué rol lo puede aprobar.'
          ],
          fuente: { nombre: 'Claude Help Center · Roles and permissions', url: 'https://support.claude.com/en/articles/9267276-roles-and-permissions', oficial: true },
          aprende: [
            'Los roles separan facturación, personas e integraciones.',
            'Una organización tiene un solo propietario principal.',
            'La petición correcta va al rol correcto, no «a TI» en general.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Quién decide cada cosa?',
            cajas: ['Lo decido yo', 'Lo decide la administración'],
            items: [
              ['Qué archivos subo a una conversación y qué instrucciones escribo', 0, 'Es tu forma de trabajar dentro del marco.'],
              ['Cuánto tiempo se guardan los datos de toda la organización', 1, 'La retención es un ajuste de la organización.'],
              ['Quién puede entrar a Claude en la empresa', 1, 'Invitar y quitar personas es administración.'],
              ['Si empiezo una conversación nueva por cada tarea', 0, 'Es un hábito tuyo, el mismo que viste al estudiar el contexto.']
            ]
          }
        }
      ]
    },
    {
      id: 'l2',
      titulo: 'Qué pasa con tus datos',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Tres preguntas que te harán en la primera reunión',
          texto: [
            'Cuando un equipo empieza a usar Claude, llegan siempre las mismas tres preguntas. ¿Se usan mis datos para mejorar el modelo? ¿Cuánto tiempo se guardan mis conversaciones? ¿Puedo sacarlas o eliminarlas?',
            'Esta lección las responde una a una. Y recuerda: lo que sabes sobre producto viene de la ayuda oficial y cambia; lo que decide tu empresa lo fija su política.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Entrenamiento', '¿Mis datos mejoran el modelo?'],
              ['Guardado', '¿Cuánto tiempo se guardan?'],
              ['Salida', '¿Puedo sacarlos o eliminarlos?']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Entrenamiento: mejorar el modelo con lo que escribes',
          texto: [
            '<strong>Entrenar</strong> (<em>to train</em>) un modelo es ajustarlo con muchos textos para que mejore. La duda es si lo que tú escribes se usa para eso. En Team y Enterprise, Anthropic no entrena sus modelos con el contenido de la organización por defecto.',
            'En una cuenta personal, hay un ajuste que lo decide y conviene revisarlo. Por eso la regla de oro del máster: <strong>los datos de la empresa van solo a la cuenta de la empresa</strong>.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Se te acaba el uso a mitad del cierre y tienes una cuenta personal a mano. ¿Qué haces con los datos de la empresa?',
            o: [
              ['Sigo en la cuenta personal: es solo un rato y el resultado es el mismo', false, 'Otro contrato y otras garantías: sacas datos de la organización a una cuenta sin su control.'],
              ['Los pego en la cuenta personal pero elimino la conversación al terminar', false, 'Eliminar después no deshace que ya salieron de la cuenta de la empresa.'],
              ['Pido más uso por la vía prevista y mientras tanto trabajo en lo que no necesita Claude', true, 'Los datos de la empresa se quedan en la cuenta de la empresa; hay un camino para pedir más.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Retención: cuánto tiempo se guarda lo que escribes',
          texto: [
            'La retención es el tiempo que se conservan los datos antes de eliminarse. Por defecto, en la organización no hay fecha de eliminación: los chats se conservan hasta que alguien los elimina.',
            'En Enterprise, un propietario puede fijar una retención a medida, con un mínimo de 30 días. Cubre los chats, los proyectos y los artefactos. Quién la configura y a cuánto, lo decide tu empresa: pregúntalo.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'La vida de una conversación',
          nodos: [
            ['Tú', 'Escribes en Claude'],
            ['Conversación', 'Guardada en tu historial'],
            ['Organización', 'Su regla de retención']
          ],
          pasos: [
            [0, 1, 'Escribes y subes un archivo', 'Desde ese momento hay una copia en tu historial: lo que pegaste existe más allá del chat.'],
            [2, 1, 'La organización aplica su retención', 'Si se ha fijado una, pasado ese tiempo la conversación se elimina sola. Si no, se conserva.'],
            [0, 1, 'Tú eliminas la conversación', 'Desaparece de tu historial. Cuánto tarda en desaparecer de los sistemas lo explica la ayuda: consúltala.'],
            [2, 1, 'La organización puede sacar una copia de sus datos', 'Quién puede hacerlo depende del plan y del rol: no es una decisión tuya.']
          ]
        },
        {
          tipo: 'video',
          youtube: 'ANDl5Tkru7g',
          desde: 139,
          titulo: 'What does AI actually know about you?',
          canal: 'Claude (Anthropic)',
          idioma: 'en',
          oficial: true,
          porque: 'Empieza en el minuto 2:19: el equipo de formación de Anthropic explica qué guarda la empresa que da el servicio y, en el 2:48, cuándo se usan tus conversaciones para entrenar el modelo. Está en inglés: no hay uno en castellano con la misma calidad. En «Para profundizar» tienes otro oficial sobre la retención.'
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: '¿Quién puede decidir cada cosa sobre los datos?',
            cajas: ['Yo, como usuario', 'La organización'],
            items: [
              ['Eliminar una conversación mía de mi historial', 0, 'Es tu historial y tú puedes eliminarlo.'],
              ['Fijar cuántos días se guardan los chats de todos', 1, 'La retención de la organización la configura un propietario.'],
              ['Decidir qué subo y qué no a cada conversación', 0, 'Es tu criterio al trabajar.'],
              ['Sacar una copia de los datos de toda la organización', 1, 'No es tu decisión: depende del plan y del rol.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Exportar y borrar: dos acciones con consecuencias',
          texto: [
            '<strong>Exportar</strong> es sacar una copia de los datos para guardarlos o auditarlos. <strong>Borrar</strong> es eliminarlos del historial. Las dos tienen un reverso: lo exportado ya vive en otro sitio con su propia seguridad, y lo borrado puede tardar en desaparecer de todos los sistemas.',
            'Y una verdad práctica: pegar un dato es más fácil que retirarlo. Por eso el hábito vale más que el borrado: decide qué entra antes de pegar.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'La ficha de datos de un uso (ficticia)',
          intro: 'Antes de pegar nada nuevo, tú o TI podéis rellenar esta ficha. Al unir los trozos sale la ficha entera.',
          partes: [
            ['Uso: resumen mensual de rotación por área\n', 'Qué haces', 'Una frase: qué quieres conseguir.'],
            ['Datos: tabla agregada por área, sin nombres\n', 'Qué datos', 'El tipo de dato y su nivel de detalle.'],
            ['Objetivo: informe para el comité\n', 'Para qué', 'Sin un objetivo claro, no se pega.'],
            ['Dónde: cuenta de empresa, proyecto compartido\n', 'Dónde vive', 'Qué herramienta y qué cuenta.'],
            ['Se guarda: según la retención de la organización\n', 'Cuánto', 'Remite a la regla de TI; no la inventas.'],
            ['Se borra: al cerrar el trimestre, por quien lo creó', 'Cómo sale', 'Quién borra y cuándo.']
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Preparar las preguntas para TI y protección de datos',
          donde: 'chat',
          situacion: 'Antes de pegar datos de plantilla, quieres saber qué dice tu organización sobre retención, exportación y borrado. No pegas datos reales: solo describes el uso y pides la lista de preguntas.',
          piezas: [
            [
              'Actúa como responsable de protección de datos de una empresa que ha adoptado Claude Enterprise. Voy a pedir información a TI y a quien vigila la protección de datos.',
              'Da el papel y el contexto: Claude no puede inventar la política de tu empresa.',
              'Claude responde con generalidades de «cualquier empresa» y no con preguntas para la tuya.'
            ],
            [
              'Mi uso: análisis mensual de rotación por área con tablas agregadas, sin nombres. Tarea de ejemplo: resumir tendencias para el comité.',
              'Un uso concreto hace que las preguntas sean contestables.',
              'Salen preguntas vagas como «¿es seguro?», que nadie puede responder sí o no.'
            ],
            [
              'Escribe una lista de 8 preguntas sobre: entrenamiento, retención, exportación, borrado y quién puede ver mis conversaciones. Que cada una pueda responderse con una frase y diga a quién se dirige: TI o protección de datos.',
              'Fija número, temas y destinatario: el correo es corto y se puede repartir.',
              'Una lista larga sin dueño, que nadie contesta.'
            ],
            [
              'No des consejo legal ni supongas respuestas: marca las que dependen de la política interna como «lo decide mi empresa».',
              'Frena la invención y respeta que la política es de tu empresa.',
              'Claude contesta él mismo con datos que parecen oficiales y no lo son.'
            ]
          ],
          descartado: [
            ['«¿Es seguro usar Claude con datos de RR. HH.?»', 'Una pregunta general invita a un sí o un no sin pruebas; la revisión son preguntas concretas.'],
            ['Preguntar a Claude cuánto tiempo guarda mis datos mi empresa', 'Claude no conoce la configuración de tu organización: lo sabe TI.']
          ],
          verifica: [
            'Cada pregunta nombra a quién se dirige y se puede contestar con una frase.',
            'Las respuestas de TI y de protección de datos se guardan por escrito, con fecha.',
            'Lo que contesta la ayuda oficial se contrasta con la página del día, no con la memoria.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Una compañera cuenta que ayer pegó por error una tabla con salarios individuales en una conversación. Quiere «arreglarlo» borrándola sin decir nada.',
            datos: [
              ['Dato', 'Salarios individuales con nombre'],
              ['Herramienta', 'Cuenta de empresa, uso aprobado'],
              ['Política', 'Salarios individuales: solo con aprobación expresa'],
              ['Situación', 'Ya está pegado; quiere borrarlo y callar']
            ],
            o: [
              ['Que avise a su responsable y a protección de datos según el procedimiento, y borre la conversación si se lo indican', true, 'Avisar a tiempo y seguir el procedimiento es lo que protege a la persona y a la empresa.'],
              ['Que borre la conversación y siga: así no queda rastro', false, 'Borrar no sustituye al aviso: la política exige aprobación y alguien debe saber qué ocurrió.'],
              ['Que lo deje: si la herramienta es de la empresa, el dato ya estaba permitido', false, 'Que la herramienta esté aprobada no autoriza ese dato sin aprobación.']
            ],
            experto: 'El error se avisa cuando se detecta, con el procedimiento de la empresa. Ocultarlo agrava el problema; borrar sin avisar no es una solución.'
          }
        }
      ]
    },
    {
      id: 'l3',
      titulo: 'Uso responsable con datos de personas',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Aprobado no significa «todo vale»',
          texto: [
            'Tu empresa te ha aprobado Claude Enterprise y el uso de datos reales. Eso abre la puerta, pero no dice qué datos, para qué ni con qué límites. Esos detalles los fija la política de tu empresa, no la herramienta.',
            'Lo que sí puedes hacer tú siempre es empezar por dos preguntas. La <strong>finalidad</strong> (<em>purpose</em>): ¿para qué necesito este dato? Si no cabe en una frase, no lo pegues. La <strong>minimización</strong> (<em>data minimisation</em>): ¿cuál es lo mínimo que necesito?'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Tres formas de usar menos datos',
          texto: [
            'Minimizar tiene tres movimientos, de menos a más cambio. Quitar columnas que no hacen falta. <strong>Seudonimizar</strong> (<em>pseudonymise</em>): cambiar nombres por códigos para no identificar directamente a nadie. <strong>Agregar</strong>: trabajar con grupos (por área, por mes) en vez de personas.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Quitar', 'Eliminar columnas que no necesitas: dirección, teléfono.'],
              ['Seudonimizar', 'Sustituir el nombre por un código. Se puede deshacer con la clave.'],
              ['Agregar', 'Pasar de personas a grupos. Ya no se identifica a nadie.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'clasificar',
            p: 'Quieres analizar la rotación del último año. ¿Qué movimiento aplica cada acción?',
            cajas: ['Quitar', 'Seudonimizar', 'Agregar'],
            items: [
              ['Borrar la columna de teléfono y dirección antes de subir la exportación', 0, 'No hace falta para el análisis: se elimina.'],
              ['Cambiar cada nombre por el código E-0417', 1, 'Sigue habiendo una persona por fila, pero sin nombre.'],
              ['Entregar la tabla de bajas por área y por mes, sin filas individuales', 2, 'Pasas de personas a grupos.'],
              ['Eliminar la columna de salario porque la pregunta es de rotación', 0, 'Si no responde a la pregunta, sobra.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Base legal, política interna y quién responde',
          texto: [
            'Tratar datos de personas necesita una razón reconocida: la <strong>base legal</strong> (<em>legal basis</em>). No te toca decidirla a ti ni a Claude. La fija tu empresa con el <strong>delegado de protección de datos</strong> (<em>DPD, data protection officer</em>): la persona que vigila cómo se tratan los datos personales.',
            'Este curso no da consejo legal. Tu trabajo es conocer la política interna, aplicarla y preguntar al DPD cuando haya duda sobre personas concretas.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'ordenar',
            p: 'Una compañera quiere analizar una exportación con evaluaciones. Ordena lo que haces antes de pegarla.',
            pasos: [
              ['Escribir en una frase para qué necesita los datos', 'Sin finalidad no hay nada que valorar.'],
              ['Quitar, seudonimizar o agregar lo que sobra', 'Se reduce el dato al mínimo que responde a la pregunta.'],
              ['Mirar qué dice la política de la empresa para ese tipo de dato', 'Lo permitido lo fija la política, no la herramienta.'],
              ['Consultar al DPD si quedan personas concretas', 'Sobre personas identificables, decide la figura responsable.'],
              ['Pegar solo lo necesario, en la cuenta de empresa', 'Con todo lo anterior hecho, entra el dato mínimo en el sitio aprobado.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Decisiones sobre personas: las toma una persona',
          texto: [
            'Claude puede ayudar a ordenar información, detectar patrones o redactar un borrador. Pero una decisión que afecta a una persona concreta, como un ascenso, una evaluación o una baja, la toma una persona con criterios claros y datos comprobados.',
            'Hay dos motivos prácticos: el modelo puede equivocarse o inventar, y quien decide debe poder explicar por qué. Muchas normas y políticas exigen supervisión humana en estos casos; confirma la de tu empresa con el DPD.'
          ]
        },
        {
          tipo: 'animacion',
          titulo: 'Del dato a la decisión: dónde interviene cada persona',
          nodos: [
            ['Sistema de RR. HH.', 'La exportación'],
            ['Preparación', 'Tú: minimizas'],
            ['Claude', 'Resume y propone'],
            ['Persona que decide', 'Verifica y responde']
          ],
          pasos: [
            [0, 1, 'Sacas la exportación y la reduces', 'Aquí se aplica la minimización: lo que Claude no ve no puede filtrarse.'],
            [1, 2, 'Subes solo lo necesario a la cuenta de empresa', 'Claude trabaja con el dato mínimo y aprobado.'],
            [2, 3, 'Claude propone un resumen y una lista de casos a mirar', 'Es una propuesta, no una decisión.'],
            [3, 0, 'La persona que decide comprueba contra el sistema original', 'Verifica las cifras con la fuente antes de actuar sobre nadie.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Una responsable quiere que Claude clasifique a 400 personas en «alto, medio y bajo potencial» a partir de evaluaciones y use esa lista para repartir ascensos.',
            datos: [
              ['Datos', 'Evaluaciones individuales con nombre'],
              ['Finalidad declarada', 'Repartir ascensos'],
              ['Política', 'Datos individuales de evaluación: solo con aprobación'],
              ['Riesgo', 'Decisión sobre personas basada en la salida del modelo']
            ],
            o: [
              ['Hacerlo: la herramienta está aprobada y la finalidad es de negocio', false, 'La herramienta aprobada no autoriza el dato individual ni delega la decisión.'],
              ['No usar IA jamás con evaluaciones, aunque haya aprobación', false, 'Con aprobación y control hay usos válidos; no es un «todo o nada».'],
              ['Aprobación previa para el dato individual; usar Claude para ordenar criterios y detectar incoherencias, y que la decisión la tome una persona con los datos verificados', true, 'Dato mínimo y aprobado, IA como apoyo, decisión humana y comprobada.']
            ],
            experto: 'La IA puede ayudar a preparar la decisión, no a tomarla: dato aprobado y mínimo, criterios explícitos y una persona que verifica y responde.'
          }
        },
        {
          tipo: 'prompt',
          titulo: 'La ficha de uso responsable de una página',
          donde: 'chat',
          situacion: 'Tu responsable pide una guía que el equipo pueda seguir sin dudar. Ya existen reglas decididas por la política y el DPD. No pegas datos de personas: solo describes las reglas ya decididas.',
          piezas: [
            [
              'Actúa como responsable de gobierno de datos de una empresa. Redacta una guía de uso responsable de Claude de UNA página para el equipo de People Analytics.',
              'Da el papel y la extensión: una página, para que se lea.',
              'Sale un documento largo que nadie lee.'
            ],
            [
              'CONTEXTO: usamos Claude Enterprise con cuenta de empresa. Reglas ya decididas: [finalidades aprobadas y tipos de dato permitidos]. Pendiente de decidir: [lo que falta].',
              'Separa lo decidido de lo pendiente: Claude no puede inventar la política.',
              'Claude rellena con reglas plausibles pero falsas.'
            ],
            [
              'ESTRUCTURA (seis bloques de 3-5 líneas): alcance; datos permitidos en tres columnas (sí / solo con aprobación / nunca); reglas de uso; cuentas; qué hacer si algo sale mal y a quién avisar; revisión con responsable y fecha.',
              'Estructura cerrada: facilita comparar con la política y revisar.',
              'Salen reglas sueltas y mezcladas, sin bloque de incidencias ni revisión.'
            ],
            [
              'LÍMITES: no inventes reglas, plazos, nombres de personas, sistemas ni empresas. Lo no decidido, escríbelo como «pendiente de decidir con el DPD». No des consejo legal.',
              'Frena la invención y deja claro quién decide.',
              'Aparecen plazos y obligaciones que nadie ha aprobado.'
            ],
            [
              'VERIFICACIÓN: al final, lista las afirmaciones que dependen de una decisión que no te he dado, para que las confirme una persona.',
              'Te señala qué ha supuesto: es la parte más útil.',
              'No sabes qué parte es política y qué parte es suposición del modelo.'
            ]
          ],
          descartado: [
            ['«Hazme una guía de uso de la IA para mi equipo»', 'Sin contexto ni límites, Claude inventa una política genérica que parece oficial.'],
            ['Copiar la guía de otra empresa', 'Las reglas dependen de tu política y de tu DPD; las ajenas son un punto de partida, no una norma.']
          ],
          verifica: [
            'Cada regla de la guía coincide con una decisión ya tomada o está marcada como pendiente.',
            'La lista de supuestos de Claude se contrasta con el DPD o con TI.',
            'Una persona del equipo intenta aplicar la guía a un caso real y anota dónde duda.',
            'La guía lleva fecha, versión y responsable de revisión.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Borrador de la guía de uso responsable de un equipo. Hay cuatro fallos.',
            lineas: [
              'Alcance: todas las herramientas de IA que el equipo quiera probar.',
              'Datos: cualquier dato de la empresa vale, porque la herramienta es de pago.',
              'Cuentas: si falta uso en la cuenta de empresa, se puede seguir en una personal.',
              'Reglas: las cifras importantes se verifican contra la fuente antes de usarlas.',
              'Decisiones: la clasificación que haga Claude sirve para decidir promociones.',
              'Revisión: la guía se revisa cada seis meses; responsable, la persona que coordina el equipo.'
            ],
            fallos: [
              [0, 'El alcance es indefinido: incluye herramientas no aprobadas ni evaluadas.', 'Limitarlo a las herramientas aprobadas, con su lista.'],
              [1, 'Equipara «de pago» con «aprobado para cualquier dato».', 'Definir datos permitidos, solo con aprobación y prohibidos, según la política y el DPD.'],
              [2, 'Saca datos de la empresa a una cuenta sin las garantías de la organización.', 'Pedir más uso por la vía prevista; nunca cuenta personal.'],
              [4, 'Delega en el modelo una decisión sobre personas.', 'La decisión final la toma una persona con datos verificados.']
            ]
          }
        }
      ]
    },
    {
      id: 'l4',
      titulo: 'Límites, eficiencia y propuestas a tu empresa',
      minutos: 14,
      pantallas: [
        {
          tipo: 'idea',
          titulo: 'Los límites en una organización',
          texto: [
            'En los planes individuales el límite es de cada persona. En Enterprise, el asiento da acceso y el uso se paga aparte: se mide como <strong>consumo compartido</strong> (<em>shared consumption</em>) de la organización, y los administradores pueden poner <strong>límites de gasto</strong> (<em>spend limits</em>) por organización, por grupo y por persona.',
            'Al acercarte te avisa. Al llegar, las peticiones nuevas se bloquean hasta que un administrador sube el límite o empieza el mes siguiente. Y hay un botón, «Request more usage», para pedir más sin salir de Claude.'
          ]
        },
        {
          tipo: 'idea',
          titulo: 'Qué gasta más y cómo trabajar eficiente',
          texto: [
            'No todo gasta igual. Un chat corto gasta poco; los agentes largos, Claude Code, Cowork y Research gastan mucho más. Una conversación larga también pesa, porque Claude relee todo el contexto en cada respuesta.',
            'Cuatro hábitos bastan: una conversación nueva por tarea, adjuntos solo de las páginas que hacen falta, herramientas pesadas solo cuando la tarea las pide y un mensaje claro al principio en vez de diez correcciones.'
          ],
          visual: {
            tipo: 'tarjetas',
            items: [
              ['Conversación nueva por tarea', 'Menos contexto que releer.'],
              ['Adjuntos acotados', 'Solo las páginas necesarias.'],
              ['Herramienta pesada con motivo', 'Research o agentes solo si compensan.'],
              ['Encargo claro al principio', 'Menos idas y venidas.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Te avisa de que te acercas al límite y quedan cuatro días de mes. Llevas tres horas en la misma conversación con un informe adjunto de 80 páginas. ¿Qué haces primero?',
            o: [
              ['Revisar qué gasta más: abro conversación nueva, adjunto solo las páginas necesarias y dejo Research para el informe de mercado', true, 'Reducir el consumo sin perder trabajo es lo primero; pedir más viene después.'],
              ['Pedir enseguida más uso sin cambiar nada', false, 'Los administradores esperan que hayas ajustado primero; una petición sin medidas se rechaza antes.'],
              ['Pasar a una cuenta personal para no parar', false, 'Los datos de la empresa no salen de su cuenta.']
            ]
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'mejorar',
            p: 'Mejora esta petición para que la aprueben.',
            original: 'Necesito más uso de Claude, que me quedo sin él.',
            modelo: 'Asunto: Petición de más uso de Claude hasta el día 15. Motivo: cierre trimestral de plantilla, con informe para dirección. Medidas ya tomadas: conversaciones nuevas por tarea y adjuntos acotados. Qué necesito: ampliar el límite de mi usuario hasta el día 15. Riesgo de no tenerlo: el informe se retrasaría dos días. Datos tratados: agregados, sin personas concretas.',
            mira: [
              'Dice el trabajo concreto y el plazo.',
              'Cuenta lo que ya has hecho para gastar menos.',
              'Pide una cantidad y fecha precisas.',
              'Nombra el riesgo de no tenerlo y el tipo de dato.'
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: 'Cómo proponer un caso de uso a tu empresa',
          texto: [
            'Un <strong>caso de uso</strong> (<em>use case</em>) es una tarea concreta en la que Claude ayuda y que una persona con presupuesto puede aprobar. Una buena propuesta cabe en una página y responde a seis preguntas: el problema, quién lo usa, qué datos toca, qué riesgo tiene, cómo se medirá el éxito y cómo se prueba y se revierte.',
            'Pides lo mínimo que resuelve el problema y dejas que TI, Seguridad y protección de datos decidan. Tu papel es proponer, no activar.'
          ]
        },
        {
          tipo: 'desglose',
          titulo: 'La propuesta de caso de uso de una página (ficticia)',
          intro: 'Así quedaría la propuesta de un resumen mensual de bajas. Al unir los trozos sale la propuesta entera.',
          partes: [
            ['Problema: preparar el informe mensual de bajas cuesta dos días y llega tarde al comité.\n', 'Problema', 'Concreto y medible: qué cuesta hoy.'],
            ['Usuarios: dos personas de People Analytics.\n', 'Quién', 'Pocas personas al principio.'],
            ['Datos: tablas agregadas por área, sin nombres; cuenta de empresa.\n', 'Datos', 'El dato mínimo y dónde vive.'],
            ['Riesgo: cifras mal copiadas; se contiene con una verificación contra el sistema original.\n', 'Riesgo', 'El peor caso realista y cómo se contiene.'],
            ['Éxito: pasar de dos días a medio día, con las cifras cuadradas.\n', 'Éxito', 'Un número que se puede medir.'],
            ['Piloto: dos meses; si falla, se vuelve al método actual.', 'Piloto y reversión', 'Una prueba con fin y una salida.']
          ]
        },
        {
          tipo: 'prompt',
          titulo: 'Redactar la propuesta de caso de uso',
          donde: 'chat',
          situacion: 'Quieres proponer un caso de uso a tu responsable y a TI. Describes el problema y las cifras con datos ficticios o agregados, sin personas concretas.',
          piezas: [
            [
              'Actúa como consultor de gobierno de datos que prepara una propuesta de caso de uso para un comité de TI y de protección de datos. Redacta una propuesta de UNA página.',
              'Da el papel, el destinatario y la extensión: quien decide tiene poco tiempo.',
              'Sale un texto largo que cuenta ventajas y no pide nada concreto.'
            ],
            [
              'Caso: [mi tarea]. Hoy: [cuánto cuesta y qué falla]. Quién lo usaría: [personas]. Datos: [tipo y nivel de detalle].',
              'Une problema, personas y datos: el comité decide mejor cuanto más concreto es el uso.',
              'La petición parece «déjanos usar la IA» y se rechaza.'
            ],
            [
              'Estructura: problema, usuarios, datos, riesgo y cómo se contiene, medida de éxito, piloto y reversión. Pide el permiso mínimo.',
              'Las seis preguntas que todo comité se hace.',
              'Faltan el riesgo o la salida y la propuesta no se puede aprobar.'
            ],
            [
              'Escribe «pendiente de confirmar con TI» en todo lo que dependa de una decisión que no te he dado. No inventes cifras, plazos, nombres ni funciones del producto.',
              'Frena la invención y deja visibles los huecos.',
              'Aparecen ahorros y funciones plausibles que nadie ha comprobado.'
            ]
          ],
          descartado: [
            ['«Necesitamos más funciones en Claude»', 'No dice qué problema resuelve, para quién ni con qué riesgo.'],
            ['Pedir todas las funciones para todo el equipo', 'Es lo contrario del permiso mínimo y es lo que más se rechaza.']
          ],
          verifica: [
            'El ahorro de tiempo sale de una medición tuya, no de una estimación de Claude.',
            'Cada afirmación sobre el producto se contrasta con la ayuda oficial.',
            'El riesgo es el peor caso realista, no una frase tranquilizadora.',
            'Tu responsable la revisa antes de que llegue a TI.'
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'auditar',
            p: 'Auditoría · Propuesta de caso de uso a TI. Hay cuatro fallos.',
            lineas: [
              'Asunto: Necesitamos que Claude funcione mejor.',
              'Problema: «va lento y no nos deja hacer cosas».',
              'Propuesta: activar todas las funciones para toda la plantilla.',
              'Datos: ya veremos cuáles se usan.',
              'Éxito: el equipo estará más contento.',
              'Piloto: dos meses con dos personas, con vuelta al método actual si falla.'
            ],
            fallos: [
              [1, 'El problema es vago: TI no sabe qué falló ni cómo reproducirlo.', 'Describir un caso: qué tarea, quién, qué esperaba y qué ocurrió.'],
              [2, 'Pide el máximo de permisos para todos sin justificar necesidad ni riesgo.', 'Pedir lo mínimo: función, grupo y alcance concretos.'],
              [3, 'No dice qué datos se tocan: no se puede evaluar el riesgo.', 'Indicar tipo de datos, finalidad y si hay datos personales.'],
              [4, 'El éxito no se puede medir.', 'Fijar un número: horas ahorradas, errores evitados.']
            ]
          }
        },
        {
          tipo: 'idea',
          titulo: '¿Y con un agente?',
          texto: [
            'Un agente en la empresa trabaja con permisos reales y encadena acciones sin que mires cada paso. Por eso, cuanto más autónomo, más <strong>gobernanza</strong> (<em>governance</em>): reglas escritas sobre quién decide, qué se registra y quién responde. Lo que un chat resuelve con tu ojo, un agente lo necesita por escrito. Primero, registros: saber qué hizo y con qué datos.',
            'Segundo, permisos mínimos, como en los conectores (3.7). Tercero, un responsable con nombre: quien lo lanza responde de lo que hace. Y cuarto, coste: más tokens y más supervisión. Compensa en tareas repetidas y delimitadas; una sola vez, basta el chat.'
          ]
        },
        {
          tipo: 'oficina',
          titulo: 'Un agente en la empresa: quién deja rastro y quién responde',
          encargo: 'Encargo: cada mes, preparar el borrador del informe de bajas con tablas agregadas, para que lo revise una persona',
          jefe: { nombre: 'el agente principal', hace: 'reparte, junta lo que vuelve y deja un registro de lo que ha consultado' },
          equipo: [
            ['Lector de tablas', 'solo lee la carpeta de tablas agregadas; no ve datos individuales'],
            ['Comprobador de cifras', 'cuadra los totales contra el original y señala diferencias'],
            ['Redactor del borrador', 'escribe el texto; no tiene permiso de envío']
          ],
          carpeta: ['informes/', 'registro/'],
          pasos: [
            ['encargo', 'Tú pides el informe y quedas como responsable', 'El agente actúa en tu nombre: si algo sale mal, la pregunta es «quién lo lanzó y con qué permisos».'],
            ['reparte', 'El jefe da a cada uno solo lo que necesita', 'Permisos por rol: ninguno ve más datos de los que su tarea exige.'],
            ['trabajan', 'Lector, comprobador y redactor trabajan por separado', 'Cada subagente consume tokens: más agentes, más coste. Se justifica por lo repetido de la tarea.'],
            ['informes', 'Todo queda en informes/ y en registro/', 'El registro permite auditar después qué se consultó y cuándo; sin él, no hay trazabilidad.'],
            ['entrega', 'Una persona revisa y aprueba el borrador', 'La decisión final y el envío son humanos: quien responde es quien aprueba.']
          ]
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'escenario',
            p: 'RR. HH. · Un equipo quiere un agente que cada semana lea las tablas de ausencias, redacte un resumen y lo envíe al comité sin que nadie lo revise, «para ahorrar tiempo».',
            datos: [
              ['Frecuencia', 'Cada semana'],
              ['Datos', 'Ausencias agregadas por área'],
              ['Acción final', 'Enviar el resumen a seis personas'],
              ['Registro', 'Nadie ha decidido qué se guarda']
            ],
            o: [
              ['Lanzarlo ya: es semanal y los datos son agregados, el riesgo es bajo', false, 'Repetirse no reduce el riesgo, y sin registro ni responsable nadie responde de un error.'],
              ['No usar un agente: para una tarea semanal basta hacerlo a mano siempre', false, 'Una tarea repetida es donde más compensa un agente, con límites.'],
              ['Pilotarlo con permisos mínimos, registro de lo consultado, un responsable con nombre y envío siempre tras la aprobación de una persona', true, 'Autonomía acotada, rastro y decisión humana: la gobernanza crece con la autonomía.']
            ],
            experto: 'Cuanto más actúa un agente, más hay que escribir: permisos mínimos, registro, responsable con nombre y envío con aprobación humana.'
          }
        },
        {
          tipo: 'pregunta',
          pieza: {
            tipo: 'elegir',
            p: 'Un directivo dice: «Si el agente lo hace solo, ya no hace falta que nadie responda». ¿Qué le respondes?',
            o: [
              ['Tiene razón: si es autónomo, responde el sistema', false, 'Un sistema no responde ante nadie: responde la persona o el equipo que lo lanza.'],
              ['Al contrario: cuanto más autónomo, más hay que fijar quién responde, qué puede hacer y qué se registra', true, 'La gobernanza crece con la autonomía: más acciones sin supervisión exigen más reglas escritas.'],
              ['Solo hace falta un responsable si el agente gasta mucho', false, 'El gasto es un riesgo más; quién responde es necesario con cualquier coste.']
            ]
          }
        }
      ]
    }
  ],
  test: [
    {
      tipo: 'elegir',
      p: 'Un compañero dice: «Yo ya uso Claude en casa, en la empresa es lo mismo». ¿Qué cambia de verdad con un plan de organización?',
      o: [
        ['Una persona administra la organización: accesos, funciones activas y límites, con reglas propias', true, 'Es el cambio principal: el despacho propio frente a la planta del edificio.'],
        ['Nada: solo cambia el precio', false, 'Cambia quién gestiona: administración central, inicio de sesión único y reglas de la empresa.'],
        ['Que Claude contesta mejor porque paga la empresa', false, 'La calidad no depende de quién paga; cambia la gestión y las garantías.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Qué plan encaja con cada caso?',
      cajas: ['Individual', 'De organización'],
      items: [
        ['Una analista autónoma que paga ella sola', 0, 'La paga una persona: plan individual.'],
        ['Un departamento que necesita SSO y facturación central', 1, 'Eso es administración de organización.'],
        ['Una empresa que quiere registros de auditoría', 1, 'Los registros de auditoría son de Enterprise.'],
        ['Probar Claude sin pagar', 0, 'Free es individual.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'En una cuenta de Team o Enterprise, ¿qué se dice por defecto sobre entrenar los modelos con el contenido de la organización?',
      o: [
        ['Se usa siempre para mejorar el modelo', false, 'No: por defecto Anthropic no entrena con el contenido de la organización en esos planes.'],
        ['Depende de que cada persona lo active en su perfil', false, 'En los planes de organización no es una elección personal.'],
        ['No se entrena por defecto, y aun así los datos de la empresa solo van a la cuenta de la empresa', true, 'Es la garantía de la plataforma; la regla del máster es no usar cuentas personales con datos de la empresa.']
      ]
    },
    {
      tipo: 'clasificar',
      p: '¿Lo decide el usuario o la organización?',
      cajas: ['El usuario', 'La organización'],
      items: [
        ['Cuánto tiempo se guardan los chats de todos', 1, 'La retención es un ajuste de la organización.'],
        ['Qué subes a una conversación', 0, 'Es tu forma de trabajar.'],
        ['El límite de gasto de cada persona', 1, 'Los fijan los administradores.'],
        ['Empezar una conversación nueva por tarea', 0, 'Es un hábito tuyo.']
      ]
    },
    {
      tipo: 'detectar',
      p: 'En la guía de uso de un equipo, ¿qué línea es el fallo?',
      lineas: [
        'Solo se usan las herramientas aprobadas por la empresa.',
        'Los datos de la empresa solo se tratan en la cuenta corporativa.',
        'Si falta uso, se puede seguir con una cuenta personal.',
        'La guía se revisa cada seis meses por el responsable del equipo.'
      ],
      fallo: 2,
      porque: 'Permite sacar datos de la empresa a una cuenta sin las garantías de la organización.',
      arreglo: 'Pedir más uso a la administración con «Request more usage»; nunca cuenta personal.'
    },
    {
      tipo: 'escenario',
      p: 'RR. HH. · Un analista quiere pegar una exportación con nombres, salarios y evaluaciones «para ver patrones».',
      datos: [
        ['Datos', 'Nombres, salarios y evaluaciones'],
        ['Herramienta', 'Claude Enterprise, aprobada'],
        ['Política', 'Datos individuales solo con aprobación'],
        ['Finalidad', 'Ver patrones por área']
      ],
      o: [
        ['Que lo pegue: la herramienta está aprobada y paga la empresa', false, 'La herramienta aprobada no autoriza cualquier dato.'],
        ['Que no use nunca Claude con datos de RR. HH.', false, 'Con el dato mínimo y la aprobación hay muchos usos válidos.'],
        ['Que agregue por área, quite nombres y salarios que no hacen falta y consulte al DPD si necesita personas concretas', true, 'Finalidad, minimización y consulta antes de pegar.']
      ],
      experto: 'La finalidad pide patrones por área: se agrega, se quita lo que sobra y lo individual solo con aprobación.'
    },
    {
      tipo: 'ordenar',
      p: 'Ordena lo que haces antes de pegar datos de personas en Claude.',
      pasos: [
        ['Decir en una frase para qué los necesito', 'Sin finalidad no hay nada que valorar.'],
        ['Quitar, seudonimizar o agregar lo que sobra', 'Se reduce al mínimo.'],
        ['Mirar qué dice la política de la empresa', 'Lo permitido lo fija la política.'],
        ['Consultar al DPD si quedan personas concretas', 'Sobre personas identificables, decide quien responde.'],
        ['Pegar solo lo necesario en la cuenta de empresa', 'Con todo hecho, entra el dato mínimo en el sitio aprobado.']
      ]
    },
    {
      tipo: 'elegir',
      p: 'Te sale el aviso de límite el martes y tienes un informe el jueves. ¿Qué haces?',
      o: [
        ['Reviso qué gasta más y pido más uso con «Request more usage» explicando el trabajo, el plazo y el riesgo', true, 'Es la vía prevista y deja constancia de la necesidad.'],
        ['Paso a una cuenta personal y sigo', false, 'Los datos de la empresa no salen de su cuenta.'],
        ['Espero al mes siguiente sin avisar a nadie', false, 'Se puede pedir; un administrador puede subir el límite.']
      ]
    },
    {
      tipo: 'auditar',
      p: 'Auditoría · Propuesta de caso de uso. Hay tres fallos.',
      lineas: [
        'Problema: informe de bajas de dos días que llega tarde al comité.',
        'Propuesta: activar todas las funciones para toda la empresa.',
        'Datos: «los que haga falta».',
        'Éxito: que la gente se sienta mejor.',
        'Piloto: dos meses con dos personas y vuelta al método actual si falla.'
      ],
      fallos: [
        [1, 'Pide el máximo para todos sin justificar.', 'Pedir función, grupo y alcance concretos.'],
        [2, 'No dice qué datos se tocarán.', 'Indicar tipo de dato, finalidad y si hay datos personales.'],
        [3, 'El éxito no se puede medir.', 'Fijar un número: horas ahorradas o errores evitados.']
      ]
    },
    {
      tipo: 'mejorar',
      p: 'Mejora este prompt para que Claude redacte una guía de uso responsable.',
      original: 'Hazme una guía de uso de la IA para mi equipo.',
      modelo: 'Actúa como responsable de gobierno de datos. Redacta una guía de uso responsable de Claude de UNA página para el equipo de [mi área]. CONTEXTO: reglas ya decididas: [lo decidido]; pendiente: [lo que falta]. ESTRUCTURA: alcance, datos (sí / con aprobación / nunca), reglas, cuentas, incidencias y revisión. LÍMITES: no inventes reglas ni nombres; lo no decidido va como «pendiente de decidir con el DPD». VERIFICACIÓN: lista al final las afirmaciones que dependen de una decisión que no te he dado.',
      mira: [
        'Un rol y un contexto con lo ya decidido.',
        'Una estructura cerrada y de una página.',
        'Un límite contra la invención y un marcador para lo pendiente.',
        'Una verificación final con los supuestos.'
      ]
    },
    {
      tipo: 'escenario',
      p: 'Finanzas · Un equipo quiere un agente que cada mes concilie gastos y mande un aviso a proveedores sin revisión humana.',
      datos: [
        ['Frecuencia', 'Mensual'],
        ['Acción final', 'Mensajes a proveedores externos'],
        ['Registro', 'No definido'],
        ['Responsable', 'No definido']
      ],
      o: [
        ['Lanzarlo: si falla un mes, se corrige al siguiente', false, 'Un mensaje enviado a terceros no se recoge.'],
        ['Pilotar con permisos mínimos, registro, responsable con nombre y el envío tras la aprobación de una persona', true, 'Autonomía acotada y decisión humana en lo que sale hacia fuera.'],
        ['No usar agentes en finanzas', false, 'Una tarea mensual y delimitada es justo donde compensa, con control.']
      ],
      experto: 'Los envíos a terceros son lo más difícil de deshacer: los controla una persona, con registro y responsable.'
    },
    {
      tipo: 'elegir',
      p: 'Un agente actúa con tus permisos y no deja registro de lo que consulta. ¿Qué problema tienes?',
      o: [
        ['Ninguno: lo importante es el resultado final', false, 'Sin registro no se puede auditar ni explicar qué pasó.'],
        ['No puedes demostrar qué hizo ni con qué datos, y quien lo lanzó responde sin evidencia', true, 'La gobernanza crece con la autonomía: más acciones exigen más rastro.'],
        ['Solo es un problema si gasta muchos tokens', false, 'El coste es otro riesgo; el rastro hace falta con cualquier gasto.']
      ]
    }
  ],
  hazlo: {
    titulo: 'Tu ficha de uso responsable y tu propuesta de caso de uso',
    minutos: 40,
    enunciado: 'Elige un uso real de tu trabajo (por ejemplo, un resumen mensual de bajas o de ausencias). Escribe a mano la ficha de datos del uso (qué datos, finalidad, dónde, cuánto se guarda y cómo se borra) y la propuesta de caso de uso en seis líneas (problema, usuarios, datos, riesgo, éxito, piloto y reversión). Después pega todo en el prompt para que Claude lo revise con la rúbrica, sin sustituir tu criterio ni tu política. No pegues datos reales de personas.',
    prompt: 'Actúa como responsable de protección de datos y de gobierno de IA de una empresa con Claude Enterprise. Evalúa mi ficha de uso y mi propuesta con esta rúbrica y no las reescribas: señala.\n\nRÚBRICA: 1) Finalidad y minimización: ¿se entiende para qué y el dato es el mínimo? 2) Política y DPD: ¿distingue lo decidido de lo pendiente y dice a quién consultar? 3) Decisión humana: ¿una persona decide sobre personas concretas? 4) Propuesta: ¿problema, riesgo, éxito medible, piloto y reversión? 5) Agente: ¿qué registro, qué permisos y quién responde si se automatizara?\n\nFORMATO: una tabla con criterio, nivel (insuficiente, competente o experto), cita literal de mi texto y una mejora concreta. Al final, el mayor riesgo realista de este uso y qué preguntaría al DPD.\nLÍMITES: usa solo lo que te pego; si falta algo, pregúntamelo. No des consejo legal ni inventes reglas de mi empresa.\n\nMI TEXTO: [pega aquí la ficha de datos y la propuesta]',
    donde: 'chat',
    debeSalir: [
      'La ficha de datos: qué datos, finalidad, dónde viven, cuánto se guardan y cómo se borran.',
      'La propuesta en seis líneas con un éxito medible, un piloto y una reversión.',
      'Qué parte depende de una decisión pendiente y a quién se consulta.',
      'La evaluación de Claude con mejoras y el mayor riesgo realista, más tu respuesta a cada mejora.'
    ],
    rubrica: [
      [
        'Finalidad y minimización',
        'Pide todos los datos «por si acaso».',
        'Explica el para qué y reduce el dato al mínimo.',
        'Y compara dos versiones del dato (individual y agregado) y elige con motivo.'
      ],
      [
        'Política y DPD',
        'Da por bueno todo lo que Claude propone.',
        'Separa lo decidido de lo pendiente y nombra a quién consultar.',
        'Y deja un registro con fecha de cada respuesta de TI y del DPD.'
      ],
      [
        'Decisión humana',
        'Deja la decisión en la salida del modelo.',
        'Una persona verifica y decide.',
        'Y define qué comprueba y qué hace si no coincide con el sistema original.'
      ],
      [
        'Propuesta',
        'Pide «más funciones».',
        'Problema, riesgo y piloto concretos.',
        'Y éxito medible, permiso mínimo y forma de volver atrás.'
      ],
      [
        'Visión de agente',
        'No considera la automatización.',
        'Nombra registro, permisos y responsable.',
        'Y explica qué cambiaría en la gobernanza si fuera más autónomo.'
      ]
    ]
  },
  profundizar: [
    {
      titulo: 'Claude Help Center · Roles and permissions',
      url: 'https://support.claude.com/en/articles/9267276-roles-and-permissions',
      oficial: true,
      minutos: 8,
      busca: 'Qué puede hacer cada rol y cuáles están solo en Enterprise; compáralo con las personas de tu empresa.'
    },
    {
      titulo: 'Claude Help Center · What is the Enterprise plan?',
      url: 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan',
      oficial: true,
      minutos: 10,
      busca: 'La lista de controles de Enterprise: registros de auditoría, retención, conectores y límites de gasto.'
    },
    {
      titulo: 'Claude Help Center · Claude Enterprise consumption guide',
      url: 'https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide',
      oficial: true,
      minutos: 12,
      busca: 'Cómo se mide el consumo, quién fija los límites y qué hace el botón de pedir más uso.'
    },
    {
      titulo: 'Claude Help Center · Configure custom data retention controls for Enterprise plans',
      url: 'https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans',
      oficial: true,
      minutos: 8,
      busca: 'Qué cubre la retención a medida, su mínimo y quién puede configurarla.'
    },
    {
      titulo: 'Claude Help Center · Usage limit best practices',
      url: 'https://support.claude.com/en/articles/9797557-usage-limit-best-practices',
      oficial: true,
      minutos: 8,
      busca: 'Los hábitos para gastar menos sin perder trabajo, que aplicarás al pedir más uso.'
    },
    {
      titulo: 'Claude · Planes y precios',
      url: 'https://claude.com/pricing',
      oficial: true,
      minutos: 5,
      busca: 'Qué incluye cada plan hoy. Los precios cambian: anota siempre la fecha de consulta.'
    },
    {
      titulo: 'How data retention works when using Claude (Claude, oficial, en inglés)',
      youtube: 'PQGxYvkMobQ',
      oficial: true,
      minutos: 3,
      busca: 'Por qué se guardan durante un tiempo las conversaciones para vigilar la seguridad, quién puede leerlas y qué cambia en Enterprise. Está en inglés. Contrasta cada plazo con la ayuda oficial del día antes de citarlo; el vídeo de la lección explica a dónde van tus datos.'
    }
  ],
  glosario: [
    ['Plan', 'Tipo de contrato de Claude: Free, Pro y Max (individuales), Team y Enterprise (de organización).'],
    ['Organización (organization)', 'El conjunto de personas de una empresa dentro de Claude, con administración central.'],
    ['Administración central', 'Persona o equipo que configura la organización desde un panel: accesos, funciones y límites.'],
    ['SSO (inicio de sesión único)', 'Entrar con la cuenta corporativa en vez de una contraseña propia.'],
    ['Registros de auditoría (audit logs)', 'Historial de quién hizo qué y cuándo en la organización, sin el contenido de los chats.'],
    ['Entrenar (to train)', 'Ajustar un modelo con muchos textos para que mejore.'],
    ['Retención (retention)', 'Tiempo que se conservan los datos antes de borrarse.'],
    ['Finalidad (purpose)', 'Para qué necesitas un dato; sin finalidad clara no se pega.'],
    ['Minimización (data minimisation)', 'Usar solo los datos imprescindibles: quitar, seudonimizar o agregar el resto.'],
    ['Seudonimizar', 'Cambiar nombres por códigos para no identificar directamente a las personas.'],
    ['Base legal (legal basis)', 'La razón reconocida que permite tratar datos de personas; la fija tu empresa con su DPD.'],
    ['DPD (delegado de protección de datos)', 'Persona que vigila el tratamiento de datos personales en la empresa y a quien se consulta ante la duda.'],
    ['Consumo compartido', 'Forma en que Enterprise mide el uso: de toda la organización, con límites por grupo y persona.'],
    ['Caso de uso (use case)', 'Tarea concreta en la que Claude ayuda y que alguien con presupuesto puede aprobar.']
  ],
  repaso: [
    ['¿Qué cambia entre un plan individual y uno de organización?', 'Quién gestiona: administración central, inicio de sesión único y reglas de la empresa; Enterprise suma registros de auditoría, retención a medida y roles propios.'],
    ['¿Entrena Anthropic con el contenido de Team y Enterprise?', 'Por defecto no. Aun así, los datos de la empresa solo van a la cuenta de la empresa.'],
    ['¿Qué es la retención y quién la fija?', 'El tiempo que se guardan los datos; en Enterprise la configura un propietario, con un mínimo de 30 días.'],
    ['¿Qué dos preguntas haces antes de pegar datos de personas?', 'Para qué los necesito (finalidad) y cuál es lo mínimo (minimización).'],
    ['¿Quién decide sobre una persona concreta?', 'Una persona, con datos verificados; Claude propone, no decide.'],
    ['¿Qué haces si llegas al límite de uso?', 'Revisas qué gasta más y pides más uso con motivo, plazo y riesgo; nunca cuenta personal.'],
    ['¿Qué lleva una propuesta de caso de uso?', 'Problema, usuarios, datos, riesgo, éxito medible y piloto con reversión.'],
    ['¿Por qué la gobernanza crece con la autonomía?', 'Porque un agente actúa sin que mires cada paso: necesita registros, permisos mínimos, responsable con nombre y envío con aprobación.']
  ],
  fuentes: [
    ['Claude · Planes y precios', 'https://claude.com/pricing'],
    ['Claude Help Center · Roles and permissions', 'https://support.claude.com/en/articles/9267276-roles-and-permissions'],
    ['Claude Help Center · What is the Enterprise plan?', 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan'],
    ['Claude Help Center · Claude Enterprise consumption guide', 'https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide'],
    ['Claude Help Center · Custom data retention controls for Enterprise plans', 'https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans'],
    ['Claude Help Center · Usage limit best practices', 'https://support.claude.com/en/articles/9797557-usage-limit-best-practices']
  ]
};
