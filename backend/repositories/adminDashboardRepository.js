import pool from "../config/postgres.js";

export async function getAdminDashboardStats() {
  const query = `
    SELECT
      (SELECT COUNT(*)
       FROM users
       WHERE is_admin = false) AS total_users,

      (SELECT COUNT(DISTINCT user_id)
       FROM chat_history
       WHERE created_at >= NOW() - INTERVAL '7 days') AS active_users,

      (SELECT COUNT(*)
       FROM videos) AS total_videos,

      (SELECT COUNT(*)
       FROM chat_history) AS total_conversations;
  `;

  const result = await pool.query(query);

  return {
    totalUsers: Number(result.rows[0].total_users),
    activeUsers: Number(result.rows[0].active_users),
    totalVideos: Number(result.rows[0].total_videos),
    totalConversations: Number(result.rows[0].total_conversations),
  };
}

export async function getDailyActiveUsers() {
  const query = `
    SELECT
      TO_CHAR(day, 'Dy') AS day,
      COUNT(DISTINCT ch.user_id)::int AS active_users
    FROM generate_series(
      CURRENT_DATE - INTERVAL '6 days',
      CURRENT_DATE,
      INTERVAL '1 day'
    ) AS day
    LEFT JOIN chat_history ch
      ON DATE(ch.created_at) = DATE(day)
    GROUP BY day
    ORDER BY day;
  `;

  const result = await pool.query(query);

  return result.rows;
}

export async function getUserRegistrationMethods() {
  const query = `
    SELECT
      CASE
        WHEN google_id IS NOT NULL THEN 'Google'
        ELSE 'Email & Password'
      END AS method,
      COUNT(*)::int AS total
    FROM users
    WHERE is_admin = false
    GROUP BY method
    ORDER BY method;
  `;

  const result = await pool.query(query);

  return result.rows;
}