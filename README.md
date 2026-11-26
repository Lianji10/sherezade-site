# sherezade.

Web estática (HTML + CSS + JS, sin dependencias ni build).

## Subir a GitHub Pages
1. Crea un repositorio nuevo en GitHub y sube **todo el contenido de esta carpeta** (no la carpeta en sí).
2. En el repo: **Settings → Pages → Build and deployment → Deploy from a branch** → rama `main`, carpeta `/ (root)` → Save.
3. En 1–2 minutos estará en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/`.

## Añadir canciones
- Pon los mp3 en `assets/audio/` y los pdf de tablaturas en `assets/tabs/` (nombres sin espacios ni acentos).
- Edita `config.js` y ajusta las rutas. No hace falta tocar nada más.
- Usa mp3 de ~128–192 kbps para que carguen rápido. GitHub limita cada archivo a 100 MB y el repo conviene mantenerlo por debajo de 1 GB.

## Portada
Sube una imagen cuadrada (unos 400×400 px, jpg o webp, de menos de 100 KB) a `assets/covers/` y ponla en `config.js` en `COVER`. Si una canción tiene otra portada, añade `cover: "assets/covers/nombre.jpg"` a esa canción. Si el archivo no existe, la portada simplemente no se muestra.

## Cambiar enlaces
Todo (PayPal, video de YouTube, redes) está en `config.js`.

## Dominio propio (opcional)
Settings → Pages → Custom domain.
