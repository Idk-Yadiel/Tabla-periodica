# Elemento — tabla periódica interactiva

## Abrir la página

Haz doble clic en `index.html`. Es una página completa en un solo archivo y no requiere un servidor.

## Revisar y editar el código

Los archivos fuente del proyecto están directamente en esta carpeta:

- `index.html`: página autónoma para abrir en el navegador.
- `App.jsx`, `ElementModal.jsx`, `ElementCard.jsx` y `SearchBar.jsx`: código de las pantallas y componentes.
- `main.jsx` y `global.css`: inicio de la aplicación y estilos.
- `elements.js`, `periodic-data.json` y `summaries-es.json`: datos y textos educativos.
- `dev.html`, `vite.config.js`, `package.json` y `package-lock.json`: configuración para desarrollo.
- `build-launcher.mjs`: crea el `index.html` autónomo después de hacer cambios.

`node_modules` contiene las dependencias que Vite necesita para reconstruir la página.

Abre cualquiera de estos archivos directamente en Visual Studio Code.

## Actualizar `index.html` después de editar

Si las dependencias ya están instaladas, ejecuta `npm run build`. La compilación temporal se guarda fuera de esta carpeta para que no aparezcan subcarpetas aquí.
