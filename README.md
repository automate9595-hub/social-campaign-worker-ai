# Social Campaign Worker AI

Panel web (Cloudflare Worker + D1) para cargar grupos de Facebook, campañas (texto + fotos) y programar publicaciones, más una **extensión de Chrome** (el worker) que ejecuta esas publicaciones con tu propia sesión de Facebook.

```
Panel (Cloudflare)  ──cola de tareas──▶  Extensión de Chrome  ──tu sesión──▶  Grupos de Facebook
```

## Panel (Cloudflare)
- `src/index.js`: API + servidor del panel. `src/panel.js`: la interfaz (HTML/CSS/JS puro, sin librerías).
- Se despliega con GitHub Actions (`deploy-worker.yml`) al hacer push a `main`.
- Secretos en Cloudflare: `SOCIAL_ADMIN_TOKEN` (tu clave de administrador) y `GEMINI_API_KEY`.
- El panel entra solo: la clave sale del secreto `SOCIAL_ADMIN_TOKEN` y no se escribe en ningún archivo del repo.
- Las tablas de D1 se crean/actualizan solas. Las fotos se reducen en el navegador y se guardan en D1.

## Los dos archivos .bat
Funciona en Windows 7/8/10/11 con Chrome. No hace falta Node.js nuevo para el worker.

### 2-Subir-a-GitHub.bat — reemplaza todo el repositorio y publica el panel
Necesita Node.js (sirve cualquier versión, incluso muy vieja).
1. Una sola vez: en GitHub creá una **OAuth App** (https://github.com/settings/developers → New OAuth App), tildá **Enable Device Flow** y copiá el **Client ID**.
2. Abrí el `.bat`. Pide `usuario/repositorio` (el Client ID solo si no encuentra uno guardado).
3. Si no hay una sesión guardada, muestra un **código** (`XXXX-XXXX`) y abre https://github.com/login/device: ingresalo y autorizá.
4. Sube todos los archivos reemplazando el contenido del repo (el historial anterior queda en GitHub). Al subir a `main`, GitHub Actions publica el Worker en Cloudflare y el `.bat` avisa cuando terminó. Recargá el panel con Ctrl+F5.

### 1-Instalar-Worker-en-Chrome.bat — el worker que publica en Facebook
Es una extensión de Chrome (carpeta `extension/`) que usa tu sesión de Facebook ya iniciada.
1. Abrí el `.bat`: abre la carpeta `extension` y `chrome://extensions`.
2. Activá "Modo de desarrollador" → "Cargar descomprimida" → elegí la carpeta `extension`.
3. En la extensión, pegá la URL del panel y la clave de administrador → Guardar.
4. Dejá Chrome abierto. Cada minuto busca tareas listas y las publica en una ventana aparte, que se cierra sola.
5. "Modo prueba" arma la publicación de la próxima tarea sin publicarla: usalo primero.

## Cómo trabaja
- Entra al grupo, abre "Escribe algo…", pega el texto, adjunta las fotos y publica.
- Pausa de 90–240 s entre grupos y tope de 15 publicaciones por día (`minDelaySec`, `maxDelaySec`, `maxPerDay` en `extension/background.js`).
- Si Facebook pide verificación o CAPTCHA, se frena 15 minutos y espera a que lo resuelvas vos; no intenta saltearlo.
- Los errores aparecen en *Actividad* del panel y en el registro de la extensión.

## Publicación en cadena, contador y pausa
- **Pausa entre publicaciones = la que pongas en el panel.** Con 0 minutos, apenas se cierra una publicación sigue enseguida con la próxima (la extensión ya no agrega pausas propias). Con pausa, espera justo ese tiempo.
- Un grupo con error no frena a los demás. Se frena 15 min solo si Facebook pide verificación, y 5 min si fallan 3 seguidas.
- **Contador y pausa arriba a la derecha** del panel, en todas las pestañas. ⏸ pausa todo (termina la publicación en curso y no sigue), ▶ reanuda. El 🔊 prueba y activa el sonido.
- Al publicar bien suena un aviso y aparece el cartel «Se publicó bien en…». Si falla, otro sonido y cartel rojo.
- El icono de la extensión en Chrome muestra la cuenta regresiva chiquita (45s, 3m) o «II» si está en pausa, y se ve en cualquier pestaña.

## Cuentas
- Una sola vez, el perfil principal queda como `admin` y se crean `admin2` a `admin5`, todas con la clave `12345` (cada una con sus propios datos). Después se puede cambiar la clave desde Cuenta y no se vuelve a pisar.

## Grupos: capturador, copias y exportar/importar
- El capturador guarda cada grupo primero en la extensión y manda todos los pendientes al panel en **un solo pedido**. Si falla, quedan como "pendientes" y se reintentan solos (o con **Guardar pendientes ahora**). Reactivar el capturador **no** vacía lo ya capturado.
- **Capturar todos mis grupos (automático)**: abre Facebook en una pestaña nueva, busca «Grupos a los que te has unido» y **toca cada grupo, de arriba hacia abajo**: entra, anota nombre y enlace y sigue con el siguiente. Al llegar al final de lo visible baja un poco (y toca «Ver más») hasta que no aparecen más. Tarda unos 4 segundos por grupo. Si la página se recarga en medio, retoma sin repetir. Si no encuentra la sección, lo avisa en vez de capturar a ciegas.
- **Exportar capturados** baja lo capturado a un archivo, aunque todavía no esté guardado en el panel.
- En *Grupos*: **Exportar (.json / .txt)** e **Importar archivo** (.json, .txt o .csv; no duplica los que ya están). El .txt usa el formato `Nombre | enlace`.
- **Eliminar todos los grupos** pide escribir `ELIMINAR`, baja un archivo de respaldo y guarda además una copia en el servidor. Si la lista queda vacía, la pestaña ofrece **Restaurar** (copia del servidor o de este navegador, que se actualiza sola).

## Aviso
Facebook no ofrece una API oficial para publicar en grupos y sus condiciones restringen la automatización: publicar en muchos grupos seguido puede generar bloqueos de la cuenta. Usá pausas largas, pocos grupos por día y solo grupos que permitan publicidad.
