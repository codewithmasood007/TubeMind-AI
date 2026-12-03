
import api from "./api";

export const ingestYouTubeVideo = async (videoUrl) => {
  try {
    const response = await api.post("/ingestion", {
      videoUrl,
    });

    return response.data;
  } catch (error) {
    console.error(
      "Failed to ingest YouTube video:",
      error.response?.data || error.message
    );

    throw error;
  }
};
