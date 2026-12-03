import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../services/userService";
import { getDashboardStats } from "../services/dashboard";
import { getMyVideos } from "../services/videoService";
import { getMyChatHistory } from "../services/chatService";
import { Link } from "react-router-dom";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [stats, setStats] = useState({
    totalVideos: 0,
    totalConversations: 0,
    totalQuestions: 0,
  });

  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");

  // Video library states
  const [videos, setVideos] = useState([]);
  const [videosLoading, setVideosLoading] = useState(true);
  const [videosError, setVideosError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Chat history states
  const [chats, setChats] = useState([]);
  const [chatsLoading, setChatsLoading] = useState(true);
  const [chatsError, setChatsError] = useState("");

  const filteredVideos = videos.filter((video) =>
    (video.title || "").toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  // Fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getCurrentUser();

        const userData = data?.user ?? data?.data?.user ?? data?.data ?? data;

        setUser(userData);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Fetch dashboard statistics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        setStatsError(
          err.response?.data?.message || "Failed to load dashboard statistics",
        );
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Fetch user's videos
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await getMyVideos();

        setVideos(data?.videos || []);
      } catch (err) {
        setVideosError(
          err.response?.data?.message || "Failed to load your videos",
        );
      } finally {
        setVideosLoading(false);
      }
    };

    fetchVideos();
  }, []);

  // Fetch user's chat history
  useEffect(() => {
    const fetchChats = async () => {
      try {
        const data = await getMyChatHistory();
        setChats(data?.data || []);
      } catch (err) {
        setChatsError(
          err.response?.data?.message || "Failed to load conversations",
        );
      } finally {
        setChatsLoading(false);
      }
    };

    fetchChats();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F8FC] flex">
      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-10">
          <div className="text-xs text-gray-400">
            Workspace <span className="mx-2">/</span>
            <span className="text-gray-700">Overview</span>
          </div>

          <div className="text-xs text-gray-500">
            🔒 Your workspace is private
          </div>
        </div>

        {/* WELCOME SECTION */}
        <div className="flex justify-between items-center mb-8">
          <div>
            {error && <p className="text-xs text-red-500 mt-2">{error}</p>}

            <h1 className="text-2xl font-semibold text-[#24243A]">
              Good morning,{" "}
              {loading ? "..." : user?.username || user?.name || "there"}.
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Ready to turn something interesting into understanding?
            </p>
          </div>

          <Link
            to="/dashboard/add-video"
            className="bg-[#7053DF] text-white px-5 py-3 rounded-lg text-sm hover:bg-[#6043CE]"
          >
            + Add a video
          </Link>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-xs text-gray-500">Videos in your library</p>

            <h2 className="text-3xl font-semibold mt-3 text-[#24243A]">
              {statsLoading ? "..." : stats.totalVideos}
            </h2>

            <p className="text-xs text-gray-400 mt-2">Your saved videos</p>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-xs text-gray-500">Conversations started</p>

            <h2 className="text-3xl font-semibold mt-3 text-[#24243A]">
              {statsLoading ? "..." : stats.totalConversations}
            </h2>

            <p className="text-xs text-gray-400 mt-2">Across all your videos</p>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-xs text-gray-500">Questions explored</p>

            <h2 className="text-3xl font-semibold mt-3 text-[#24243A]">
              {statsLoading ? "..." : stats.totalQuestions}
            </h2>

            <p className="text-xs text-gray-400 mt-2">
              Keep your curiosity going
            </p>
          </div>
        </div>

        {statsError && (
          <p className="text-sm text-red-500 mb-5">{statsError}</p>
        )}

        {/* VIDEO LIBRARY */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#24243A]">
                Your video library
              </h2>

              <p className="text-xs text-gray-400 mt-1">
                Pick a video and continue exploring.
              </p>
            </div>

            <NavLink
              to="/dashboard/videos"
              className="text-xs text-[#7053DF] font-medium"
            >
              View all →
            </NavLink>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap justify-between gap-4 mb-6">
            <div className="flex gap-5 text-xs">
              <button className="text-[#7053DF] font-semibold border-b-2 border-[#7053DF] pb-2">
                All videos
              </button>

              <button className="text-gray-400 pb-2">Ready</button>

              <button className="text-gray-400 pb-2">Processing</button>
            </div>

            <input
              type="text"
              placeholder="Search videos by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#7053DF]"
            />
          </div>

          {/* VIDEO LOADING */}
          {videosLoading && (
            <div className="text-center py-12">
              <p className="text-sm text-gray-500">Loading your videos...</p>
            </div>
          )}

          {/* VIDEO ERROR */}
          {!videosLoading && videosError && (
            <div className="text-center py-12">
              <p className="text-sm text-red-500">{videosError}</p>
            </div>
          )}

          {/* EMPTY STATE */}
          {!videosLoading && !videosError && videos.length === 0 && (
            <div className="border border-dashed border-gray-200 rounded-xl py-12 text-center">
              <div className="text-3xl mb-4">▶</div>

              <h3 className="text-sm font-semibold text-gray-700">
                Your library is waiting.
              </h3>

              <p className="text-xs text-gray-400 mt-2">
                Add a YouTube video to start asking questions.
              </p>

              <button className="mt-5 bg-[#F0ECFF] text-[#7053DF] px-5 py-2 rounded-lg text-xs font-medium">
                + Add your first video
              </button>
            </div>
          )}

          {/* ACTUAL VIDEOS */}
          {!videosLoading && !videosError && videos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
             {filteredVideos.length === 0 ? (
  <p className="col-span-full text-center text-sm text-gray-500 py-8">
    No videos found matching "{searchTerm}".
  </p>
) : (
  filteredVideos.map((video) => (
                <a
                  key={video.id}
                  href={`https://www.youtube.com/watch?v=${video.youtube_video_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                >
                  <img
                    src={
                      video.thumbnail_url ||
                      `https://img.youtube.com/vi/${video.youtube_video_id}/hqdefault.jpg`
                    }
                    alt={video.title || "YouTube video thumbnail"}
                    className="w-full aspect-video object-cover"
                  />

                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-[#24243A] line-clamp-2">
                      {video.title ||
                        `YouTube video (${video.youtube_video_id})`}
                    </h3>

                    <p className="text-xs text-gray-500 mt-2">
                      {video.channel_name || "Unknown channel"}
                    </p>

                    <p className="text-[10px] text-gray-400 mt-2">
                      Added on{" "}
                      {video.created_at
                        ? new Date(video.created_at).toLocaleDateString()
                        : "Unknown date"}
                    </p>

                    <p className="text-[10px] text-gray-400 mt-1">
                      Video ID: {video.youtube_video_id}
                    </p>

                    <p className="text-xs text-[#7053DF] font-medium mt-3">
                      Watch on YouTube →
                    </p>
                  </div>
                </a>
              ))
            )}
            </div>
          )}
        </div>

        {/* RECENT CONVERSATIONS */}
        <div className="bg-white border border-gray-100 rounded-xl p-6">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-lg font-semibold text-[#24243A]">
                Pick up a conversation
              </h2>

              <p className="text-xs text-gray-400 mt-1">
                Your recent questions and discussions.
              </p>
            </div>

            <NavLink
              to="/dashboard/chats"
              className="text-xs text-[#7053DF] font-medium"
            >
              Chat history →
            </NavLink>
          </div>

          {chatsLoading && (
            <p className="text-sm text-gray-500 text-center py-8">
              Loading conversations...
            </p>
          )}

          {!chatsLoading && chatsError && (
            <p className="text-sm text-red-500 text-center py-8">
              {chatsError}
            </p>
          )}

          {!chatsLoading && !chatsError && chats.length === 0 && (
            <div className="text-center py-8">
              <p className="text-sm text-gray-500">No conversations yet.</p>
              <p className="text-xs text-gray-400 mt-2">
                Your video conversations will appear here.
              </p>
            </div>
          )}

          {!chatsLoading && !chatsError && chats.length > 0 && (
            <div className="space-y-4">
              {chats.slice(0, 3).map((chat) => (
                <div
                  key={chat.id}
                  className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition"
                >
                  <h3 className="text-sm font-semibold text-[#24243A]">
                    {chat.question}
                  </h3>

                  <p className="text-xs text-gray-500 mt-2">
                    {chat.video_title || "YouTube video"}
                  </p>

                  <p className="text-[10px] text-gray-400 mt-2">
                    {new Date(chat.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
