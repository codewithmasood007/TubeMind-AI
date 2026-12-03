import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const envPath = path.resolve(currentDirectory, "../../.env");

dotenv.config({ path: envPath });

const port = Number(process.env.PORT) || 5000;
const nodeEnv = process.env.NODE_ENV || "development";
const groqApiKey = process.env.GROQ_API_KEY;
const groqModel =
  process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

if (!groqApiKey) {
  throw new Error(
    "GROQ_API_KEY is missing. Check the .env file in RAG_project."
  );
}

export const env = {
  port,
  nodeEnv,
  groqApiKey,
  groqModel,
};