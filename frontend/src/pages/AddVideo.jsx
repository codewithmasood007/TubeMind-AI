import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ingestYouTubeVideo } from "../services/ingestionService";
import { getMyVideos } from "../services/videoService.js";

function AddVideo() {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [videos, setVideos] = useState([]);
  const [videosLoading, setVideosLoading] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!youtubeUrl.trim()) {
      setError("Please enter a YouTube URL.");
      return;
    }

    try {
      setLoading(true);

      const response = await ingestYouTubeVideo(youtubeUrl.trim());

      setSuccess(
        response.data?.message ||
          response.message ||
          "Video added successfully!",
      );

      setYoutubeUrl("");

      const updatedVideos = await getMyVideos();
      setVideos(updatedVideos.videos || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to process the video. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await getMyVideos();
        setVideos(response.videos || []);
      } catch (error) {
        console.error("Unable to load videos:", error);
      } finally {
        setVideosLoading(false);
      }
    };

    fetchVideos();
  }, []);

  const latestVideo = videos[0];

  return (
    <div className="mx-auto max-w-6xl">
      {/* Back navigation */}
      <Link
        to="/dashboard/videos"
        className="mb-7 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-violet-600"
      >
        ← Back to your library
      </Link>

      {/* Page heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
          One link. A whole new perspective.
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Bring a YouTube video into your workspace and start asking better
          questions.
        </p>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        {/* Left column */}
        <div className="space-y-4">
          {/* Add video form */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Add a YouTube video
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A lecture, a deep dive, or that video you saved for later.
            </p>

            <form onSubmit={handleSubmit} className="mt-7">
              <label
                htmlFor="youtubeUrl"
                className="mb-3 block text-sm font-medium text-gray-800"
              >
                YouTube URL
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 focus-within:border-violet-500">
                <span className="text-lg text-violet-600">↗</span>
                <input
                  id="youtubeUrl"
                  type="url"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>

              <p className="mt-3 text-xs text-gray-400">
                Public videos with captions work best.
              </p>

              {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

              {success && (
                <p className="mt-3 text-sm text-green-600">{success}</p>
              )}

              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-gray-400">
                  Your video will be saved to your library.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-violet-600 px-7 py-3 text-sm font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Processing video..." : "Add video →"}
                </button>
              </div>
            </form>
          </div>

          {/* Processing status card */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold text-gray-900">
              Recently added video
            </h2>

            {videosLoading ? (
              <p className="text-sm text-gray-500">Loading your videos...</p>
            ) : latestVideo ? (
              <div className="flex flex-col gap-4 sm:flex-row">
                <img
                  src={latestVideo.thumbnail_url}
                  alt={latestVideo.title || "YouTube video"}
                  className="h-28 w-full rounded-lg object-cover sm:w-44"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {latestVideo.title || "Untitled video"}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {latestVideo.channel_name || "Unknown channel"}
                  </p>

                  <p className="mt-3 text-xs text-green-600">
                    ✓ Added to your library
                  </p>

                  <a
                    href={`https://www.youtube.com/watch?v=${latestVideo.youtube_video_id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-xs font-medium text-violet-600 hover:text-violet-700"
                  >
                    Watch on YouTube →
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No videos added yet. Add your first YouTube video above!
              </p>
            )}
          </div>
        </div>{" "}
        {/* Close Left column */}
        {/* Right column */}
        <div className="space-y-4">
          {/* Steps card */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              From video to insight
            </h2>

            <div className="mt-7 space-y-7">
              {[
                {
                  number: "1",
                  title: "Add your link",
                  description: "We fetch the video details and transcript.",
                },
                {
                  number: "2",
                  title: "Make it searchable",
                  description:
                    "The transcript is split into relevant, searchable passages.",
                },
                {
                  number: "3",
                  title: "Ask anything",
                  description:
                    "Get a Groq-powered answer grounded in the video, with sources.",
                },
              ].map((step) => (
                <div key={step.number} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-xs font-medium text-violet-600">
                    {step.number}
                  </span>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick heads-up card */}
          <div className="rounded-xl bg-violet-50 p-5">
            <h3 className="text-sm font-semibold text-violet-700">
              A quick heads-up
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-violet-800/70">
              Private videos and videos without available transcripts can't be
              added. Try another link if a video is unavailable.
            </p>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-gray-400">
        You can leave this page. We'll keep processing in the background.
      </p>
    </div>
  );
}

export default AddVideo;
