import { YoutubeTranscript } from "youtube-transcript";
import AppError from "../utils/appError.js";

export async function fetchYouTubeTranscript(videoId) {
  if (
    typeof videoId !== "string" ||
    !/^[a-zA-Z0-9_-]{11}$/.test(videoId)
  ) {
    throw new AppError("A valid YouTube video ID is required.", 400);
  }

  try {
    const transcript = await YoutubeTranscript.fetchTranscript(videoId);

    if (!Array.isArray(transcript) || transcript.length === 0) {
     throw new AppError("No transcript segments were returned.", 422);
    }

    return transcript.map((segment) => ({
      text: segment.text,
      start: Number(segment.offset) / 1000,
      duration: Number(segment.duration) / 1000,
    }));
  } catch (error) {
  if (error instanceof AppError) {
    throw error;
  }

  throw new AppError(
    `Could not fetch YouTube transcript: ${error.message}`,
    422
  );
}
}