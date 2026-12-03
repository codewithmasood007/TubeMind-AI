
import { createHash } from "node:crypto";
import { qdrantClient } from "../config/qdrant.js";

export const COLLECTION_NAME = "youtube_transcripts";
export const VECTOR_SIZE = 768;

// Generate the same valid UUID for the same video and chunk index.
function createPointId(videoId, chunkIndex) {
  const hash = createHash("sha256")
    .update(`${videoId}:${chunkIndex}`)
    .digest("hex")
    .slice(0, 32)
    .split("");

  // Set UUID version and variant bits.
  hash[12] = "5";
  hash[16] = (parseInt(hash[16], 16) & 0x3 | 0x8).toString(16);

  const hex = hash.join("");

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join("-");
}

export async function ensureTranscriptCollection() {
  const result = await qdrantClient.getCollections();

  const exists = result.collections.some(
    (collection) => collection.name === COLLECTION_NAME
  );

  if (!exists) {
    await qdrantClient.createCollection(COLLECTION_NAME, {
      vectors: {
        size: VECTOR_SIZE,
        distance: "Cosine",
      },
    });

    console.log(`Collection "${COLLECTION_NAME}" created successfully.`);
  }

  const details = await qdrantClient.getCollection(COLLECTION_NAME);
  const payloadSchema = details.payload_schema ?? {};

  if (!payloadSchema.videoId) {
    await qdrantClient.createPayloadIndex(COLLECTION_NAME, {
      field_name: "videoId",
      field_schema: "keyword",
      wait: true,
    });

    console.log('Keyword index for "videoId" created successfully.');
  }
}

export async function storeTranscriptChunks({
  videoId,
  chunks,
  embeddings,
}) {
  if (
    typeof videoId !== "string" ||
    !/^[a-zA-Z0-9_-]{11}$/.test(videoId)
  ) {
    throw new Error("A valid YouTube video ID is required.");
  }

  if (!Array.isArray(chunks) || chunks.length === 0) {
    throw new Error("At least one transcript chunk is required.");
  }

  if (!Array.isArray(embeddings) || embeddings.length !== chunks.length) {
    throw new Error("Each transcript chunk must have one embedding.");
  }

  const points = chunks.map((chunk, index) => {
    const vector = embeddings[index];

    if (
      !chunk ||
      typeof chunk.text !== "string" ||
      !chunk.text.trim() ||
      !Number.isFinite(chunk.start) ||
      !Number.isFinite(chunk.end) ||
      chunk.start < 0 ||
      chunk.end < chunk.start
    ) {
      throw new Error(`Invalid transcript chunk at index ${index}.`);
    }

    if (
      !Array.isArray(vector) ||
      vector.length !== VECTOR_SIZE ||
      !vector.every(Number.isFinite)
    ) {
      throw new Error(`Invalid embedding vector at index ${index}.`);
    }

    const chunkIndex = Number.isInteger(chunk.chunkIndex)
      ? chunk.chunkIndex
      : index;

    if (chunkIndex < 0) {
      throw new Error(`Invalid chunk index at position ${index}.`);
    }

    return {
      id: createPointId(videoId, chunkIndex),
      vector,
      payload: {
        videoId,
        text: chunk.text.trim(),
        start: chunk.start,
        end: chunk.end,
        chunkIndex,
      },
    };
  });

  // Prevent two input chunks from silently sharing the same point ID.
  const ids = points.map((point) => point.id);

  if (new Set(ids).size !== ids.length) {
    throw new Error("Each chunk must have a unique chunkIndex.");
  }

  await ensureTranscriptCollection();

  await qdrantClient.upsert(COLLECTION_NAME, {
    wait: true,
    points,
  });

  return {
    videoId,
    storedCount: points.length,
  };
}


export async function getTranscriptChunks(videoId) {
  if (
    typeof videoId !== "string" ||
    !/^[a-zA-Z0-9_-]{11}$/.test(videoId)
  ) {
    throw new Error("A valid YouTube video ID is required.");
  }

  const result = await qdrantClient.scroll(COLLECTION_NAME, {
    filter: {
      must: [
        {
          key: "videoId",
          match: { value: videoId },
        },
      ],
    },
    limit: 1000,
    with_payload: true,
    with_vector: false,
  });

  return result.points
    .map((point) => point.payload)
    .sort((a, b) => a.chunkIndex - b.chunkIndex);
}
