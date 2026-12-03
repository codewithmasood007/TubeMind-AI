import api from "./api";

export const getAllUsers = async () => {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch users:",
      error.response?.data || error.message
    );
    throw error;
  }
};


export const getUserChatHistory = async (userId) => {
  try {
    const response = await api.get(`/chat/users/history/${userId}`);
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch user chat history:",
      error.response?.data || error.message
    );
    throw error;
  }
};


export const deleteUserAllChats = async (userId) => {
  try {
    const response = await api.delete(
      `/chat/delete/usersChats/${userId}`
    );

    return response.data;
  } catch (error) {
    console.error(
      "Failed to delete user's chats:",
      error.response?.data || error.message
    );
    throw error;
  }
};


// Get all conversations across all users
export const getAllChats = async () => {
  try {
    const response = await api.get("/chat/users/allChats");
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch all chats:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Get latest chats per user and video
export const getLatestChatsPerUserVideo = async () => {
  try {
    const response = await api.get("/chat/users/latestChats");
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch latest chats:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Admin: Delete all conversations across all users
export const deleteAllUserChats = async () => {
  try {
    const response = await api.delete("/chat/delete/usersChats");
    return response.data;
  } catch (error) {
    console.error(
      "Failed to delete all user chats:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getAdminDashboardStats = async () => {
  const response = await api.get("/admin/dashboard/stats");
  return response.data;
};

export const getLatestDashboardChats = async () => {
  const response = await api.get("/admin/dashboard/latest-chats");
  return response.data;
};

export const getDailyActiveUsers = async () => {
  const response = await api.get("/admin/dashboard/daily-active-users");
  return response.data;
};

export const getUserRegistrationMethods = async () => {
  const response = await api.get(
    "/admin/dashboard/registration-methods"
  );
  return response.data;
};