import pool from "../config/postgres.js";

export async function createUser({
  username,
  email,
  passwordHash = null,
  googleId = null,
}) {
  const query = `
    INSERT INTO users (
      username,
      email,
      password_hash,
      google_id
    )
    VALUES ($1, $2, $3, $4)
    RETURNING id, username, email, is_admin, created_at;
  `;

  const values = [
    username,
    email,
    passwordHash,
    googleId,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
}

export async function findUserByEmail(email) {
  const query = `
    SELECT *
    FROM users
    WHERE email = $1;
  `;

  const result = await pool.query(query, [email]);

  return result.rows[0] || null;
}

export async function findUserByUsername(username) {
  const query = `
    SELECT id, username, email, is_admin, created_at
    FROM users
    WHERE username = $1;
  `;

  const result = await pool.query(query, [username]);

  return result.rows[0] || null;
}


export async function findUserByGoogleId(googleId) {
  const query = `
    SELECT id, username, email, is_admin, created_at
    FROM users
    WHERE google_id = $1;
  `;

  const result = await pool.query(query, [googleId]);

  return result.rows[0] || null;
}


export async function findAllUsers() {
  const query = `
    SELECT
      id,
      username,
      email,
      is_admin,
      created_at,
      CASE
        WHEN google_id IS NOT NULL THEN 'Google'
        WHEN password_hash IS NOT NULL THEN 'Email'
        ELSE 'Unknown'
      END AS auth_method
    FROM users
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query);

  return result.rows;
}

export async function findUserById(userId) {
  const query = `
  SELECT id, username, email, is_admin, created_at, google_id
  FROM users
  WHERE id = $1;
`;
  const result = await pool.query(query, [userId]);

  return result.rows[0] || null;
}

// Normal user: update own username and email
export async function updateUser({
  userId,
  username,
  email,
}) {
  const query = `
    UPDATE users
    SET
      username = COALESCE($2, username),
      email = COALESCE($3, email)
    WHERE id = $1
    RETURNING id, username, email, is_admin, created_at;
  `;

  const result = await pool.query(query, [
    userId,
    username ?? null,
    email ?? null,
  ]);

  return result.rows[0] || null;
}

// Admin: update another user's details and admin status
export async function updateUserByAdmin({
  userId,
  username,
  email,
  isAdmin,
}) {
  const query = `
    UPDATE users
    SET
      username = COALESCE($2, username),
      email = COALESCE($3, email),
      is_admin = COALESCE($4, is_admin)
    WHERE id = $1
    RETURNING id, username, email, is_admin, created_at;
  `;

  const result = await pool.query(query, [
    userId,
    username ?? null,
    email ?? null,
    isAdmin ?? null,
  ]);

  return result.rows[0] || null;
}

export async function deleteUser(userId) {
  const query = `
    DELETE FROM users
    WHERE id = $1
    RETURNING id, username, email;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows[0] || null;
}
