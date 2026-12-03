import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getUserChatHistory,
  getAllUsers,
  deleteUserAllChats,
} from "../../services/adminService";

function AdminUserHistory() {
  const { userId } = useParams();
  const [successMessage, setSuccessMessage] = useState("");

  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

 const handleDeleteAllChats = async () => {
  try {
    setDeleting(true);
    setSuccessMessage("");

    await deleteUserAllChats(userId);

    setChats([]);
    setShowDeleteModal(false);
    setSuccessMessage("All user chats deleted successfully!");
  } catch (error) {
    setError(
      error.response?.data?.message ||
      "Failed to delete user chats."
    );
  } finally {
    setDeleting(false);
  }
};

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUserHistory = async () => {
      try {
        const response = await getUserChatHistory(userId);

        console.log("Selected user chat history:", response);
        setChats(response.data || []);

        const usersResponse = await getAllUsers();

        const selectedUser = usersResponse.users.find(
          (item) => item.id === userId,
        );

        setUser(selectedUser || null);

        // We'll map the response after checking its structure.
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load user's chat history.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUserHistory();
  }, [userId]);

  const totalChats = chats.length;
  const uniqueVideos = new Set(chats.map((chat) => chat.video_id)).size;
  const latestChat = chats.length
    ? chats.reduce((latest, chat) =>
        new Date(chat.created_at) > new Date(latest.created_at) ? chat : latest,
      )
    : null;

  if (loading) return <p className="p-6">Loading chat history...</p>;

  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Link to="/users" className="text-sm text-gray-500 hover:text-blue-600">
        ← All users
      </Link>

      <h1 className="text-2xl font-bold mt-6">User Details</h1>

      <p className="text-sm text-gray-500 mt-2">User ID: {userId}</p>

      {successMessage && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
          {successMessage}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Chats</p>

          <h3 className="text-3xl font-bold text-blue-600 mt-2">
            {totalChats}
          </h3>

          <button
            onClick={() => setShowDeleteModal(true)}
            disabled={deleting || totalChats === 0}
            className="mt-4 px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {deleting ? "Deleting..." : "Delete All Chats"}
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">Unique Videos</p>
          <h3 className="text-3xl font-bold text-purple-600 mt-2">
            {uniqueVideos}
          </h3>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">Latest Chat Activity</p>
          <h3 className="text-lg font-bold text-green-600 mt-2">
            {latestChat
              ? new Date(latestChat.created_at).toLocaleDateString()
              : "No activity"}
          </h3>
        </div>
      </div>

      {user && (
        <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-5">User Profile</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <p className="text-sm text-gray-500">Username</p>
              <p className="font-semibold text-gray-800">{user.username}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-semibold text-gray-800">{user.email}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Role</p>
              <p className="font-semibold text-gray-800">
                {user.is_admin ? "Admin" : "User"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Authentication</p>
              <p className="font-semibold text-gray-800">{user.auth_method}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Joined On</p>
              <p className="font-semibold text-gray-800">
                {new Date(user.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-gray-800">Chat History</h2>
          <span className="text-sm text-gray-500">
            Total Chats: {chats.length}
          </span>
        </div>

        {chats.length === 0 ? (
          <p className="text-gray-500 bg-white p-6 rounded-lg">
            No chat history found for this user.
          </p>
        ) : (
          <div className="space-y-5">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
              >
                <h3 className="font-semibold text-gray-800 mb-2">
                  {chat.video_title}
                </h3>

                <p className="text-xs text-gray-500 mb-4">
                  {new Date(chat.created_at).toLocaleString()}
                </p>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-blue-600 mb-1">
                    Question
                  </p>
                  <p className="text-gray-700">{chat.question}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-green-600 mb-1">
                    Answer
                  </p>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {chat.answer}
                  </p>
                </div>

                <a
                  href={chat.video_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-4 text-sm text-blue-600 hover:underline"
                >
                  Watch YouTube Video →
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl p-6">
            <h2 className="text-xl font-bold text-gray-900">
              Delete all {chats.length} of {user?.username}'s conversations?
            </h2>

            <p className="text-sm text-gray-500 mt-4 leading-relaxed">
              This will permanently remove all {chats.length} conversations and
              their associated chat records for this user. Their account,
              videos, and other users' chats will not be affected.
            </p>

            <p className="text-sm text-red-600 mt-5">
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3 mt-8">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="px-6 py-3 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteAllChats}
                disabled={deleting}
                className="px-6 py-3 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : `Delete ${user?.username}'s chats`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUserHistory;
