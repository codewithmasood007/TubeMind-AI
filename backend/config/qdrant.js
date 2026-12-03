
import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

// Load .env from the RAG_project root folder.
const envPath = path.resolve(currentDirectory, "../../.env");
dotenv.config({ path: envPath });

const { QDRANT_URL, QDRANT_API_KEY } = process.env;

if (!QDRANT_URL || !QDRANT_API_KEY) {
  throw new Error(
    "QDRANT_URL or QDRANT_API_KEY is missing. Check RAG_project/.env."
  );
}

export const qdrantClient = new QdrantClient({
  url: QDRANT_URL,
  apiKey: QDRANT_API_KEY,
});
