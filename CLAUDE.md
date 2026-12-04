# CLAUDE.md

Este archivo proporciona instrucciones y pautas a Claude Code (claude.ai/code) para trabajar con el código de este repositorio.

## Descripción general

Portafolio personal de QA de Juan Cruz Enzetti: un sitio estático desarrollado exclusivamente con HTML, CSS y JavaScript puro (Vanilla JS). No utiliza frameworks, dependencias, procesos de compilación, tests ni herramientas de linting.

Está desplegado en Vercel como sitio estático (Framework Preset: "Other", con los campos de compilación y salida vacíos). Cada vez que se realiza un push a `main`, Vercel vuelve a desplegar automáticamente el sitio en [https://juan-enzetti-portfolio.vercel.app](https://juan-enzetti-portfolio.vercel.app).

El README, los comentarios del código, los mensajes de commit y el contenido del sitio están escritos en español rioplatense.

Los mensajes de commit utilizan prefijos convencionales en español, por ejemplo: `feat: …`, `fix: …`, `content: …`, `docs: …`.

## Ejecución local

```bash
python -m http.server 5500   # → http://localhost:5500
```

Esta es también la configuración `portfolio` definida en `.claude/launch.json` (utilizarla con las herramientas de previsualización).
También es posible abrir `index.html` directamente desde el navegador.
Los navegadores suelen almacenar los archivos en caché de manera agresiva. Después de realizar cambios, forzar una recarga con `Ctrl + F5`.

## Arquitectura

Tres archivos principales contienen toda la implementación y se cargan en el siguiente orden desde `index.html`:
- **`index.html`** — Contiene únicamente la estructura base: controles del encabezado (`#lang-toggle`, `#theme-toggle`, `#menu-toggle`), una lista de navegación vacía (`#nav-list`), una etiqueta `<section>` vacía por cada sección de la página y el `#footer`.
Dentro de `<head>` hay un script que aplica el tema guardado o el configurado por el sistema operativo a través de `<html data-theme>` antes del primer renderizado. Esto evita que se produzca un parpadeo de colores al cargar la página. Mantener este script dentro del HTML y antes de la hoja de estilos.
- **`js/content.js`** — Contiene todos los datos del sitio. `PROFILE` almacena la información de contacto y la ruta al CV. `CONTENT.es` y `CONTENT.en` contienen todos los textos, con una **estructura idéntica** en ambos idiomas (`meta`, `ui`, `nav`, `hero`, `about`, `skills`, `experience`, `projects`, `agents`, `education`, `contact`, `footer`).
Cualquier modificación del contenido debe realizarse tanto en `es` como en `en`.
- **`js/main.js`** — Contiene una IIFE que renderiza cada sección dentro de su contenedor vacío mediante funciones `renderX()`. Estas funciones utilizan template strings y un mapa de iconos SVG con estilo Lucide integrado (`ICON_PATHS` + `icon(name)`).
Cuando se necesiten nuevos iconos, agregarlos a ese mapa en lugar de incorporar una biblioteca externa de iconos.
El cambio de idioma (`applyLanguage`) vuelve a renderizar **todas** las secciones desde cero. Después, ejecuta nuevamente `bindDynamic()` (registra los event listeners de los elementos que se vuelven a renderizar, como los botones para copiar y los enlaces de navegación) y el `IntersectionObserver` de `observeSections()` (resaltado del elemento activo en la navegación).

Por lo tanto:
- Los event listeners de los elementos renderizados deben registrarse en `bindDynamic()`, no en `init()`. La función `init()` debe utilizarse únicamente para los controles estáticos del encabezado.
- Los textos estáticos (que no se renderizan dinámicamente) dentro de `index.html` pueden traducirse mediante `data-i18n="path.to.key"`. La traducción se resuelve utilizando la ruta correspondiente dentro de `CONTENT[lang]`.
- Los elementos de navegación definidos en `CONTENT[lang].nav` hacen referencia a los `id` de las secciones en `index.html` (`sobre-mi`, `skills`, `experiencia`, `proyectos`, `formacion`, `agentes`, `contacto`). Mantenerlos sincronizados al agregar o renombrar secciones.

**Preferencias de idioma y tema:**
- Idioma: valor guardado en `localStorage` → idioma del navegador → español.
- Tema: valor guardado → preferencia del sistema operativo (`prefers-color-scheme`) → oscuro.

## Estilos
`css/styles.css` se basa en variables de color definidas como tokens dentro de `:root` (tema oscuro predeterminado), que se sobrescriben en `[data-theme="light"]`.
Utilizar los tokens existentes en lugar de establecer colores directamente:
- `--bg`: fondo.
- `--surface`: superficie.
- `--border`: bordes.
- `--text`: texto principal.
- `--text-muted`: texto secundario.
- `--accent`: verde de acento.
- `--blue`: azul.

**Convenciones de diseño:**
- El verde se utiliza como color de acento para certificaciones y estados de «test aprobado».
- El azul se utiliza para títulos y formación académica.
- Las tarjetas comienzan con un borde neutro y se iluminan al pasar el cursor o recibir el foco.
- Las animaciones deben respetar la preferencia `prefers-reduced-motion`.
- El sitio está verificado en resoluciones de 375 px, 768 px y 1280 px, sin desplazamiento horizontal.
- Diseño limpio y responsive; cualquier pantalla nueva debe verse bien en el móvil. 
- Código simple, nombres descriptivos y comentarios solo donde aporten. 

## Forma de trabajar 
- Haz solo lo que se pide: no añadas funcionalidades por tu cuenta.
- Cambios pequeños y enfocados; no reescribas lo que ya funciona.
- Al terminar, resume qué has cambiado y cualquier decisión que deba revisar. 

## Límites
- ✅ Siempre: actualizar `MEMORY.md` al terminar cada tarea. 
- ⚠️ Pregunta antes: crear archivos nuevos, cambiar el formato de los datos guardados.
- 🚫 Nunca: añadir dependencias, frameworks o un paso de build. 

## Seguridad (agentes de IA)
`api/agent.js` es una función serverless de Vercel que consulta proveedores de IA gratuitos (Gemini → Groq → OpenRouter). Con `python -m http.server` no se ejecuta; para probarla en local usar `npx vercel dev`.
- Las API keys viven **solo** en las variables de entorno de Vercel: nunca en el frontend, en el repo ni en los logs.
- No crear `.env` en el repo, o agregarlo a `.gitignore`. GitHub además detecta keys de Google y avisa.
- Si hay un error, el navegador recibe solo un mensaje genérico: nunca la key, el detalle del error ni la respuesta cruda del proveedor.
- La respuesta de la IA no es confiable: mostrarla con `textContent` o escapada, nunca con `innerHTML` directo.
- Los `id` de `agents.items` en `js/content.js` deben coincidir con las claves de `AGENTS` en `api/agent.js`.

## Modificaciones frecuentes
- **Agregar un proyecto:** incorporar un objeto en `projects.repos` tanto en español como en inglés. Admite enlaces `repo` y `demo`.
- **Modificar enlaces de contacto o la ruta del CV:** editar `PROFILE` en `js/content.js`.
- **Actualizar el CV:** reemplazar `assets/CV_Juan_Cruz_Enzetti_QA.pdf`, conservando exactamente el mismo nombre de archivo.