import { Database } from "bun:sqlite";
import fs from "fs";

// Bun's built-in SQLite driver
const db = new Database("db.sqlite3");

fs.readdirSync("./migrations")
  .filter((file) => file.endsWith(".sql"))
  .sort()
  .forEach((file) => {
    console.log(`Running ${file}...`);
    const sql = fs.readFileSync(`./migrations/${file}`, "utf8");

    // Bun uses .run() to execute raw multi-line SQL strings
    db.run(sql);
  });

console.log("Done!");
db.close();
