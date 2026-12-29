import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';

// ----------------------------------------------------------------------

/** `drizzle-kit migrate` bilan bir xil ish, lekin production image'da drizzle-kit kerak emas. */
async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL berilmagan');

  const client = postgres(url, { max: 1, connect_timeout: 10, onnotice: () => {} });

  try {
    await migrate(drizzle(client), { migrationsFolder: 'drizzle' });
    console.log('Baza jadvallari yangi holatda');
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error.cause ?? error);
  process.exit(1);
});
