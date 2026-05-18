import { drizzle } from "drizzle-orm/sql-js";
import initSqlJs from "sql.js";
import * as fs from "fs";
import * as path from "path";
import * as schema from "./schema";

const dbPath = process.env.DB_PATH ?? "./data/database.sqlite";
const dbDir = path.dirname(dbPath);

// Ensure the data directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Load the WASM binary from the same directory as this file at runtime,
// or fall back to the node_modules location during development.
const wasmPath = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "sql-wasm.wasm",
);
const wasmBuffer = fs.readFileSync(wasmPath);

const SQL = await initSqlJs({ wasmBinary: new Uint8Array(wasmBuffer) });

// Load existing database from disk, or create a new one
let dbBuffer: Buffer | undefined;
if (fs.existsSync(dbPath)) {
  dbBuffer = fs.readFileSync(dbPath);
}

const sqlDb = dbBuffer ? new SQL.Database(dbBuffer) : new SQL.Database();

// Persist database to disk on process exit
function persistDb() {
  const data = sqlDb.export();
  fs.writeFileSync(dbPath, Buffer.from(data));
}
process.on("exit", persistDb);
process.on("SIGINT", () => { persistDb(); process.exit(0); });
process.on("SIGTERM", () => { persistDb(); process.exit(0); });

export const db = drizzle(sqlDb, { schema });

export * from "./schema";
