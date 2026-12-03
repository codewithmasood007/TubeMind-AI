import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import AppError from "../utils/appError.js";

// Load .env from the RAG_project root directory.
const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);
const envPath = path.resolve(currentDirectory, "../../.env");

import dotenv from "dotenv";
dotenv.config({ path: envPath });

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
  throw new Error(
    "GOOGLE_API_KEY is missing. Check the .env file in RAG_project.",
  );
}

const ai = new GoogleGenAI({ apiKey });

const EMBEDDING_MODEL = "gemini-embedding-001";

export async function generateEmbedding(text) {
  if (typeof text !== "string" || !text.trim()) {
    throw new AppError("Text must be a non-empty string.", 400);
  }

  let response;
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      response = await ai.models.embedContent({
        model: EMBEDDING_MODEL,
        contents: text.trim(),
        config: {
          taskType: "RETRIEVAL_DOCUMENT",
          outputDimensionality: 768,
        },
      });

      break;
    } catch (error) {
      const rawStatus = error.status ?? error.statusCode ?? error.code;
      const statusCode = Number(rawStatus);

      const isRetryable =
        statusCode === 429 ||
        (Number.isInteger(statusCode) &&
          statusCode >= 500 &&
          statusCode <= 599);

      if (!isRetryable || attempt === maxAttempts) {
        console.error("Gemini embedding API error:", error.message);

        throw new AppError(
          "Failed to generate text embedding. Please try again later.",
          502,
        );
      }

      const delay = 500 * 2 ** (attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  const embedding = response.embeddings?.[0]?.values;

  if (
    !Array.isArray(embedding) ||
    embedding.length !== 768 ||
    !embedding.every(Number.isFinite)
  ) {
    throw new AppError("Gemini returned an invalid embedding vector.", 502);
  }

  return embedding;
}
