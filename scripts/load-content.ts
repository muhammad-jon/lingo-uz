import path from 'path';
import postgres from 'postgres';
import { existsSync } from 'fs';
import { readdir } from 'fs/promises';
import { pathToFileURL } from 'url';
import { drizzle } from 'drizzle-orm/postgres-js';

import { loadCourse } from '../src/server/content/load';

// ----------------------------------------------------------------------

/** Kontentda yozilgan, lekin public/ da yo'q ovoz va rasm fayllari */
function missingFiles(course: unknown) {
  const files = JSON.stringify(course).match(/\/(audio|images)\/[^"]+\.(mp3|webp)/g) ?? [];
  return Array.from(new Set(files)).filter((file) => !existsSync(path.join('public', file)));
}

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL .env faylida berilmagan');

  const dir = path.resolve(process.env.CONTENT_DIR || 'content');
  const files = (await readdir(dir)).filter((file) => /\.(ts|mjs)$/.test(file)).sort();
  if (!files.length) throw new Error(`${dir} papkasida kurs fayli yo'q`);

  const client = postgres(url, { max: 1, connect_timeout: 10 });

  try {
    for (const file of files) {
      const { course } = await import(pathToFileURL(path.join(dir, file)).href);
      const missing = missingFiles(course);
      if (missing.length) {
        throw new Error(
          `${file}: ${missing.length} ta fayl yo'q (masalan ${missing[0]}). ` +
            `Ovoz: npm run content:audio, rasm: scripts/art.`
        );
      }
      const result = await loadCourse(drizzle(client), course, {
        prune: process.argv.includes('--prune'),
      });
      console.log(`${file}: ${result.modules} modul, ${result.days} kun yuklandi`);
    }
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error.issues ?? error.message);
  process.exit(1);
});
