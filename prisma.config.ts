import "dotenv/config";
import { defineConfig, env } from "@prisma/config";

export default defineConfig({
  // unde este schema ta
  schema: "./prisma/schema.prisma",

  // aici Prisma cere să existe DATABASE_URL în environment
  env: {
    DATABASE_URL: env("DATABASE_URL"),
  },
});
