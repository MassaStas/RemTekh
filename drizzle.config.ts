import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    // Локально по умолчанию используется БД из .env / docker-compose.
    // Для применения схемы к облачной БД (Neon и т.п.) передайте DATABASE_URL:
    //   DATABASE_URL="postgresql://user:pass@host/db?sslmode=require" npx drizzle-kit push --force
    url:
      process.env.DATABASE_URL ??
      "postgresql://postgres:postgres@127.0.0.1:5432/app_db",
  },
});
