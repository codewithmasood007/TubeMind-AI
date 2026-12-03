import pg from "pg";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const pool = new Pool({
  connectionString: process.env.DATABASE_URL_POOLED,
  ssl: {
    rejectUnauthorized: false,
  },
});

export default pool;