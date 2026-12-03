
import AppError from "../utils/appError.js";

export async function fetchYouTubeMetadata(videoId) {
  try {
    const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      `https://www.youtube.com/watch?v=${videoId}`
    )}&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new AppError(
        "Unable to fetch YouTube video metadata.",
        422
      );
    }

    const data = await response.json();

    return {
      title: data.title,
      authorName: data.author_name,
      thumbnailUrl: data.thumbnail_url,
    };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      "Failed to retrieve YouTube video metadata.",
      502
    );
  }
}
