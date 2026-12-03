import pool from "../config/postgres.js";

// 1. Save a chat
export async function createChat({
  userId,
  videoId,
  question,
  answer,
  sources = [],
}) {
  const query = `
    INSERT INTO chat_history (
      user_id,
      video_id,
      question,
      answer,
      sources
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;

  const values = [userId, videoId, question, answer, JSON.stringify(sources)];

  const result = await pool.query(query, values);

  return result.rows[0];
}

// 2. Find chat history belonging to a user
export async function findChatsByUser(userId) {
  const query = `
    SELECT *
    FROM chat_history
    WHERE user_id = $1
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}

// 3. Find chat history for a specific video
export async function findChatsByVideo({ userId, videoId }) {
  const query = `
    SELECT *
    FROM chat_history
    WHERE user_id = $1
    AND video_id = $2
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query, [userId, videoId]);

  return result.rows;
}


// Get chat statistics for a specific user
export async function getUserChatStats(userId) {
  const query = `
    SELECT
      COUNT(*) AS total_conversations,
      COUNT(*) * 2 AS total_messages
    FROM chat_history
    WHERE user_id = $1;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows[0];
}
export async function findAllChatsWithUserAndVideo() {
  const query = `
    SELECT
      ch.*,
      u.username,
      u.email,
      v.youtube_video_id,
      v.title AS video_title,
      CONCAT(
        'https://www.youtube.com/watch?v=',
        v.youtube_video_id
      ) AS video_url
    FROM chat_history ch
    INNER JOIN users u
      ON ch.user_id = u.id
    INNER JOIN videos v
      ON ch.video_id = v.id
    ORDER BY
      ch.created_at DESC,
      ch.id DESC;
  `;

  const result = await pool.query(query);

  return result.rows;
}

export async function findLatestChatsPerUserVideo() {
  // 1. Store SQL query in a template string
  const query = `
       SELECT DISTINCT ON (ch.user_id, ch.video_id)
       ch.*,
       u.username,
       v.youtube_video_id,
       v.title AS video_title
       FROM chat_history ch
       INNER JOIN videos v
       ON ch.video_id = v.id
       INNER JOIN users u
       ON ch.user_id = u.id
       ORDER BY
       ch.user_id,
       ch.video_id,
       ch.created_at DESC,
       ch.id DESC;
  `;

  // 2. Execute query
  const result = await pool.query(query);

  // 3. Return records
  return result.rows;
}

// 5. Find all chats of a specific user with video details
export async function findChatsByUserWithVideo(userId) {
  const query = `
    SELECT
      ch.*,
      v.youtube_video_id,
      v.title AS video_title,
      CONCAT(
        'https://www.youtube.com/watch?v=',
        v.youtube_video_id
      ) AS video_url
    FROM chat_history ch
    INNER JOIN videos v
      ON ch.video_id = v.id
    WHERE ch.user_id = $1
    ORDER BY ch.created_at DESC;
  `;

  const result = await pool.query(query, [userId]);
  return result.rows;
}

// ******** dashboardhats ***********
export async function findLatestDashboardChats() {
  const query = `
    SELECT
      ch.id,
      ch.question,
      ch.created_at,
      u.username,
      v.title AS video_title
    FROM chat_history ch
    INNER JOIN users u
      ON ch.user_id = u.id
    INNER JOIN videos v
      ON ch.video_id = v.id
    ORDER BY
      ch.created_at DESC,
      ch.id DESC
    LIMIT 5;
  `;

  const result = await pool.query(query);

  return result.rows;
}

// 6. Delete all chats of a specific user (Admin)
export async function deleteChatsByUserId(userId) {
  const query = `
    DELETE FROM chat_history
    WHERE user_id = $1;
  `;

  const result = await pool.query(query, [userId]);

  return result.rowCount;
}

// 7. Delete all chats of every user (Admin)
export async function deleteAllChats() {
  const query = `
    DELETE FROM chat_history;
  `;

  const result = await pool.query(query);

  return result.rowCount;
}

// 8. Delete all chats of the logged-in user
export async function deleteMyChats(userId) {
  return await deleteChatsByUserId(userId);
}

// Delete selected chats belonging to a specific user
export async function deleteSelectedChats(userId, chatIds) {
  const query = `
    DELETE FROM chat_history
    WHERE user_id = $1
    AND id = ANY($2::uuid[])
    RETURNING id
  `;

  const result = await pool.query(query, [userId, chatIds]);

  return result.rowCount;
}
