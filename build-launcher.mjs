import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const buildDir = join(tmpdir(), 'tabla-periodica-build');
const assetsDir = join(buildDir, 'assets');
const scripts = readdirSync(assetsDir).filter(file => file.endsWith('.js'));
if (scripts.length !== 1) {
  throw new Error(`Se esperaba un paquete JavaScript; se encontraron ${scripts.length}.`);
}

const builtHtml = readFileSync(join(buildDir, 'dev.html'), 'utf8');
const js = readFileSync(join(assetsDir, scripts[0]), 'utf8')
  .replace(/<\/script/gi, '<\\/script');
const sourceGuide = `<!--
  ELEMENTO — TABLA PERIÓDICA INTERACTIVA

  Este archivo contiene la versión autónoma de la página: puedes abrirlo
  directamente en un navegador o revisar su código aquí en Visual Studio Code.

  Para editar la plataforma, consulta estos archivos originales:
  - App.jsx y ElementModal.jsx: pantallas y modelo atómico
  - ElementCard.jsx y SearchBar.jsx: fichas y buscador
  - global.css: colores, diseño y adaptación a pantallas
  - elements.js y archivos JSON: datos y textos educativos

  El JavaScript compilado aparece al final del archivo. Para regenerarlo
  después de editar el proyecto, ejecuta: npm run build
-->
`;
const html = (sourceGuide + builtHtml)
  .replace(/<script[^>]+\.js[^>]*><\/script>/g, '')
  .replace('</body>', `
    <!-- Código JavaScript de la aplicación, compilado para abrirse sin servidor. -->
    <script>
${js}
    </script>
  </body>`);

if (html.includes('src="/src/main.jsx"') || html.includes('/assets/')) {
  throw new Error('El index.html autónomo no debe depender de rutas del servidor.');
}
writeFileSync('index.html', html, 'utf8');
console.log('index.html autónomo creado: se puede abrir con doble clic.');
