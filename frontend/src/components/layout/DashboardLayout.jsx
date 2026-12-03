import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/userService";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { logoutUser } from "../../services/AuthService.js";
function DashboardLayout() {
  const [user, setUser] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);

  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logoutUser();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getCurrentUser();
        const userData =
          response?.user ?? response?.data?.user ?? response?.data ?? response;

        setUser(userData);
      } catch (error) {
        console.error("Failed to load profile:", error);
      }
    };

    fetchUser();
  }, []);
  return (
    <div className="h-screen overflow-hidden bg-[#F7F8FC] flex">
      {/* SIDEBAR */}
      <aside className="h-screen w-[220px] shrink-0 bg-white border-r border-gray-200 flex flex-col justify-between p-5">
        <div>
          <h1 className="text-xl font-bold text-[#24243A] mb-10">
            ◧ TubeMind AI
          </h1>

          <p className="text-[9px] text-gray-400 uppercase mb-4 tracking-wider">
            Your Workspace
          </p>

          <nav className="space-y-2">
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-sm ${
                  isActive
                    ? "bg-[#F0ECFF] text-[#7053DF] font-medium"
                    : "text-gray-500 hover:bg-gray-100"
                }`
              }
            >
              ▦ Overview
            </NavLink>

            <NavLink
              to="/dashboard/videos"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-sm ${
                  isActive
                    ? "bg-[#F0ECFF] text-[#7053DF] font-medium"
                    : "text-gray-500 hover:bg-gray-100"
                }`
              }
            >
              ▣ My videos
            </NavLink>

            <NavLink
              to="/dashboard/chats"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-sm ${
                  isActive
                    ? "bg-[#F0ECFF] text-[#7053DF] font-medium"
                    : "text-gray-500 hover:bg-gray-100"
                }`
              }
            >
              ☷ Chat history
            </NavLink>

            {user?.is_admin && (
              <div>
                <button
                  onClick={() => setAdminMenuOpen(!adminMenuOpen)}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm ${
                    adminMenuOpen
                      ? "bg-[#F0ECFF] text-[#7053DF] font-medium"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  <span className="flex items-center gap-3">🛡 Admin</span>

                  <span>{adminMenuOpen ? "⌃" : "⌄"}</span>
                </button>

                {adminMenuOpen && (
                  <div className="ml-4 mt-2 space-y-1 border-l-2 border-purple-100 pl-3">
                    <NavLink
                      to="/admin-dashboard"
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-lg text-xs ${
                          isActive
                            ? "bg-[#F0ECFF] text-[#7053DF] font-medium"
                            : "text-gray-500 hover:bg-gray-100"
                        }`
                      }
                    >
                      ▦ Admin Dashboard
                    </NavLink>

                    <NavLink
                      to="/users"
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-lg text-xs ${
                          isActive
                            ? "bg-[#F0ECFF] text-[#7053DF] font-medium"
                            : "text-gray-500 hover:bg-gray-100"
                        }`
                      }
                    >
                      ♙ Users
                    </NavLink>

                    <NavLink
                      to="/chat-records"
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-lg text-xs ${
                          isActive
                            ? "bg-[#F0ECFF] text-[#7053DF] font-medium"
                            : "text-gray-500 hover:bg-gray-100"
                        }`
                      }
                    >
                      ☷ Chat Records
                    </NavLink>
                  </div>
                )}
              </div>
            )}
          </nav>
        </div>

        <div>
          <div className="bg-[#F8F6FF] rounded-lg p-4 mb-6">
            <p className="text-xs font-semibold text-gray-700">
              A little curiosity goes far.
            </p>
            <p className="text-[10px] text-gray-400 mt-2 leading-4">
              Ask a follow-up to connect the dots in any video.
            </p>
          </div>

          <button className="text-xs text-gray-500 mb-6">
            ⓘ Help & getting started
          </button>
          <div className="border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => navigate("/dashboard/profile")}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left
  hover:bg-[#F0ECFF] active:scale-[0.98]
  transition-all duration-200 cursor-pointer"
            >
              <div 
                className="w-10 h-10 shrink-0 rounded-full bg-[#F0ECFF]
  flex items-center justify-center text-[#7053DF] font-bold"
              >
                {user?.username?.charAt(0).toUpperCase() || "U"}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-700 truncate">
                  {user?.username || "Loading..."}
                </p>

                <p className="text-[10px] text-gray-400 truncate">
                  {user?.email || ""}
                </p>
              </div>
            </button>
          </div>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full mt-4 flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-red-500 hover:bg-red-50 transition disabled:opacity-50"
          >
            <span>↪</span>
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 min-w-0 flex flex-col h-screen">
        {/* TOP NAVBAR */}
        <header className="bg-white border-b border-gray-100 px-8 py-6 flex justify-between items-center">
          <p className="text-xs text-gray-400">
            Workspace <span className="mx-2">/</span>
            <span className="text-gray-700">Video workspace</span>
          </p>

          <p className="text-[10px] text-gray-500">🔒 Private by default</p>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 min-h-0 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
