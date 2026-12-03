
import { generateEmbedding } from "./embeddingService.js";
import {
  qdrantClient,
} from "../config/qdrant.js";
import {
  COLLECTION_NAME,
} from "./qdrantService.js";
import AppError from "../utils/appError.js";

const VECTOR_SIZE = 768;
const MIN_RELEVANCE_SCORE = 0.70;
export async function retrieveRelevantChunks({
  question,
  videoId,
  limit = 5,
}) {
  // 1. Validate the question.
  if (typeof question !== "string" || !question.trim()) {
    throw new AppError("Question must be a non-empty string.", 400);
  }

  // 2. Validate the result limit.
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) {
    throw new AppError("Limit must be an integer between 1 and 20.", 400);
  }

  // 3. Validate the optional YouTube video ID.
  if (
    videoId !== undefined &&
    (typeof videoId !== "string" ||
      !/^[a-zA-Z0-9_-]{11}$/.test(videoId))
  ) {
   throw new AppError("A valid YouTube video ID is required.", 400);
  }

  // 4. Convert the question into an embedding.
  const queryVector = await generateEmbedding(question.trim());

  if (
    !Array.isArray(queryVector) ||
    queryVector.length !== VECTOR_SIZE ||
    !queryVector.every(Number.isFinite)
  ) {
    throw new AppError("The question embedding is invalid.", 502);
  }

  // 5. Build the search filter when a video ID is provided.
  const searchOptions = {
    vector: queryVector,
    limit,
    with_payload: true,
    with_vector: false,
  };

  if (videoId) {
    searchOptions.filter = {
      must: [
        {
          key: "videoId",
          match: { value: videoId },
        },
      ],
    };
  }

  // 6. Search Qdrant for semantically similar chunks.
let response;

try {
  response = await qdrantClient.query(COLLECTION_NAME, {
    query: queryVector,
    filter: searchOptions.filter,
    limit,
    with_payload: true,
    with_vector: false,
  });
} catch (error) {
  console.error("Qdrant retrieval error:", error.message);

  throw new AppError(
    "Failed to retrieve relevant transcript chunks. Please try again later.",
    502
  );
}

const results = response.points ?? [];
  // 7. Return only the information our application needs.
 // 7. Keep only chunks that meet the relevance threshold.
return results
  .filter((point) => point.score >= MIN_RELEVANCE_SCORE)
  .map((point) => ({
    videoId: point.payload.videoId,
    text: point.payload.text,
    start: point.payload.start,
    end: point.payload.end,
    chunkIndex: point.payload.chunkIndex,
    score: point.score,
  }));
}
