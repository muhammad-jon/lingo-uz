import 'server-only';
import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';

import * as schema from './schema';

// ----------------------------------------------------------------------

function createDb(url: string) {
  return drizzle(postgres(url, { max: 10, connect_timeout: 10 }), { schema });
}

// Dev rejimida hot reload har safar yangi ulanish ochmasligi uchun
const globalForDb = globalThis as unknown as { db?: ReturnType<typeof createDb> };

export function getDb() {
  if (!globalForDb.db) {
    const url = process.env.DATABASE_URL;

    if (!url) {
      throw new Error('DATABASE_URL .env faylida berilmagan');
    }

    globalForDb.db = createDb(url);
  }

  return globalForDb.db;
}
