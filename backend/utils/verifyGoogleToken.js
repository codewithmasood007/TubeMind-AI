
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID
);

export async function verifyGoogleToken(idToken) {
  if (!idToken || typeof idToken !== "string") {
    throw new Error("Google ID token is required.");
  }

  const ticket = await client.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();

  if (!payload || !payload.sub || !payload.email) {
    throw new Error("Invalid Google account information.");
  }

  if (!payload.email_verified) {
    throw new Error("Google email is not verified.");
  }

  return {
    googleId: payload.sub,
    email: payload.email.toLowerCase(),
    username: payload.email.split("@")[0],
    picture: payload.picture || null,
  };
}
