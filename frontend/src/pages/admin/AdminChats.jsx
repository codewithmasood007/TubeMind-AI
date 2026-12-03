import { useState, useEffect } from "react";
import {
  getAllChats,
  getLatestChatsPerUserVideo,
  deleteAllUserChats,
} from "../../services/adminService";

function AdminChatRecords() {
  const [activeTab, setActiveTab] = useState("all");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const chatsPerPage = 9;

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedUser, setSelectedUser] = useState("all");
  const [selectedVideo, setSelectedVideo] = useState("all");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const fetchChats = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          activeTab === "all"
            ? await getAllChats()
            : await getLatestChatsPerUserVideo();

        setChats(response.data || []);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load chat records.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
  }, [activeTab]);

  const [sortOrder, setSortOrder] = useState("newest");

  const filteredChats = chats.filter((chat) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      !search ||
      chat.question?.toLowerCase().includes(search) ||
      String(chat.id).toLowerCase().includes(search);

    const matchesUser =
      selectedUser === "all" || chat.username === selectedUser;

    const matchesVideo =
      selectedVideo === "all" || chat.youtube_video_id === selectedVideo;

    return matchesSearch && matchesUser && matchesVideo;
  });

  const sortedChats = [...filteredChats].sort((a, b) => {
    const dateA = new Date(a.created_at).getTime();
    const dateB = new Date(b.created_at).getTime();

    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  const totalPages = Math.ceil(sortedChats.length / chatsPerPage);

  const startIndex = (currentPage - 1) * chatsPerPage;
  const paginatedChats = sortedChats.slice(
    startIndex,
    startIndex + chatsPerPage,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedUser, selectedVideo, sortOrder, activeTab]);
  // Get unique users
  const uniqueUsers = [
    ...new Set(chats.map((chat) => chat.username).filter(Boolean)),
  ];

  // Get unique videos
  const uniqueVideos = [
    ...new Map(
      chats
        .filter((chat) => chat.youtube_video_id)
        .map((chat) => [
          chat.youtube_video_id,
          {
            id: chat.youtube_video_id,
            title: chat.video_title || chat.youtube_video_id,
          },
        ]),
    ).values(),
  ];

  const handleDeleteAllChats = async () => {
    try {
      setDeleting(true);
      setError("");
      setSuccessMessage("");

      await deleteAllUserChats();

      setChats([]);
      setCurrentPage(1);
      setShowDeleteModal(false);

      setSuccessMessage("All chat records deleted successfully!");
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to delete all chat records.",
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Chat Records</h1>

          <p className="text-sm text-gray-500 mt-2">
            Manage and monitor all user conversations.
          </p>
        </div>

        <button
          onClick={() => setShowDeleteModal(true)}
          disabled={deleting || chats.length === 0}
          className="bg-red-600 hover:bg-red-700 text-white
             px-5 py-2.5 rounded-lg font-medium
             disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Delete All Chats
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-8">
          <button
            onClick={() => setActiveTab("all")}
            className={`pb-3 text-sm font-medium border-b-2 transition ${
              activeTab === "all"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            All Conversations
          </button>

          <button
            onClick={() => setActiveTab("latest")}
            className={`pb-3 text-sm font-medium border-b-2 transition ${
              activeTab === "latest"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Latest per User / Video
          </button>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div
          className="mb-4 p-3 bg-green-50 border border-green-200
                  text-green-700 rounded-lg text-sm"
        >
          {successMessage}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          className="mb-4 p-3 bg-red-50 border border-red-200
                  text-red-700 rounded-lg text-sm"
        >
          {error}
        </div>
      )}

      {/* Search and Filters */}
      <div
        className="flex flex-col md:flex-row md:items-center
                justify-between gap-4 mb-6"
      >
        {/* Search Bar */}
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by question or chat ID..."
          className="w-full md:w-96 px-4 py-3 border border-gray-300
               rounded-lg outline-none focus:ring-2
               focus:ring-blue-500"
        />

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg
                 bg-white outline-none focus:ring-2
                 focus:ring-blue-500"
          >
            <option value="all">All Users</option>

            {uniqueUsers.map((username) => (
              <option key={username} value={username}>
                {username}
              </option>
            ))}
          </select>

          <select
            value={selectedVideo}
            onChange={(e) => setSelectedVideo(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg
                 bg-white outline-none focus:ring-2
                 focus:ring-blue-500"
          >
            <option value="all">All Videos</option>

            {uniqueVideos.map((video) => (
              <option key={video.id} value={video.id}>
                {video.title}
              </option>
            ))}
          </select>

          {/* Sort Filter */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg
             bg-white outline-none focus:ring-2
             focus:ring-blue-500"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Conversations Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Chat ID
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  User
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Video
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Question
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Last Activity
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedChats.map((chat) => (
                <tr key={chat.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {String(chat.id).slice(0, 8)}...
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-gray-800">
                    {chat.username || "Unknown"}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-700">
                    {chat.video_title || chat.youtube_video_id || "Unknown"}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs">
                    <p className="truncate">{chat.question}</p>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                    {new Date(chat.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}

              {paginatedChats.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No conversations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-auto pt-6">
        <p className="text-sm text-gray-500">
          Showing {sortedChats.length === 0 ? 0 : startIndex + 1} to{" "}
          {Math.min(startIndex + chatsPerPage, sortedChats.length)} of{" "}
          {sortedChats.length} conversations
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 border rounded-lg text-sm
                 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <span className="px-4 py-2 text-sm">
            Page {currentPage} of {Math.max(totalPages, 1)}
          </span>

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage >= totalPages}
            className="px-4 py-2 border rounded-lg text-sm
                 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center
                  justify-center z-50 p-4"
        >
          <div
            className="bg-white rounded-xl shadow-xl
                    max-w-md w-full p-6"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-3">
              Delete All Chats?
            </h2>

            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to permanently delete all conversations from
              every user? This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="px-4 py-2 border border-gray-300
                     rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteAllChats}
                disabled={deleting}
                className="px-4 py-2 bg-red-600 text-white
                     rounded-lg hover:bg-red-700
                     disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Yes, Delete All"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminChatRecords;
