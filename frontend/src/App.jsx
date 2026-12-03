import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ChatHistory from "./pages/chatHistory.jsx";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import AddVideo from "./pages/AddVideo.jsx";
import ChatWithVideo from "./pages/ChatWithVideo.jsx";
import MyVideos from "./pages/MyVideos.jsx";
import VideoTranscript from "./pages/VideoTranscript.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminUserHistory from "./pages/admin/AdminUsersHistory.jsx";
import AdminChatRecords from "./pages/admin/AdminChats.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import Home from "./pages/Home.jsx";
import MyProfile from "./pages/MyProfile.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";

function App() {
  return (
    <GoogleOAuthProvider
      clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
    >
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="chats" element={<ChatHistory />} />
          <Route path="add-video" element={<AddVideo />} />
          <Route path="videos" element={<MyVideos />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="video/:videoId" element={<ChatWithVideo />} />
          <Route
            path="video/:videoId/transcript"
            element={<VideoTranscript />}
          />
        </Route>
        <Route path="/users" element={<AdminUsers />} />
        <Route path="/chat-records" element={<AdminChatRecords />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/users/:userId" element={<AdminUserHistory />} />
      </Routes>
    </BrowserRouter>
    </GoogleOAuthProvider>
  );
}

export default App;
