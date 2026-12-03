
import api from "./api";

export const getMyVideos = async () => {
  try {
    const response = await api.get("/videos/mine");
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch user videos:",
      error.response?.data || error.message
    );

    throw error;
  }
};

export const getVideoTranscript = async (videoId) => {
  try {
    const response = await api.get(`/videos/${videoId}/transcript`);
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch video transcript:",
      error.response?.data || error.message
    );

    throw error;
  }
};