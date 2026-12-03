
import { ingestYouTubeVideo } from "../services/ingestionService.js";
import asyncHandler from "../middleware/asyncHandler.js";


export const ingestion = asyncHandler(async (req, res) => {
  const { videoUrl } = req.body ?? {};

  // 1. Validate request body
  if (typeof videoUrl !== "string" || !videoUrl.trim()) {
    return res.status(400).json({
      success: false,
      message: "A YouTube video URL is required.",
    });
  }

  // 2. Ingest YouTube video
  let result;

  try {
    result = await ingestYouTubeVideo(
      videoUrl.trim(),
      req.user.id
    );
  } catch (error) {
    if (error.message === "Please provide a valid URL.") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    throw error;
  }

  // 3. Send response
  return res.status(200).json({
    success: true,
    data: result,
  });
});

