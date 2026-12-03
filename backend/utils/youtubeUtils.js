import AppError from "./appError.js";

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "www.youtube-nocookie.com",
  "youtube-nocookie.com",
]);

export function extractYouTubeVideoId(input) {
  if (typeof input !== "string" || !input.trim()) {
    throw new AppError("A YouTube video URL is required.", 400);
  }

  let url;

  try {
    url = new URL(input.trim());
  } catch {
    throw new AppError("Please provide a valid URL.", 400);
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Only HTTP or HTTPS URLs are supported.");
  }

  const hostname = url.hostname.toLowerCase();

  if (!YOUTUBE_HOSTS.has(hostname)) {
    throw new AppError("Please provide a valid YouTube URL.", 400);
  }

  let videoId;

  if (hostname === "youtu.be") {
    videoId = url.pathname.split("/").filter(Boolean)[0];
  } else if (url.pathname === "/watch") {
    videoId = url.searchParams.get("v");
  } else {
    const parts = url.pathname.split("/").filter(Boolean);

    if (["embed", "shorts", "live"].includes(parts[0]) && parts.length >= 2) {
      videoId = parts[1];
    }
  }

  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    throw new AppError("Could not extract a valid YouTube video ID.", 400);
  }

  return videoId;
}
