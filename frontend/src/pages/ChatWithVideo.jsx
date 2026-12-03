import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMyVideos } from "../services/videoService.js";
import { askVideoQuestion } from "../services/chatService.js";

function ChatWithVideo() {
  const { videoId } = useParams();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await getMyVideos();

        const selectedVideo = response.videos.find(
          (item) => item.youtube_video_id === videoId,
        );

        setVideo(selectedVideo || null);
      } catch (error) {
        console.error("Failed to fetch video:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [videoId]);

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState("");

  const handleAskQuestion = async (e) => {
    e.preventDefault();

    if (!question.trim() || chatLoading) return;

    const currentQuestion = question.trim();

    try {
      setChatLoading(true);
      setChatError("");
      setQuestion("");

      const response = await askVideoQuestion(currentQuestion, videoId);

      const result = response.data;

      setMessages((prev) => [
        ...prev,
        {
          question: currentQuestion,
          answer: result.answer,
          sources: result.sources,
          chatId: result.chatId,
        },
      ]);
    } catch (error) {
      setChatError(
        error.response?.data?.message ||
          "Unable to generate an answer. Please try again.",
      );
      setQuestion(currentQuestion);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Back navigation */}
      <Link
        to="/dashboard/videos"
        className="text-sm text-gray-500 hover:text-violet-600"
      >
        ← My videos
      </Link>

      {/* Video header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {loading ? "Loading video..." : video?.title || "Video not found"}
          </h1>

          {!loading && video && (
            <p className="mt-2 text-sm text-gray-500">
              {video.channel_name} · Added to your library
            </p>
          )}
        </div>

        {video && (
          <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-medium text-violet-600">
            ✓ Ready to chat
          </span>
        )}
      </div>

      {/* Workspace columns */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.8fr_0.9fr]">
        {/* Conversation */}
        <section className="rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 p-5">
            <h2 className="font-semibold text-gray-900">Conversation</h2>
            <button className="text-sm text-violet-600">+ New chat</button>
          </div>

          <div className="min-h-[350px] p-5">
            {messages.length === 0 ? (
              <p className="text-center text-sm text-gray-400">
                Ask your first question about this video!
              </p>
            ) : (
              <div className="space-y-6">
                {messages.map((message, index) => (
                  <div key={message.chatId || index} className="space-y-4">
                    <div className="ml-auto max-w-[85%] rounded-xl bg-violet-600 p-4 text-white">
                      <p className="text-xs font-medium text-violet-200">YOU</p>
                      <p className="mt-2 text-sm">{message.question}</p>
                    </div>

                    <div className="max-w-[90%] rounded-xl bg-gray-50 p-4">
                      <p className="text-xs font-semibold text-violet-600">
                        TubeMind AI
                      </p>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-700">
                        {message.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {chatLoading && (
              <p className="mt-5 text-sm text-violet-600">
                TubeMind AI is thinking...
              </p>
            )}

            {chatError && (
              <p className="mt-4 text-sm text-red-600">{chatError}</p>
            )}
          </div>

          {/* Question input */}
          <form onSubmit={handleAskQuestion}>
            <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a follow-up about this video..."
                className="min-w-0 flex-1 text-sm outline-none"
                disabled={chatLoading}
              />

              <button
                type="submit"
                disabled={chatLoading || !question.trim()}
                className="rounded-lg bg-violet-600 px-4 py-2 text-white disabled:opacity-50"
              >
                {chatLoading ? "..." : "↑"}
              </button>
            </div>
          </form>
        </section>

        {/* Video details and sources */}
        <aside className="space-y-5">
          <section className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold text-gray-900">Video details</h2>
            {loading ? (
              <p className="mt-4 text-sm text-gray-500">
                Loading video details...
              </p>
            ) : video ? (
              <div className="mt-4 space-y-4">
                <img
                  src={video.thumbnail_url}
                  alt={video.title}
                  className="w-full rounded-lg object-cover"
                />

                <div>
                  <p className="text-xs text-gray-400">VIDEO TITLE</p>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {video.title}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">CHANNEL</p>
                  <p className="mt-1 text-sm text-gray-700">
                    {video.channel_name}
                  </p>
                </div>

                <a
                  href={`https://www.youtube.com/watch?v=${video.youtube_video_id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-sm font-medium text-violet-600 hover:text-violet-700"
                >
                  Watch on YouTube →
                </a>
              </div>
            ) : (
              <p className="mt-4 text-sm text-gray-500">
                Video details not found.
              </p>
            )}
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold text-gray-900">Sources</h2>
            <p className="mt-3 text-sm text-gray-500">
              Transcript passages used in AI answers will appear here.
            </p>
          </section>
        </aside>
      </div>

      <p className="text-xs text-gray-400">
        Answers are based on this video's transcript. Always check the sources.
      </p>
    </div>
  );
}

export default ChatWithVideo;
