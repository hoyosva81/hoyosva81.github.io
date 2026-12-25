# Portafolio profesional

Sitio estático (HTML, CSS y JS, sin build) publicado con GitHub Pages.

- `index.html`: versión en español · `en/index.html`: versión en inglés
- `proyectos.json`: lista de trabajos (la leen las dos versiones)
- `assets/`: estilos, script e imágenes (el CV no se publica)

## Ver el sitio en local

```
node scripts/servir.mjs
```
Abre http://127.0.0.1:8080/. Si abres el `index.html` con doble clic, no se cargan los proyectos porque el navegador bloquea la lectura de `proyectos.json`.

## Añadir un proyecto

Agrega un objeto en `proyectos.json`:

| Campo | Qué va |
|---|---|
| `id` | identificador corto, sin espacios |
| `anio` | año |
| `temas` | uno o más de `3d`, `tableros`, `apps`, `analisis`, `territorio` (son los filtros) |
| `titulo.es` / `titulo.en` | título en cada idioma |
| `descripcion.es` / `descripcion.en` | una o dos frases |
| `herramientas` | etiquetas de la tarjeta: una lista, o `{ "es": [...], "en": [...] }` si cambian con el idioma |
| `enlace` | URL pública, o `null` si el trabajo es de uso interno |
| `imagen` | ruta como `assets/img/mi-proyecto.jpg` (proporción 16:10, unos 960 px de ancho), o `null` si no hay |
| `alt.es` / `alt.en` | qué se ve en la imagen, para lectores de pantalla |
| `destacado` | `true` en el trabajo que ocupa todo el ancho (uno solo; su imagen va en proporción 2:1) |

Las tarjetas salen en el mismo orden del archivo.

## Pendiente de completar

Falta el perfil de LinkedIn: reemplaza `TU-PERFIL` en los dos HTML.

- CV: **no se publica**. Los botones piden la hoja de vida por correo; `.gitignore` bloquea cualquier PDF y la carpeta `assets/cv/`.
- Foto: `assets/img/foto.jpg` (cuadrada, 480 px). Para cambiarla, reemplaza el archivo.
- Imagen para compartir en redes: `assets/img/portada-og.jpg` (1200×630), ya incluida.

## Publicar

1. En github.com crea un repositorio **público** llamado `hoyosva81.github.io` (vacío, sin README).
2. Desde esta carpeta:
   ```
   git remote add origin https://github.com/hoyosva81/hoyosva81.github.io.git
   git push -u origin main
   ```
3. En el repositorio: Settings → Pages → Source «Deploy from a branch», rama `main`, carpeta `/ (root)`.
4. En uno o dos minutos el sitio queda en `https://hoyosva81.github.io`.
