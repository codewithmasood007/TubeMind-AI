
import {
  findVideosByUser,
  findVideoByYouTubeId,
} from "../repositories/videoRepository.js";

import { getTranscriptChunks } from "../services/qdrantService.js";
import AppError from "../utils/appError.js";

export const getMyVideos = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const videos = await findVideosByUser(userId);

    return res.status(200).json({
      success: true,
      count: videos.length,
      videos,
    });
  } catch (error) {
    next(error);
  }
};

export const getVideoTranscript = async (req, res, next) => {
  try {
    const { videoId } = req.params;
    const userId = req.user.id;

    // Verify that this video belongs to the logged-in user.
    const video = await findVideoByYouTubeId({
      userId,
      youtubeVideoId: videoId,
    });

    if (!video) {
      throw new AppError(
        "Video not found or you are not authorized to access it.",
        404
      );
    }

    // Retrieve existing transcript chunks from Qdrant.
    const transcript = await getTranscriptChunks(videoId);

    if (transcript.length === 0) {
      throw new AppError("Transcript not found for this video.", 404);
    }

    return res.status(200).json({
      success: true,
      videoId,
      count: transcript.length,
      transcript,
    });
  } catch (error) {
    next(error);
  }
};
