import { useEffect, useState } from "react";
import { getCurrentUser } from "../services/userService";
import { getMyChatHistory, deleteMyChatHistory } from "../services/chatService";

function MyProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [deleting, setDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

 const handleDeleteAllChats = async () => {
  try {
    setDeleting(true);

    await deleteMyChatHistory();

    setChats([]);

    setStats({
      total_conversations: 0,
      total_messages: 0,
    });

    setShowDeleteModal(false);

  } catch (error) {
    console.error("Failed to delete chats:", error);
    alert("Failed to delete your conversations. Please try again.");
  } finally {
    setDeleting(false);
  }
};
  const [stats, setStats] = useState({
    total_conversations: 0,
    total_messages: 0,
  });

  const [chats, setChats] = useState([]);

  const fetchChats = async () => {
    try {
      const response = await getMyChatHistory();
      console.log("My Chat History:", response.data);
      setChats(response.data || []);
    } catch (error) {
      console.error("Failed to load my chats:", error);
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getCurrentUser();

        const userData =
          response?.user ?? response?.data?.user ?? response?.data ?? response;

        setUser(userData);
      } catch (error) {
        console.error("Failed to load profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
    fetchStats();
    fetchChats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/chat/mine/stats",
        {
          credentials: "include",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load chat statistics.");
      }

      setStats(data.data);
    } catch (error) {
      console.error("Failed to load chat statistics:", error);
    }
  };

  if (loading) {
    return <p className="text-gray-500">Loading profile...</p>;
  }

  return (
    <div className="space-y-6">
      {/* PROFILE HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs text-gray-500 mb-3">My Profile</p>

          <h1 className="text-3xl font-bold text-[#24243A]">
            {user?.username || "User"}
          </h1>

          <p className="text-sm text-gray-500 mt-2">{user?.email || ""}</p>
        </div>

        <button
          onClick={() => setShowDeleteModal(true)}
          disabled={deleting || chats.length === 0}
          className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {deleting ? "Deleting..." : "Delete My Chats"}
        </button>
      </div>
      <div className="flex flex-wrap gap-3 mt-4">
        <span className="px-3 py-1 rounded-full bg-[#F0ECFF] text-[#7053DF] text-xs font-medium">
          {user?.google_id ? "Google Account" : "Email Account"}
        </span>

        <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs">
          Joined{" "}
          {user?.created_at
            ? new Date(user.created_at).toLocaleDateString()
            : "Unknown"}
        </span>
      </div>

      {/* PROFILE STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* TOTAL CONVERSATIONS */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Conversations</p>

          <h2 className="text-3xl font-bold text-[#24243A] mt-3">
            {stats.total_conversations ?? 0}
          </h2>

          <p className="text-xs text-gray-400 mt-2">
            Questions asked about videos
          </p>
        </div>

        {/* TOTAL MESSAGES */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Messages</p>

          <h2 className="text-3xl font-bold text-[#7053DF] mt-3">
            {stats.total_messages ?? 0}
          </h2>

          <p className="text-xs text-gray-400 mt-2">
            Questions and AI responses
          </p>
        </div>
      </div>

      {/* MY CONVERSATION HISTORY */}
      <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#24243A]">
              My Conversation History
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              All your questions and AI responses
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {chats.length} Conversations
          </span>
        </div>
      </div>

      {/* CONVERSATION LIST */}
      <div className="space-y-5">
        {chats.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-8">
            You haven't started any conversations yet.
          </p>
        ) : (
          chats.map((chat) => (
            <div
              key={chat.id}
              className="border border-gray-100 rounded-lg p-5 space-y-4"
            >
              {/* QUESTION */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                  Question
                </p>

                <p className="text-sm font-medium text-[#24243A]">
                  {chat.question}
                </p>
              </div>

              {/* AI ANSWER */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                  AI Answer
                </p>

                <p className="text-sm text-gray-600 leading-6">{chat.answer}</p>
              </div>

              {/* VIDEO DETAILS */}
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-semibold text-[#24243A]">
                  {chat.video_title}
                </p>

                <a
                  href={chat.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#7053DF] hover:underline break-all"
                >
                  Watch YouTube Video
                </a>
              </div>

              {/* CREATION DATE */}
              <p className="text-xs text-gray-400">
                Created: {new Date(chat.created_at).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-red-600 text-2xl">!</span>
              </div>

              <h2 className="text-xl font-bold text-[#24243A]">
                Delete All Chats?
              </h2>
            </div>

            <p className="text-sm text-gray-500 leading-6 mb-6">
              Are you sure you want to delete all your conversations? This
              action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteAllChats}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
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

export default MyProfile;
