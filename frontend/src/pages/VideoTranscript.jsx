
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getVideoTranscript, getMyVideos } from "../services/videoService";

function VideoTranscript() {
  const { videoId } = useParams();

  const [video, setVideo] = useState(null);
  const [transcript, setTranscript] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTranscript = async () => {
      try {
        setLoading(true);
        setError("");

        const [videoResponse, transcriptResponse] = await Promise.all([
          getMyVideos(),
          getVideoTranscript(videoId),
        ]);

        const selectedVideo = videoResponse.videos.find(
          (item) => item.youtube_video_id === videoId
        );

        setVideo(selectedVideo || null);
        setTranscript(transcriptResponse.transcript || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load transcript."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTranscript();
  }, [videoId]);

  const formatTimestamp = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  if (loading) {
    return <div className="p-8 text-center">Loading transcript...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-600">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] p-6 md:p-10">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/dashboard/videos"
          className="mb-6 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to My Videos
        </Link>

        <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">
            {video?.title || "Video Transcript"}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            {video?.channel_name || "Unknown channel"}
          </p>

          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
          >
            Watch on YouTube ↗
          </a>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-gray-900">
            Full Transcript
          </h2>

          {transcript.length === 0 ? (
            <p className="text-gray-500">No transcript available.</p>
          ) : (
            <div className="space-y-5">
              {transcript.map((chunk, index) => (
                <div key={chunk.chunkIndex ?? index} className="flex gap-4">
                  <span className="shrink-0 text-sm font-semibold text-blue-600">
                    {formatTimestamp(chunk.start)}
                  </span>

                  <p className="leading-7 text-gray-700">
                    {chunk.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default VideoTranscript;
