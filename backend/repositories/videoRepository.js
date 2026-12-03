import pool from "../config/postgres.js";

// 1. Create a video for a user
export async function createVideo({
  userId,
  youtubeVideoId,
  title = null,
  channelName = null,
  thumbnailUrl = null,
}) {
  const query = `
    INSERT INTO videos (
      user_id,
      youtube_video_id,
      title,
      channel_name,
      thumbnail_url
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;

  const values = [
    userId,
    youtubeVideoId,
    title,
    channelName,
    thumbnailUrl,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
}
// 2. Find a video belonging to a specific user
export async function findVideoByYouTubeId({
  userId,
  youtubeVideoId,
}) {
  const query = `
    SELECT *
    FROM videos
    WHERE user_id = $1
    AND youtube_video_id = $2;
  `;

  const result = await pool.query(query, [
    userId,
    youtubeVideoId,
  ]);

  return result.rows[0] || null;
}

export async function updateVideoMetadata({
  userId,
  youtubeVideoId,
  title,
  channelName,
  thumbnailUrl,
}) {
  const query = `
    UPDATE videos
    SET
      title = COALESCE(title, $3),
      channel_name = COALESCE(channel_name, $4),
      thumbnail_url = COALESCE(thumbnail_url, $5)
    WHERE user_id = $1
      AND youtube_video_id = $2
    RETURNING *;
  `;

  const values = [
    userId,
    youtubeVideoId,
    title,
    channelName,
    thumbnailUrl,
  ];

  const result = await pool.query(query, values);

  return result.rows[0] || null;
}
// 3. Find all videos belonging to a user
export async function findVideosByUser(userId) {
  const query = `
    SELECT *
    FROM videos
    WHERE user_id = $1
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}


// *** during frontend ***

// 4. Get dashboard statistics for a specific user
export async function getUserDashboardStats(userId) {
  const query = `
    SELECT
      (SELECT COUNT(*)
       FROM videos
       WHERE user_id = $1) AS total_videos,

      (SELECT COUNT(*)
       FROM chat_history
       WHERE user_id = $1) AS total_conversations,

      (SELECT COUNT(question)
       FROM chat_history
       WHERE user_id = $1) AS total_questions;
  `;

  const result = await pool.query(query, [userId]);

  return {
    totalVideos: Number(result.rows[0].total_videos),
    totalConversations: Number(result.rows[0].total_conversations),
    totalQuestions: Number(result.rows[0].total_questions),
  };
}
