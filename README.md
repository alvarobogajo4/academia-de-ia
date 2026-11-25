# Academia de IA

Máster práctico de **Arquitectura de IA aplicada a People Analytics**: aprender haciendo, lección a lección, mientras se construye un proyecto real, el **Copiloto de People Analytics**.

Web estática (HTML + JavaScript + Tailwind por CDN). Sin instalaciones ni compilación.

## Abrirla

- **En tu ordenador:** abre `index.html` con doble clic.
- **Si algo no carga bien:** desde la carpeta del proyecto, ejecuta `python -m http.server 8765` y abre `http://localhost:8765`.

## Abrirla en cualquier dispositivo (recomendado)

La academia está publicada como **página privada en claude.ai** (solo la ve tu cuenta). Ábrela desde el enlace guardado o desde la galería de artifacts de claude.ai, en el ordenador, la tablet o el móvil. El progreso se guarda **en tu cuenta de Claude**: lo ves igual en todos los dispositivos, sin git ni `.bat`.

- Primera vez: si tenías progreso en `progreso.json`, impórtalo en *Mi progreso → Traer el progreso de progreso.json*. Se une con el que haya, sin borrar nada.
- Las fichas en PDF se descargan desde la versión local (desde claude.ai no se puede imprimir).
- Para actualizar la versión publicada tras cambiar el repositorio: `python herramientas/publicar_artifact.py` y pide a Claude Code “publica la academia” (mismo enlace).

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

### Si `git pull` o `git push` no pueden conectar (portátil de empresa)

En equipos con control de aplicaciones, Windows puede bloquear el `sh.exe` de Git. Git no puede usar entonces el gestor de credenciales y falla al conectar con GitHub (`cannot spawn … sh.exe`). Los `.bat` tampoco funcionarán. La solución sin saltarse ninguna política es autenticarse con un **token**:

1. En GitHub: *Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token (classic)*. Marca **solo `repo`**, ponle caducidad (90 días) y **guarda el token** (`ghp_…`) en un sitio seguro: GitHub solo lo muestra una vez.
2. En la terminal, en lugar de `git pull` / `git push`:

```powershell
& '.\herramientas\git-con-token.ps1'               # git pull
& '.\herramientas\git-con-token.ps1' -Accion push  # git push
```

Pega el token cuando lo pida (verás asteriscos). No se guarda en ningún sitio. Lo ideal a largo plazo es pedir a IT que permita los componentes de Git for Windows.

### Que tu progreso viaje entre ordenadores

El progreso (lecciones completadas y pasos marcados) se guarda en **`progreso.json`**, dentro del repositorio. Funciona en **Chrome y Edge**.

**Una vez en cada ordenador:** abre la web y conecta el archivo en *Mi progreso → Crear progreso.json* (el primero) o *Abrir progreso.json* (el otro), guardándolo en la raíz del proyecto, junto a `index.html`. Mientras no esté conectado, la web muestra un aviso arriba: lo que hagas solo quedaría en ese navegador.

**Cada día, sin escribir comandos:**

- **`Abrir academia.bat`** (doble clic): trae el progreso del otro ordenador y abre la web.
- **`Guardar progreso.bat`** (doble clic, al terminar): sube tu progreso a GitHub.

Si estudiaste en los dos ordenadores sin guardar entre medias, el script junta el progreso de ambos: ninguna lección completada se pierde. Solo toca `progreso.json`; el resto de cambios se hacen con git como siempre. Puedes crear un acceso directo de los dos `.bat` en el escritorio.

Si usas otro navegador: *Mi progreso → Exportar / Importar*.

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
herramientas/         → sincronizar.bat (lo usan Abrir academia y Guardar progreso) y git-con-token.ps1 (pull/push con token)
modulos/<nn>-<pilar>/ → una lección por archivo
docs/                 → fuentes oficiales y plan del máster
```

La historia completa de cómo se ha construido está en la sección **Bitácora** de la web.
