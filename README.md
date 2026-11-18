# Academia de IA

Máster práctico de **Arquitectura de IA aplicada a People Analytics**: aprender haciendo, lección a lección, mientras se construye un proyecto real, el **Copiloto de People Analytics**.

Web estática (HTML + JavaScript + Tailwind por CDN). Sin instalaciones ni compilación.

## Abrirla

- **En tu ordenador:** abre `index.html` con doble clic.
- **Si algo no carga bien:** desde la carpeta del proyecto, ejecuta `python -m http.server 8765` y abre `http://localhost:8765`.

## Usarla en otro ordenador

La primera vez, descarga el proyecto:

```bash
git clone https://github.com/alvarobogajo4/academia-de-ia.git
cd academia-de-ia
```

A partir de ahí, cada vez que te sientes a trabajar:

```bash
git pull      # trae los cambios hechos desde el otro ordenador o por otra persona
# … trabajas …
git add -A
git commit -m "Qué has cambiado y por qué"
git push      # sube tus cambios
```

### Que tu progreso viaje entre ordenadores

El progreso (lecciones completadas y pasos marcados) se guarda en **`progreso.json`**, dentro del repositorio, y viaja con git como todo lo demás. Funciona en **Chrome y Edge**.

1. **Primer ordenador:** en la web, *Mi progreso → Crear progreso.json* y guárdalo en la raíz del proyecto (junto a `index.html`). Después, `git add -A`, `git commit` y `git push`.
2. **Otro ordenador:** `git pull`, y en la web *Mi progreso → Abrir progreso.json*.
3. **A partir de ahí es automático:** cada cosa que completas se escribe en el archivo, y al abrir la web gana la versión más reciente. En una sesión nueva del navegador puede pedirte un clic para confirmar el permiso (lo verás en el menú lateral).

Tu rutina: **`git pull` al empezar; `git add -A`, `git commit` y `git push` al terminar.** Si usas otro navegador: *Mi progreso → Exportar / Importar*.

## Colaborar (compañeros de equipo)

1. **Antes de empezar, `git pull`.** Siempre.
2. **Cambios pequeños, en una rama propia:** `git switch -c mejora-leccion-tokens`, y al terminar abre un *pull request* en GitHub para revisarlo antes de unirlo a `main`.
3. **Mensajes de commit que expliquen el porqué**, no solo el qué.
4. **Nunca datos reales.** Ni de empleados ni de la empresa: la academia trabaja solo con datos ficticios. Tampoco claves de API ni contraseñas (`.env` está excluido de git).

## Trabajar con Claude Code

El proyecto está preparado para Claude Code:

- **`CLAUDE.md`**: las reglas del proyecto (formato de lección, diseño, convenciones). Claude lo lee al empezar cada sesión.
- **`/nuevo-modulo <pilar>/<leccion>`**: crea una lección completa siguiendo el formato del máster.
- **Hook `verificar-js`**: comprueba la sintaxis de cada archivo `.js` que se edita. Necesita **Node.js** instalado.
- **Permisos** en `.claude/settings.json`: lo rutinario sin preguntar; los commits y los cambios en las propias barreras, con pregunta; `rm -rf`, `git push --force` y leer `.env`, prohibidos.

## Estructura

```
index.html            → la carcasa: menú y orden de carga
js/datos/             → temario, tecnologías, proyectos, chuleta, bitácora, modelos y precios
js/piezas.js          → piezas de lección (dónde va esto, construimos juntos, repaso…)
js/app.js             → progreso, menú, portada, pilares y lecciones
modulos/<nn>-<pilar>/ → una lección por archivo
docs/                 → fuentes oficiales y plan del máster
```

La historia completa de cómo se ha construido está en la sección **Bitácora** de la web.
