
import pool from "../config/postgres.js";
import { randomUUID } from "node:crypto";
export async function findTranscriptAsset(youtubeVideoId) {
  const query = `
    SELECT *
    FROM transcript_assets
    WHERE youtube_video_id = $1;
  `;

  const result = await pool.query(query, [youtubeVideoId]);

  return result.rows[0] || null;
}

export async function createTranscriptAsset(youtubeVideoId) {
  const query = `
    INSERT INTO transcript_assets (
      youtube_video_id,
      status
    )
    VALUES ($1, 'processing')
    RETURNING *;
  `;

  const result = await pool.query(query, [youtubeVideoId]);

  return result.rows[0];
}

export async function claimTranscriptAsset(youtubeVideoId) {
  const processingToken = randomUUID();

  const query = `
    INSERT INTO transcript_assets (
      youtube_video_id,
      status,
      processing_started_at,
      processing_token
    )
    VALUES ($1, 'processing', NOW(), $2)

    ON CONFLICT (youtube_video_id)
    DO UPDATE SET
      status = 'processing',
      total_chunks = NULL,
      processing_started_at = NOW(),
      processing_token = EXCLUDED.processing_token,
      updated_at = NOW()

    WHERE
      transcript_assets.status = 'failed'
      OR (
        transcript_assets.status = 'processing'
        AND (
          transcript_assets.processing_started_at IS NULL
          OR transcript_assets.processing_started_at
            < NOW() - INTERVAL '5 minutes'
        )
      )

    RETURNING *;
  `;

  const result = await pool.query(query, [
    youtubeVideoId,
    processingToken,
  ]);

  return result.rows[0] || null;
}
export async function refreshTranscriptLease({
  youtubeVideoId,
  processingToken,
}) {
  const query = `
    UPDATE transcript_assets
    SET
      processing_started_at = NOW(),
      updated_at = NOW()
    WHERE youtube_video_id = $1
      AND status = 'processing'
      AND processing_token = $2
    RETURNING *;
  `;

  const result = await pool.query(query, [
    youtubeVideoId,
    processingToken,
  ]);

  return result.rows[0] || null;
}
export async function updateTranscriptAssetStatus({
  youtubeVideoId,
  processingToken,
  status,
  totalChunks = null,
}) {
  const query = `
    UPDATE transcript_assets
    SET
      status = $1,
      total_chunks = $2,
      processing_token = NULL,
      updated_at = NOW()
    WHERE youtube_video_id = $3
      AND status = 'processing'
      AND processing_token = $4
    RETURNING *;
  `;

  const result = await pool.query(query, [
    status,
    totalChunks,
    youtubeVideoId,
    processingToken,
  ]);

  return result.rows[0] || null;
}