import { useEffect, useState } from "react";
import {
  getAdminDashboardStats,
  getLatestDashboardChats,
  getDailyActiveUsers,
  getUserRegistrationMethods,
} from "../../services/adminService.js";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalVideos: 0,
    totalConversations: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getAdminDashboardStats();
        setStats(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const [latestChats, setLatestChats] = useState([]);
  const [chatsLoading, setChatsLoading] = useState(true);

  useEffect(() => {
    const fetchLatestChats = async () => {
      try {
        const response = await getLatestDashboardChats();
        setLatestChats(response.data);
      } catch (error) {
        console.error("Failed to fetch latest chats:", error);
      } finally {
        setChatsLoading(false);
      }
    };

    fetchLatestChats();
  }, []);

  const [dailyActiveUsers, setDailyActiveUsers] = useState([]);
  const [dailyUsersLoading, setDailyUsersLoading] = useState(true);

  useEffect(() => {
    const fetchDailyActiveUsers = async () => {
      try {
        const response = await getDailyActiveUsers();
        setDailyActiveUsers(response.data);
      } catch (error) {
        console.error("Failed to fetch daily active users:", error);
      } finally {
        setDailyUsersLoading(false);
      }
    };

    fetchDailyActiveUsers();
  }, []);

  const [registrationMethods, setRegistrationMethods] = useState([]);
  const [registrationLoading, setRegistrationLoading] = useState(true);

  useEffect(() => {
    const fetchRegistrationMethods = async () => {
      try {
        const response = await getUserRegistrationMethods();
        setRegistrationMethods(response.data);
      } catch (error) {
        console.error("Failed to fetch registration methods:", error);
      } finally {
        setRegistrationLoading(false);
      }
    };

    fetchRegistrationMethods();
  }, []);

  const googleUsers =
    registrationMethods.find((item) => item.method === "Google")?.total ?? 0;

  const emailUsers =
    registrationMethods.find((item) => item.method === "Email & Password")
      ?.total ?? 0;

  const totalRegistrationUsers = googleUsers + emailUsers;

  const googlePercentage =
    totalRegistrationUsers > 0
      ? Math.round((googleUsers / totalRegistrationUsers) * 100)
      : 0;

  const emailPercentage =
    totalRegistrationUsers > 0
      ? Math.round((emailUsers / totalRegistrationUsers) * 100)
      : 0;
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-8">
        <p className="text-xs uppercase text-purple-600 font-semibold">
          The Big Picture
        </p>

        <h1 className="text-3xl font-bold text-gray-800 mt-2">
          Workspace Overview
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          A pulse on your community, activity, and conversations.
        </p>
      </div>

      {/* Overview Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Registered Users */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-3xl font-bold text-gray-800">
            {loading ? "..." : stats.totalUsers}
          </p>
          <h2 className="text-3xl font-bold text-gray-800 mt-3">—</h2>
          <p className="text-xs text-gray-400 mt-3">
            Total registered accounts
          </p>
        </div>

        {/* Active Users */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-3xl font-bold text-gray-800">
            {loading ? "..." : stats.activeUsers}
          </p>
          <h2 className="text-3xl font-bold text-gray-800 mt-3">—</h2>
          <p className="text-xs text-gray-400 mt-3">
            Users active in the last 7 days
          </p>
        </div>

        {/* Videos Added */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-3xl font-bold text-gray-800">
            {loading ? "..." : stats.totalVideos}
          </p>
          <h2 className="text-3xl font-bold text-gray-800 mt-3">—</h2>
          <p className="text-xs text-gray-400 mt-3">
            Total videos across all users
          </p>
        </div>

        {/* Conversations */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-3xl font-bold text-gray-800">
            {loading ? "..." : stats.totalConversations}
          </p>
          <h2 className="text-3xl font-bold text-gray-800 mt-3">—</h2>
          <p className="text-xs text-gray-400 mt-3">Total chat records</p>
        </div>
      </div>

      {/* Dashboard Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">
        {/* Daily Active Users */}
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold text-gray-800">
              Daily Active Users
            </h2>

            <span className="text-xs text-gray-400 uppercase">Last 7 Days</span>
          </div>

          <p className="text-sm text-gray-500 mb-6">
            Unique users with at least one chat.
          </p>

          <div className="h-64">
            {dailyUsersLoading ? (
              <div className="h-full flex items-center justify-center">
                <p className="text-sm text-gray-400">Loading chart...</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyActiveUsers}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar
                    dataKey="active_users"
                    name="Active Users"
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* How Users Join */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">
            How Users Join
          </h2>

          <p className="text-sm text-gray-500 mt-1 mb-8">
            Authentication across all registered users.
          </p>

          {/* Google Authentication */}
          <div className="mb-7">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Google</span>
              <span className="text-xs text-gray-500">
                {registrationLoading
                  ? "..."
                  : `${googleUsers} (${googlePercentage}%)`}
              </span>
            </div>

            <div className="w-full bg-purple-100 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${googlePercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Email Authentication */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Email & Password
              </span>

              <span className="text-xs text-gray-500">
                {registrationLoading
                  ? "..."
                  : `${emailUsers} (${emailPercentage}%)`}
              </span>
            </div>

            <div className="w-full bg-purple-100 rounded-full h-2">
              <div
                className="bg-purple-300 h-2 rounded-full transition-all duration-500"
                style={{ width: `${emailPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Conversations */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Latest Conversations
          </h2>

          <button
            onClick={() => (window.location.href = "/chat-records")}
            className="text-sm text-purple-600 hover:text-purple-800 font-medium"
          >
            View all chat records →
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-xs text-gray-500 uppercase">
                    User
                  </th>

                  <th className="px-6 py-4 text-xs text-gray-500 uppercase">
                    Latest Question
                  </th>

                  <th className="px-6 py-4 text-xs text-gray-500 uppercase">
                    Video
                  </th>

                  <th className="px-6 py-4 text-xs text-gray-500 uppercase">
                    Updated
                  </th>
                </tr>
              </thead>

              <tbody>
                {chatsLoading ? (
                  <tr>
                    <td colSpan="4" className="text-center py-6">
                      Loading conversations...
                    </td>
                  </tr>
                ) : latestChats.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-6">
                      No conversations found.
                    </td>
                  </tr>
                ) : (
                  latestChats.map((chat) => (
                    <tr key={chat.id}>
                      <td>{chat.username}</td>
                      <td>{chat.question}</td>
                      <td>{chat.video_title}</td>
                      <td>{new Date(chat.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
