/**
 * Kurs rasmlari: 3D sahna (three.js) → public/images/course/*.webp
 *
 *   cd scripts/art && npm install && npm start
 *   Chrome'da http://127.0.0.1:3055 ni oching: hamma rasm qayta chizilib, papkaga saqlanadi.
 *   Faqat bitta hafta rasmlari: http://127.0.0.1:3055/?week=5
 *
 * Yangi rasm: week-N.js ga (umumiysi scenes.js ga) qo'shing, so'zga content/russian/pictures.ts da bog'lang.
 */
import { build } from 'esbuild';
import { createServer } from 'node:http';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.env.PORT ?? 3055);
const here = (path) => fileURLToPath(new URL(path, import.meta.url));

createServer(async (request, response) => {
  const name = request.url.match(/^\/([a-z0-9-]+)\.webp$/)?.[1];

  if (request.method === 'POST' && name) {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    await writeFile(here(`../../public/images/course/${name}.webp`), Buffer.concat(chunks));
    response.end();
  } else if (request.url === '/main.js') {
    const { outputFiles } = await build({
      entryPoints: [here('main.js')],
      bundle: true,
      write: false,
      format: 'esm',
    });
    response.setHeader('content-type', 'text/javascript; charset=utf-8');
    response.end(outputFiles[0].text);
  } else {
    response.setHeader('content-type', 'text/html; charset=utf-8');
    response.end(
      '<!doctype html><link rel="icon" href="data:,"><body><script type="module" src="/main.js"></script>'
    );
  }
}).listen(PORT, '127.0.0.1', () => console.log(`http://127.0.0.1:${PORT}`));
