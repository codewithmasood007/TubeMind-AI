import bcrypt from "bcryptjs";

import {
  createUser,
  findUserByEmail,
  findUserByUsername,
  findUserByGoogleId,
  findAllUsers,
  findUserById,
  updateUser,
  updateUserByAdmin,
  deleteUser,
} from "../repositories/userRepository.js";
import { verifyGoogleToken } from "../utils/verifyGoogleToken.js";

function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}
export async function registerUser({ username, email, password }) {
  // 1. Validate required fields
  if (
    typeof username !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    throw createError("Username, email and password are required.", 400);
  }

  // 2. Normalize input
  username = username.trim();
  email = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw createError("Please provide a valid email address.", 400);
}

  if (!username || !email || !password.trim()) {
    throw createError("All fields are required.", 400);
  }

  // 3. Check password length
  if (password.length < 8) {
    throw createError("Password must be at least 8 characters long.", 400);
  }

  // 4. Check whether email already exists
  const existingEmail = await findUserByEmail(email);

 if (existingEmail) {
  throw createError("Email is already registered.", 409);
}
  // 5. Check whether username already exists
  const existingUsername = await findUserByUsername(username);

  if (existingUsername) {
    throw createError("Username is already taken.",40);
  }

  // 6. Hash password
  const passwordHash = await bcrypt.hash(password, 10);

  // 7. Save user in PostgreSQL
  const user = await createUser({
    username,
    email,
    passwordHash,
  });

  // 8. Return safe user data
  return user;
}


export async function loginUser({ email, password }) {
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    throw createError("Email and password are required.", 400);
  }

  email = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw createError("Please provide a valid email address.", 400);
}

  const user = await findUserByEmail(email);

  if (!user || !user.password_hash) {
    throw createError("Invalid email or password.", 401);
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!isPasswordValid) {
    throw createError("Invalid email or password.", 401);
  }

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    is_admin: user.is_admin,
    created_at: user.created_at,
  };
}

async function generateUniqueUsername(email) {
  const emailPrefix = email.split("@")[0];

  const baseUsername =
    emailPrefix
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 50) || "user";

  let username = baseUsername;
  let counter = 1;

  while (await findUserByUsername(username)) {
    const suffix = `_${counter}`;

    username =
      baseUsername.slice(0, 50 - suffix.length) + suffix;

    counter++;
  }

  return username;
}

export async function loginWithGoogle(
  idToken,
  tokenVerifier = verifyGoogleToken,
) {
  // 1. Verify Google ID token
  const googleUser = await tokenVerifier(idToken);

  // 2. Find user by Google ID
  const result = await findUserByGoogleId(googleUser.googleId);

  if (result) {
    return {
      id: result.id,
      username: result.username,
      email: result.email,
      is_admin: result.is_admin,
      created_at: result.created_at,
    };
  }

  // 3. Check whether email already belongs to another account
  const existingUser = await findUserByEmail(googleUser.email);

  if (existingUser) {
    throw new Error(
      "An account with this email already exists. Please use your existing login method.",
    );
  }

  // 4. Create a new Google user
 const username = await generateUniqueUsername(googleUser.email);

const newUser = await createUser({
  username,
  email: googleUser.email,
  googleId: googleUser.googleId,
});

  // 5. Return safe user data
  return newUser;
}


export async function getAllUsers() {
  return findAllUsers();
}

export async function getCurrentUserProfile(userId) {
  const user = await findUserById(userId);

  if (!user) {
    throw new Error("User not found.");
  }

  return user;
}


export async function updateCurrentUserProfile(userId, updates) {
  if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
    throw createError("Invalid profile updates.", 400);
  }

  const { username, email } = updates;

  if (
    username !== undefined &&
    (typeof username !== "string" || !username.trim())
  ) {
    throw createError("Username cannot be empty.", 400);
  }

  if (
    email !== undefined &&
    (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    )
  ) {
    throw createError("A valid email is required.", 400);
  }

  if (username === undefined && email === undefined) {
    throw createError("At least one field is required.", 400);
  }

  const user = await findUserById(userId);

  if (!user) {
    throw createError("User not found.", 404);
  }

  const normalizedUsername =
  username !== undefined ? username.trim() : undefined;

if (normalizedUsername !== undefined) {
  const existingUsername = await findUserByUsername(normalizedUsername);

  if (existingUsername && existingUsername.id !== user.id) {
    throw createError("Username is already taken.", 409);
  }
}

  const normalizedEmail =
    email !== undefined ? email.trim().toLowerCase() : undefined;

  if (normalizedEmail !== undefined) {
    const existingEmail = await findUserByEmail(normalizedEmail);

    if (existingEmail && existingEmail.id !== user.id) {
      throw createError("Email is already in use.", 409);
    }
  }

  return updateUser({
    userId,
    username: username?.trim(),
    email: normalizedEmail,
  });
}



export async function getUserById(userId) {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  if (typeof userId !== "string" || !uuidRegex.test(userId)) {
    throw createError("Invalid user ID.", 400);
  }

  const user = await findUserById(userId);

  if (!user) {
    throw createError("User not found.", 404);
  }

  return user;
}



export async function deleteUserById(userId) {
  const user = await findUserById(userId);

  if (!user) {
    throw new Error("User not found.");
  }

  return await deleteUser(userId);
}


export async function updateUserById(userId, updates) {
  if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
    throw new Error("Invalid user updates.");
  }

  const { username, email, isAdmin } = updates;

  if (username !== undefined && (
    typeof username !== "string" || !username.trim()
  )) {
    throw new Error("Username cannot be empty.");
  }

  if (email !== undefined && (
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  )) {
    throw new Error("A valid email is required.");
  }

  if (isAdmin !== undefined && typeof isAdmin !== "boolean") {
    throw new Error("isAdmin must be a boolean.");
  }

  if (
    username === undefined &&
    email === undefined &&
    isAdmin === undefined
  ) {
    throw new Error("At least one field is required.");
  }

  const user = await findUserById(userId);

  if (!user) {
    throw new Error("User not found.");
  }

  return updateUserByAdmin({
    userId,
    username: username?.trim(),
    email: email?.trim().toLowerCase(),
    isAdmin,
  });
}