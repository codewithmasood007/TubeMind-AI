import { useEffect, useState } from "react";
import { getMyChatHistory, deleteSelectedChats } from "../services/chatService";

function ChatHistory() {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVideo, setSelectedVideo] = useState("all");
  const uniqueVideos = [
    ...new Map(
      chats.map((chat) => [
        chat.youtube_video_id,
        {
          id: chat.youtube_video_id,
          title: chat.video_title,
        },
      ]),
    ).values(),
  ];

  const filteredChats = chats.filter((chat) => {
    const question = chat.question?.toLowerCase() || "";
    const videoTitle = chat.video_title?.toLowerCase() || "";
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      question.includes(search) || videoTitle.includes(search);

    const matchesVideo =
      selectedVideo === "all" || chat.youtube_video_id === selectedVideo;

    return matchesSearch && matchesVideo;
  });

  const [sortOrder, setSortOrder] = useState("newest");

  const sortedChats = [...filteredChats].sort((a, b) => {
    const dateA = new Date(a.created_at).getTime();
    const dateB = new Date(b.created_at).getTime();

    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  const [selectedChats, setSelectedChats] = useState([]);
  const toggleChatSelection = (chatId) => {
    setSelectedChats((prev) =>
      prev.includes(chatId)
        ? prev.filter((id) => id !== chatId)
        : [...prev, chatId],
    );
  };

  const toggleSelectAll = () => {
    if (selectedChats.length === sortedChats.length) {
      setSelectedChats([]);
    } else {
      setSelectedChats(sortedChats.map((chat) => chat.id));
    }
  };

  const handleDeleteSelected = async () => {
    try {
      setDeleting(true);

      await deleteSelectedChats(selectedChats);

      // Automatically refresh after successful deletion
      window.location.reload();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to delete selected conversations.",
      );
      setDeleting(false);
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const chatsPerPage = 5;

  const totalPages = Math.ceil(sortedChats.length / chatsPerPage);

  const startIndex = (currentPage - 1) * chatsPerPage;

  const paginatedChats = sortedChats.slice(
    startIndex,
    startIndex + chatsPerPage,
  );

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await getMyChatHistory();
        setChats(response.data || []);
      } catch (err) {
        setError("Failed to load chat history.");
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
  }, []);
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Follow your train of thought.
        </h1>
        <p className="mt-2 text-gray-500">
          Revisit your conversations and pick up where you left off.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-row items-center justify-between gap-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search conversations..."
          className="w-full min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
        />

        <div className="flex shrink-0 gap-3">
          <select
            value={selectedVideo}
            onChange={(e) => setSelectedVideo(e.target.value)}
            className="w-48 shrink-0 truncate rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-600"
          >
            <option value="all">All videos</option>

            {uniqueVideos.map((video) => (
              <option key={video.id} value={video.id}>
                {video.title || video.id}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-40 shrink-0 rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-600"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      {/* Conversations will go here */}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="flex items-center gap-3 border-b border-gray-100 p-5">
          <input
            type="checkbox"
            checked={
              sortedChats.length > 0 &&
              sortedChats.every((chat) => selectedChats.includes(chat.id))
            }
            onChange={toggleSelectAll}
            className="h-4 w-4 cursor-pointer"
          />

          <span className="text-sm font-medium text-gray-600">
            Select all conversations
          </span>
        </div>

        {selectedChats.length > 0 && (
          <div className="flex items-center justify-between border-b border-gray-100 bg-blue-50 px-5 py-3">
            <p className="text-sm text-gray-700">
              {selectedChats.length} conversations selected
            </p>

            <button
              onClick={() => setShowDeleteModal(true)}
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
            >
              Delete Selected
            </button>
          </div>
        )}

        {loading ? (
          <p className="p-6 text-gray-500">Loading conversations...</p>
        ) : error ? (
          <p className="p-6 text-red-500">{error}</p>
        ) : chats.length === 0 ? (
          <p className="p-6 text-gray-500">No conversations found.</p>
        ) : (
          paginatedChats.map((chat) => (
            <div
              key={chat.id}
              className="border-b border-gray-100 p-6 last:border-b-0 hover:bg-gray-50"
            >
              <div className="flex items-start gap-4">
                {/* Individual checkbox */}
                <input
                  type="checkbox"
                  checked={selectedChats.includes(chat.id)}
                  onChange={() => toggleChatSelection(chat.id)}
                  className="mt-1 h-4 w-4 cursor-pointer"
                />

                {/* Conversation details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {chat.question}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {chat.video_title || "Untitled video"}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(chat.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}

        {sortedChats.length > 0 && (
          <div className="flex items-center justify-between border-t border-gray-100 px-5 py-4">
            <p className="text-sm text-gray-500">
              Showing {startIndex + 1}–
              {Math.min(startIndex + chatsPerPage, sortedChats.length)} of{" "}
              {sortedChats.length} conversations
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((prev) => prev - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                onClick={() => setCurrentPage((prev) => prev + 1)}
                disabled={currentPage >= totalPages}
                className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-gray-900">
              Delete {selectedChats.length} conversations?
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              This permanently removes the selected chats and their messages.
              Your videos will stay in your library.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="rounded-lg border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteSelected}
                disabled={deleting}
                className="rounded-lg bg-red-600 px-5 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete chats"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatHistory;
