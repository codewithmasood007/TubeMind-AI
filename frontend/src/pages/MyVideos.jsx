
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getMyVideos } from "../services/videoService.js";

function MyVideos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await getMyVideos();
        setVideos(response.videos || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load your videos."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            My Videos
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Your personal YouTube video library.
          </p>
        </div>

        <Link
          to="/dashboard/add-video"
          className="rounded-lg bg-violet-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-violet-700"
        >
          + Add Video
        </Link>
      </div>

      {/* Video count */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <p className="text-sm text-gray-500">Total videos</p>
        <h2 className="mt-1 text-2xl font-bold text-gray-900">
          {videos.length}
        </h2>
      </div>

      {/* Loading */}
      {loading && (
        <p className="py-10 text-center text-sm text-gray-500">
          Loading your videos...
        </p>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="py-10 text-center text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Empty state */}
      {!loading && !error && videos.length === 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <h2 className="font-semibold text-gray-800">
            No videos yet
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Add your first YouTube video to get started.
          </p>
        </div>
      )}

      {/* Video cards */}
      {!loading && !error && videos.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {videos.map((video) => (
            <div
              key={video.id}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
              <img
                src={video.thumbnail_url}
                alt={video.title || "YouTube video"}
                className="h-48 w-full object-cover"
              />

              <div className="space-y-3 p-5">
                <div>
                  <h3 className="line-clamp-2 font-semibold text-gray-900">
                    {video.title || "Untitled video"}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {video.channel_name || "Unknown channel"}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() =>
                      navigate(`/dashboard/video/${video.youtube_video_id}`)
                    }
                    className="rounded-lg bg-violet-600 px-3 py-2.5 text-xs font-medium text-white hover:bg-violet-700"
                  >
                    Open Workspace
                  </button>

                  <button
                    onClick={() =>
                      navigate(
                        `/dashboard/video/${video.youtube_video_id}/transcript`
                      )
                    }
                    className="rounded-lg border border-gray-200 px-3 py-2.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                  >
                    View Transcript
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyVideos;
