import { Config } from "drizzle-kit";

export default {
  /* Example configuration options */
  dialect: "sqlite",
  schema: "./src/util/schema.ts",
  dbCredentials: {
    url: "file:./CECOT.db",
  }
} satisfies Config
