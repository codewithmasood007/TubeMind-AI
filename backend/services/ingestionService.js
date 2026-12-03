
import { extractYouTubeVideoId } from "../utils/youtubeUtils.js";
import { fetchYouTubeMetadata } from "./youtubeMetaDataService.js";
import { fetchYouTubeTranscript } from "./youtubeTranscriptServices.js";
import { chunkTranscript } from "../utils/chunkTranscript.js";
import { generateEmbedding } from "./embeddingService.js";
import { storeTranscriptChunks } from "./qdrantService.js";
import AppError from "../utils/appError.js";
import { processInBatches } from "../utils/processInBatches.js";
import {
  createVideo,
  findVideoByYouTubeId,
  updateVideoMetadata,
} from "../repositories/videoRepository.js";


import {
  findTranscriptAsset,
  claimTranscriptAsset,
  updateTranscriptAssetStatus,
  refreshTranscriptLease,
} from "../repositories/transcriptRepository.js";

// Sleep helper for polling.
const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Refresh the processing lease every 60 seconds.
function startTranscriptHeartbeat({
  youtubeVideoId,
  processingToken,
}) {
  const interval = setInterval(async () => {
    try {
      const asset = await refreshTranscriptLease({
        youtubeVideoId,
        processingToken,
      });

      if (!asset) {
        console.error("Transcript processing lease lost.");
      }
    } catch (error) {
      console.error("Heartbeat failed:", error.message);
    }
  }, 60_000);

  return () => clearInterval(interval);
}

// Wait for another worker to finish processing.
async function waitForTranscript(videoId) {
  const maxAttempts = 10;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    await sleep(1000);

    const asset = await findTranscriptAsset(videoId);

    if (asset?.status === "completed") {
      return asset;
    }

    if (asset?.status === "failed") {
      return null;
    }
  }

  return null;
}

export async function ingestYouTubeVideo(videoUrl, userId) {
  // 1. Validate URL and extract YouTube video ID.
  const videoId = extractYouTubeVideoId(videoUrl);

  // 2. Fetch metadata and save user-specific video details.
const existingVideo = await findVideoByYouTubeId({
  userId,
  youtubeVideoId: videoId,
});

if (
  !existingVideo ||
  !existingVideo.title ||
  !existingVideo.channel_name ||
  !existingVideo.thumbnail_url
) {
  let metadata = null;

  try {
    metadata = await fetchYouTubeMetadata(videoId);
  } catch (error) {
    // Metadata is optional. Don't stop transcript ingestion.
    console.error("YouTube metadata fetch failed:", error.message);
  }

  if (!existingVideo) {
    await createVideo({
      userId,
      youtubeVideoId: videoId,
      title: metadata?.title ?? null,
      channelName: metadata?.authorName ?? null,
      thumbnailUrl: metadata?.thumbnailUrl ?? null,
    });
  } else if (metadata) {
    await updateVideoMetadata({
      userId,
      youtubeVideoId: videoId,
      title: metadata.title,
      channelName: metadata.authorName,
      thumbnailUrl: metadata.thumbnailUrl,
    });
  }
}

  // 3. Check whether transcript already exists.
  const existingAsset = await findTranscriptAsset(videoId);

  if (existingAsset?.status === "completed") {
    return {
      videoId,
      totalChunks: existingAsset.total_chunks,
      message: "Existing transcript reused successfully.",
    };
  }

  // 4. Claim processing ownership.
  const claimedAsset = await claimTranscriptAsset(videoId);

  if (!claimedAsset) {
    const completedAsset = await waitForTranscript(videoId);

    if (completedAsset) {
      return {
        videoId,
        totalChunks: completedAsset.total_chunks,
        message: "Existing transcript reused successfully.",
      };
    }

    throw new AppError(
      "This video is still being processed. Please try again later.",
      409
    );
  }

  const processingToken = claimedAsset.processing_token;

  // 5. Start heartbeat.
  const stopHeartbeat = startTranscriptHeartbeat({
    youtubeVideoId: videoId,
    processingToken,
  });

  try {
    // 6. Fetch transcript.
    const transcript = await fetchYouTubeTranscript(videoId);

    if (!Array.isArray(transcript) || transcript.length === 0) {
      throw new AppError(
        "No transcript is available for this video.",
        422
      );
    }

    // 7. Split transcript into chunks.
    const chunks = chunkTranscript(transcript);

    if (!Array.isArray(chunks) || chunks.length === 0) {
      throw new AppError(
        "Transcript chunking produced no chunks.",
        422
      );
    }

    // 8. Generate embeddings.
    const embeddings = await processInBatches(
      chunks,
      3,
      (chunk) => generateEmbedding(chunk.text)
    );

    // 9. Store transcript chunks.
    const storageResult = await storeTranscriptChunks({
      videoId,
      chunks,
      embeddings,
    });

    // 10. Mark processing as completed.
    const completedAsset = await updateTranscriptAssetStatus({
      youtubeVideoId: videoId,
      processingToken,
      status: "completed",
      totalChunks: storageResult.storedCount,
    });

    if (!completedAsset) {
      throw new AppError(
        "Processing lease was lost. Another worker may own this video.",
        409
      );
    }

    return {
      videoId,
      totalTranscriptSegments: transcript.length,
      totalChunks: storageResult.storedCount,
      message: "YouTube transcript ingested successfully.",
    };

  } catch (error) {
    // Mark failed only if this worker still owns the lease.
    try {
      await updateTranscriptAssetStatus({
        youtubeVideoId: videoId,
        processingToken,
        status: "failed",
      });
    } catch (statusError) {
      console.error(
        "Failed to update transcript status:",
        statusError.message
      );
    }

    throw error;

  } finally {
    // Always stop heartbeat.
    stopHeartbeat();
  }
}
