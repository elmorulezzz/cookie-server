import { betterAuth } from "better-auth";
import { apiKey, openAPI } from "better-auth/plugins";
import Database from "bun:sqlite";

export const auth = betterAuth({
  database: new Database("./db.sqlite3"),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [openAPI(), apiKey()],
});
