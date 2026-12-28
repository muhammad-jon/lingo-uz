import { defineConfig } from 'drizzle-kit';

// `.env` ni drizzle-kit o'zi yuklaydi
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/server/db/schema.ts',
  out: './drizzle',
  dbCredentials: { url: process.env.DATABASE_URL ?? '' },
});
